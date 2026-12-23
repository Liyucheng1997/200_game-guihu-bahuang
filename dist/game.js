(()=>{var Kd=Object.defineProperty;var Zd=(s,t)=>{for(var e in t)Kd(s,e,{get:t[e],enumerable:!0})};var Gh=0,Vl=1,Vh=2;var xr=1,Wh=2,Ns=3,Ei=0,Ve=1,ye=2,ns=0,Us=1,Wl=2,ql=3,Xl=4,Ja=5;var Mn=100,qh=101,Xh=102,Yh=103,$h=104,Kh=200,vr=201,Zh=202,Jh=203,Yl=204,Fs=205,jh=206,Qh=207,tu=208,eu=209,iu=210,nu=211,su=212,ru=213,au=214,_a=0,ya=1,Ma=2,Es=3,ba=4,Sa=5,wa=6,Ta=7,$l=0,ou=1,lu=2,Ai=0,Kl=1,Zl=2,Jl=3,jl=4,Ql=5,tc=6,ec=7;var ic=300,bn=301,zn=302,_r=303,yr=304,Ea=1e3,Yi=1001,Aa=1002,ve=1003,ja=1004;var nc=1005;var He=1006,cu=1007;var nn=1008;var ii=1009,sc=1010,rc=1011,zs=1012,Qa=1013,xi=1014,ai=1015,oi=1016,to=1017,eo=1018,ss=1020,ac=35902,oc=35899,lc=1021,cc=1022,ki=1023,Ki=1026,sn=1027,rs=1028,io=1029,On=1030,no=1031;var so=1033,Mr=33776,br=33777,Sr=33778,wr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Tr=37490,mo=37491,go=37808,xo=37809,vo=37810,_o=37811,yo=37812,Mo=37813,bo=37814,So=37815,wo=37816,To=37817,Eo=37818,Ao=37819,Ro=37820,Co=37821,Po=36492,Io=36494,Lo=36495,Do=36283,No=36284,Er=36285,Uo=36286;var Qs=2300,Ra=2301,xa=2302,zl=2303,Ol=2400,Bl=2401,kl=2402;var hu=3200;var hc=0,uu=1,Sn="",mi="srgb",Jn="srgb-linear",tr="linear",ce="srgb";var va=7680;var du=519,fu=512,pu=513,mu=514,uc=515,gu=516,xu=517,dc=518,fc=519,vu=35044,Bn=35048;var rn="300 es",Si=2e3,er=2001;function Jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var jd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jd.Float16Array=Float16Array);function Qd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){let s=ir("canvas");return s.style.display="block",s}var gh={},As=null;function pc(...s){let t="THREE."+s.shift();As?As("log",t,...s):console.log(t,...s)}function yu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function zt(...s){s=yu(s);let t="THREE."+s.shift();if(As)As("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=yu(s);let t="THREE."+s.shift();if(As)As("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $i(...s){let t=s.join(" ");t in gh||(gh[t]=!0,zt(...s))}function Mu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var bu={[_a]:_a,[Ma]:wa,[ba]:ba,[Es]:Sa,[ya]:ya,[wa]:Ma,[Ta]:Ta,[Sa]:Es},Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ul=Math.PI/180,Ca=180/Math.PI;function Ar(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function tf(s,t){return(s%t+t)%t}function dl(s,t,e){return(1-e)*s+e*t}function Fo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function mc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ef(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function nf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],d=r[a+1],p=r[a+2],v=r[a+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),b=Math.sin(_);g=Math.sin(g*_)/b,o=Math.sin(o*_)/b,l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o}else{l=l*g+u*o,c=c*g+d*o,h=h*g+p*o,f=f*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),d=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return fl.copy(this).projectOnVector(t),this.sub(fl)}reflect(t){return this.sub(fl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fl=new I,xh=new wi,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],p=i[8],v=n[0],m=n[3],g=n[6],_=n[1],b=n[4],y=n[7],E=n[2],S=n[5],x=n[8];return r[0]=a*v+o*_+l*E,r[3]=a*m+o*b+l*S,r[6]=a*g+o*y+l*x,r[1]=c*v+h*_+f*E,r[4]=c*m+h*b+f*S,r[7]=c*g+h*y+f*x,r[2]=u*v+d*_+p*E,r[5]=u*m+d*b+p*S,r[8]=u*g+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+i*u+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=u*v,t[4]=(h*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pl.makeScale(t,e)),this}rotate(t){return $i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pl.makeRotation(-t)),this}translate(t,e){return $i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pl=new kt,vh=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_h=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sf(){let s={enabled:!0,workingColorSpace:Jn,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(n.r=_n(n.r),n.g=_n(n.g),n.b=_n(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(n.r=Ts(n.r),n.g=Ts(n.g),n.b=Ts(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Sn?tr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Jn]:{primaries:t,whitePoint:i,transfer:tr,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:vh,fromXYZ:_h,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),s}var ee=sf();function _n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ds,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=ir("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=_n(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(_n(e[i]/255)*255):e[i]=_n(e[i]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rf=0,Rs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(ml(n[a].image)):r.push(ml(n[a]))}else r=ml(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ml(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var af=0,gl=new I,ei=class s extends Zi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Yi,n=Yi,r=He,a=nn,o=ki,l=ii,c=s.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ar(),this.name="",this.source=new Rs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gl).x}get height(){return this.source.getSize(gl).y}get depth(){return this.source.getSize(gl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=ic;ei.DEFAULT_ANISOTROPY=1;var _e=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(d+1)/2,E=(g+1)/2,S=(h+u)/4,x=(f+v)/4,M=(p+m)/4;return b>y&&b>E?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=S/i,r=x/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=M/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=x/r,n=M/r),this.set(i,n,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(f-v)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ia=class extends Zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:He,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:He,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Rs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ze=class extends Ia{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nr=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var La=class extends ei{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ve,this.minFilter=ve,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var he=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,u,d,p,v,m)}set(t,e,i,n,r,a,o,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-o*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=v+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=v-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,v=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,v=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(of,t,lf)}lookAt(t,e,i){let n=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),An.crossVectors(i,fi),An.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),An.crossVectors(i,fi)),An.normalize(),Xr.crossVectors(fi,An),n[0]=An.x,n[4]=Xr.x,n[8]=fi.x,n[1]=An.y,n[5]=Xr.y,n[9]=fi.y,n[2]=An.z,n[6]=Xr.z,n[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],p=i[2],v=i[6],m=i[10],g=i[14],_=i[3],b=i[7],y=i[11],E=i[15],S=n[0],x=n[4],M=n[8],w=n[12],T=n[1],P=n[5],D=n[9],N=n[13],U=n[2],O=n[6],V=n[10],B=n[14],$=n[3],q=n[7],j=n[11],st=n[15];return r[0]=a*S+o*T+l*U+c*$,r[4]=a*x+o*P+l*O+c*q,r[8]=a*M+o*D+l*V+c*j,r[12]=a*w+o*N+l*B+c*st,r[1]=h*S+f*T+u*U+d*$,r[5]=h*x+f*P+u*O+d*q,r[9]=h*M+f*D+u*V+d*j,r[13]=h*w+f*N+u*B+d*st,r[2]=p*S+v*T+m*U+g*$,r[6]=p*x+v*P+m*O+g*q,r[10]=p*M+v*D+m*V+g*j,r[14]=p*w+v*N+m*B+g*st,r[3]=_*S+b*T+y*U+E*$,r[7]=_*x+b*P+y*O+E*q,r[11]=_*M+b*D+y*V+E*j,r[15]=_*w+b*N+y*B+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],_=l*d-c*u,b=o*d-c*f,y=o*u-l*f,E=a*d-c*h,S=a*u-l*h,x=a*f-o*h;return e*(v*_-m*b+g*y)-i*(p*_-m*E+g*S)+n*(p*b-v*E+g*x)-r*(p*y-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],_=e*o-i*a,b=e*l-n*a,y=e*c-r*a,E=i*l-n*o,S=i*c-r*o,x=n*c-r*l,M=h*v-f*p,w=h*m-u*p,T=h*g-d*p,P=f*m-u*v,D=f*g-d*v,N=u*g-d*m,U=_*N-b*D+y*P+E*T-S*w+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*N-l*D+c*P)*O,t[1]=(n*D-i*N-r*P)*O,t[2]=(v*x-m*S+g*E)*O,t[3]=(u*S-f*x-d*E)*O,t[4]=(l*T-a*N-c*w)*O,t[5]=(e*N-n*T+r*w)*O,t[6]=(m*y-p*x-g*b)*O,t[7]=(h*x-u*y+d*b)*O,t[8]=(a*D-o*T+c*M)*O,t[9]=(i*T-e*D-r*M)*O,t[10]=(p*S-v*y+g*_)*O,t[11]=(f*y-h*S-d*_)*O,t[12]=(o*w-a*P-l*M)*O,t[13]=(e*P-i*w+n*M)*O,t[14]=(v*b-p*E-m*_)*O,t[15]=(h*E-f*b+u*_)*O,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,v=a*h,m=a*f,g=o*f,_=l*c,b=l*h,y=l*f,E=i.x,S=i.y,x=i.z;return n[0]=(1-(v+g))*E,n[1]=(d+y)*E,n[2]=(p-b)*E,n[3]=0,n[4]=(d-y)*S,n[5]=(1-(u+g))*S,n[6]=(m+_)*S,n[7]=0,n[8]=(p+b)*x,n[9]=(m-_)*x,n[10]=(1-(u+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fs.set(n[0],n[1],n[2]).length(),o=fs.set(n[4],n[5],n[6]).length(),l=fs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,h=1/o,f=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=h,Ni.elements[5]*=h,Ni.elements[6]*=h,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,e.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Si,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===Si)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===er)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Si,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-n),u=-(e+t)/(e-t),d=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===Si)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===er)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new I,Ni=new he,of=new I(0,0,0),lf=new I(1,1,1),An=new I,Xr=new I,fi=new I,yh=new he,Mh=new wi,Ji=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var sr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cf=0,bh=new I,ps=new wi,pn=new he,Yr=new I,Ks=new I,hf=new I,uf=new wi,Sh=new I(1,0,0),wh=new I(0,1,0),Th=new I(0,0,1),Eh={type:"added"},df={type:"removed"},ms={type:"childadded",child:null},xl={type:"childremoved",child:null},vl=!0,_l=!0,ji=class s extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cf++}),this.uuid=Ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new I,e=new Ji,i=new wi,n=new I(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new he},normalMatrix:{value:new kt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=vl,this.matrixWorldAutoUpdate=_l,this.matrixWorldNeedsUpdate=!1,this.layers=new sr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Sh,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(Th,t)}translateOnAxis(t,e){return bh.copy(t).applyQuaternion(this.quaternion),this.position.add(bh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sh,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(Th,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Yr.copy(t):Yr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Ks,Yr,this.up):pn.lookAt(Yr,Ks,this.up),this.quaternion.setFromRotationMatrix(pn),n&&(pn.extractRotation(n.matrixWorld),ps.setFromRotationMatrix(pn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),xl.child=t,this.dispatchEvent(xl),xl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,hf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,uf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_l=t}};ji.DEFAULT_UP=new I(0,1,0);var ti=class extends ji{constructor(){super(),this.isGroup=!0,this.type="Group"}},ff={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ff)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function yl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ne=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,ee.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ee.workingColorSpace){if(t=tf(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,n),this}setStyle(t,e=mi){function i(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mi){let i=Su[t.toLowerCase()];return i!==void 0?this.setHex(i,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mi){return ee.workingToColorSpace($e.copy(this),t),Math.round(Jt($e.r*255,0,255))*65536+Math.round(Jt($e.g*255,0,255))*256+Math.round(Jt($e.b*255,0,255))}getHexString(t=mi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,r=$e.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=mi){ee.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==mi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Xn),Ui.s===0&&(Ui.h=Xn.h),Xn.s===0&&(Xn.h=Ui.h);let i=dl(Ui.h,Xn.h,e),n=dl(Ui.s,Xn.s,e),r=dl(Ui.l,Xn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new ne;ne.NAMES=Su;var jn=class extends ji{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fi=new I,mn=new I,Ml=new I,gn=new I,gs=new I,xs=new I,Ah=new I,bl=new I,Sl=new I,wl=new I,Tl=new _e,El=new _e,Al=new _e,rr=class s{constructor(t=new I,e=new I,i=new I){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Fi.subVectors(t,e),n.cross(Fi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Fi.subVectors(n,e),mn.subVectors(i,e),Ml.subVectors(t,e);let a=Fi.dot(Fi),o=Fi.dot(mn),l=Fi.dot(Ml),c=mn.dot(mn),h=mn.dot(Ml),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gn.x),l.addScaledVector(a,gn.y),l.addScaledVector(o,gn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Tl.setScalar(0),El.setScalar(0),Al.setScalar(0),Tl.fromBufferAttribute(t,e),El.fromBufferAttribute(t,i),Al.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Tl,r.x),a.addScaledVector(El,r.y),a.addScaledVector(Al,r.z),a}static isFrontFacing(t,e,i,n){return Fi.subVectors(i,e),mn.subVectors(t,e),Fi.cross(mn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fi.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Fi.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;gs.subVectors(n,i),xs.subVectors(r,i),bl.subVectors(t,i);let l=gs.dot(bl),c=xs.dot(bl);if(l<=0&&c<=0)return e.copy(i);Sl.subVectors(t,n);let h=gs.dot(Sl),f=xs.dot(Sl);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(gs,a);wl.subVectors(t,r);let d=gs.dot(wl),p=xs.dot(wl);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(xs,o);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return Ah.subVectors(r,n),o=(f-h)/(f-h+(d-p)),e.copy(n).addScaledVector(Ah,o);let g=1/(m+v+u);return a=v*g,o=u*g,e.copy(i).addScaledVector(gs,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},In=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zi):zi.fromBufferAttribute(r,a),zi.applyMatrix4(t.matrixWorld),this.expandByPoint(zi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),$r.copy(i.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,zi),zi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Zs),Kr.subVectors(this.max,Zs),vs.subVectors(t.a,Zs),_s.subVectors(t.b,Zs),ys.subVectors(t.c,Zs),!Rl(pf,vs,_s,ys,Kr)))return!1;Rn.subVectors(_s,vs),Cn.subVectors(ys,_s),Yn.subVectors(vs,ys);let e=[0,-Rn.z,Rn.y,0,-Cn.z,Cn.y,0,-Yn.z,Yn.y,Rn.z,0,-Rn.x,Cn.z,0,-Cn.x,Yn.z,0,-Yn.x,-Rn.y,Rn.x,0,-Cn.y,Cn.x,0,-Yn.y,Yn.x,0];return Rl(e,vs,_s,ys,Kr)?(Zr.crossVectors(Rn,Cn),e=[Zr.x,Zr.y,Zr.z],Rl(e,vs,_s,ys,Kr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xn=[new I,new I,new I,new I,new I,new I,new I,new I],zi=new I,$r=new In,vs=new I,_s=new I,ys=new I,Rn=new I,Cn=new I,Yn=new I,Zs=new I,Kr=new I,Zr=new I,$n=new I,pf=[1,0,0,0,1,0,0,0,1];function Rl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){$n.fromArray(s,r);let o=n.x*Math.abs($n.x)+n.y*Math.abs($n.y)+n.z*Math.abs($n.z),l=t.dot($n),c=e.dot($n),h=i.dot($n);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Pe=new I,Jr=new Rt,mf=0,$t=class extends Zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=vu,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ef(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):nf(t,this.array)}};var ar=class extends $t{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var or=class extends $t{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Lt=class extends $t{constructor(t,e,i){super(new Float32Array(t),e,i)}},gf=new In,Js=new I,Cl=new I,Ps=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);let e=Js.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Js,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(Cl)),this.expandByPoint(Js.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xf=0,bi=new he,Pl=new ji,Ms=new I,pi=new In,js=new In,qi=new I,jr=new I,Qr=new I,ie=class s extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?or:ar)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new kt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,i){return bi.makeTranslation(t,e,i),this.applyMatrix4(bi),this}scale(t,e,i){return bi.makeScale(t,e,i),this.applyMatrix4(bi),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Lt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,pi.min),Qr.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(pi.min,js.min),Qr.addVectors(pi.max,js.max),pi.expandByPoint(jr),pi.expandByPoint(Qr)):(pi.expandByPoint(js.min),pi.expandByPoint(js.max))}pi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)qi.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(qi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qi.fromBufferAttribute(o,c),l&&(Ms.fromBufferAttribute(t,c),qi.add(Ms)),n=Math.max(n,i.distanceToSquared(qi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new $t(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let w=0;w<i.count;w++)o[w]=new I,l[w]=new I;let h=new I,f=new I,u=new I,d=new Rt,p=new Rt,v=new Rt,m=new I,g=new I;function _(w,T,P){c[w]=c[T]=c[P]=1,h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,T),u.fromBufferAttribute(i,P),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,T),v.fromBufferAttribute(r,P),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let D=1/(p.x*v.y-v.x*p.y);isFinite(D)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(D),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(D),o[w].add(m),o[T].add(m),o[P].add(m),l[w].add(g),l[T].add(g),l[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let w=0,T=b.length;w<T;++w){let P=b[w],D=P.start,N=P.count;for(let U=D,O=Math.min(t.count,D+N);U<O;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new I,E=new I,S=new I,x=new I;function M(w){S.fromBufferAttribute(n,w),x.copy(S);let T=o[w];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,T);let D=E.dot(l[w])<0?-1:1;a.setXYZW(w,y.x,y.y,y.z,D)}for(let w=0,T=i.count;w<T;++w)c[w]&&M(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let n=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qi.fromBufferAttribute(t,e),qi.normalize(),t.setXYZ(e,qi.x,qi.y,qi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new $t(u,h,f)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Il=new I,vf=new I,_f=new kt,Oi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Il.subVectors(i,e).cross(vf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Il),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_f.getNormalMatrix(t),n=this.coplanarPoint(Il).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},yf=0,Qn=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Ar(),this.name="",this.type="Material",this.blending=Us,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Fs,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=va,this.stencilZFail=va,this.stencilZPass=va,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Oi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Rt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var vn=new I,Ll=new I,ta=new I,ea=new I,Da=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vn.copy(this.origin).addScaledVector(this.direction,e),vn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ll.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=ea.dot(this.direction),l=-ea.dot(ta),c=ea.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Ll).addScaledVector(ta,u),d}intersectSphere(t,e){if(t.radius<0)return null;vn.subVectors(t.center,this.origin);let i=vn.dot(this.direction),n=vn.dot(vn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,vn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,b=i.z-a.z,y=Math.abs(l),E=Math.abs(c),S=Math.abs(h),x,M,w,T,P,D,N,U,O,V,B,$;if(y>=E&&y>=S?(w=l,D=f,O=p,$=g,l>=0?(x=c,M=h,T=u,P=d,N=v,U=m,V=_,B=b):(x=h,M=c,T=d,P=u,N=m,U=v,V=b,B=_)):E>=S?(w=c,D=u,O=v,$=_,c>=0?(x=h,M=l,T=d,P=f,N=m,U=p,V=b,B=g):(x=l,M=h,T=f,P=d,N=p,U=m,V=g,B=b)):(w=h,D=d,O=m,$=b,h>=0?(x=l,M=c,T=f,P=u,N=p,U=v,V=g,B=_):(x=c,M=l,T=u,P=f,N=v,U=p,V=_,B=g)),w===0)return null;let q=x/w,j=M/w,st=1/w,ot=T-q*D,Pt=P-j*D,Y=N-q*O,lt=U-j*O,Mt=V-q*$,Et=B-j*$,ht=Mt*lt-Et*Y,Dt=ot*Et-Pt*Mt,fe=Y*Pt-lt*ot;if(n){if(ht<0||Dt<0||fe<0)return null}else if((ht<0||Dt<0||fe<0)&&(ht>0||Dt>0||fe>0))return null;let Ct=ht+Dt+fe;if(Ct===0)return null;let ae=st*(ht*D+Dt*O+fe*$);return(Ct>0?ae<0:ae>0)?null:this.at(ae/Ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Na=class extends Qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rh=new he,Kn=new Da,ia=new Ps,Ch=new I,na=new I,sa=new I,ra=new I,Ph=new I,Ih=new I,Lh=new I,aa=new Rt,oa=new Rt,la=new Rt,Dl=new _e,ca=new _e,Dh=new I,ha=new I,we=class extends ji{constructor(t=new ie,e=new Na){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Dl.fromBufferAttribute(a[c],e),o?ca.addScaledVector(Dl,f):ca.addScaledVector(Dl.sub(i),f))}i.add(ca)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),Kn.copy(t.ray).recast(t.near),!(ia.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(ia,Ch)===null||Kn.origin.distanceToSquared(Ch)>(t.far-t.near)**2))&&(Rh.copy(r).invert(),Kn.copy(t.ray).applyMatrix4(Rh),!(i.boundingBox!==null&&Kn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Kn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let S=o.getX(y),x=o.getX(y+1),M=o.getX(y+2);n=ua(this,g,t,i,c,h,f,S,x,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);n=ua(this,a,t,i,c,h,f,_,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a[m.materialIndex],_=Math.max(m.start,d.start),b=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=_,E=b;y<E;y+=3){let S=y,x=y+1,M=y+2;n=ua(this,g,t,i,c,h,f,S,x,M),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let _=m,b=m+1,y=m+2;n=ua(this,a,t,i,c,h,f,_,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Mf(s,t,e,i,n,r,a,o){let l;if(t.side===Ve?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ei,o),l===null)return null;ha.copy(o),ha.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:s}}function ua(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,na),s.getVertexAttribute("position",l,sa),s.getVertexAttribute("position",c,ra);let h=Mf(s,t,e,i,na,sa,ra,Dh);if(h){let f=new I;rr.getBarycoord(Dh,na,sa,ra,f),n&&(s.getVertexAttribute("uv",o,aa),s.getVertexAttribute("uv",l,oa),s.getVertexAttribute("uv",c,la),h.uv=new Rt().addScaledVector(aa,f.x).addScaledVector(oa,f.y).addScaledVector(la,f.z)),r&&(s.getVertexAttribute("uv1",o,aa),s.getVertexAttribute("uv1",l,oa),s.getVertexAttribute("uv1",c,la),h.uv1=new Rt().addScaledVector(aa,f.x).addScaledVector(oa,f.y).addScaledVector(la,f.z)),a&&(s.getVertexAttribute("normal",o,Ph),s.getVertexAttribute("normal",l,Ih),s.getVertexAttribute("normal",c,Lh),h.normal=new I().addScaledVector(Ph,f.x).addScaledVector(Ih,f.y).addScaledVector(Lh,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};rr.getNormal(na,sa,ra,u.normal),h.face=u,h.barycoord=f}return h}var Ln=class extends ei{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ve,h=ve,f,u){super(null,a,o,l,c,h,n,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qi=class extends $t{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zn=new Ps,bf=new Rt(.5,.5),da=new I,ts=class{constructor(t=new Oi,e=new Oi,i=new Oi,n=new Oi,r=new Oi,a=new Oi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Si,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],b=r[13],y=r[14],E=r[15];if(n[0].setComponents(c-a,d-h,g-p,E-_).normalize(),n[1].setComponents(c+a,d+h,g+p,E+_).normalize(),n[2].setComponents(c+o,d+f,g+v,E+b).normalize(),n[3].setComponents(c-o,d-f,g-v,E-b).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,d-u,g-m,E-y).normalize();else if(n[4].setComponents(c-l,d-u,g-m,E-y).normalize(),e===Si)n[5].setComponents(c+l,d+u,g+m,E+y).normalize();else if(e===er)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){Zn.center.set(0,0,0);let e=bf.distanceTo(t.center);return Zn.radius=.7071067811865476+e,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(da.x=n.normal.x>0?t.max.x:t.min.x,da.y=n.normal.y>0?t.max.y:t.min.y,da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nh=new he,Ua=class s{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Nh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ts),i[n].setFromProjectionMatrix(Nh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ts),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var lr=class extends ei{constructor(t=[],e=bn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Is=class extends ei{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class extends ei{constructor(t,e,i=xi,n,r,a,o=ve,l=ve,c,h=Ki,f=1){if(h!==Ki&&h!==sn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},cr=class extends Bi{constructor(t,e=xi,i=bn,n,r,a=ve,o=ve,l,c=Ki){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Dn=class s extends ie{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2));function p(v,m,g,_,b,y,E,S,x,M,w){let T=y/x,P=E/M,D=y/2,N=E/2,U=S/2,O=x+1,V=M+1,B=0,$=0,q=new I;for(let j=0;j<V;j++){let st=j*P-N;for(let ot=0;ot<O;ot++){let Pt=ot*T-D;q[v]=Pt*_,q[m]=st*b,q[g]=U,c.push(q.x,q.y,q.z),q[v]=0,q[m]=0,q[g]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(ot/x),f.push(1-j/M),B+=1}}for(let j=0;j<M;j++)for(let st=0;st<x;st++){let ot=u+st+O*j,Pt=u+st+O*(j+1),Y=u+(st+1)+O*(j+1),lt=u+(st+1)+O*j;l.push(ot,Pt,lt),l.push(Pt,Y,lt),$+=6}o.addGroup(d,$,w),d+=$,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ur=class s extends ie{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new Rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("normal",new Lt(o,3)),this.setAttribute("uv",new Lt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ti=class s extends ie{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=i/2,g=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Lt(f,3)),this.setAttribute("normal",new Lt(u,3)),this.setAttribute("uv",new Lt(d,2));function _(){let y=new I,E=new I,S=0,x=(e-t)/i;for(let M=0;M<=r;M++){let w=[],T=M/r,P=T*(e-t)+t;for(let D=0;D<=n;D++){let N=D/n,U=N*l+o,O=Math.sin(U),V=Math.cos(U);E.x=P*O,E.y=-T*i+m,E.z=P*V,f.push(E.x,E.y,E.z),y.set(O,x,V).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-T),w.push(p++)}v.push(w)}for(let M=0;M<n;M++)for(let w=0;w<r;w++){let T=v[w][M],P=v[w+1][M],D=v[w+1][M+1],N=v[w][M+1];(t>0||w!==0)&&(h.push(T,P,N),S+=3),(e>0||w!==r-1)&&(h.push(P,D,N),S+=3)}c.addGroup(g,S,0),g+=S}function b(y){let E=p,S=new Rt,x=new I,M=0,w=y===!0?t:e,T=y===!0?1:-1;for(let D=1;D<=n;D++)f.push(0,m*T,0),u.push(0,T,0),d.push(.5,.5),p++;let P=p;for(let D=0;D<=n;D++){let U=D/n*l+o,O=Math.cos(U),V=Math.sin(U);x.x=w*V,x.y=m*T,x.z=w*O,f.push(x.x,x.y,x.z),u.push(0,T,0),S.x=O*.5+.5,S.y=V*.5*T+.5,d.push(S.x,S.y),p++}for(let D=0;D<n;D++){let N=E+D,U=P+D;y===!0?h.push(U,U+1,N):h.push(U+1,U,N),M+=3}c.addGroup(g,M,y===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ke=class s extends Ti{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},dr=class s extends ie{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Lt(r,3)),this.setAttribute("normal",new Lt(r.slice(),3)),this.setAttribute("uv",new Lt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let b=new I,y=new I,E=new I;for(let S=0;S<e.length;S+=3)d(e[S+0],b),d(e[S+1],y),d(e[S+2],E),l(b,y,E,_)}function l(_,b,y,E){let S=E+1,x=[];for(let M=0;M<=S;M++){x[M]=[];let w=_.clone().lerp(y,M/S),T=b.clone().lerp(y,M/S),P=S-M;for(let D=0;D<=P;D++)D===0&&M===S?x[M][D]=w:x[M][D]=w.clone().lerp(T,D/P)}for(let M=0;M<S;M++)for(let w=0;w<2*(S-M)-1;w++){let T=Math.floor(w/2);w%2===0?(u(x[M][T+1]),u(x[M+1][T]),u(x[M][T])):(u(x[M][T+1]),u(x[M+1][T+1]),u(x[M+1][T]))}}function c(_){let b=new I;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(_),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let _=new I;for(let b=0;b<r.length;b+=3){_.x=r[b+0],_.y=r[b+1],_.z=r[b+2];let y=m(_)/2/Math.PI+.5,E=g(_)/Math.PI+.5;a.push(y,1-E)}p(),f()}function f(){for(let _=0;_<a.length;_+=6){let b=a[_+0],y=a[_+2],E=a[_+4],S=Math.max(b,y,E),x=Math.min(b,y,E);S>.9&&x<.1&&(b<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),E<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,b){let y=_*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let _=new I,b=new I,y=new I,E=new I,S=new Rt,x=new Rt,M=new Rt;for(let w=0,T=0;w<r.length;w+=9,T+=6){_.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(a[T+0],a[T+1]),x.set(a[T+2],a[T+3]),M.set(a[T+4],a[T+5]),E.copy(_).add(b).add(y).divideScalar(3);let P=m(E);v(S,T+0,_,P),v(x,T+2,b,P),v(M,T+4,y,P)}}function v(_,b,y,E){E<0&&_.x===1&&(a[b]=_.x-1),y.x===0&&y.z===0&&(a[b]=E/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Fa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,d=(a-h)/u;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new I,n=[],r=[],a=[],o=new I,l=new he;for(let d=0;d<=t;d++){let p=d/t;n[d]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),f=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(n[d-1],n[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(Jt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],d*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function gc(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+f)+(l-o)/f;u*=h,d*=h,n(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Uh=new I,Fh=new I,Nl=new gc,Ul=new gc,Fl=new gc,fr=class extends Fa{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new I){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Fh.subVectors(n[0],n[1]).add(n[0]),c=Fh);let f=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Uh.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Uh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Nl.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Ul.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Fl.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Nl.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Ul.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Fl.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(Nl.calc(l),Ul.calc(l),Fl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new I().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var pr=class s extends dr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},yn=class s extends ie{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Jt(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new I,u=new Rt,d=new I,p=new I,v=new I,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let _=0;_<=e;_++){let b=i+_*h*n,y=Math.sin(b),E=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*E,a.push(f.x,f.y,f.z),u.x=_/e,u.y=S/(t.length-1),o.push(u.x,u.y);let x=l[3*S+0]*y,M=l[3*S+1],w=l[3*S+0]*E;c.push(x,M,w)}}for(let _=0;_<e;_++)for(let b=0;b<t.length-1;b++){let y=b+_*t.length,E=y,S=y+t.length,x=y+t.length+1,M=y+1;r.push(E,S,M),r.push(x,M,S)}this.setIndex(r),this.setAttribute("position",new Lt(a,3)),this.setAttribute("uv",new Lt(o,2)),this.setAttribute("normal",new Lt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}},mr=class s extends dr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},tn=class s extends ie{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*u-a;for(let b=0;b<c;b++){let y=b*f-r;p.push(y,-_,0),v.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let b=_+c*g,y=_+c*(g+1),E=_+1+c*(g+1),S=_+1+c*g;d.push(b,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var es=class s extends ie{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new I,u=new I,d=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let _=[],b=g/i,y=a+b*o,E=t*Math.cos(y),S=Math.sqrt(t*t-E*E),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let w=M/e,T=n+w*r;f.x=-S*Math.cos(T),f.y=E,f.z=S*Math.sin(T),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(w+x,1-b),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let b=h[g][_+1],y=h[g][_],E=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&d.push(b,y,S),(g!==i-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Lt(p,3)),this.setAttribute("normal",new Lt(v,3)),this.setAttribute("uv",new Lt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var en=class s extends ie{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],f=[],u=new I,d=new I,p=new I;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let _=g/n*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/n),f.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,_=(n+1)*(v-1)+m-1,b=(n+1)*(v-1)+m,y=(n+1)*v+m;l.push(g,_,y),l.push(_,b,y)}this.setIndex(l),this.setAttribute("position",new Lt(c,3)),this.setAttribute("normal",new Lt(h,3)),this.setAttribute("uv",new Lt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function as(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(zh(n))n.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(zh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ze(s){let t={};for(let e=0;e<s.length;e++){let i=as(s[e]);for(let n in i)t[n]=i[n]}return t}function zh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Sf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function xc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var wu={clone:as,merge:Ze},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ge=class extends Qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ne().setHex(n.value);break;case"v2":this.uniforms[i].value=new Rt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new I().fromArray(n.value);break;case"v4":this.uniforms[i].value=new _e().fromArray(n.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new he().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},za=class extends Ge{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oa=class extends Qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends Qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function fa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Nn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ka=class extends Nn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ol,endingEnd:Ol}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bl:r=t,o=2*e-i;break;case kl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Bl:a=t,l=2*i-e;break;case kl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,_=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,b=(-1-d)*m+(1.5+d)*v+.5*p,y=d*m-d*v;for(let E=0;E!==o;++E)r[E]=g*a[h+E]+_*a[c+E]+b*a[l+E]+y*a[f+E];return r}},Ha=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},Ga=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Va=class extends Nn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=d*u+p*2,_=f[g],b=f[g+1],y=t*u+p*2,E=h[y],S=h[y+1],x=Af(i,e,_,E,n);r[p]=Tu(x,v,b,S,m)}return r}};function Tu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ef(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Af(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Tu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ef(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var gi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),fa(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Va(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ra:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case zl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return zt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Ra;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return zl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;fa(this.settings)&&(Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;fa(this.settings)&&(Bh(this.settings.inTangents,t),Bh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ft("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ft("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Qd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ft("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,d=f+i;for(let p=0;p!==i;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,fa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Oh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Bh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Ra;var Un=class extends gi{constructor(t,e,i){super(t,e,i)}};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=Qs;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};Wa.prototype.ValueTypeName="color";var qa=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};qa.prototype.ValueTypeName="number";var Xa=class extends Nn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)wi.slerpFlat(r,0,a,c-o,a,c,l);return r}},gr=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};gr.prototype.ValueTypeName="quaternion";gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends gi{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Qs;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends gi{constructor(t,e,i,n){super(t,e,i,n)}};Ya.prototype.ValueTypeName="vector";var $a=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Eu=new $a,Ka=class{constructor(t){this.manager=t!==void 0?t:Eu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var pa=new I,ma=new wi,Xi=new I,is=class extends ji{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(pa,ma,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(pa,ma,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pa,ma,Xi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},Pn=new I,kh=new Rt,Hh=new Rt,Qe=class extends is{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ca*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ca*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,kh,Hh),e.subVectors(Hh,kh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ls=class extends is{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var ri=class extends ie{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ss=-90,ws=1,Ds=class extends ji{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Qe(Ss,ws,t,e);n.layers=this.layers,this.add(n);let r=new Qe(Ss,ws,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Ss,ws,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Ss,ws,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Si)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Za=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var vc="\\[\\]\\.:\\/",Rf=new RegExp("["+vc+"]","g"),_c="[^"+vc+"]",Cf="[^"+vc.replace("\\.","")+"]",Pf=/((?:WC+[\/:])*)/.source.replace("WC",_c),If=/(WCOD+)?/.source.replace("WCOD",Cf),Lf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_c),Df=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_c),Nf=new RegExp("^"+Pf+If+Lf+Df+"$"),Uf=["material","materials","bones","map"],ga=["__proto__","constructor","prototype"],Hl=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(t){let e=Nf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Uf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ga.includes(i)||ga.includes(e.objectIndex)||ga.includes(n)||ga.includes(r)){Ft("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ft("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Hl;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y1=new Float32Array(1);var Gl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function yc(s,t,e,i){let n=Ff(i);switch(e){case lc:return s*t;case rs:return s*t/n.components*n.byteLength;case io:return s*t/n.components*n.byteLength;case On:return s*t*2/n.components*n.byteLength;case no:return s*t*2/n.components*n.byteLength;case cc:return s*t*3/n.components*n.byteLength;case ki:return s*t*4/n.components*n.byteLength;case so:return s*t*4/n.components*n.byteLength;case Mr:case br:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Sr:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(s,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(s,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case Tr:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Po:case Io:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Er:case Uo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ff(s){switch(s){case ii:case sc:return{byteLength:1,components:1};case zs:case rc:case oi:return{byteLength:2,components:1};case to:case eo:return{byteLength:2,components:4};case xi:case Qa:case ai:return{byteLength:4,components:1};case ac:case oc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $u(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Of(s){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=s.HALF_FLOAT;else if(h instanceof Uint16Array)p=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=s.SHORT;else if(h instanceof Uint32Array)p=s.UNSIGNED_INT;else if(h instanceof Int32Array)p=s.INT;else if(h instanceof Int8Array)p=s.BYTE;else if(h instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let f=c.array,u=c.updateRanges;if(s.bindBuffer(h,l),u.length===0)s.bufferSubData(h,0,f);else{u.sort(n);let d=0;for(let p=1;p<u.length;p++){let v=u[d],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];s.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kf=`#ifdef USE_ALPHAHASH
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
#endif`,Hf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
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
} // validated`,jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Qf=`#ifdef USE_BUMPMAP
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,o0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,l0=`#define PI 3.141592653589793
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
} // validated`,c0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,P0=`#ifdef USE_ANISOTROPY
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,D0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U0=`PhysicalMaterial material;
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
#endif`,F0=`uniform sampler2D dfgLUT;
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
}`,z0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j0=`#if defined( USE_MORPHCOLORS )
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
#endif`,Q0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`#ifdef USE_MORPHTARGETS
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
#endif`,ep=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,np=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,op=`#ifdef USE_NORMALMAP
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
#endif`,lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,up=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sp=`float getShadowMask() {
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
}`,wp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ap=`#ifdef USE_SKINNING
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
#endif`,Rp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ip=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Op=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform float backgroundBlurriness;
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wp=`#include <common>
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
}`,qp=`#if DEPTH_PACKING == 3200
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`#define DISTANCE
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
}`,$p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#define LAMBERT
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
}`,em=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,nm=`#define MATCAP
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
}`,sm=`#define NORMAL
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
}`,rm=`#define NORMAL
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
}`,am=`#define PHONG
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
}`,om=`#define PHONG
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
}`,lm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,hm=`#define TOON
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
}`,um=`#define TOON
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
}`,dm=`uniform float size;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,mm=`uniform vec3 color;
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
}`,gm=`uniform float rotation;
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
}`,xm=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:Bf,alphahash_pars_fragment:kf,alphamap_fragment:Hf,alphamap_pars_fragment:Gf,alphatest_fragment:Vf,alphatest_pars_fragment:Wf,aomap_fragment:qf,aomap_pars_fragment:Xf,batching_pars_vertex:Yf,batching_vertex:$f,begin_vertex:Kf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:jf,bumpmap_pars_fragment:Qf,clipping_planes_fragment:t0,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:i0,clipping_planes_vertex:n0,color_fragment:s0,color_pars_fragment:r0,color_pars_vertex:a0,color_vertex:o0,common:l0,defaultnormal_vertex:c0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:_0,envmap_physical_pars_fragment:P0,envmap_vertex:y0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:L0,lights_phong_fragment:D0,lights_phong_pars_fragment:N0,lights_physical_fragment:U0,lights_physical_pars_fragment:F0,lights_fragment_begin:z0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:H0,logdepthbuf_pars_fragment:G0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:W0,map_fragment:q0,map_pars_fragment:X0,map_particle_fragment:Y0,map_particle_pars_fragment:$0,metalnessmap_fragment:K0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:j0,morphnormal_vertex:Q0,morphtarget_pars_vertex:tp,morphtarget_vertex:ep,normal_fragment_begin:ip,normal_fragment_maps:np,normal_pars_fragment:sp,normal_pars_vertex:rp,normal_vertex:ap,normalmap_pars_fragment:op,clearcoat_normal_fragment_begin:lp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:hp,iridescence_pars_fragment:up,opaque_fragment:dp,packing:fp,premultiplied_alpha_fragment:pp,project_vertex:mp,dithering_fragment:gp,dithering_pars_fragment:xp,roughnessmap_fragment:vp,roughnessmap_pars_fragment:_p,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Mp,shadowmap_vertex:bp,shadowmask_pars_fragment:Sp,skinbase_vertex:wp,skinning_pars_vertex:Tp,skinning_vertex:Ep,skinnormal_vertex:Ap,specularmap_fragment:Rp,specularmap_pars_fragment:Cp,tonemapping_fragment:Pp,tonemapping_pars_fragment:Ip,transmission_fragment:Lp,transmission_pars_fragment:Dp,uv_pars_fragment:Np,uv_pars_vertex:Up,uv_vertex:Fp,worldpos_vertex:zp,background_vert:Op,background_frag:Bp,backgroundCube_vert:kp,backgroundCube_frag:Hp,cube_vert:Gp,cube_frag:Vp,depth_vert:Wp,depth_frag:qp,distance_vert:Xp,distance_frag:Yp,equirect_vert:$p,equirect_frag:Kp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:jp,meshbasic_frag:Qp,meshlambert_vert:tm,meshlambert_frag:em,meshmatcap_vert:im,meshmatcap_frag:nm,meshnormal_vert:sm,meshnormal_frag:rm,meshphong_vert:am,meshphong_frag:om,meshphysical_vert:lm,meshphysical_frag:cm,meshtoon_vert:hm,meshtoon_frag:um,points_vert:dm,points_frag:fm,shadow_vert:pm,shadow_frag:mm,sprite_vert:gm,sprite_frag:xm},Pr=class extends ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new lr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Dn(5,5,5),r=new Ge({name:"CubemapFromEquirect",uniforms:as(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:ns});r.uniforms.tEquirect.value=e;let a=new we(n,r),o=e.minFilter;return e.minFilter===nn&&(e.minFilter=He),new Ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Bo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ds(1,10,null),this._boxMesh=new we(new Dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===bn||t.mapping===zn?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ru(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Au(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ko(s,t,e){return new Pr(s,{minFilter:nn,generateMipmaps:t,type:oi,colorSpace:Jn,depthBuffer:e})}function Bs(s,t,e){return new Ge({name:s,uniforms:t,vertexShader:Kt.cube_vert,fragmentShader:e,side:Ve,blending:ns,depthTest:!1,depthWrite:!1})}function Au(s){return Bs(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ru(s){return Bs(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var vm=256,Cu=256,_m=512,Sc=class{constructor(t){this._cubeMapGenerator=new Bo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Fo(6/r),16),vm),o=Math.min(2*a,Cu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ko(a,!1,!1),i.texture.minFilter=He);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=ym());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===bn||t.mapping===zn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fo(n),Cu),_m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ko(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function ym(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},on={basic:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ze([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ze([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ze([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new ne(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ze([_t.points,_t.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ze([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ze([_t.common,_t.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ze([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ze([_t.sprite,_t.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distance:{uniforms:Ze([_t.common,_t.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distance_vert,fragmentShader:Kt.distance_frag},shadow:{uniforms:Ze([_t.lights,_t.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};on.physical={uniforms:Ze([on.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};var zo={r:0,b:0,g:0},Mm=new he,Ku=new kt;Ku.set(-1,0,0,0,1,0,0,0,1);function bm(s,t,e,i,n,r){let a=new ne(0),o=n===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let x=S.mapping;(x===bn||x===zn||x===_r||x===yr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(E):S=t.get(S)}return S}function m(E){let S=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let M=E.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==M){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;p===null&&(p=new Sc(s)),x.renderTarget=p.fromTexture(S,M,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(E){let S=!1,x=v(E);x===null?b(a,o):x&&x.isColor&&(b(x,1),S=!0);let M=s.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(E,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new we(new Dn(1,1,1),new Ge({name:"BackgroundCubeMaterial",uniforms:as(on.backgroundCube.uniforms),vertexShader:on.backgroundCube.vertexShader,fragmentShader:on.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ku),c.material.toneMapped=ee.getTransfer(x.colorSpace)!==ce,(h!==x||f!==x.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new we(new tn(2,2),new Ge({name:"BackgroundMaterial",uniforms:as(on.background.uniforms),vertexShader:on.background.vertexShader,fragmentShader:on.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(x.colorSpace)!==ce,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,S){E.getRGB(zo,xc(s)),e.buffers.color.setClear(zo.r,zo.g,zo.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:g,addToRenderList:_,dispose:y}}function Sm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(P,D,N,U,O){let V=!1,B=f(P,U,N,D);r!==B&&(r=B,c(r.object)),V=d(P,U,N,O),V&&p(P,U,N,O),O!==null&&t.update(O,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(P,D,N,U),O!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function f(P,D,N,U){let O=U.wireframe===!0,V=i[D.id];V===void 0&&(V={},i[D.id]=V);let B=P.isInstancedMesh===!0?P.id:0,$=V[B];$===void 0&&($={},V[B]=$);let q=$[N.id];q===void 0&&(q={},$[N.id]=q);let j=q[O];return j===void 0&&(j=u(l()),q[O]=j),j}function u(P){let D=[],N=[],U=[];for(let O=0;O<e;O++)D[O]=0,N[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:P,attributes:{},index:null}}function d(P,D,N,U){let O=r.attributes,V=D.attributes,B=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let st=O[q],ot=V[q];if(ot===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(ot=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(ot=P.instanceColor)),st===void 0||st.attribute!==ot||ot&&st.data!==ot.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(P,D,N,U){let O={},V=D.attributes,B=0,$=N.getAttributes();for(let q in $)if($[q].location>=0){let st=V[q];st===void 0&&(q==="instanceMatrix"&&P.instanceMatrix&&(st=P.instanceMatrix),q==="instanceColor"&&P.instanceColor&&(st=P.instanceColor));let ot={};ot.attribute=st,st&&st.data&&(ot.data=st.data),O[q]=ot,B++}r.attributes=O,r.attributesNum=B,r.index=U}function v(){let P=r.newAttributes;for(let D=0,N=P.length;D<N;D++)P[D]=0}function m(P){g(P,0)}function g(P,D){let N=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;N[P]=1,U[P]===0&&(s.enableVertexAttribArray(P),U[P]=1),O[P]!==D&&(s.vertexAttribDivisor(P,D),O[P]=D)}function _(){let P=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)D[N]!==P[N]&&(s.disableVertexAttribArray(N),D[N]=0)}function b(P,D,N,U,O,V,B){B===!0?s.vertexAttribIPointer(P,D,N,O,V):s.vertexAttribPointer(P,D,N,U,O,V)}function y(P,D,N,U){v();let O=U.attributes,V=N.getAttributes(),B=D.defaultAttributeValues;for(let $ in V){let q=V[$];if(q.location>=0){let j=O[$];if(j===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let st=j.normalized,ot=j.itemSize,Pt=t.get(j);if(Pt===void 0)continue;let Y=Pt.buffer,lt=Pt.type,Mt=Pt.bytesPerElement,Et=lt===s.INT||lt===s.UNSIGNED_INT||j.gpuType===Qa;if(j.isInterleavedBufferAttribute){let ht=j.data,Dt=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,fe=j.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Ct=0;Ct<q.locationSize;Ct++)g(q.location+Ct,ht.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ct=0;Ct<q.locationSize;Ct++)m(q.location+Ct);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let Ct=0;Ct<q.locationSize;Ct++)b(q.location+Ct,ot/q.locationSize,lt,st,Dt*Mt,(fe+ot/q.locationSize*Ct)*Mt,Et)}else{if(j.isInstancedBufferAttribute){for(let ht=0;ht<q.locationSize;ht++)g(q.location+ht,j.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ht=0;ht<q.locationSize;ht++)m(q.location+ht);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ht=0;ht<q.locationSize;ht++)b(q.location+ht,ot/q.locationSize,lt,st,ot*Mt,ot/q.locationSize*ht*Mt,Et)}}else if(B!==void 0){let st=B[$];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(q.location,st);break;case 3:s.vertexAttrib3fv(q.location,st);break;case 4:s.vertexAttrib4fv(q.location,st);break;default:s.vertexAttrib1fv(q.location,st)}}}}_()}function E(){w();for(let P in i){let D=i[P];for(let N in D){let U=D[N];for(let O in U){let V=U[O];for(let B in V)h(V[B].object),delete V[B];delete U[O]}}delete i[P]}}function S(P){if(i[P.id]===void 0)return;let D=i[P.id];for(let N in D){let U=D[N];for(let O in U){let V=U[O];for(let B in V)h(V[B].object),delete V[B];delete U[O]}}delete i[P.id]}function x(P){for(let D in i){let N=i[D];for(let U in N){let O=N[U];if(O[P.id]===void 0)continue;let V=O[P.id];for(let B in V)h(V[B].object),delete V[B];delete O[P.id]}}}function M(P){for(let D in i){let N=i[D],U=P.isInstancedMesh===!0?P.id:0,O=N[U];if(O!==void 0){for(let V in O){let B=O[V];for(let $ in B)h(B[$].object),delete B[$];delete O[V]}delete N[U],Object.keys(N).length===0&&delete i[D]}}}function w(){T(),a=!0,r!==n&&(r=n,c(r.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:w,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function wm(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==ki&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==ii&&x!==ai&&!M&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:y,maxSamples:E,samples:S}}function Em(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Oi,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||n;return n=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=s.get(f);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,b=_*4,y=g.clippingState||null;l.value=y,y=h(p,u,b,d);for(let E=0;E!==b;++E)y[E]=e[E];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=d;b!==v;++b,y+=4)a.copy(f[b]).applyMatrix4(_,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Pu=256,Am=3,Rm=20,Zu=256,Ju=16,Cm=3,Pm=new I,Im=new ne,Ho=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Pm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Im));let m=new Ds(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pu,Fo(t))}_fromTexture(t,e){t.mapping===bn||t.mapping===zn?this._setSize(t.image.length===0?Pu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ko(t,!1,!1),i=Math.log2(t)-Am;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ko(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Dm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ju);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Cm)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zu*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nm());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Lm(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zu}u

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
	`)}function Dm(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ju}},`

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
	`)}function Nm(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rm}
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
	`)}function Um(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===_r||d===yr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new Pr(p.height);return v.fromEquirectangularTexture(s,u),t.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===_r||d===yr,v=d===bn||d===zn;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Ho(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let _=u.image;return p&&_&&_.height>0||v&&_&&l(_)?(i===null&&(i=new Ho(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===_r?u.mapping=bn:d===yr&&(u.mapping=zn),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:f}}function Fm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&$i("WebGLRenderer: "+i+" extension not supported."),n}}}function zm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=v!==null?v.count:m.count-1,b=m.count>=65535?or:ar,y=new b(Math.ceil(_/3)*6,1),E=y.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,w=0;M<_;M+=3){let T=x[M+0],P=x[M+1],D=x[M+2];E[w++]=T,E[w++]=P,E[w++]=P,E[w++]=D,E[w++]=D,E[w++]=T}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let w=x+0,T=x+1,P=x+2;E[M++]=w,E[M++]=T,E[M++]=T,E[M++]=P,E[M++]=P,E[M++]=w}}y.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,y)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Om(s,t,e){let i;function n(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){s.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(s.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function km(s,t,e){let i=new WeakMap,n=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let w=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;d===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let y=o.attributes.position.count*b,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*f),x=new nr(S,y,E,f);x.type=ai,x.needsUpdate=!0;let M=b*4;for(let T=0;T<f;T++){let P=m[T],D=g[T],N=_[T],U=y*E*4*T;for(let O=0;O<P.count;O++){let V=O*M;d===!0&&(n.fromBufferAttribute(P,O),S[U+V+0]=n.x,S[U+V+1]=n.y,S[U+V+2]=n.z,S[U+V+3]=0),p===!0&&(n.fromBufferAttribute(D,O),S[U+V+4]=n.x,S[U+V+5]=n.y,S[U+V+6]=n.z,S[U+V+7]=0),v===!0&&(n.fromBufferAttribute(N,O),S[U+V+8]=n.x,S[U+V+9]=n.y,S[U+V+10]=n.z,S[U+V+11]=N.itemSize===4?n.w:1)}}u={count:f,texture:x,size:new Rt(y,E)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Hm(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Gm={[Kl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[jl]:"ACES_FILMIC_TONE_MAPPING",[tc]:"AGX_TONE_MAPPING",[ec]:"NEUTRAL_TONE_MAPPING",[Ql]:"CUSTOM_TONE_MAPPING"};function Vm(s,t,e,i,n,r){let a=new ze(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ie;h.setAttribute("position",new Lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Lt([0,2,0,0,2,0],2));let f=new za({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new we(h,f),d=new Ls(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,_=null,b=[],y=!1,E=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let M=0;M<b.length;M++){let w=b[M];w.setSize&&w.setSize(S,x)}},this.setEffects=function(S){b=S,y=b.length>0&&b[0].isRenderPass===!0;let x=a.width,M=a.height;b.length>0&&o===null&&(o=new ze(x,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new ze(x,M,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&b.some(T=>T.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Bi(x,M),r===!0&&(c.format=sn,c.type=ss)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let T=0;T<b.length;T++){let P=b[T];P.setSize&&P.setSize(x,M),w&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===Ai&&b.length===0)return!1;if(_=x,x!==null){let M=x.width,w=x.height;(a.width!==M||a.height!==w)&&this.setSize(M,w)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ai,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),M=(x-E)/1e3;E=x;let w=a,T=o;for(let P=0;P<b.length;P++){let D=b[P];D.enabled!==!1&&(D.render(S,T,w,M),D.needsSwap!==!1&&(w=T,T=T===o?l:o))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},ee.getTransfer(p)===ce&&(f.defines.SRGB_TRANSFER="");let P=Gm[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(_),S.render(u,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var ju=new ei,Qu=new Bi(1,1),td=new cr(1),ed=new nr,id=new La,nd=new lr,Iu=[],Lu=[],Du=new Float32Array(16),Nu=new Float32Array(9),Uu=new Float32Array(4);function ks(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Iu[n];if(r===void 0&&(r=new Float32Array(n),Iu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Vo(s,t){let e=Lu[t];e===void 0&&(e=new Int32Array(t),Lu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Wm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function Xm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function Ym(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function $m(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Uu.set(i),s.uniformMatrix2fv(this.addr,!1,Uu),Ue(e,i)}}function Km(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Nu.set(i),s.uniformMatrix3fv(this.addr,!1,Nu),Ue(e,i)}}function Zm(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Du.set(i),s.uniformMatrix4fv(this.addr,!1,Du),Ue(e,i)}}function Jm(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function Qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function eg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function Wo(s){return s.version===0&&(s.compareFunction=fc,s.needsUpdate=!0),s}function rg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Wo(Qu):r=ju,e.setTexture2D(t||r,n)}function ag(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||id,n)}function og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Wo(td):r=nd,e.setTextureCube(t||r,n)}function lg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ed,n)}function cg(s){switch(s){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return $m;case 35675:return Km;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return jm;case 35668:case 35672:return Qm;case 35669:case 35673:return tg;case 5125:return eg;case 36294:return ig;case 36295:return ng;case 36296:return sg;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(s,t){s.uniform1fv(this.addr,t)}function ug(s,t){let e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function dg(s,t){let e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function fg(s,t){let e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function pg(s,t){let e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function mg(s,t){let e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function gg(s,t){let e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xg(s,t){s.uniform1iv(this.addr,t)}function vg(s,t){s.uniform2iv(this.addr,t)}function _g(s,t){s.uniform3iv(this.addr,t)}function yg(s,t){s.uniform4iv(this.addr,t)}function Mg(s,t){s.uniform1uiv(this.addr,t)}function bg(s,t){s.uniform2uiv(this.addr,t)}function Sg(s,t){s.uniform3uiv(this.addr,t)}function wg(s,t){s.uniform4uiv(this.addr,t)}function Tg(s,t,e){let i=this.cache,n=t.length,r=Vo(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Wo(Qu):a=ju;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(s,t,e){let i=this.cache,n=t.length,r=Vo(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||id,r[a])}function Ag(s,t,e){let i=this.cache,n=t.length,r=Vo(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Wo(td):a=nd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Rg(s,t,e){let i=this.cache,n=t.length,r=Vo(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ed,r[a])}function Cg(s){switch(s){case 5126:return hg;case 35664:return ug;case 35665:return dg;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return xg;case 35667:case 35671:return vg;case 35668:case 35672:return _g;case 35669:case 35673:return yg;case 5125:return Mg;case 36294:return bg;case 36295:return Sg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Ag;case 36289:case 36303:case 36311:case 36292:return Rg}}var wc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}},Tc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cg(e.type)}},Ec=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Mc=/(\w+)(\])?(\[|\.)?/g;function Fu(s,t){s.seq.push(t),s.map[t.id]=t}function Pg(s,t,e){let i=s.name,n=i.length;for(Mc.lastIndex=0;;){let r=Mc.exec(i),a=Mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Fu(e,c===void 0?new wc(o,s,t):new Tc(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Ec(o),Fu(e,f)),e=f}}}var Os=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Pg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function zu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ig=37297,Lg=0;function Dg(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ou=new kt;function Ng(s){ee._getMatrix(Ou,ee.workingColorSpace,s);let t=`mat3( ${Ou.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case tr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Bu(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Dg(s.getShaderSource(t),o)}else return r}function Ug(s,t){let e=Ng(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fg={[Kl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[jl]:"ACESFilmic",[tc]:"AgX",[ec]:"Neutral",[Ql]:"Custom"};function zg(s,t){let e=Fg[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oo=new I;function Og(){ee.getLuminanceCoefficients(Oo);let s=Oo.x.toFixed(4),t=Oo.y.toFixed(4),e=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function kg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Hg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Cr(s){return s!==""}function ku(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(s){return s.replace(Gg,Vg)}function Vg(s,t){let e=Kt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ac(e)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gu(s){return s.replace(Wg,qg)}function qg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Vu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Xg={[xr]:"SHADOWMAP_TYPE_PCF",[Ns]:"SHADOWMAP_TYPE_VSM"};function Yg(s){return Xg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[zn]:"ENVMAP_MODE_REFRACTION"};function Kg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zg={[$l]:"ENVMAP_BLENDING_MULTIPLY",[ou]:"ENVMAP_BLENDING_MIX",[lu]:"ENVMAP_BLENDING_ADD"};function Jg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Zg[s.combine]||"ENVMAP_BLENDING_NONE"}function jg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Yg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(e),f=Jg(e),u=Bg(e),d=kg(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cr).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Cr).join(`
`),m.length>0&&(m+=`
`)):(v=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),m=[Vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Kt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Ac(a),a=ku(a,e),a=Hu(a,e),o=Ac(o),o=ku(o,e),o=Hu(o,e),a=Gu(a),o=Gu(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===rn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,b=g+m+o,y=zu(n,n.VERTEX_SHADER,_),E=zu(n,n.FRAGMENT_SHADER,b);n.attachShader(p,y),n.attachShader(p,E),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(T){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(p)||"",D=n.getShaderInfoLog(y)||"",N=n.getShaderInfoLog(E)||"",U=P.trim(),O=D.trim(),V=N.trim(),B=!0,$=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,E);else{let q=Bu(n,y,"vertex"),j=Bu(n,E,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+q+`
`+j)}else U!==""?zt("WebGLProgram: Program Info Log:",U):(O===""||V==="")&&($=!1);$&&(T.diagnostics={runnable:B,programLog:U,vertexShader:{log:O,prefix:v},fragmentShader:{log:V,prefix:m}})}n.deleteShader(y),n.deleteShader(E),x=new Os(n,p),M=Hg(n,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(p,Ig)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var Qg=0,Rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Cc(t),e.set(t,i)),i}},Cc=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function tx(s){return s===On||s===Tr||s===Er}function ex(s,t,e,i,n,r){let a=new sr,o=new Rc,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,w,T,P,D){let N=T.fog,U=P.geometry,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?T.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||O,V),$=u[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&zt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,st=j!==void 0?j.length:0,ot=0;U.morphAttributes.position!==void 0&&(ot=1),U.morphAttributes.normal!==void 0&&(ot=2),U.morphAttributes.color!==void 0&&(ot=3);let Pt,Y,lt,Mt;if($){let vt=on[$];Pt=vt.vertexShader,Y=vt.fragmentShader}else{Pt=x.vertexShader,Y=x.fragmentShader;let vt=o.getVertexShaderStage(x),Yt=o.getFragmentShaderStage(x);o.update(x,vt,Yt),lt=vt.id,Mt=Yt.id}let Et=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Dt=P.isInstancedMesh===!0,fe=P.isBatchedMesh===!0,Ct=!!x.map,ae=!!x.matcap,ue=!!B,Qt=ue&&B.isPMREMTexture===!0,Be=!!x.aoMap,Te=!!x.lightMap,vi=!!x.bumpMap&&x.wireframe===!1,Me=!!x.normalMap,Ii=!!x.displacementMap,ke=!!x.emissiveMap,di=!!x.metalnessMap,_i=!!x.roughnessMap,yi=x.anisotropy>0,z=x.clearcoat>0,Mi=x.diffuseRoughness>0,be=x.dispersion>0,Se=x.retroreflectivity>0,dt=x.iridescence>0,Le=x.sheen>0,Nt=x.transmission>0,Vt=yi&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,A=z&&!!x.clearcoatNormalMap,H=z&&!!x.clearcoatRoughnessMap,tt=Mi&&!!x.diffuseRoughnessMap,Q=dt&&!!x.iridescenceMap,ct=dt&&!!x.iridescenceThicknessMap,ft=Le&&!!x.sheenColorMap,Z=Le&&!!x.sheenRoughnessMap,J=!!x.specularMap,ut=!!x.specularColorMap,bt=!!x.specularIntensityMap,L=Nt&&!!x.transmissionMap,K=Nt&&!!x.thicknessMap,et=!!x.gradientMap,rt=!!x.alphaMap,gt=x.alphaTest>0,xt=!!x.alphaHash,Ut=!!x.extensions,it=Ai;x.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(it=s.toneMapping);let Xt=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,At={shaderID:$,shaderType:x.type,shaderName:x.name,vertexShader:Pt,fragmentShader:Y,defines:x.defines,customVertexShaderID:lt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:fe,batchingColor:fe&&P._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&P.instanceColor!==null,instancingMorph:Dt&&P.morphTexture!==null,outputColorSpace:Et===null?s.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ct,matcap:ae,envMap:ue,envMapMode:ue&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Xt.length-1:null,envMapSize:Qt?Xt[0].width:null,aoMap:Be,lightMap:Te,bumpMap:vi,normalMap:Me,displacementMap:Ii,emissiveMap:ke,normalMapObjectSpace:Me&&x.normalMapType===uu,normalMapTangentSpace:Me&&x.normalMapType===hc,packedNormalMap:Me&&x.normalMapType===hc&&tx(x.normalMap.format),metalnessMap:di,roughnessMap:_i,anisotropy:yi,anisotropyMap:Vt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:H,diffuseRoughness:Mi,diffuseRoughnessMap:tt,dispersion:be,retroreflection:Se,iridescence:dt,iridescenceMap:Q,iridescenceThicknessMap:ct,sheen:Le,sheenColorMap:ft,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ut,specularIntensityMap:bt,transmission:Nt,transmissionMap:L,thicknessMap:K,gradientMap:et,opaque:x.transparent===!1&&x.blending===Us&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:gt,alphaHash:xt,combine:x.combine,mapUv:Ct&&d(x.map.channel),aoMapUv:Be&&d(x.aoMap.channel),lightMapUv:Te&&d(x.lightMap.channel),bumpMapUv:vi&&d(x.bumpMap.channel),normalMapUv:Me&&d(x.normalMap.channel),displacementMapUv:Ii&&d(x.displacementMap.channel),emissiveMapUv:ke&&d(x.emissiveMap.channel),metalnessMapUv:di&&d(x.metalnessMap.channel),roughnessMapUv:_i&&d(x.roughnessMap.channel),anisotropyMapUv:Vt&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ft&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ut&&d(x.specularColorMap.channel),specularIntensityMapUv:bt&&d(x.specularIntensityMap.channel),transmissionMapUv:L&&d(x.transmissionMap.channel),thicknessMapUv:K&&d(x.thicknessMap.channel),alphaMapUv:rt&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Me||yi),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(Ct||rt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Me===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Ct&&x.map.isVideoTexture===!0&&ee.getTransfer(x.map.colorSpace)===ce,decodeVideoTextureEmissive:ke&&x.emissiveMap.isVideoTexture===!0&&ee.getTransfer(x.emissiveMap.colorSpace)===ce,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===Ve,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ut&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&x.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)M.push(w),M.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=u[x.type],w;if(M){let T=on[M];w=wu.clone(T.uniforms)}else w=x.uniforms;return w}function b(x,M){let w=h.get(M);return w!==void 0?++w.usedTimes:(w=new jg(s,M,x,n),c.push(w),h.set(M,w)),w}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:b,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:S}}function ix(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function nx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Wu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function qu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,p,v,m,g){let _=s[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},s[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=p,_.materialVariant=a(u),_.groupOrder=v,_.renderOrder=u.renderOrder,_.z=m,_.group=g),t++,_}function l(u,d,p,v,m,g,_){_.reversedDepth===!0&&(m=-m);let b=o(u,d,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(u,d,p,v,m,g){let _=o(u,d,p,v,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||nx),i.length>1&&i.sort(d||Wu),n.length>1&&n.sort(d||Wu)}function f(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:f,sort:h}}function sx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new qu,s.set(i,[a])):n>=r.length?(a=new qu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new ne};break;case"SpotLight":e={position:new I,direction:new I,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function ax(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ox=0;function lx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function cx(s){let t=new rx,e=ax(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new I,r=new he,a=new he;function o(c){let h=0,f=0,u=0,d=0,p=0,v=0,m=0,g=0,_=0,b=0,y=0,E=0,S=0,x=0,M=0,w=0;c.sort(lx);for(let P=0,D=c.length;P<D;P++){let N=c[P],U=N.color,O=N.intensity,V=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===On?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*O,f+=U.g*O,u+=U.b*O;else if(N.isSunLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=B;let st=q.getViewportCount();for(let ot=0;ot<st;ot++)i.sunShadowMatrix[v+ot]=q.getMatrix(ot),i.sunShadowCascade[v+ot]=q._cascadeData[ot];v+=st,p++}i.sun[d]=$,d++}else if(N.isDirectionalLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=B,i.directionalShadowMatrix[m]=N.shadow.matrix,E++}i.directional[m]=$,m++}else if(N.isSpotLight){let $=t.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(U).multiplyScalar(O),$.distance=V,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,i.spot[_]=$;let q=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,q.updateMatrices(N),N.castShadow&&w++),i.spotLightMatrix[_]=q.matrix,N.castShadow){let j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,i.spotShadow[_]=j,i.spotShadowMap[_]=B,x++}_++}else if(N.isRectAreaLight){let $=t.get(N);$.color.copy(U).multiplyScalar(O),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),i.rectArea[b]=$,b++}else if(N.isPointLight){let $=t.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){let q=N.shadow,j=e.get(N);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=B,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=$,g++}else if(N.isHemisphereLight){let $=t.get(N);$.skyColor.copy(N.color).multiplyScalar(O),$.groundColor.copy(N.groundColor).multiplyScalar(O),i.hemi[y]=$,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let T=i.hash;(T.sunLength!==d||T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==b||T.hemiLength!==y||T.numSunShadows!==p||T.numDirectionalShadows!==E||T.numPointShadows!==S||T.numSpotShadows!==x||T.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=_,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-w,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=w,T.sunLength=d,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=b,T.hemiLength=y,T.numSunShadows=p,T.numDirectionalShadows=E,T.numPointShadows=S,T.numSpotShadows=x,T.numSpotMaps=M,i.version=ox++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let y=c[_];if(y.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let E=i.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),u++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let E=i.rectArea[v];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Xu(s){let t=new cx(s),e=[],i=[],n=[];function r(f){h.camera=f,e.length=0,i.length=0,n.length=0}function a(f){f.isLightProbeGrid?n.push(f):e.push(f)}function o(f){i.push(f)}function l(){t.setup(e),n.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function hx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Xu(s),t.set(n,[o])):r>=a.length?(o=new Xu(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dx=`uniform sampler2D shadow_pass;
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
}`,fx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],px=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Yu=new he,Rr=new I,bc=new I;function mx(s,t,e){let i=new ts,n=new Rt,r=new Rt,a=new _e,o=new Oa,l=new Ba,c={},h=e.maxTextureSize,f={[Ei]:Ve,[Ve]:Ei,[ye]:ye},u=new Ge({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:ux,fragmentShader:dx}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new ie;p.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new we(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let g=this.type;this.render=function(S,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Wh&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let w=s.getRenderTarget(),T=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ns),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=S.length;U<O;U++){let V=S[U],B=V.shadow;if(B===void 0){zt("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let $=B.getFrameExtents();n.multiply($),r.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/$.x),n.x=r.x*$.x,B.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/$.y),n.y=r.y*$.y,B.mapSize.y=r.y));let q=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ns){if(V.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ze(n.x,n.y,{format:On,type:oi,minFilter:He,magFilter:He,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Bi(n.x,n.y,ai),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Ki,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve}else V.isPointLight?(B.map=new Pr(n.x),B.map.depthTexture=new cr(n.x,xi)):(B.map=new ze(n.x,n.y),B.map.depthTexture=new Bi(n.x,n.y,xi)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Ki,this.type===xr?(B.map.depthTexture.compareFunction=q?dc:uc,B.map.depthTexture.minFilter=He,B.map.depthTexture.magFilter=He):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ve,B.map.depthTexture.magFilter=ve);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let j=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ot=0;ot<j;ot++){let Pt=B.getCamera(ot);if(V.isPointLight){let Y=B.camera,lt=B.matrix,Mt=V.distance||Y.far;Mt!==Y.far&&(Y.far=Mt,Y.updateProjectionMatrix()),Rr.setFromMatrixPosition(V.matrixWorld),Y.position.copy(Rr),bc.copy(Y.position),bc.add(fx[ot]),Y.up.copy(px[ot]),Y.lookAt(bc),Y.updateMatrixWorld(),lt.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Yu.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Yu,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,ot),s.clear();else{ot===0&&(s.setRenderTarget(B.map),s.clear());let Y=B.getViewport(ot);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),D.viewport(a)}i=B.getFrustum(ot),y(x,M,Pt,V,st,this.type)}B.isPointLightShadow!==!0&&this.type===Ns&&_(B,M),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,T,P)};function _(S,x){let M=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new ze(n.x,n.y,{format:On,type:oi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(x,null,M,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(x,null,M,d,v,null)}function b(S,x,M,w){let T=null,P=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)T=P;else if(T=M.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=T.uuid,N=x.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let O=U[N];O===void 0&&(O=T.clone(),U[N]=O,x.addEventListener("dispose",E)),T=O}if(T.visible=x.visible,T.wireframe=x.wireframe,w===Ns?T.side=x.shadowSide!==null?x.shadowSide:x.side:T.side=x.shadowSide!==null?x.shadowSide:f[x.side],T.alphaMap=x.alphaMap,T.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,T.map=x.map,T.clipShadows=x.clipShadows,T.clippingPlanes=x.clippingPlanes,T.clipIntersection=x.clipIntersection,T.displacementMap=x.displacementMap,T.displacementScale=x.displacementScale,T.displacementBias=x.displacementBias,T.wireframeLinewidth=x.wireframeLinewidth,T.linewidth=x.linewidth,M.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let D=s.properties.get(T);D.light=M}return T}function y(S,x,M,w,T,P){if(S.visible===!1)return;if(S.layers.test(T)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===Ns)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let U=t.update(S),O=S.material;if(Array.isArray(O)){let V=U.groups;for(let B=0,$=V.length;B<$;B++){let q=V[B],j=O[q.materialIndex];if(j&&j.visible){let st=b(S,j,w,P);S.onBeforeShadow(s,S,x,M,U,st,q),s.renderBufferDirect(M,null,U,st,S,q),S.onAfterShadow(s,S,x,M,U,st,q)}}}else if(O.visible){let V=b(S,O,w,P);S.onBeforeShadow(s,S,x,M,U,V,null),s.renderBufferDirect(M,null,U,V,S,null),S.onAfterShadow(s,S,x,M,U,V,null)}}let N=S.children;for(let U=0,O=N.length;U<O;U++)y(N[U],x,M,w,T,P)}function E(S){S.target.removeEventListener("dispose",E);for(let M in c){let w=c[M],T=S.target.uuid;T in w&&(w[T].dispose(),delete w[T])}}}function gx(s,t){function e(){let L=!1,K=new _e,et=null,rt=new _e(0,0,0,0);return{setMask:function(gt){et!==gt&&!L&&(s.colorMask(gt,gt,gt,gt),et=gt)},setLocked:function(gt){L=gt},setClear:function(gt,xt,Ut,it,Xt){Xt===!0&&(gt*=it,xt*=it,Ut*=it),K.set(gt,xt,Ut,it),rt.equals(K)===!1&&(s.clearColor(gt,xt,Ut,it),rt.copy(K))},reset:function(){L=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,et=null,rt=null,gt=null;return{setReversed:function(xt){if(K!==xt){let Ut=t.get("EXT_clip_control");xt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),K=xt;let it=gt;gt=null,this.setClear(it)}},getReversed:function(){return K},setTest:function(xt){xt?ht(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(xt){et!==xt&&!L&&(s.depthMask(xt),et=xt)},setFunc:function(xt){if(K&&(xt=bu[xt]),rt!==xt){switch(xt){case _a:s.depthFunc(s.NEVER);break;case ya:s.depthFunc(s.ALWAYS);break;case Ma:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case wa:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=xt}},setLocked:function(xt){L=xt},setClear:function(xt){gt!==xt&&(gt=xt,K&&(xt=1-xt),s.clearDepth(xt))},reset:function(){L=!1,et=null,rt=null,gt=null,K=!1}}}function n(){let L=!1,K=null,et=null,rt=null,gt=null,xt=null,Ut=null,it=null,Xt=null;return{setTest:function(At){L||(At?ht(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(At){K!==At&&!L&&(s.stencilMask(At),K=At)},setFunc:function(At,vt,Yt){(et!==At||rt!==vt||gt!==Yt)&&(s.stencilFunc(At,vt,Yt),et=At,rt=vt,gt=Yt)},setOp:function(At,vt,Yt){(xt!==At||Ut!==vt||it!==Yt)&&(s.stencilOp(At,vt,Yt),xt=At,Ut=vt,it=Yt)},setLocked:function(At){L=At},setClear:function(At){Xt!==At&&(s.clearStencil(At),Xt=At)},reset:function(){L=!1,K=null,et=null,rt=null,gt=null,xt=null,Ut=null,it=null,Xt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,E=null,S=null,x=null,M=new ne(0,0,0),w=0,T=!1,P=null,D=null,N=null,U=null,O=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,$=0,q=s.getParameter(s.VERSION);q.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=$>=1):q.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=$>=2);let j=null,st={},ot=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),Y=new _e().fromArray(ot),lt=new _e().fromArray(Pt);function Mt(L,K,et,rt){let gt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(L,xt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<et;Ut++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(K+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return xt}let Et={};Et[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Et[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Et[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ht(s.DEPTH_TEST),a.setFunc(Es),Me(!1),Ii(Vl),ht(s.CULL_FACE),Te(ns);function ht(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Dt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function fe(L,K){return L===s.FRAMEBUFFER?u[s.DRAW_FRAMEBUFFER]===K&&u[s.READ_FRAMEBUFFER]===K?!1:(s.bindFramebuffer(s.FRAMEBUFFER,K),u[s.DRAW_FRAMEBUFFER]=K,u[s.READ_FRAMEBUFFER]=K,!0):u[L]===K?!1:(s.bindFramebuffer(L,K),u[L]=K,!0)}function Ct(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),u[L]||null}function ae(L,K){let et=p,rt=!1;if(L){et=d.get(K),et===void 0&&(et=[],d.set(K,et));let gt=L.textures;if(et.length!==gt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Ut=gt.length;xt<Ut;xt++)et[xt]=s.COLOR_ATTACHMENT0+xt;et.length=gt.length,rt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,rt=!0);rt&&s.drawBuffers(et)}function ue(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let Qt={[Mn]:s.FUNC_ADD,[qh]:s.FUNC_SUBTRACT,[Xh]:s.FUNC_REVERSE_SUBTRACT};Qt[Yh]=s.MIN,Qt[$h]=s.MAX;let Be={[Kh]:s.ZERO,[vr]:s.ONE,[Zh]:s.SRC_COLOR,[Yl]:s.SRC_ALPHA,[iu]:s.SRC_ALPHA_SATURATE,[tu]:s.DST_COLOR,[jh]:s.DST_ALPHA,[Jh]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[eu]:s.ONE_MINUS_DST_COLOR,[Qh]:s.ONE_MINUS_DST_ALPHA,[nu]:s.CONSTANT_COLOR,[su]:s.ONE_MINUS_CONSTANT_COLOR,[ru]:s.CONSTANT_ALPHA,[au]:s.ONE_MINUS_CONSTANT_ALPHA};function Te(L,K,et,rt,gt,xt,Ut,it,Xt,At){if(L===ns){m===!0&&(Dt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),L!==Ja){if(L!==g||At!==T){if((_!==Mn||E!==Mn)&&(s.blendEquation(s.FUNC_ADD),_=Mn,E=Mn),At)switch(L){case Us:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFunc(s.ONE,s.ONE);break;case ql:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Xl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",L);break}else switch(L){case Us:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wl:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ql:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xl:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",L);break}b=null,y=null,S=null,x=null,M.set(0,0,0),w=0,g=L,T=At}return}gt=gt||K,xt=xt||et,Ut=Ut||rt,(K!==_||gt!==E)&&(s.blendEquationSeparate(Qt[K],Qt[gt]),_=K,E=gt),(et!==b||rt!==y||xt!==S||Ut!==x)&&(s.blendFuncSeparate(Be[et],Be[rt],Be[xt],Be[Ut]),b=et,y=rt,S=xt,x=Ut),(it.equals(M)===!1||Xt!==w)&&(s.blendColor(it.r,it.g,it.b,Xt),M.copy(it),w=Xt),g=L,T=!1}function vi(L,K){L.side===ye?Dt(s.CULL_FACE):ht(s.CULL_FACE);let et=L.side===Ve;K&&(et=!et),Me(et),L.blending===Us&&L.transparent===!1?Te(ns):Te(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),di(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Me(L){P!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),P=L)}function Ii(L){L!==Gh?(ht(s.CULL_FACE),L!==D&&(L===Vl?s.cullFace(s.BACK):L===Vh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),D=L}function ke(L){L!==N&&(B&&s.lineWidth(L),N=L)}function di(L,K,et){L?(ht(s.POLYGON_OFFSET_FILL),(U!==K||O!==et)&&(U=K,O=et,a.getReversed()&&(K=-K,et=-et),s.polygonOffset(K,et))):Dt(s.POLYGON_OFFSET_FILL)}function _i(L){L?ht(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function yi(L){L===void 0&&(L=s.TEXTURE0+V-1),j!==L&&(s.activeTexture(L),j=L)}function z(L,K,et){et===void 0&&(j===null?et=s.TEXTURE0+V-1:et=j);let rt=st[et];rt===void 0&&(rt={type:void 0,texture:void 0},st[et]=rt),(rt.type!==L||rt.texture!==K)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(L,K||Et[L]),rt.type=L,rt.texture=K)}function Mi(){let L=st[j];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function be(){try{s.compressedTexImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Se(){try{s.compressedTexImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function dt(){try{s.texSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Le(){try{s.texSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Nt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Vt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function A(){try{s.texStorage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function H(){try{s.texImage2D(...arguments)}catch(L){Ft("WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){Ft("WebGLState:",L)}}function Q(L){return f[L]!==void 0?f[L]:s.getParameter(L)}function ct(L,K){f[L]!==K&&(s.pixelStorei(L,K),f[L]=K)}function ft(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function Z(L){lt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),lt.copy(L))}function J(L,K){let et=c.get(K);et===void 0&&(et=new WeakMap,c.set(K,et));let rt=et.get(L);rt===void 0&&(rt=s.getUniformBlockIndex(K,L.name),s.uniformBlockBinding(K,rt,rt),et.set(L,rt))}function ut(L,K,et){let gt=c.get(K).get(L);l[gt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,gt,et),l[gt]=et)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},f={},j=null,st={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,_=null,b=null,y=null,E=null,S=null,x=null,M=new ne(0,0,0),w=0,T=!1,P=null,D=null,N=null,U=null,O=null,Y.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ht,disable:Dt,bindFramebuffer:fe,getBoundFramebuffer:Ct,drawBuffers:ae,useProgram:ue,setBlending:Te,setMaterial:vi,setFlipSided:Me,setCullFace:Ii,setLineWidth:ke,setPolygonOffset:di,setScissorTest:_i,activeTexture:yi,bindTexture:z,unbindTexture:Mi,compressedTexImage2D:be,compressedTexImage3D:Se,texImage2D:H,texImage3D:tt,pixelStorei:ct,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:ut,texStorage2D:C,texStorage3D:A,texSubImage2D:dt,texSubImage3D:Le,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Vt,scissor:ft,viewport:Z,reset:bt}}function xx(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,A){return m?new OffscreenCanvas(C,A):ir("canvas")}function _(C,A,H){let tt=1,Q=Vt(C);if((Q.width>H||Q.height>H)&&(tt=H/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ct=Math.floor(tt*Q.width),ft=Math.floor(tt*Q.height);u===void 0&&(u=g(ct,ft));let Z=A?g(ct,ft):u;return Z.width=ct,Z.height=ft,Z.getContext("2d").drawImage(C,0,0,ct,ft),zt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ct+"x"+ft+")."),Z}else return"data"in C&&zt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function b(C){return C.type===ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function y(C){s.generateMipmap(C)}function E(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(C,A,H,tt,Q,ct=!1){if(C!==null){if(s[C]!==void 0)return s[C];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ft;tt&&(ft=t.get("EXT_texture_norm16"),ft||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=A;if(A===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&ft&&(Z=ft.R16_EXT),H===s.SHORT&&ft&&(Z=ft.R16_SNORM_EXT)),A===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),A===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&ft&&(Z=ft.RG16_EXT),H===s.SHORT&&ft&&(Z=ft.RG16_SNORM_EXT)),A===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),A===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),A===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),A===s.RGB&&(H===s.UNSIGNED_SHORT&&ft&&(Z=ft.RGB16_EXT),H===s.SHORT&&ft&&(Z=ft.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),A===s.RGBA){let J=ct?tr:ee.getTransfer(Q);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ce?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ft&&(Z=ft.RGBA16_EXT),H===s.SHORT&&ft&&(Z=ft.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,A){let H;return C?A===null||A===xi||A===ss?H=s.DEPTH24_STENCIL8:A===ai?H=s.DEPTH32F_STENCIL8:A===zs&&(H=s.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===xi||A===ss?H=s.DEPTH_COMPONENT24:A===ai?H=s.DEPTH_COMPONENT32F:A===zs&&(H=s.DEPTH_COMPONENT16),H}function M(C,A){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==ve&&C.minFilter!==He?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function w(C){let A=new WeakRef(C);i.get(C).__ref=A,p.add(A),v.register(C,A,A)}function T(C){let A=i.get(C).__ref;A!==void 0&&(p.delete(A),v.unregister(A))}function P(C){N(C.target)}function D(C){U(C.target)}function N(C){C.removeEventListener("dispose",P),T(C),V(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function U(C){C.removeEventListener("dispose",D),T(C),$(C)}function O(){for(let C of p){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):N(A))}p.clear(),f.clear()}function V(C){let A=i.get(C);if(A.__webglInit===void 0)return;let H=C.source,tt=d.get(H);if(tt){let Q=tt[A.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(tt).length===0&&d.delete(H)}i.remove(C)}function B(C){let A=i.get(C);s.deleteTexture(A.__webglTexture);let H=C.source,tt=d.get(H);delete tt[A.__cacheKey],a.memory.textures--}function $(C){let A=i.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&N(H),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(A.__webglFramebuffer[Q]))for(let ct=0;ct<A.__webglFramebuffer[Q].length;ct++)s.deleteFramebuffer(A.__webglFramebuffer[Q][ct]);else s.deleteFramebuffer(A.__webglFramebuffer[Q]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[Q])}else{if(Array.isArray(A.__webglFramebuffer))for(let Q=0;Q<A.__webglFramebuffer.length;Q++)s.deleteFramebuffer(A.__webglFramebuffer[Q]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Q=0;Q<A.__webglColorRenderbuffer.length;Q++)A.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[Q]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let tt=C.textures;for(let Q=0,ct=tt.length;Q<ct;Q++){let ft=i.get(tt[Q]);ft.__webglTexture&&(s.deleteTexture(ft.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(C)}let q=0;function j(){q=0}function st(){return q}function ot(C){q=C}function Pt(){let C=q;return C>=n.maxTextures&&zt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,C}function Y(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function lt(C,A){let H=i.get(C);if(C.isVideoTexture&&Le(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let tt=C.image;if(tt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(H,C,A);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+A)}function Mt(C,A){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,A);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+A)}function Et(C,A){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Te(H,C,A);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+A)}function ht(C,A){let H=i.get(C);if(C.version>0&&H.__version!==C.version){vi(H,C,A);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+A)}let Dt={[Ea]:s.REPEAT,[Yi]:s.CLAMP_TO_EDGE,[Aa]:s.MIRRORED_REPEAT},fe={[ve]:s.NEAREST,[ja]:s.NEAREST_MIPMAP_NEAREST,[nc]:s.NEAREST_MIPMAP_LINEAR,[He]:s.LINEAR,[cu]:s.LINEAR_MIPMAP_NEAREST,[nn]:s.LINEAR_MIPMAP_LINEAR},Ct={[fu]:s.NEVER,[fc]:s.ALWAYS,[pu]:s.LESS,[uc]:s.LEQUAL,[mu]:s.EQUAL,[dc]:s.GEQUAL,[gu]:s.GREATER,[xu]:s.NOTEQUAL};function ae(C,A){let H=A.magFilter,tt=A.minFilter;if(A.type===ai&&A.format!==Ki&&A.format!==sn&&t.has("OES_texture_float_linear")===!1&&((H!==ve||tt!==ve&&tt!==ja)&&$i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=ve,tt=tt!==ve&&tt!==He&&A.mipmaps.length>0?ja:ve),s.texParameteri(C,s.TEXTURE_WRAP_S,Dt[A.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Dt[A.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Dt[A.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,fe[H]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,fe[tt]),A.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ct[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ve||A.minFilter!==nc&&A.minFilter!==nn||A.type===ai&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,n.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ue(C,A){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",P),w(A));let tt=A.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let ct=Y(A);if(ct!==C.__cacheKey){Q[ct]===void 0&&(Q[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),Q[ct].usedTimes++;let ft=Q[C.__cacheKey];ft!==void 0&&(Q[C.__cacheKey].usedTimes--,ft.usedTimes===0&&B(A)),C.__cacheKey=ct,C.__webglTexture=Q[ct].texture}return H}function Qt(C,A,H){return Math.floor(Math.floor(C/H)/A)}function Be(C,A,H,tt){let ct=C.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,A.width,A.height,H,tt,A.data);else{ct.sort((bt,L)=>bt.start-L.start);let ft=0;for(let bt=1;bt<ct.length;bt++){let L=ct[ft],K=ct[bt],et=L.start+L.count,rt=Qt(K.start,A.width,4),gt=Qt(L.start,A.width,4);K.start<=et+1&&rt===gt&&Qt(K.start+K.count-1,A.width,4)===rt?L.count=Math.max(L.count,K.start+K.count-L.start):(++ft,ct[ft]=K)}ct.length=ft+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ut=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,A.width);for(let bt=0,L=ct.length;bt<L;bt++){let K=ct[bt],et=Math.floor(K.start/4),rt=Math.ceil(K.count/4),gt=et%A.width,xt=Math.floor(et/A.width),Ut=rt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt),e.texSubImage2D(s.TEXTURE_2D,0,gt,xt,Ut,it,H,tt,A.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ut)}}function Te(C,A,H){let tt=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(tt=s.TEXTURE_3D);let Q=ue(C,A),ct=A.source;e.bindTexture(tt,C.__webglTexture,s.TEXTURE0+H);let ft=i.get(ct);if(ct.version!==ft.__version||Q===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let it=ee.getPrimaries(ee.workingColorSpace),Xt=A.colorSpace===Sn?null:ee.getPrimaries(A.colorSpace),At=A.colorSpace===Sn||it===Xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment);let J=_(A.image,!1,n.maxTextureSize);J=Nt(A,J);let ut=r.convert(A.format,A.colorSpace),bt=r.convert(A.type),L=S(A.internalFormat,ut,bt,A.normalized,A.colorSpace,A.isVideoTexture);ae(tt,A);let K,et=A.mipmaps,rt=A.isVideoTexture!==!0,gt=ft.__version===void 0||Q===!0,xt=ct.dataReady,Ut=M(A,J);if(A.isDepthTexture)L=x(A.format===sn,A.type),gt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ut,bt,null));else if(A.isDataTexture)if(et.length>0){rt&&gt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,et[0].width,et[0].height);for(let it=0,Xt=et.length;it<Xt;it++)K=et[it],rt?xt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ut,bt,K.data):e.texImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,ut,bt,K.data);A.generateMipmaps=!1}else rt?(gt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,J.width,J.height),xt&&Be(A,J,ut,bt)):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ut,bt,J.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){rt&&gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,L,et[0].width,et[0].height,J.depth);for(let it=0,Xt=et.length;it<Xt;it++)if(K=et[it],A.format!==ki)if(ut!==null)if(rt){if(xt)if(A.layerUpdates.size>0){let At=yc(K.width,K.height,A.format,A.type);for(let vt of A.layerUpdates){let Yt=K.data.subarray(vt*At/K.data.BYTES_PER_ELEMENT,(vt+1)*At/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,vt,K.width,K.height,1,ut,Yt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,J.depth,ut,K.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,K.width,K.height,J.depth,0,K.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?xt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,K.width,K.height,J.depth,ut,bt,K.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,K.width,K.height,J.depth,0,ut,bt,K.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{rt&&gt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,et[0].width,et[0].height);for(let it=0,Xt=et.length;it<Xt;it++)K=et[it],A.format!==ki?ut!==null?rt?xt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ut,K.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,K.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?xt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,K.width,K.height,ut,bt,K.data):e.texImage2D(s.TEXTURE_2D,it,L,K.width,K.height,0,ut,bt,K.data)}else if(A.isDataArrayTexture)if(rt){if(gt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,L,J.width,J.height,J.depth),xt)if(A.layerUpdates.size>0){let it=yc(J.width,J.height,A.format,A.type);for(let Xt of A.layerUpdates){let At=J.data.subarray(Xt*it/J.data.BYTES_PER_ELEMENT,(Xt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Xt,J.width,J.height,1,ut,bt,At)}A.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ut,bt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ut,bt,J.data);else if(A.isData3DTexture)rt?(gt&&e.texStorage3D(s.TEXTURE_3D,Ut,L,J.width,J.height,J.depth),xt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ut,bt,J.data)):e.texImage3D(s.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ut,bt,J.data);else if(A.isFramebufferTexture){if(gt)if(rt)e.texStorage2D(s.TEXTURE_2D,Ut,L,J.width,J.height);else{let it=J.width,Xt=J.height;for(let At=0;At<Ut;At++)e.texImage2D(s.TEXTURE_2D,At,L,it,Xt,0,ut,bt,null),it>>=1,Xt>>=1}}else if(A.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),f.add(A),it.onpaint=Yt=>{let Ce=Yt.changedElements;for(let Li of f)Ce.includes(Li.image)&&(Li.needsUpdate=!0)},it.requestPaint();return}let Xt;try{Xt=it.getElementImageDefaultSize(J)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;it.requestPaint();return}let At=Math.ceil(Xt.width),vt=Math.ceil(Xt.height);if(At===0||vt===0)return;(gt||C.__width!==At||C.__height!==vt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,At,vt,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=At,C.__height=vt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:At,height:vt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&gt){let it=Vt(et[0]);e.texStorage2D(s.TEXTURE_2D,Ut,L,it.width,it.height)}for(let it=0,Xt=et.length;it<Xt;it++)K=et[it],rt?xt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ut,bt,K):e.texImage2D(s.TEXTURE_2D,it,L,ut,bt,K);A.generateMipmaps=!1}else if(rt){if(gt){let it=Vt(J);e.texStorage2D(s.TEXTURE_2D,Ut,L,it.width,it.height)}xt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,bt,J)}else e.texImage2D(s.TEXTURE_2D,0,L,ut,bt,J);b(A)&&A.mipmapsAutoUpdate===!0&&y(tt),ft.__version=ct.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function vi(C,A,H){if(A.image.length!==6)return;let tt=ue(C,A),Q=A.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let ct=i.get(Q);if(Q.version!==ct.__version||tt===!0){e.activeTexture(s.TEXTURE0+H);let ft=ee.getPrimaries(ee.workingColorSpace),Z=A.colorSpace===Sn?null:ee.getPrimaries(A.colorSpace),J=A.colorSpace===Sn||ft===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ut=A.isCompressedTexture||A.image[0].isCompressedTexture,bt=A.image[0]&&A.image[0].isDataTexture,L=[];for(let vt=0;vt<6;vt++)!ut&&!bt?L[vt]=_(A.image[vt],!0,n.maxCubemapSize):L[vt]=bt?A.image[vt].image:A.image[vt],L[vt]=Nt(A,L[vt]);let K=L[0],et=r.convert(A.format,A.colorSpace),rt=r.convert(A.type),gt=S(A.internalFormat,et,rt,A.normalized,A.colorSpace),xt=A.isVideoTexture!==!0,Ut=ct.__version===void 0||tt===!0,it=Q.dataReady,Xt=M(A,K);ae(s.TEXTURE_CUBE_MAP,A);let At;if(A.isDepthTexture){if(gt=x(A.format===sn,A.type),Ut)if(xt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,gt,K.width,K.height);else for(let vt=0;vt<6;vt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,K.width,K.height,0,et,rt,null)}else if(ut){xt&&Ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,gt,K.width,K.height);for(let vt=0;vt<6;vt++){At=L[vt].mipmaps;for(let Yt=0;Yt<At.length;Yt++){let Ce=At[Yt];A.format!==ki?et!==null?xt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,et,Ce.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ce.width,Ce.height,0,Ce.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,0,0,Ce.width,Ce.height,et,rt,Ce.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt,gt,Ce.width,Ce.height,0,et,rt,Ce.data)}}}else{if(At=A.mipmaps,xt&&Ut){At.length>0&&Xt++;let vt=Vt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Xt,gt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(bt){xt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,L[vt].width,L[vt].height,et,rt,L[vt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,L[vt].width,L[vt].height,0,et,rt,L[vt].data);for(let Yt=0;Yt<At.length;Yt++){let Li=At[Yt].image[vt].image;xt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,Li.width,Li.height,et,rt,Li.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,Li.width,Li.height,0,et,rt,Li.data)}}else{xt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,rt,L[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,gt,et,rt,L[vt]);for(let Yt=0;Yt<At.length;Yt++){let Ce=At[Yt];xt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,0,0,et,rt,Ce.image[vt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Yt+1,gt,et,rt,Ce.image[vt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ct.__version=Q.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Me(C,A,H,tt,Q,ct){let ft=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=S(H.internalFormat,ft,Z,H.normalized,H.colorSpace),ut=i.get(A),bt=i.get(H);if(bt.__renderTarget=A,!ut.__hasExternalTextures){let L=Math.max(1,A.width>>ct),K=Math.max(1,A.height>>ct);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,ct,J,L,K,A.depth,0,ft,Z,null):e.texImage2D(Q,ct,J,L,K,0,ft,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),dt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,Q,bt.__webglTexture,0,Se(A)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,Q,bt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ii(C,A,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),A.depthBuffer){let tt=A.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,ct=x(A.stencilBuffer,Q),ft=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(A),ct,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(A),ct,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ct,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,C)}else{let tt=A.textures;for(let Q=0;Q<tt.length;Q++){let ct=tt[Q],ft=r.convert(ct.format,ct.colorSpace),Z=r.convert(ct.type),J=S(ct.internalFormat,ft,Z,ct.normalized,ct.colorSpace);dt(A)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Se(A),J,A.width,A.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Se(A),J,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,J,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ke(C,A,H){let tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(A.depthTexture);Q.__renderTarget=A;let ct=tt?A.depthTexture.image[0]:A.depthTexture.image;(!Q.__webglTexture||ct.width!==A.width||ct.height!==A.height)&&(ct.width=A.width,ct.height=A.height,A.depthTexture.needsUpdate=!0),tt?ht(A.depthTexture,0):lt(A.depthTexture,0);let ft=Q.__webglTexture,Z=Se(A),J=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ut=A.depthTexture.format===sn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ki)dt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,J,ft,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ut,J,ft,0);else if(A.depthTexture.format===sn)dt(A)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ut,J,ft,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ut,J,ft,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function di(C){let A=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),tt){let Q=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),A.__depthDisposeCallback=Q}A.__boundDepthTexture=tt}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let tt=0;tt<6;tt++)ke(A.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?ke(A.__webglFramebuffer[0],C,0):ke(A.__webglFramebuffer,C,0);else if(H){A.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[tt]),A.__webglDepthbuffer[tt]===void 0)A.__webglDepthbuffer[tt]=s.createRenderbuffer(),Ii(A.__webglDepthbuffer[tt],C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),Ii(A.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function _i(C,A,H){let tt=i.get(C);A!==void 0&&Me(tt.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&di(C)}function yi(C){let A=C.texture,H=i.get(C),tt=i.get(A);C.addEventListener("dispose",D),w(C);let Q=C.textures,ct=C.isWebGLCubeRenderTarget===!0,ft=Q.length>1;if(ft||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=A.version,a.memory.textures++),ct){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<A.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(A.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<A.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ft)for(let Z=0,J=Q.length;Z<J;Z++){let ut=i.get(Q[Z]);ut.__webglTexture===void 0&&(ut.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&dt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ut=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),L=S(J.internalFormat,ut,bt,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),K=Se(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,K,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Ii(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ae(s.TEXTURE_CUBE_MAP,A);for(let Z=0;Z<6;Z++)if(A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Me(H.__webglFramebuffer[Z][J],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Me(H.__webglFramebuffer[Z],C,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(A)?y(s.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(ft){for(let Z=0,J=Q.length;Z<J;Z++){let ut=Q[Z],bt=i.get(ut),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),ae(L,ut),Me(H.__webglFramebuffer,C,ut,s.COLOR_ATTACHMENT0+Z,L,0),b(ut)&&y(L)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),ae(Z,A),A.mipmaps.length>0)for(let J=0;J<A.mipmaps.length;J++)Me(H.__webglFramebuffer[J],C,A,s.COLOR_ATTACHMENT0,Z,J);else Me(H.__webglFramebuffer,C,A,s.COLOR_ATTACHMENT0,Z,0);b(A)?y(Z):A.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&di(C)}function z(C){let A=C.textures;for(let H=0,tt=A.length;H<tt;H++){let Q=A[H];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let ct=E(C),ft=i.get(Q).__webglTexture;e.bindTexture(ct,ft),y(ct),e.unbindTexture()}}}let Mi=[];function be(C){if(C.samples>0){if(dt(C)===!1){let A=C.textures,H=C.width,tt=C.height,Q=s.COLOR_BUFFER_BIT,ct=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=i.get(C),Z=A.length>1;if(Z)for(let ut=0;ut<A.length;ut++)e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ft.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglFramebuffer);for(let ut=0;ut<A.length;ut++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let bt=i.get(A[ut]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,H,tt,0,0,H,tt,Q,s.NEAREST),l===!0&&(Mi.length=0,Mi.push(s.COLOR_ATTACHMENT0+ut),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Mi.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Mi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ut=0;ut<A.length;ut++){e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.RENDERBUFFER,ft.__webglColorRenderbuffer[ut]);let bt=i.get(A[ut]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ft.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ut,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ft.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let A=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Se(C){return Math.min(n.maxSamples,C.samples)}function dt(C){let A=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Le(C){let A=a.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Nt(C,A){let H=C.colorSpace,tt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Jn&&H!==Sn&&(ee.getTransfer(H)===ce?(tt!==ki||Q!==ii)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",H)),A}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=j,this.getTextureUnits=st,this.setTextureUnits=ot,this.setTexture2D=lt,this.setTexture2DArray=Mt,this.setTexture3D=Et,this.setTextureCube=ht,this.rebindTextures=_i,this.setupRenderTarget=yi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=di,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=dt,this.dispose=O}function vx(s,t){function e(i,n=Sn){let r,a=ee.getTransfer(n);if(i===ii)return s.UNSIGNED_BYTE;if(i===to)return s.UNSIGNED_SHORT_4_4_4_4;if(i===eo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ac)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===oc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===sc)return s.BYTE;if(i===rc)return s.SHORT;if(i===zs)return s.UNSIGNED_SHORT;if(i===Qa)return s.INT;if(i===xi)return s.UNSIGNED_INT;if(i===ai)return s.FLOAT;if(i===oi)return s.HALF_FLOAT;if(i===lc)return s.ALPHA;if(i===cc)return s.RGB;if(i===ki)return s.RGBA;if(i===Ki)return s.DEPTH_COMPONENT;if(i===sn)return s.DEPTH_STENCIL;if(i===rs)return s.RED;if(i===io)return s.RED_INTEGER;if(i===On)return s.RG;if(i===no)return s.RG_INTEGER;if(i===so)return s.RGBA_INTEGER;if(i===Mr||i===br||i===Sr||i===wr)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===ho||i===uo||i===fo||i===po||i===Tr||i===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===ho)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fo)return r.COMPRESSED_R11_EAC;if(i===po)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Tr)return r.COMPRESSED_RG11_EAC;if(i===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===go||i===xo||i===vo||i===_o||i===yo||i===Mo||i===bo||i===So||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===go)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ro)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Co)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Po||i===Io||i===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Po)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===No||i===Er||i===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ss?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var _x=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yx=`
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

}`,Pc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ge({vertexShader:_x,fragmentShader:yx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new tn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ic=class extends Zi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Pc,g={},_=e.getContextAttributes(),b=null,y=null,E=[],S=[],x=new Rt,M=null,w=null,T=new Qe;T.viewport=new _e;let P=new Qe;P.viewport=new _e;let D=[T,P],N=new Za,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let lt=E[Y];return lt===void 0&&(lt=new Cs,E[Y]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(Y){let lt=E[Y];return lt===void 0&&(lt=new Cs,E[Y]=lt),lt.getGripSpace()},this.getHand=function(Y){let lt=E[Y];return lt===void 0&&(lt=new Cs,E[Y]=lt),lt.getHandSpace()};function V(Y){let lt=S.indexOf(Y.inputSource);if(lt===-1)return;let Mt=E[lt];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||a),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",$);for(let Y=0;Y<E.length;Y++){let lt=S[Y];lt!==null&&(S[Y]=null,E[Y].disconnect(lt))}U=null,O=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(b),d=null,u=null,f=null,n=null,y=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),w!==null){let Y=w.camera;Y.fov=w.fov,Y.zoom=w.zoom,Y.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(n,e)),f},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",B),n.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Et=null,ht=null;_.depth&&(ht=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=_.stencil?sn:Ki,Et=_.stencil?ss:xi);let Dt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Dt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ze(u.textureWidth,u.textureHeight,{format:ki,type:ii,depthTexture:new Bi(u.textureWidth,u.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ze(d.framebufferWidth,d.framebufferHeight,{format:ki,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Pt.setContext(n),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(Y){for(let lt=0;lt<Y.removed.length;lt++){let Mt=Y.removed[lt],Et=S.indexOf(Mt);Et>=0&&(S[Et]=null,E[Et].disconnect(Mt))}for(let lt=0;lt<Y.added.length;lt++){let Mt=Y.added[lt],Et=S.indexOf(Mt);if(Et===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=S.length){S.push(Mt),Et=Dt;break}else if(S[Dt]===null){S[Dt]=Mt,Et=Dt;break}if(Et===-1)break}let ht=E[Et];ht&&ht.connect(Mt)}}function q(Y,lt){lt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(lt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let lt=Y.near,Mt=Y.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),N.near=P.near=T.near=lt,N.far=P.far=T.far=Mt,(U!==N.near||O!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,O=N.far),N.layers.mask=Y.layers.mask|6,T.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let Et=Y.parent,ht=N.cameras;q(N,Et);for(let Dt=0;Dt<ht.length;Dt++)q(ht[Dt],Et);N.projectionMatrix.copy(T.projectionMatrix),N.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&Y.isPerspectiveCamera&&(w={camera:Y,fov:Y.fov,zoom:Y.zoom}),j(Y,N,Et)};function j(Y,lt,Mt){Mt===null?Y.matrix.copy(lt.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(lt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(lt.projectionMatrix),Y.projectionMatrixInverse.copy(lt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ca*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(Y){return g[Y]};let st=null;function ot(Y,lt){if(h=lt.getViewerPose(c||a),p=lt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Et=!1;Mt.length!==N.cameras.length&&(N.cameras.length=0,Et=!0);for(let Ct=0;Ct<Mt.length;Ct++){let ae=Mt[Ct],ue=null;if(d!==null)ue=d.getViewport(ae);else{let Be=f.getViewSubImage(u,ae);ue=Be.viewport,Ct===0&&(t.setRenderTargetTextures(y,Be.colorTexture,Be.depthStencilTexture),t.setRenderTarget(y))}let Qt=D[Ct];Qt===void 0&&(Qt=new Qe,Qt.layers.enable(Ct),Qt.viewport=new _e,D[Ct]=Qt),Qt.matrix.fromArray(ae.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ae.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(ue.x,ue.y,ue.width,ue.height),Ct===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Et===!0&&N.cameras.push(Qt)}let ht=n.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let Ct=f.getDepthInformation(Mt[0]);Ct&&Ct.isValid&&Ct.texture&&m.init(Ct,n.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let Ct=0;Ct<Mt.length;Ct++){let ae=Mt[Ct].camera;if(ae){let ue=g[ae];ue||(ue=new hr,g[ae]=ue);let Qt=f.getCameraImage(ae);ue.sourceTexture=Qt}}}}for(let Mt=0;Mt<E.length;Mt++){let Et=S[Mt],ht=E[Mt];Et!==null&&ht!==void 0&&ht.update(Et,lt,c||a)}st&&st(Y,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let Pt=new $u;Pt.setAnimationLoop(ot),this.setAnimationLoop=function(Y){st=Y},this.dispose=function(){}}},Mx=new he,sd=new kt;sd.set(-1,0,0,0,1,0,0,0,1);function bx(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,xc(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,_,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ve&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ve&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),b=_.envMap,y=_.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Mx.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Sx(s,t,e,i){let n={},r={};function a(_,b){let y=b.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,b){let y=n[_.id];y===void 0&&(p(_),y=l(_),n[_.id]=y,_.addEventListener("dispose",m));let E=b.program;i.updateUBOMapping(_,E);let S=t.render.frame;r[_.id]!==S&&(c(_),r[_.id]=S)}function l(_){let b=s.createBuffer(),y=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),b}function c(_){let b=n[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let S=0,x=y.length;S<x;S++){let M=y[S];if(Array.isArray(M))for(let w=0,T=M.length;w<T;w++)h(M[w],S,w,E);else h(M,S,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,b,y,E){if(u(_,b,y,E)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let w=0;w<x.length;w++){let T=x[w],P=v(T,!0);f(T,_.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,_.__data)}}function f(_,b,y){typeof _=="number"||typeof _=="boolean"?b[y]=_:_.isMatrix3?(b[y]=_.elements[0],b[y+1]=_.elements[1],b[y+2]=_.elements[2],b[y+3]=0,b[y+4]=_.elements[3],b[y+5]=_.elements[4],b[y+6]=_.elements[5],b[y+7]=0,b[y+8]=_.elements[6],b[y+9]=_.elements[7],b[y+10]=_.elements[8],b[y+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-y),y):_.toArray(b,y)}function u(_,b,y,E){let S=_.value,x=b+"_"+y;if(Array.isArray(S)){E[x]===void 0&&(E[x]=[]);let M=E[x],w=!1;for(let T=0;T<S.length;T++)d(S[T],M,T)===!0&&(w=!0);return w}return d(S,E,x)}function d(_,b,y){if(b[y]===void 0)return typeof _=="number"||typeof _=="boolean"?b[y]=_:ArrayBuffer.isView(_)?b[y]=_.slice():b[y]=_.clone(),!0;{let E=b[y];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,y=0,E=16;for(let x=0,M=b.length;x<M;x++){let w=Array.isArray(b[x])?b[x]:[b[x]];for(let T=0,P=w.length;T<P;T++){let D=w[T],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(b[x])||Array.isArray(D.value),O=y;for(let B=0,$=N.length;B<$;B++){let q=N[B],j=v(q,U),st=y%E,ot=st%j.boundary,Pt=st+ot;y+=ot,Pt!==0&&E-Pt<j.storage&&(y+=E-Pt),B===0&&(O=y),y+=j.storage}let V=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new V((y-O)/Float32Array.BYTES_PER_ELEMENT),D.__offset=O}}let S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function v(_,b){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(_){let b=_.target;b.removeEventListener("dispose",m),s.deleteBuffer(n[b.id]),delete n[b.id],delete r[b.id]}function g(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:g}}var wx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),an=null;function Tx(){return an===null&&(an=new Ln(wx,16,16,On,oi),an.name="DFG_LUT",an.minFilter=He,an.magFilter=He,an.wrapS=Yi,an.wrapT=Yi,an.generateMipmaps=!1,an.needsUpdate=!0),an}var Go=class{constructor(t={}){let{canvas:e=_u(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=ii}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=d,m=new Set([so,no,io]),g=new Set([ii,xi,zs,ss,to,eo]),_=new Uint32Array(4),b=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,x=[],M=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,P=!1,D=null,N=null,U=null,O=null;this._outputColorSpace=mi;let V=0,B=0,$=null,q=-1,j=null,st=new _e,ot=new _e,Pt=null,Y=new ne(0),lt=0,Mt=e.width,Et=e.height,ht=1,Dt=null,fe=null,Ct=new _e(0,0,Mt,Et),ae=new _e(0,0,Mt,Et),ue=!1,Qt=new ts,Be=new Ua,Te=!1,vi=!1,Me=new he,Ii=new I,ke=new _e,di={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function yi(){return $===null?ht:1}let z=i;function Mi(R,F){return e.getContext(R,F)}let be,Se,dt,Le,Nt,Vt,C,A,H,tt,Q,ct,ft,Z,J,ut,bt,L,K,et,rt,gt,xt;try{let R={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",vt,!1),z===null){let F="webgl2";if(z=Mi(F,R),z===null)throw Mi(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(R){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ft("WebGLRenderer: "+R.message),R}function Ut(){be=new Fm(z),be.init(),rt=new vx(z,be),Se=new Tm(z,be,t,rt),dt=new gx(z,be),Se.reversedDepthBuffer&&u&&dt.buffers.depth.setReversed(!0),N=z.createFramebuffer(),U=z.createFramebuffer(),O=z.createFramebuffer(),Le=new Bm(z),Nt=new ix,Vt=new xx(z,be,dt,Nt,Se,rt,Le),C=new Um(T),A=new Of(z),gt=new Sm(z,A),H=new zm(z,A,Le,gt),tt=new Hm(z,H,A,gt,Le),L=new km(z,Se,Vt),J=new Em(Nt),Q=new ex(T,C,be,Se,gt,J),ct=new bx(T,Nt),ft=new sx,Z=new hx(be),bt=new bm(T,C,dt,tt,p,l),ut=new mx(T,tt,Se),xt=new Sx(z,Le,Se,dt),K=new wm(z,be,Le),et=new Om(z,be,Le),Le.programs=Q.programs,T.capabilities=Se,T.extensions=be,T.properties=Nt,T.renderLists=ft,T.shadowMap=ut,T.state=dt,T.info=Le}v!==ii&&(w=new Vm(v,e.width,e.height,o,n,r));let it=new Ic(T,z);this.xr=it,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let R=be.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=be.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(R){R===void 0||R===ht||(ht=R,this.setSize(Mt,Et,!1))},this.getSize=function(R){return R.set(Mt,Et)},this.setSize=function(R,F,X=!0){if(it.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=R,Et=F,e.width=Math.floor(R*ht),e.height=Math.floor(F*ht),X===!0&&(e.style.width=R+"px",e.style.height=F+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.getDrawingBufferSize=function(R){return R.set(Mt*ht,Et*ht).floor()},this.setDrawingBufferSize=function(R,F,X){Mt=R,Et=F,ht=X,e.width=Math.floor(R*X),e.height=Math.floor(F*X),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,R,F)},this.setEffects=function(R){if(v===ii){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let F=0;F<R.length;F++)if(R[F].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(st)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,F,X,G){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,F,X,G),dt.viewport(st.copy(Ct).multiplyScalar(yi()).round())},this.getScissor=function(R){return R.copy(ae)},this.setScissor=function(R,F,X,G){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,F,X,G),dt.scissor(ot.copy(ae).multiplyScalar(yi()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(R){dt.setScissorTest(ue=R)},this.setOpaqueSort=function(R){Dt=R},this.setTransparentSort=function(R){fe=R},this.getClearColor=function(R){return R.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(R=!0,F=!0,X=!0){let G=0;if(R){let W=!1;if($!==null){let pt=$.texture.format;W=m.has(pt)}if(W){let pt=$.texture.type,St=g.has(pt),mt=bt.getClearColor(),yt=bt.getClearAlpha(),It=mt.r,Bt=mt.g,te=mt.b;St?(_[0]=It,_[1]=Bt,_[2]=te,_[3]=yt,z.clearBufferuiv(z.COLOR,0,_)):(b[0]=It,b[1]=Bt,b[2]=te,b[3]=yt,z.clearBufferiv(z.COLOR,0,b))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),D=R},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),w!==null&&w.dispose(),bt.dispose(),ft.dispose(),Z.dispose(),Vt.dispose(),Nt.dispose(),C.dispose(),tt.dispose(),H.dispose(),gt.dispose(),xt.dispose(),Q.dispose(),it.dispose(),it.removeEventListener("sessionstart",ah),it.removeEventListener("sessionend",oh),Vn.stop()};function Xt(R){R.preventDefault(),pc("WebGLRenderer: Context Lost."),P=!0}function At(){pc("WebGLRenderer: Context Restored."),P=!1;let R=Le.autoReset,F=ut.enabled,X=ut.autoUpdate,G=ut.needsUpdate,W=ut.type;Ut(),Le.autoReset=R,ut.enabled=F,ut.autoUpdate=X,ut.needsUpdate=G,ut.type=W}function vt(R){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Yt(R){let F=R.target;F.removeEventListener("dispose",Yt),Ce(F)}function Ce(R){Li(R),Nt.remove(R)}function Li(R){let F=Nt.get(R).programs;F!==void 0&&(F.forEach(function(X){Q.releaseProgram(X)}),(R.isShaderMaterial||R.isNodeMaterial)&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,F,X,G,W,pt){F===null&&(F=di);let St=W.isMesh&&W.matrixWorld.determinantAffine()<0,mt=Xd(R,F,X,G,W);dt.setMaterial(G,St);let yt=X.index,It=1;if(G.wireframe===!0){if(yt=H.getWireframeAttribute(X),yt===void 0)return;It=2}let Bt=X.drawRange,te=X.attributes.position,Tt=Bt.start*It,jt=(Bt.start+Bt.count)*It;pt!==null&&(Tt=Math.max(Tt,pt.start*It),jt=Math.min(jt,(pt.start+pt.count)*It)),yt!==null?(Tt=Math.max(Tt,0),jt=Math.min(jt,yt.count)):te!=null&&(Tt=Math.max(Tt,0),jt=Math.min(jt,te.count));let Ee=jt-Tt;if(Ee<0||Ee===1/0)return;gt.setup(W,G,mt,X,yt);let pe,de=K;if(yt!==null&&(pe=A.get(yt),de=et,de.setIndex(pe)),W.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*yi()),de.setMode(z.LINES)):de.setMode(z.TRIANGLES);else if(W.isLine){let qe=G.linewidth;qe===void 0&&(qe=1),dt.setLineWidth(qe*yi()),W.isLineSegments?de.setMode(z.LINES):W.isLineLoop?de.setMode(z.LINE_LOOP):de.setMode(z.LINE_STRIP)}else W.isPoints?de.setMode(z.POINTS):W.isSprite&&de.setMode(z.TRIANGLES);if(W.isBatchedMesh)if(be.get("WEBGL_multi_draw"))de.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,wt=W._multiDrawCounts,je=W._multiDrawCount,oe=yt?A.get(yt).bytesPerElement:1,Wn=Nt.get(G).currentProgram.getUniforms();for(let Xe=0;Xe<je;Xe++)Wn.setValue(z,"_gl_DrawID",Xe),de.render(qe[Xe]/oe,wt[Xe])}else if(W.isInstancedMesh)de.renderInstances(Tt,Ee,W.count);else if(X.isInstancedBufferGeometry){let qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,wt=Math.min(X.instanceCount,qe);de.renderInstances(Tt,Ee,wt)}else de.render(Tt,Ee)};function rh(R,F,X,G){D!==null&&R.isNodeMaterial&&D.setObject(G,R),Te===!0&&J.setState(R,X,!1),R.transparent===!0&&R.side===ye&&R.forceSinglePass===!1?(R.side=Ve,R.needsUpdate=!0,$s(R,F,G),R.side=Ei,R.needsUpdate=!0,$s(R,F,G),R.side=ye):$s(R,F,G)}this.compile=function(R,F,X=null){X===null&&(X=R),D!==null&&D.renderStart(R,F,X),S=Z.get(X),S.init(F),M.push(S),X.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),R!==X&&R.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(S.pushLight(W),W.castShadow&&S.pushShadow(W))}),S.setupLights(),D!==null&&D.updateLights(S.state.lightsArray),vi=this.localClippingEnabled,Te=J.init(this.clippingPlanes,vi),Te===!0&&J.setGlobalState(this.clippingPlanes,F),D!==null&&ut.render(S.state.shadowsArray,X,F);let G=new Set;return R.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let pt=W.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let mt=pt[St];rh(mt,X,F,W),G.add(mt)}else rh(pt,X,F,W),G.add(pt)}),S=M.pop(),D!==null&&D.renderEnd(),G},this.compileAsync=function(R,F,X=null){let G=this.compile(R,F,X);return new Promise(W=>{function pt(){if(G.forEach(function(St){let yt=Nt.get(St).currentProgram;(yt===void 0||yt.isReady())&&G.delete(St)}),G.size===0){W(R);return}setTimeout(pt,10)}be.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let cl=null;function Wd(R){cl&&cl(R)}function ah(){Vn.stop()}function oh(){Vn.start()}let Vn=new $u;Vn.setAnimationLoop(Wd),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(R){cl=R,it.setAnimationLoop(R),R===null?Vn.stop():Vn.start()},it.addEventListener("sessionstart",ah),it.addEventListener("sessionend",oh),this.render=function(R,F){if(F!==void 0&&F.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(R,F);let X=it.enabled===!0&&it.isPresenting===!0,G=w!==null&&($===null||X)&&w.begin(T,$);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),R.isScene===!0&&R.onBeforeRender(T,R,F,$),S=Z.get(R,M.length),S.init(F),S.state.textureUnits=Vt.getTextureUnits(),M.push(S),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Be.setFromArrayCamera(F):Qt.setFromProjectionMatrix(Me,Si,F.reversedDepth),vi=this.localClippingEnabled,Te=J.init(this.clippingPlanes,vi),E=ft.get(R,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=T.xr.getDepthSensingMesh();St!==null&&hl(St,F,-1/0,T.sortObjects)}hl(R,F,0,T.sortObjects),E.finish(),D!==null&&D.updateLights(S.state.lightsArray),T.sortObjects===!0&&E.sort(Dt,fe),_i=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,_i&&bt.addToRenderList(E,R),this.info.autoReset===!0&&this.info.reset(),Te===!0&&J.beginShadows();let W=S.state.shadowsArray;if(ut.render(W,R,F),Te===!0&&J.endShadows(),(G&&w.hasRenderPass())===!1){let St=E.opaque,mt=E.transmissive;if(S.setupLights(),F.isArrayCamera){let yt=F.cameras;if(mt.length>0)for(let It=0,Bt=yt.length;It<Bt;It++){let te=yt[It];ch(St,mt,R,te)}_i&&bt.render(R);for(let It=0,Bt=yt.length;It<Bt;It++){let te=yt[It];lh(E,R,te,te.viewport)}}else mt.length>0&&ch(St,mt,R,F),_i&&bt.render(R),lh(E,R,F)}$!==null&&B===0&&(Vt.updateMultisampleRenderTarget($),Vt.updateRenderTargetMipmap($)),G&&w.end(T),R.isScene===!0&&R.onAfterRender(T,R,F),gt.resetDefaultState(),q=-1,j=null,M.pop(),M.length>0?(S=M[M.length-1],Vt.setTextureUnits(S.state.textureUnits),Te===!0&&J.setGlobalState(T.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function hl(R,F,X,G){if(R.visible===!1)return;if(R.layers.test(F.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(F);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let St=F.isArrayCamera?Be:Qt;if(!R.frustumCulled||R.intersectsFrustum(St)){G&&ke.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Me);let mt=tt.update(R),yt=R.material;yt.visible&&E.push(R,mt,yt,X,ke.z,null,F)}}else if(R.isMesh||R.isLine||R.isPoints){let St=F.isArrayCamera?Be:Qt;if(!R.frustumCulled||R.intersectsFrustum(St)){let mt=tt.update(R),yt=R.material;if(G&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ke.copy(R.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),ke.copy(mt.boundingSphere.center)),ke.applyMatrix4(R.matrixWorld).applyMatrix4(Me)),Array.isArray(yt)){let It=mt.groups;for(let Bt=0,te=It.length;Bt<te;Bt++){let Tt=It[Bt],jt=yt[Tt.materialIndex];jt&&jt.visible&&E.push(R,mt,jt,X,ke.z,Tt,F)}}else yt.visible&&E.push(R,mt,yt,X,ke.z,null,F)}}}let pt=R.children;for(let St=0,mt=pt.length;St<mt;St++)hl(pt[St],F,X,G)}function lh(R,F,X,G){let{opaque:W,transmissive:pt,transparent:St}=R;S.setupLightsView(X),Te===!0&&J.setGlobalState(T.clippingPlanes,X),G&&dt.viewport(st.copy(G)),W.length>0&&Wr(W,F,X),pt.length>0&&Wr(pt,F,X),St.length>0&&Wr(St,F,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function ch(R,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[G.id]===void 0){let Tt=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[G.id]=new ze(1,1,{generateMipmaps:!0,type:Tt?oi:ii,minFilter:nn,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let pt=S.state.transmissionRenderTarget[G.id],St=G.viewport||st;pt.setSize(St.z*T.transmissionResolutionScale,St.w*T.transmissionResolutionScale);let mt=T.getRenderTarget(),yt=T.getActiveCubeFace(),It=T.getActiveMipmapLevel();T.setRenderTarget(pt),T.getClearColor(Y),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),_i&&bt.render(X);let Bt=T.toneMapping;T.toneMapping=Ai;let te=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),S.setupLightsView(G),Te===!0&&J.setGlobalState(T.clippingPlanes,G),Wr(R,X,G),Vt.updateMultisampleRenderTarget(pt),Vt.updateRenderTargetMipmap(pt),be.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let jt=0,Ee=F.length;jt<Ee;jt++){let pe=F[jt],{object:de,geometry:qe,material:wt,group:je}=pe;if(wt.side===ye&&de.layers.test(G.layers)){let oe=wt.side;wt.side=Ve,wt.needsUpdate=!0,hh(de,X,G,qe,wt,je),wt.side=oe,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Vt.updateMultisampleRenderTarget(pt),Vt.updateRenderTargetMipmap(pt))}T.setRenderTarget(mt,yt,It),T.setClearColor(Y,lt),te!==void 0&&(G.viewport=te),T.toneMapping=Bt}function Wr(R,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,pt=R.length;W<pt;W++){let St=R[W],{object:mt,geometry:yt,group:It}=St,Bt=St.material;Bt.allowOverride===!0&&G!==null&&(Bt=G),mt.layers.test(X.layers)&&hh(mt,F,X,yt,Bt,It)}}function hh(R,F,X,G,W,pt){D!==null&&W.isNodeMaterial&&D.setObject(R,W),R.onBeforeRender(T,F,X,G,W,pt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),W.onBeforeRender(T,F,X,G,R,pt),W.transparent===!0&&W.side===ye&&W.forceSinglePass===!1?(W.side=Ve,W.needsUpdate=!0,T.renderBufferDirect(X,F,G,W,R,pt),W.side=Ei,W.needsUpdate=!0,T.renderBufferDirect(X,F,G,W,R,pt),W.side=ye):T.renderBufferDirect(X,F,G,W,R,pt),R.onAfterRender(T,F,X,G,W,pt)}function uh(R){let F=0;for(let X of R)X.texture!==null&&F++;return F}function $s(R,F,X){F.isScene!==!0&&(F=di);let G=Nt.get(R),W=S.state.lights,pt=S.state.shadowsArray,St=W.state.version,mt=Q.getParameters(R,W.state,pt,F,X,S.state.lightProbeGridArray),yt=Q.getProgramCacheKey(mt),It=G.programs;G.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let Bt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;G.envMap=C.get(R.envMap||G.environment,Bt),G.envMapRotation=G.environment!==null&&R.envMap===null?F.environmentRotation:R.envMapRotation,It===void 0&&(R.addEventListener("dispose",Yt),It=new Map,G.programs=It,G.programVariants=new Map);let te=It.get(yt);if(te!==void 0){if(G.currentProgram===te&&G.lightsStateVersion===St)return fh(R,mt),te}else mt.uniforms=Q.getUniforms(R),D!==null&&R.isNodeMaterial&&D.build(R,X,mt),R.onBeforeCompile(mt,T),te=Q.acquireProgram(mt,yt),It.set(yt,te),G.uniforms=mt.uniforms;let Tt=G.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Tt.clippingPlanes=J.uniform),fh(R,mt),G.needsLights=$d(R),G.lightsStateVersion=St,G.needsLights&&(Tt.ambientLightColor.value=W.state.ambient,Tt.sunLights.value=W.state.sun,Tt.sunLightShadows.value=W.state.sunShadow,Tt.directionalLights.value=W.state.directional,Tt.directionalLightShadows.value=W.state.directionalShadow,Tt.spotLights.value=W.state.spot,Tt.spotLightShadows.value=W.state.spotShadow,Tt.rectAreaLights.value=W.state.rectArea,Tt.ltc_1.value=W.state.rectAreaLTC1,Tt.ltc_2.value=W.state.rectAreaLTC2,Tt.pointLights.value=W.state.point,Tt.pointLightShadows.value=W.state.pointShadow,Tt.hemisphereLights.value=W.state.hemi,Tt.sunShadowMatrix.value=W.state.sunShadowMatrix,Tt.sunShadowCascade.value=W.state.sunShadowCascade,Tt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Tt.spotLightMatrix.value=W.state.spotLightMatrix,Tt.spotLightMap.value=W.state.spotLightMap,Tt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.numLightProbeGrids=uh(S.state.lightProbeGridArray),G.currentProgram=te,G.uniformsList=null,te}function qd(R,F,X,G,W){let pt=Nt.get(R),St=pt.currentProgram.id+","+G+","+W,mt=pt.programVariants.get(St);return mt===void 0?(mt=$s(R,F,X),pt.programVariants.set(St,mt)):(pt.currentProgram=mt,pt.uniformsList=null,pt.outputColorSpace=G,pt.toneMapping=W),mt}function dh(R){if(R.uniformsList===null){let F=R.currentProgram.getUniforms();R.uniformsList=Os.seqWithValue(F.seq,R.uniforms)}return R.uniformsList}function fh(R,F){let X=Nt.get(R);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Xd(R,F,X,G,W){F.isScene!==!0&&(F=di),Vt.resetTextureUnits();let pt=F.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,mt=$===null?T.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ee.workingColorSpace,yt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=C.get(G.envMap||St,yt),Bt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,te=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!X.morphAttributes.position,jt=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color,pe=Ai;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(pe=T.toneMapping);let de=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,qe=de!==void 0?de.length:0,wt=Nt.get(G),je=S.state.lights;if(Te===!0&&(vi===!0||R!==j)){let ge=R===j&&G.id===q;J.setState(G,R,ge)}let oe=!1,Wn=!1;G.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==je.state.version||W.isBatchedMesh&&wt.batching===!1||!W.isBatchedMesh&&wt.batching===!0||W.isBatchedMesh&&wt.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&wt.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&wt.instancing===!1||!W.isInstancedMesh&&wt.instancing===!0||W.isSkinnedMesh&&wt.skinning===!1||!W.isSkinnedMesh&&wt.skinning===!0||W.isInstancedMesh&&wt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&wt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&wt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&wt.instancingMorph===!1&&W.morphTexture!==null||wt.envMap!==It||G.fog===!0&&wt.fog!==pt||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==J.numPlanes||wt.numIntersection!==J.numIntersection)||wt.vertexAlphas!==Bt||wt.vertexTangents!==te||wt.morphTargets!==Tt||wt.morphNormals!==jt||wt.morphColors!==Ee||wt.morphTargetsCount!==qe||wt.numLightProbeGrids!==uh(S.state.lightProbeGridArray)?oe=!0:(wt.outputColorSpace!==mt||wt.toneMapping!==pe)&&(Wn=!0):(oe=!0,wt.__version=G.version);let Xe=wt.currentProgram;(oe===!0||Wn===!0)&&(Xe=Wn===!0?qd(G,F,W,mt,pe):$s(G,F,W),D&&G.isNodeMaterial&&D.onUpdateProgram(G,Xe,wt));let qr=!1,En=!1,qn=!1,re=Xe.getUniforms(),Fe=wt.uniforms;if(dt.useProgram(Xe.program)&&(qr=!0,En=!0,qn=!0),G.id!==q&&(q=G.id,En=!0),qr||j!==R){dt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),re.setValue(z,"projectionMatrix",R.projectionMatrix),re.setValue(z,"viewMatrix",R.matrixWorldInverse);let De=re.map.cameraPosition;De!==void 0&&De.setValue(z,Ii.setFromMatrixPosition(R.matrixWorld)),Se.logarithmicDepthBuffer&&re.setValue(z,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&re.setValue(z,"isOrthographic",R.isOrthographicCamera===!0),j!==R&&(j=R,En=!0,qn=!0)}if(wt.needsLights&&(je.state.sunShadowMap.length>0&&re.setValue(z,"sunShadowMap",je.state.sunShadowMap,Vt),je.state.directionalShadowMap.length>0&&re.setValue(z,"directionalShadowMap",je.state.directionalShadowMap,Vt),je.state.spotShadowMap.length>0&&re.setValue(z,"spotShadowMap",je.state.spotShadowMap,Vt),je.state.pointShadowMap.length>0&&re.setValue(z,"pointShadowMap",je.state.pointShadowMap,Vt)),W.isSkinnedMesh){re.setOptional(z,W,"bindMatrix"),re.setOptional(z,W,"bindMatrixInverse");let ge=W.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),re.setValue(z,"boneTexture",ge.boneTexture,Vt))}W.isBatchedMesh&&(re.setOptional(z,W,"batchingTexture"),re.setValue(z,"batchingTexture",W._matricesTexture,Vt),re.setOptional(z,W,"batchingIdTexture"),re.setValue(z,"batchingIdTexture",W._indirectTexture,Vt),re.setOptional(z,W,"batchingColorTexture"),W._colorsTexture!==null&&re.setValue(z,"batchingColorTexture",W._colorsTexture,Vt));let Di=X.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&L.update(W,X,Xe),(En||wt.receiveShadow!==W.receiveShadow)&&(wt.receiveShadow=W.receiveShadow,re.setValue(z,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Fe.envMapIntensity.value=F.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=Tx()),En){if(re.setValue(z,"toneMappingExposure",T.toneMappingExposure),wt.needsLights&&Yd(Fe,qn),pt&&G.fog===!0&&ct.refreshFogUniforms(Fe,pt),ct.refreshMaterialUniforms(Fe,G,ht,Et,S.state.transmissionRenderTarget[R.id]),wt.needsLights&&wt.numLightProbeGrids>0){let ge=y,De=0;for(let Wi of S.state.lightProbeGridArray)Wi.texture!==null&&(ge.textures[De]=Wi.texture,ge.min[De]=Wi.boundingBox.min,ge.max[De]=Wi.boundingBox.max,ge.resolution[De]=Wi.resolution,ge.intensity[De]=Wi.intensity,De++);for(let Wi in ge)ge[Wi].length=De;Fe.probesSH.value=ge.textures,Fe.probesMin.value=ge.min,Fe.probesMax.value=ge.max,Fe.probesResolution.value=ge.resolution,Fe.probesIntensity.value=ge.intensity}Os.upload(z,dh(wt),Fe,Vt)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Os.upload(z,dh(wt),Fe,Vt),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&re.setValue(z,"center",W.center),re.setValue(z,"modelViewMatrix",W.modelViewMatrix),re.setValue(z,"normalMatrix",W.normalMatrix),re.setValue(z,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let ge=G.uniformsGroups;for(let De=0,Wi=ge.length;De<Wi;De++){let mh=ge[De];xt.update(mh,Xe),xt.bind(mh,Xe)}}return Xe}function Yd(R,F){R.ambientLightColor.needsUpdate=F,R.sunLights.needsUpdate=F,R.sunLightShadows.needsUpdate=F,R.directionalLights.needsUpdate=F,R.directionalLightShadows.needsUpdate=F,R.pointLights.needsUpdate=F,R.pointLightShadows.needsUpdate=F,R.spotLights.needsUpdate=F,R.spotLightShadows.needsUpdate=F,R.rectAreaLights.needsUpdate=F,R.hemisphereLights.needsUpdate=F}function $d(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(R,F,X){let G=Nt.get(R);G.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Nt.get(R.texture).__webglTexture=F,Nt.get(R.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,F){let X=Nt.get(R);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(R,F=0,X=0){$=R,V=F,B=X;let G=null,W=!1,pt=!1;if(R){let mt=Nt.get(R);if(mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(z.FRAMEBUFFER,mt.__webglFramebuffer),st.copy(R.viewport),ot.copy(R.scissor),Pt=R.scissorTest,dt.viewport(st),dt.scissor(ot),dt.setScissorTest(Pt),q=-1;return}else if(mt.__webglFramebuffer===void 0)Vt.setupRenderTarget(R);else if(mt.__hasExternalTextures)Vt.rebindTextures(R,Nt.get(R.texture).__webglTexture,Nt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Bt=R.depthTexture;if(mt.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(R)}}let yt=R.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let It=Nt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(It[F])?G=It[F][X]:G=It[F],W=!0):R.samples>0&&Vt.useMultisampledRTT(R)===!1?G=Nt.get(R).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[X]:G=It,st.copy(R.viewport),ot.copy(R.scissor),Pt=R.scissorTest}else st.copy(Ct).multiplyScalar(ht).round(),ot.copy(ae).multiplyScalar(ht).round(),Pt=ue;if(X!==0&&(G=N),dt.bindFramebuffer(z.FRAMEBUFFER,G)&&dt.drawBuffers(R,G),dt.viewport(st),dt.scissor(ot),dt.setScissorTest(Pt),W){let mt=Nt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,X)}else if(pt){let mt=F;for(let yt=0;yt<R.textures.length;yt++){let It=Nt.get(R.textures[yt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+yt,It.__webglTexture,X,mt)}}else if(R!==null&&X!==0){let mt=Nt.get(R.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,mt.__webglTexture,X)}q=-1};function ph(R){let F=Nt.get(R);return(F.__readFormat!==R.format||F.__readType!==R.type)&&(F.__readFormat=R.format,F.__readType=R.type,F.__formatReadable=Se.textureFormatReadable(R.format),F.__typeReadable=Se.textureTypeReadable(R.type)),F}this.readRenderTargetPixels=function(R,F,X,G,W,pt,St,mt=0){if(!(R&&R.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt){let It=dt.getBoundFramebuffer(z.READ_FRAMEBUFFER);dt.bindFramebuffer(z.READ_FRAMEBUFFER,yt);try{let Bt=R.textures[mt],te=Bt.format,Tt=Bt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let jt=ph(Bt);if(jt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=R.width-G&&X>=0&&X<=R.height-W&&z.readPixels(F,X,G,W,rt.convert(te),rt.convert(Tt),pt)}finally{dt.bindFramebuffer(z.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,F,X,G,W,pt,St,mt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Nt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St]),Array.isArray(yt)&&(yt=yt[0]),yt)if(F>=0&&F<=R.width-G&&X>=0&&X<=R.height-W){let It=dt.getBoundFramebuffer(z.READ_FRAMEBUFFER);dt.bindFramebuffer(z.READ_FRAMEBUFFER,yt);let Bt=R.textures[mt],te=Bt.format,Tt=Bt.type;R.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+mt);let jt=ph(Bt);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ee=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.bufferData(z.PIXEL_PACK_BUFFER,pt.byteLength,z.STREAM_READ),z.readPixels(F,X,G,W,rt.convert(te),rt.convert(Tt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(z.READ_FRAMEBUFFER,It);let pe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Mu(z,pe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ee),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ee),z.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,F=null,X=0){let G=Math.pow(2,-X),W=Math.floor(R.image.width*G),pt=Math.floor(R.image.height*G),St=F!==null?F.x:0,mt=F!==null?F.y:0;Vt.setTexture2D(R,0),dt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,St,mt,W,pt),dt.unbindTexture()},this.copyTextureToTexture=function(R,F,X=null,G=null,W=0,pt=0){let St,mt,yt,It,Bt,te,Tt,jt,Ee,pe=R.isCompressedTexture?R.mipmaps[pt]:R.image;if(X!==null)St=X.max.x-X.min.x,mt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,Bt=X.min.y,te=X.isBox3?X.min.z:0;else{let re=Math.pow(2,-W);St=Math.floor(R.width*re),mt=Math.floor(R.height*re),R.isDataArrayTexture?yt=pe.depth:R.isData3DTexture?yt=Math.floor(pe.depth*re):yt=1,It=0,Bt=0,te=0}G!==null?(Tt=G.x,jt=G.y,Ee=G.z):(Tt=0,jt=0,Ee=0);let de=rt.convert(F.format),qe=rt.convert(F.type),wt;F.isData3DTexture?(Vt.setTexture3D(F,0),wt=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),wt=z.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),wt=z.TEXTURE_2D),dt.activeTexture(z.TEXTURE0),dt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),dt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),dt.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let je=dt.getParameter(z.UNPACK_ROW_LENGTH),oe=dt.getParameter(z.UNPACK_IMAGE_HEIGHT),Wn=dt.getParameter(z.UNPACK_SKIP_PIXELS),Xe=dt.getParameter(z.UNPACK_SKIP_ROWS),qr=dt.getParameter(z.UNPACK_SKIP_IMAGES);dt.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),dt.pixelStorei(z.UNPACK_SKIP_PIXELS,It),dt.pixelStorei(z.UNPACK_SKIP_ROWS,Bt),dt.pixelStorei(z.UNPACK_SKIP_IMAGES,te);let En=R.isDataArrayTexture||R.isData3DTexture,qn=F.isDataArrayTexture||F.isData3DTexture;if(R.isDepthTexture){let re=Nt.get(R),Fe=Nt.get(F),Di=Nt.get(re.__renderTarget),ge=Nt.get(Fe.__renderTarget);dt.bindFramebuffer(z.READ_FRAMEBUFFER,Di.__webglFramebuffer),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let De=0;De<yt;De++)En&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(R).__webglTexture,W,te+De),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.get(F).__webglTexture,pt,Ee+De)),z.blitFramebuffer(It,Bt,It+St,Bt+mt,Tt,jt,Tt+St,jt+mt,z.DEPTH_BUFFER_BIT,z.NEAREST);dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(W!==0||R.isRenderTargetTexture||Nt.has(R)){let re=Nt.get(R),Fe=Nt.get(F);dt.bindFramebuffer(z.READ_FRAMEBUFFER,U),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,O);for(let Di=0;Di<yt;Di++)En?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.__webglTexture,W,te+Di):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,re.__webglTexture,W),qn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Fe.__webglTexture,pt,Ee+Di):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,pt),W!==0?z.blitFramebuffer(It,Bt,It+St,Bt+mt,Tt,jt,Tt+St,jt+mt,z.COLOR_BUFFER_BIT,z.NEAREST):qn?z.copyTexSubImage3D(wt,pt,Tt,jt,Ee+Di,It,Bt,St,mt):z.copyTexSubImage2D(wt,pt,Tt,jt,It,Bt,St,mt);dt.bindFramebuffer(z.READ_FRAMEBUFFER,null),dt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else qn?R.isDataTexture||R.isData3DTexture?z.texSubImage3D(wt,pt,Tt,jt,Ee,St,mt,yt,de,qe,pe.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(wt,pt,Tt,jt,Ee,pe.width,pe.height,yt,de,pe.data):z.texSubImage3D(wt,pt,Tt,jt,Ee,St,mt,yt,de,qe,pe):R.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pt,Tt,jt,St,mt,de,qe,pe.data):R.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pt,Tt,jt,pe.width,pe.height,de,pe.data):z.texSubImage2D(z.TEXTURE_2D,pt,Tt,jt,St,mt,de,qe,pe);dt.pixelStorei(z.UNPACK_ROW_LENGTH,je),dt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,oe),dt.pixelStorei(z.UNPACK_SKIP_PIXELS,Wn),dt.pixelStorei(z.UNPACK_SKIP_ROWS,Xe),dt.pixelStorei(z.UNPACK_SKIP_IMAGES,qr),pt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(wt),dt.unbindTexture()},this.initRenderTarget=function(R){Nt.get(R).__webglFramebuffer===void 0&&Vt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Vt.setTextureCube(R,0):R.isData3DTexture?Vt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Vt.setTexture2DArray(R,0):Vt.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){V=0,B=0,$=null,dt.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var li=(s,t,e)=>new I(s,t,e),qo=new Ln(new Uint8Array([255,255,255,255]),1,1);qo.needsUpdate=!0;var Gt={uTime:{value:0},uReal:{value:0},uPass:{value:0},uSunDir:{value:li(.5,.75,.35).normalize()},uSunCol:{value:li(1,.9,.7)},uSky:{value:li(.5,.6,.65)},uBounce:{value:li(.35,.28,.18)},uFog:{value:li(.8,.68,.45)},uFogR:{value:new Rt(70,430)},uFogLow:{value:.6},uRim:{value:li(1,.8,.45)},uShadow:{value:qo},uShadowM:{value:new he},uShadowOn:{value:1},uHeight:{value:qo},uHero:{value:li(0,0,0)},uHeroScr:{value:new I(.5,.5,20)},uRes:{value:new Rt(1,1)},uFlash:{value:li(0,0,0)},uNight:{value:0},uFx:{value:1},uPalA:{value:li(.075,.24,.5)},uPalB:{value:li(.1,.42,.3)},uPalC:{value:li(.46,.26,.11)},uGround:{value:li(.42,.29,.13)},uGrass:{value:li(.12,.34,.2)},uWater:{value:li(.1,.3,.36)},uWaterGlow:{value:0}},Lc=s=>{Gt.uShadow.value=s||qo},Hs=280,Dc=`
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn(p); p=p*2.03+vec2(17.1,9.2); a*=.5; } return s/.9375; }
`,Xo=`
precision highp float;
uniform float uFx,uTime,uReal,uPass,uFogLow,uShadowOn,uNight; uniform vec3 uSunDir,uSunCol,uSky,uBounce,uFog,uRim,uHero,uHeroScr,uFlash;
uniform vec3 uPalA,uPalB,uPalC,uGround,uGrass,uWater; uniform float uWaterGlow;
uniform vec2 uFogR,uRes; uniform mat4 uShadowM; uniform sampler2D uHeight;
${Dc}
float groundY(vec2 xz){ return texture(uHeight, xz/${Hs.toFixed(1)}+.5).r; }
`,Ex=`
uniform sampler2D uShadow;
float shadowAt(vec3 w, float ndl){
  if(uShadowOn<.5) return 1.;
  vec4 s=uShadowM*vec4(w,1.); vec3 c=s.xyz*.5+.5;
  if(c.x<.01||c.y<.01||c.x>.99||c.y>.99||c.z>1.) return 1.;
  float b=mix(.0022,.0007,ndl), t=1./2048., a=0.;
  float r=h21(gl_FragCoord.xy)*6.28; mat2 R=mat2(cos(r),-sin(r),sin(r),cos(r));
  const vec2 K[6]=vec2[6](vec2(-.94,-.4),vec2(.94,-.77),vec2(-.1,-.93),vec2(.35,.29),vec2(-.7,.65),vec2(.45,.95));
  for(int i=0;i<6;i++) a+=step(c.z-b, texture(uShadow,c.xy+R*K[i]*t*1.5).r);
  float e=smoothstep(.5,.42,max(abs(c.x-.5),abs(c.y-.5)));
  return mix(1.,a/6.,e);
}
vec3 fogged(vec3 col, vec3 w){
  float d=distance(w,cameraPosition);
  float f=smoothstep(uFogR.x,uFogR.y,d); f=1.-pow(1.-f,1.6);
  float low=smoothstep(2.,-16.,w.y)*uFogLow;
  return mix(col,uFog,clamp(max(f,low),0.,1.));
}
vec3 inkLight(vec3 alb, vec3 N, vec3 w, float rimK, float wrap){
  float ndl=dot(N,uSunDir);
  float sh=shadowAt(w+N*.06,clamp(ndl,0.,1.));
  float cl=smoothstep(.36,.62,fbm(w.xz*.017+vec2(uReal*.012,uReal*.007))); sh*=mix(.62,1.,cl);
  // \u660E\u6697\u4EA4\u754C\u7EBF\u5E26\u7B14\u89E6
  float br=(vn(w.xz*2.3+w.y*3.1)-.5)*.22;
  float l=smoothstep(-.12-wrap,.16,ndl+br)*.62+smoothstep(.38,.62,ndl+br)*.38;
  vec3 hemi=mix(uBounce,uSky,N.y*.5+.5);
  vec3 V=normalize(cameraPosition-w);
  float rim=pow(1.-clamp(dot(N,V),0.,1.),3.)*clamp(N.y*.6+.5,0.,1.);
  return alb*(hemi+uSunCol*l*sh)+uRim*rim*rimK*(.35+.65*sh)+alb*uFlash;
}
`;function Oe({vHead:s="",vert:t="",world:e="",fHead:i="",frag:n="",after:r="",uniforms:a={},side:o=Ei,occl:l=!1,wrap:c=0,shadowDiscard:h=!1}={}){return new Ge({glslVersion:rn,side:o,uniforms:{...Gt,...a},vertexShader:`${Xo}
in vec4 aCol; out vec3 vW,vN,vL; out vec4 vC; out vec2 vUv; out float vD;
${s}
void main(){ vec3 p=position,n=normal; vec4 c=aCol; mat4 M=modelMatrix; vUv=uv;
${t}
vec4 w=M*vec4(p,1.); vL=p;
${e}
vN=normalize(mat3(M)*n); vW=w.xyz; vC=c; vec4 mv=viewMatrix*w; vD=-mv.z; gl_Position=projectionMatrix*mv; }`,fragmentShader:`${Xo}${Ex}
in vec3 vW,vN,vL; in vec4 vC; in vec2 vUv; in float vD;
layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
${i}
void main(){
  ${h?"":"if(uPass>.5){ oC=vec4(1.); oG=vec4(0.); return; }"}
  vec3 N=normalize(vN); ${o===ye?"if(!gl_FrontFacing) N=-N;":""}
  ${l?`{ vec2 d=(gl_FragCoord.xy/uRes-uHeroScr.xy)*vec2(uRes.x/uRes.y,1.); float k=smoothstep(.17,.09,length(d))*step(vD,uHeroScr.z-1.2);
    if(uPass<.5 && k>.02 && h21(gl_FragCoord.xy)<k*.86) discard; }`:""}
  vec3 alb=vC.rgb; vec3 emis=vC.rgb*vC.a; float rim=.22, edge=1., wrap=${c.toFixed(2)};
  ${n}
  ${h?"if(uPass>.5){ oC=vec4(1.); oG=vec4(0.); return; }":""}
  vec3 col=inkLight(alb,N,vW,rim,wrap)+emis;
  ${r}
  oC=vec4(fogged(col,vW),1.);
  vec3 nv=normalize(mat3(viewMatrix)*N); oG=vec4(nv.xy,edge,1./max(vD,.1));
}`})}function Ri({vertexShader:s,fragmentShader:t,uniforms:e={},depthTest:i=!0,side:n=ye}){return new Ge({glslVersion:rn,uniforms:{...Gt,...e},transparent:!0,depthWrite:!1,depthTest:i,side:n,blending:Ja,blendEquation:Mn,blendSrc:vr,blendDst:Fs,blendSrcAlpha:vr,blendDstAlpha:Fs,vertexShader:Xo+s,fragmentShader:`${Xo}
layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
void emit(vec3 c, float a){ float hd=length((gl_FragCoord.xy/uRes-uHeroScr.xy)*vec2(uRes.x/uRes.y,1.)); float hk=mix(.3,1.,smoothstep(.035,.15,hd)); c*=.72*hk*uFx; a*=mix(.6,1.,hk); oC=vec4(c,a); oG=vec4(0.,0.,-clamp(a+dot(c,vec3(.3)),0.,1.),0.); }
${t}`})}var Ax="out vec2 vUv; void main(){ vUv=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }",ad=new ie;ad.setAttribute("position",new $t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Nc=(s,t)=>new Ge({glslVersion:rn,uniforms:t,vertexShader:Ax,depthTest:!1,depthWrite:!1,fragmentShader:`precision highp float; in vec2 vUv; layout(location=0) out vec4 o; ${s}`}),rd={high:{scale:1,maxPR:1.5,samples:4,shadow:2048,bloom:6},mid:{scale:1,maxPR:1,samples:2,shadow:1536,bloom:5},low:{scale:.75,maxPR:1,samples:0,shadow:1024,bloom:4}},Yo=class{constructor(t){this.r=new Go({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1}),this.r.autoClear=!1,this.r.outputColorSpace=Jn,this.r.toneMapping=Ai,this.fsScene=new jn,this.fsMesh=new we(ad,null),this.fsMesh.frustumCulled=!1,this.fsScene.add(this.fsMesh),this.fsCam=new is,this.sunCam=new Ls(-34,34,34,-34,1,160),this.sunCam.layers.set(1),this.shadowFocus=new I,this.shadowSpan=34,this.fx={ink:0,hurt:0,dark:0,flash:0,ca:0,sat:1,bloom:1,expo:1,vig:1,zoom:0},this.tint=new I(1,1,1),this.down=Nc(`uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 S(vec2 u){ vec3 c=texture(t,u).rgb; if(first>.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(.95,1.7,l); c=min(c,vec3(14.)); c/=1.+.12*max(c.r,max(c.g,c.b)); } return c; }
      void main(){ vec3 c=S(vUv)*4.; c+=S(vUv+px*vec2(-1,-1))+S(vUv+px*vec2(1,-1))+S(vUv+px*vec2(-1,1))+S(vUv+px*vec2(1,1)); o=vec4(c/8.,1.); }`,{t:{value:null},px:{value:new Rt},first:{value:0}}),this.up=Nc(`uniform sampler2D t,b; uniform vec2 px; uniform float k;
      void main(){ vec3 c=texture(t,vUv+px*vec2(-2,0)).rgb+texture(t,vUv+px*vec2(2,0)).rgb+texture(t,vUv+px*vec2(0,-2)).rgb+texture(t,vUv+px*vec2(0,2)).rgb;
      c+=2.*(texture(t,vUv+px*vec2(-1,1)).rgb+texture(t,vUv+px*vec2(1,1)).rgb+texture(t,vUv+px*vec2(1,-1)).rgb+texture(t,vUv+px*vec2(-1,-1)).rgb); o=vec4(texture(b,vUv).rgb+c/12.*k,1.); }`,{t:{value:null},b:{value:null},px:{value:new Rt},k:{value:.85}}),this.comp=Nc(`uniform sampler2D tC,tG,tB; uniform vec2 px; uniform float ink,hurt,dark,flash,ca,sat,bloomK,expo,vig,zoom,line,uReal; uniform vec3 tint;
      ${Dc}
      vec4 g(vec2 u){ return texture(tG,u); }
      vec3 film(vec3 x){ x*=expo; float mx=max(x.r,max(x.g,x.b)); if(mx>.9) x*=(.9+log(1.+(mx-.9)*.9)*.55)/mx; vec3 a=x*(x*2.35+.06), b=x*(x*2.2+.62)+.12; return clamp(a/b,0.,1.); }
      void main(){
        vec2 uv=vUv, q=uv-.5; uv=.5+q*(1.-zoom*.12);
        // \u52FE\u7EBF\uFF1A\u51E0\u4F55\u7F13\u51B2\u7684\u6CD5\u7EBF\u5DEE + 1/\u6DF1\u5EA6\u7684\u4E8C\u9636\u5DEE\uFF08\u5BF9\u5E73\u9762\u6052\u4E3A\u96F6\uFF09
        float wob=vn(uv/px*.022+3.)*.9+.55; vec2 e=px*line*wob;
        vec4 c0=g(uv),a=g(uv+vec2(e.x,0)),b=g(uv-vec2(e.x,0)),c=g(uv+vec2(0,e.y)),d=g(uv-vec2(0,e.y));
        float dz=(abs(a.w+b.w-2.*c0.w)+abs(c.w+d.w-2.*c0.w))/max(c0.w,1e-4);
        float dn=length(a.xy-b.xy)+length(c.xy-d.xy);
        float m=clamp(min(c0.z,min(min(a.z,b.z),min(c.z,d.z))),0.,1.); float m2=clamp(max(c0.z,max(max(a.z,b.z),max(c.z,d.z))),0.,1.);
        float far=smoothstep(.0035,.02,c0.w);
        float ln=max(smoothstep(.018,.07,dz)*mix(m,m2,.35), smoothstep(.6,1.3,dn)*.75*m)*far;
        ln*=.6+.4*vn(uv/px*.05);
        vec3 col;
        if(ca>.001){ vec2 o2=q*ca*.02; col=vec3(texture(tC,uv+o2).r,texture(tC,uv).g,texture(tC,uv-o2).b); } else col=texture(tC,uv).rgb;
        vec3 bl=texture(tB,uv).rgb;
        col=mix(col,vec3(.028,.022,.02)+col*.06,ln*.85);
        col+=bl*bloomK*(1.-ink*.8);
        col*=tint*mix(1.,.32,dark);
        // \u7EE2\u672C\u7EB9\u7406\uFF1A\u7ECF\u7EAC\u7EBF + \u65E7\u8272\u6591
        vec2 pp=vUv/px; float weave=(sin(pp.x*1.57)*.5+.5)*(sin(pp.y*1.57)*.5+.5);
        float fiber=vn(pp*vec2(.9,.045))*.5+vn(pp*vec2(.045,.9))*.5, stain=fbm(vUv*vec2(3.2,2.)+7.);
        col*=1.+(weave-.25)*.035+(fiber-.5)*.075+(stain-.5)*.10;
        col=film(col);
        float L=dot(col,vec3(.299,.587,.114)); col=mix(vec3(L),col,sat);
        // \u6CFC\u58A8\u5B9A\u683C\uFF1A\u9664\u9AD8\u5149\u4E0E\u6731\u7802\u5916\u5316\u4E3A\u9ED1\u767D\u6C34\u58A8
        if(ink>.001){ float lum=smoothstep(.10,.62,L+(vn(pp*.02)-.5)*.16); vec3 pap=mix(vec3(.05,.045,.05),vec3(.95,.92,.85),lum);
          float red=smoothstep(.16,.4,col.r-max(col.g,col.b)); pap=mix(pap,vec3(.78,.10,.06),red); col=mix(col,pap,ink); }
        // \u56DB\u89D2\u58A8\u6655
        float r=length(q*vec2(1.05,1.)); float v=smoothstep(.42,.86,r+(fbm(vUv*5.)-.5)*.16);
        col=mix(col,col*vec3(.26,.22,.2),v*.75*vig);
        col=mix(col,vec3(.62,.05,.03),hurt*smoothstep(.25,.75,r)*.75);
        col=mix(col,vec3(1.,.97,.9),flash);
        col=mix(12.92*col,1.055*pow(max(col,0.),vec3(1./2.4))-.055,step(.0031308,col));
        o=vec4(col+(h21(pp+fract(uReal))-.5)/255.,1.);
      }`,{tC:{value:null},tG:{value:null},tB:{value:null},px:{value:new Rt},uReal:Gt.uReal,ink:{value:0},hurt:{value:0},dark:{value:0},flash:{value:0},ca:{value:0},sat:{value:1},bloomK:{value:1},expo:{value:1},vig:{value:1},zoom:{value:0},line:{value:1.2},tint:{value:this.tint}}),this.setQuality("high")}setQuality(t){this.qName=t,this.q=rd[t]||rd.high,this.shadowRT?.dispose();let e=new Bi(this.q.shadow,this.q.shadow,xi);e.minFilter=e.magFilter=ve,this.shadowRT=new ze(this.q.shadow,this.q.shadow,{depthTexture:e,format:rs,type:ii}),this.resize(this.w||innerWidth,this.h||innerHeight)}resize(t,e){this.w=t,this.h=e;let i=Math.min(devicePixelRatio||1,this.q.maxPR)*this.q.scale;this.r.setPixelRatio(i),this.r.setSize(t,e,!1);let n=Math.max(2,Math.floor(t*i)),r=Math.max(2,Math.floor(e*i));this.rt?.dispose(),this.mips?.forEach(a=>{a.a.dispose(),a.b.dispose()}),this.rt=new ze(n,r,{count:2,type:oi,samples:this.q.samples,depthBuffer:!0}),this.mips=[];for(let a=0,o=n>>1,l=r>>1;a<this.q.bloom&&o>4&&l>4;a++,o>>=1,l>>=1){let c={type:oi,depthBuffer:!1};this.mips.push({a:new ze(o,l,c),b:new ze(o,l,c),x:o,y:l})}Gt.uRes.value.set(n,r),this.W=n,this.H=r,this.comp.uniforms.line.value=Rx(r)}blit(t,e){this.fsMesh.material=t,this.r.setRenderTarget(e),this.r.render(this.fsScene,this.fsCam)}render(t,e){let i=this.r,n=this.sunCam,r=this.shadowSpan;n.left=n.bottom=-r,n.right=n.top=r,n.updateProjectionMatrix(),n.position.copy(this.shadowFocus).addScaledVector(Gt.uSunDir.value,80),n.lookAt(this.shadowFocus),n.updateMatrixWorld();let a=r*2/this.q.shadow,o=n.matrixWorldInverse,l=new I(0,0,0).applyMatrix4(o),c=l.x-Math.round(l.x/a)*a,h=l.y-Math.round(l.y/a)*a;n.translateX(c),n.translateY(h),n.updateMatrixWorld(),Gt.uShadowM.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),Lc(null),Gt.uPass.value=1,i.setRenderTarget(this.shadowRT),i.clear(!0,!0,!1),i.render(t,n),Gt.uPass.value=0,Lc(this.shadowRT.depthTexture),i.setRenderTarget(this.rt),i.setClearColor(0,0),i.clear(!0,!0,!1),i.render(t,e);let f=this.rt.textures[0];this.mips.forEach((v,m)=>{let g=this.down.uniforms;g.t.value=f,g.first.value=m===0?1:0,g.px.value.set(.5/v.x,.5/v.y),this.blit(this.down,v.a),f=v.a.texture});let u=f;for(let v=this.mips.length-2;v>=0;v--){let m=this.mips[v],g=this.mips[v+1],_=this.up.uniforms;_.t.value=u,_.b.value=m.a.texture,_.px.value.set(.5/g.x,.5/g.y),this.blit(this.up,m.b),u=m.b.texture}let d=this.comp.uniforms,p=this.fx;d.tC.value=this.rt.textures[0],d.tG.value=this.rt.textures[1],d.tB.value=u,d.px.value.set(1/this.W,1/this.H),d.ink.value=p.ink,d.hurt.value=p.hurt,d.dark.value=p.dark,d.flash.value=p.flash,d.ca.value=p.ca,d.sat.value=p.sat,d.bloomK.value=.22*p.bloom,d.expo.value=p.expo,d.vig.value=p.vig,d.zoom.value=p.zoom,this.blit(this.comp,null)}},Rx=s=>Math.max(.8,Math.min(2,s/720));var $o=new he,od=new wi,ld=new Ji,cd=new I,Uc=new I,ni=new I,si=s=>{let t=new ne(s);return[t.r,t.g,t.b]},Cx=(s,t,e)=>[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e],qt=class{constructor(){this.pos=[],this.nor=[],this.uv=[],this.col=[],this.anim=[],this.kind=[],this.idx=[],this.A=[0,0,0,0],this.K=0,this.c=[1,1,1],this.c2=null,this.glow=0,this.stack=[new he]}color(t,e=null,i=0){return this.c=typeof t=="string"?si(t):t,this.c2=e?typeof e=="string"?si(e):e:null,this.glow=i,this}swing(t,e=0,i=0,n=0,r=0){return this.K=t,this.A=[e,i,n,r],this}still(){return this.K=0,this.A=[0,0,0,0],this}push(t=[0,0,0],e=[0,0,0],i=1){return Uc.set(...typeof i=="number"?[i,i,i]:i),$o.compose(cd.set(...t),od.setFromEuler(ld.set(...e)),Uc),this.stack.push(this.stack[this.stack.length-1].clone().multiply($o)),this}pop(){return this.stack.pop(),this}add(t,e=[0,0,0],i=[0,0,0],n=1,r=null){typeof n=="number"&&(n=[n,n,n]),$o.compose(cd.set(...e),od.setFromEuler(ld.set(...i)),Uc.set(...n));let a=this.stack[this.stack.length-1].clone().multiply($o),o=new kt().getNormalMatrix(a);if(r){t=t.clone();let m=t.attributes.position;for(let g=0;g<m.count;g++)ni.fromBufferAttribute(m,g),r(ni,g),m.setXYZ(g,ni.x,ni.y,ni.z);t.computeVertexNormals()}let l=t.attributes.position,c=t.attributes.normal,h=t.attributes.uv,f=this.pos.length/3;t.computeBoundingBox();let u=t.boundingBox,d=Math.max(1e-5,u.max.y-u.min.y),p=a.determinant()<0;for(let m=0;m<l.count;m++){ni.fromBufferAttribute(l,m);let g=(ni.y-u.min.y)/d;ni.applyMatrix4(a),this.pos.push(ni.x,ni.y,ni.z),ni.fromBufferAttribute(c,m).applyMatrix3(o).normalize(),this.nor.push(ni.x,ni.y,ni.z),this.uv.push(h?h.getX(m):0,h?h.getY(m):0);let _=this.c2?Cx(this.c,this.c2,g):this.c;this.col.push(_[0],_[1],_[2],this.glow),this.anim.push(...this.A),this.kind.push(this.K)}let v=(m,g,_)=>p?this.idx.push(f+m,f+_,f+g):this.idx.push(f+m,f+g,f+_);if(t.index){let m=t.index.array;for(let g=0;g<m.length;g+=3)v(m[g],m[g+1],m[g+2])}else for(let m=0;m<l.count;m+=3)v(m,m+1,m+2);return this}ball(t,e,i,n=12,r){return this.add(Px(n),t,i,e,r)}box(t,e,i,n){return this.add(Lx,t,i,e,n)}cone(t,e,i,n,r=8){return this.add(Ix(r),t,n,[e,i,e])}cyl(t,e,i,n,r,a=10,o=!1){return this.add(new Ti(i,e,n,a,1,o),t,r)}rock(t,e,i,n=1){let r=n*13.7;return this.add(Dx,t,i,e,a=>{let o=.78+.44*Math.abs(Math.sin(a.x*3.1+r)*Math.cos(a.y*2.7+r*1.3)+.4*Math.sin(a.z*5.3+r));a.multiplyScalar(o)})}tube(t,e,i=8,n=[1,1]){return this.add(Nx(t,e,i,n))}lathe(t,e,i,n,r=20,a){return this.add(new yn(t.map(([o,l])=>new Rt(o,l)),r,0,a??Math.PI*2),e,i,n)}build(){let t=new ie,e=(i,n,r)=>t.setAttribute(i,new $t(new Float32Array(n),r));return e("position",this.pos,3),e("normal",this.nor,3),e("uv",this.uv,2),e("aCol",this.col,4),e("aAnim",this.anim,4),e("aKind",this.kind,1),t.setIndex(this.pos.length/3>65535?new $t(new Uint32Array(this.idx),1):new $t(new Uint16Array(this.idx),1)),t}},hd={},Px=s=>hd["s"+s]||=new es(1,s,Math.max(6,Math.round(s*.7))),Ix=s=>hd["c"+s]||=new Ke(1,1,s).translate(0,.5,0),Lx=new Dn(1,1,1),Dx=new pr(1,1);function Nx(s,t,e=8,i=[1,1]){let n=s.map(g=>g.isVector3?g:new I(...g)),r=n.length,a=g=>Array.isArray(t)?t[Math.min(g,t.length-1)]:typeof t=="function"?t(g/(r-1)):t,o=[],l=[],c=[],h=new I(0,1,0),f=new I,u=new I,d=new I,p=null;for(let g=0;g<r;g++){f.subVectors(n[Math.min(r-1,g+1)],n[Math.max(0,g-1)]).normalize(),p?u.copy(p).addScaledVector(f,-p.dot(f)).normalize():u.crossVectors(Math.abs(f.y)>.95?new I(0,0,1):h,f).normalize(),p=u.clone(),d.crossVectors(f,u);for(let _=0;_<=e;_++){let b=_/e*Math.PI*2,y=a(g),E=Math.cos(b)*y*i[0],S=Math.sin(b)*y*i[1];o.push(n[g].x+u.x*E+d.x*S,n[g].y+u.y*E+d.y*S,n[g].z+u.z*E+d.z*S),l.push(_/e,g/(r-1))}}for(let g=0;g<r-1;g++)for(let _=0;_<e;_++){let b=g*(e+1)+_,y=b+e+1;c.push(b,b+1,y,y,b+1,y+1)}for(let g of[0,r-1]){let _=o.length/3;o.push(n[g].x,n[g].y,n[g].z),l.push(.5,.5);for(let b=0;b<e;b++){let y=g*(e+1)+b;g===0?c.push(_,y+1,y):c.push(_,y,y+1)}}let v=new ie;v.setAttribute("position",new Lt(o,3)),v.setAttribute("uv",new Lt(l,2)),v.setIndex(c),v.computeVertexNormals();let m=v.attributes.normal;for(let g=0;g<r;g++){let _=g*(e+1),b=_+e,y=m.getX(_)+m.getX(b),E=m.getY(_)+m.getY(b),S=m.getZ(_)+m.getZ(b),x=Math.hypot(y,E,S)||1;m.setXYZ(_,y/x,E/x,S/x),m.setXYZ(b,y/x,E/x,S/x)}return v}var Ae=(s,t=16)=>new fr(s.map(e=>new I(...e))).getPoints(t);var nt=Math.PI*2,Ot=(s,t=0,e=1)=>s<t?t:s>e?e:s,at=(s,t,e)=>s+(t-s)*e,Ci=(s,t,e)=>{let i=Ot((e-s)/(t-s));return i*i*(3-2*i)},le=(s,t,e,i)=>t+(s-t)*Math.exp(-e*i),ci=(s,t)=>{let e=(t-s)%nt;return e>Math.PI&&(e-=nt),e<-Math.PI&&(e+=nt),e},k=(s=1,t)=>t===void 0?Math.random()*s:s+Math.random()*(t-s),ud=(s,t)=>Math.floor(k(s,t+1)),Ir=s=>s[Math.floor(Math.random()*s.length)],dd=s=>{for(let t=s.length-1;t>0;t--){let e=Math.floor(Math.random()*(t+1));[s[t],s[e]]=[s[e],s[t]]}return s};function ln(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+e()*(n-i),e.pick=i=>i[Math.floor(e()*i.length)],e}var Ko=(s,t)=>{let e=Math.imul(s,374761393)+Math.imul(t,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function Fc(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i,a=n*n*(3-2*n),o=r*r*(3-2*r);return at(at(Ko(e,i),Ko(e+1,i),a),at(Ko(e,i+1),Ko(e+1,i+1),a),o)}function Lr(s,t,e=4){let i=0,n=.5,r=0;for(let a=0;a<e;a++)i+=n*Fc(s,t),r+=n,s=s*2.03+17.1,t=t*2.03+9.2,n*=.5;return i/r}function Dr(s){if(s=Math.round(s),s<1e4)return String(s);if(s<1e8){let e=s/1e4;return(e<100?e.toFixed(1):Math.round(e))+"\u4E07"}let t=s/1e8;return(t<100?t.toFixed(1):Math.round(t))+"\u4EBF"}var Nr=s=>(s=Math.max(0,Math.floor(s)),String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"));var hn=86,zc=-.42,Oc=3.7,fd=8.1,pd=1;function md(s){Oc=3.7+s*41.3,fd=8.1+s*17.9,pd=s%2?-1:1}var cn=s=>pd*(26*Math.sin(s*.026+.9)+9*Math.sin(s*.067+2)+12);function os(s,t){let e=cn(t+.5)-cn(t-.5);return Math.abs(s-cn(t))/Math.sqrt(1+e*e)}var Ux=(s,t)=>hn+5+(Fc(Math.atan2(t,s)*5+40,Oc)-.5)*12;function Zo(s,t){let e=Math.hypot(s,t),i=.25+Math.pow(Lr(s*.022+Oc,t*.022+fd,3),1.5)*3.4;i=at(.5,i,Ci(9,24,e)),i=at(-.85,i,Ci(2.6,9,os(s,t)));let n=e-Ux(s,t);return n>0&&(i-=Ci(0,16,n)*30+n*.25-Lr(s*.09,t*.09,3)*Math.min(9,n*.8)),i}var Je=512,Gs=new Float32Array(Je*Je);function gd(){for(let t=0;t<Je;t++)for(let e=0;e<Je;e++)Gs[t*Je+e]=Zo(((e+.5)/Je-.5)*Hs,((t+.5)/Je-.5)*Hs);Gt.uHeight.value?.dispose?.();let s=new Ln(Gs,Je,Je,rs,ai);s.minFilter=s.magFilter=He,s.needsUpdate=!0,Gt.uHeight.value=s}function Bc(s,t){let e=Ot((s/Hs+.5)*Je-.5,0,Je-1.001),i=Ot((t/Hs+.5)*Je-.5,0,Je-1.001),n=e|0,r=i|0,a=e-n,o=i-r,l=r*Je+n;return(Gs[l]*(1-a)+Gs[l+1]*a)*(1-o)+(Gs[l+Je]*(1-a)+Gs[l+Je+1]*a)*o}var Zt=(s,t)=>Math.max(Bc(s,t),zc-.28);function kc(s,t,e,i,n,r,a,o=14,l=30){let c=ln(a*977+5),h=[],f=[],u=[],d=[],p=5+Math.floor(c()*4),v=c()*nt,m=[c.range(-.18,.18)*n,c.range(-.18,.18)*n],g=c.range(.75,1.2),_=c.range(.02,.09),b=c.range(.02,.16),y=c.range(.75,1.5);for(let M=0;M<=o;M++){let w=1-Math.pow(1-M/o,1.35);for(let T=0;T<=l;T++){let P=T/l*nt,D=T%l,N=D/l*nt,U=Math.abs(Math.sin(N*p*.5+v+Math.sin(w*4+v)*.35)),O=1-U,V=Lr(Math.cos(N)*1.7+a*3.1,Math.sin(N)*1.7+w*3,3),B=Math.pow(1-Math.pow(w,1.25+y*.5),.85)*(.72+.34*U*(.4+.6*w)+.42*(V-.5)*2*(.4+w*.5));B*=1+_*Math.sin(w*17+V*9),B*=Math.sqrt(Math.max(0,1-Math.pow(w,9))),M===o&&(B=0);let $=w*w,q=w*n*(.93+.12*V*(M===o?0:1))+(M===o?.02*n:0);h.push(Math.cos(P)*B*r+m[0]*$,q-(M===0?.6+n*.05:0),Math.sin(P)*B*r*g+m[1]*$),f.push(w,Math.min(1,O*1.1+(.5-V)*.7),0),u.push(P/nt,w)}}for(let M=0;M<o;M++)for(let w=0;w<l;w++){let T=M*(l+1)+w,P=T+l+1;d.push(T,P,T+1,T+1,P,P+1)}let E=new ie;E.setAttribute("position",new Lt(h,3)),E.setAttribute("uv",new Lt(u,2)),E.setIndex(d),E.computeVertexNormals();let S=E.attributes.normal;for(let M=0;M<=o;M++){let w=M*(l+1),T=w+l,P=new I(S.getX(w)+S.getX(T),S.getY(w)+S.getY(T),S.getZ(w)+S.getZ(T)).normalize();S.setXYZ(w,P.x,P.y,P.z),S.setXYZ(T,P.x,P.y,P.z)}let x=s.col.length;s.color([0,0,0]).still().add(E,[t,e,i]);for(let M=0;M<f.length/3;M++)s.col[x+M*4]=f[M*3],s.col[x+M*4+1]=Math.max(0,f[M*3+1]),s.col[x+M*4+2]=c.last??0,s.col[x+M*4+3]=0}function vd(s,t,e,i,n,r,a){let o=ln(r),l=o.range(3.6,5.4)*n,c=o()*nt,h=o.range(.5,1.5)*n,f=[];for(let p=0;p<=6;p++){let v=p/6;f.push([t+Math.cos(c)*h*(v*v+.35*Math.sin(v*6)),e-.3+l*v,i+Math.sin(c)*h*(v*v+.35*Math.sin(v*6+1))])}let u=Ae(f,11);s.color(a.bark,a.bark2).swing(4,0,0,0,0).tube(u,p=>at(.24,.07,p)*n,7);let d=5+Math.floor(o()*3);for(let p=0;p<d;p++){let v=.45+.57*(p/(d-1)),m=u[Math.min(11,Math.round(v*11))],g=c+p*2.4+o()*.8,_=(1-v)*2.4*n+.35*n,b=at(1.5,.95,v)*n*o.range(.8,1.15),y=m.x+Math.cos(g)*_,E=m.z+Math.sin(g)*_,S=m.y+o.range(-.1,.25)*n;s.color(a.bark).swing(4,0,0,0,0).tube([[m.x,m.y-.25*n,m.z],[(m.x+y)/2,S-.12*n,(m.z+E)/2],[y,S,E]],[.07*n,.05*n,.03*n],5),s.color(a.leafLo,a.leafHi,-1).swing(4,0,0,.05,o()*6);for(let x=0;x<4;x++){let M=o()*nt,w=x===0?0:b*.62;s.ball([y+Math.cos(M)*w,S+(x===0?.12*n:o.range(-.05,.08)*n),E+Math.sin(M)*w],[b*(x?.62:.85),.26*n,b*(x?.6:.8)],[o.range(-.12,.12),o()*3,o.range(-.12,.12)],12,T=>{let P=1+.17*Math.sin(Math.atan2(T.z,T.x)*9+x)*Math.hypot(T.x,T.z);T.x*=P,T.z*=P,T.y<0&&(T.y*=.35)})}}}function _d(s,t,e,i,n,r,a){let o=ln(r),l=o.range(1.7,2.3)*n,c=o()*nt,h=[t+Math.cos(c)*.6*n,e+l,i+Math.sin(c)*.6*n];s.color(a.bark,a.bark2).still().tube(Ae([[t,e-.3,i],[t-Math.cos(c)*.28*n,e+l*.4,i+.1*n],h],7),u=>at(.22,.12,u)*n,7);let f=4+Math.floor(o()*2);for(let u=0;u<f;u++){let d=c+u/f*nt+o()*.6,p=o.range(1,1.9)*n,v=[h[0]+Math.cos(d)*p,h[1]+o.range(.5,1.3)*n,h[2]+Math.sin(d)*p];s.color(a.bark).still().tube(Ae([h,[(h[0]+v[0])/2+o.range(-.2,.2)*n,h[1]+.2*n,(h[2]+v[2])/2],v],6),m=>at(.11,.03,m)*n,5),s.color(a.petalLo,a.petalHi,-1).swing(4,0,0,.08,o()*6);for(let m=0;m<4;m++){let g=o.range(.42,.78)*n;s.ball([v[0]+o.range(-.6,.6)*n,v[1]+o.range(-.15,.4)*n,v[2]+o.range(-.6,.6)*n],[g*1.25,g*.72,g*1.2],[0,o()*3,0],13,_=>_.multiplyScalar(1+.16*Math.sin(_.x*8+m*2)*Math.cos(_.y*7+_.z*8)))}}}function yd(s,t,e,i,n,r,a){let o=ln(r),l=(c,h,f,u,d,p)=>{let v=[c[0]+Math.cos(h)*Math.sin(f)*u,c[1]+Math.cos(f)*u,c[2]+Math.sin(h)*Math.sin(f)*u];if(s.color(a.bark,p?a.bark2:a.bark).still().tube([c,[(c[0]+v[0])/2+o.range(-.15,.15)*u,(c[1]+v[1])/2,(c[2]+v[2])/2+o.range(-.15,.15)*u],v],[d,d*.72,d*.45],6),p<3)for(let m=0;m<2+(p===0);m++)l(v,h+o.range(-1.5,1.5)+m*2,Math.min(1.5,f+o.range(-.1,.7)),u*.66,d*.48,p+1)};l([t,e-.3,i],o()*6,.15,1.7*n,.24*n,0)}function Md(s,t,e,i,n,r,a){let o=ln(r);for(let l=0;l<9;l++){let c=t+o.range(-1.2,1.2)*n,h=i+o.range(-1.2,1.2)*n,f=o.range(3.6,6)*n,u=o()*nt,d=o.range(.2,.9)*n,p=Ae([[c,e-.2,h],[c+Math.cos(u)*d*.25,e+f*.55,h+Math.sin(u)*d*.25],[c+Math.cos(u)*d,e+f,h+Math.sin(u)*d]],8);s.color(a.bam,a.bamHi).swing(4,0,0,.03,l).tube(p,v=>(.055-v*.03)*n*(1+.18*(Math.round(v*8)%2)),5);for(let v=0;v<10;v++){let m=p[3+Math.floor(o()*6)],g=o()*nt,_=o.range(.5,.9)*n;s.color(a.leafLo,a.leafHi,-1).swing(4,0,0,.1,v+l).ball([m.x+Math.cos(g)*_*.5,m.y-.1*n,m.z+Math.sin(g)*_*.5],[_*.55,.02*n,.075*n],[0,-g,-.45],5)}}}function xd(s,t,e,i=.5,n=0,r=16){let a=new tn(2,2,r,r),o=a.attributes.position;for(let l=0;l<o.count;l++){let c=o.getX(l),h=o.getY(l),f=Math.max(0,(Math.abs(c)-n)/(1-n))*Math.sign(c),u=Math.max(Math.abs(f),Math.abs(h)),d=Math.min(Math.abs(f),Math.abs(h))/Math.max(u,1e-4),p=e*Math.pow(1-u,1.55)+i*Math.pow(u,6)*Math.pow(d,3.2),v=1+.07*Math.pow(u,6)*Math.pow(d,3);o.setXYZ(l,c*s*.5*v,p,-h*t*.5*v)}return a.computeVertexNormals(),a}function bd(s,t,e,i,n,r,a,o=.5,l=0){s.color(r,null).add(xd(e,i,n,o,l),[0,t,0]),s.color(a.eave).add(xd(e*.985,i*.985,n*.9,o,l),[0,t-.09,0],[0,0,0],[1,1,1]);for(let c of[-1,1])for(let h of[-1,1]){let f=[];for(let u=0;u<=8;u++){let d=u/8,p=l+(1-l)*d,v=1+.09*Math.pow(d,6);f.push([c*p*e*.5*v,t+n*Math.pow(1-d,1.55)+o*Math.pow(d,6)+.05+(u===8?.14:0),h*d*i*.5*v])}s.color(a.gold).tube(f,.06,5)}l>0&&s.color(a.gold).box([0,t+n+.06,0],[e*l*1.04,.16,.14])}function Hc(s,t,e,i,n,r,a,o=1){s.push([t,e,i],[0,r,0],n).still(),s.color(a.stone,a.stoneHi).box([0,-.2,0],[5,1,5]).box([0,.35,0],[4.5,.28,4.5]).box([0,0,2.75],[1.6,.5,.7]);let l=.48,c=3.6;for(let h=0;h<o;h++){let f=h?1.7:2.6;for(let u of[-1,1])for(let d of[-1,1])s.color(a.pillar).cyl([u*c*.44,l+f/2,d*c*.44],.13,.12,f,[0,0,0],8),s.color(a.gold).cyl([u*c*.44,l+.08,d*c*.44],.19,.17,.16,[0,0,0],8);s.color(a.pillar).box([0,l+f-.15,c*.44],[c,.2,.12]).box([0,l+f-.15,-c*.44],[c,.2,.12]).box([c*.44,l+f-.15,0],[.12,.2,c]).box([-c*.44,l+f-.15,0],[.12,.2,c]),o>1&&s.color(a.lamp,null,.8).box([0,l+f*.5,0],[c*.74,f*.8,c*.74]);for(let u of[-1,1])s.color(a.pillar).box([u*c*.44,l+.5,0],[.07,.08,c*.84]).box([u*c*.44,l+.25,0],[.05,.06,c*.84]);if(bd(s,l+f,c*1.62,c*1.62,h===o-1?1.75:1.1,a.tile,a,.62),h===0)for(let u of[-1,1])for(let d of[-1,1])s.color(a.lamp,null,1.6).ball([u*c*.74,l+f-.42,d*c*.74],[.17,.22,.17],[0,0,0],8);l+=f+.75,c*=.8}s.color(a.gold).ball([0,l+1,0],[.18,.18,.18],[0,0,0],8).cone([0,l+1.1,0],.1,.6),s.pop()}function Sd(s,t,e,i,n,r,a){s.push([t,e,i],[0,r,0],n).still();for(let o of[-1,1])s.color(a.stone,a.stoneHi).box([o*2.6,.3,0],[.9,1,1.2]),s.color(a.pillar).cyl([o*2.6,2.6,0],.22,.2,4.4,[0,0,0],10);s.color(a.pillar).box([0,4,0],[6.4,.32,.3]).box([0,3.2,0],[5.4,.22,.22]),s.color(a.tile).box([0,3.6,.02],[1.8,.6,.3]),s.color(a.gold,null,.25).box([0,3.6,.19],[1.5,.36,.04]),bd(s,4.3,7.4,2.2,.9,a.tile,a,.5,.6),s.pop()}function Gc(s,t,e,i,n){s.push([t,e,i]).still(),s.color(n.stone,n.stoneHi).cyl([0,.1,0],.4,.32,.4,[0,0,0],6).cyl([0,.75,0],.13,.11,1,[0,0,0],6).cyl([0,1.3,0],.18,.34,.16,[0,0,0],6),s.color(n.lamp,null,2.2).cyl([0,1.6,0],.22,.22,.42,[0,0,0],6),s.color(n.stone,n.stoneHi).cyl([0,1.93,0],.5,.1,.28,[0,0,0],6).ball([0,2.12,0],.09,[0,0,0],6),s.pop()}function wd(s,t,e,i,n,r,a){s.push([t,e,i],[r.range(-.3,.3),r()*6,r.range(-.3,.3)],n).still(),s.color(a.iron,a.ironHi).add(new Ti(.2,.2,3.2,4),[0,1.2,0],[0,0,0],[1,1,.25]),s.color(a.gold).box([0,2.85,0],[.85,.16,.2]),s.color(a.pillar).cyl([0,3.3,0],.08,.08,.8,[0,0,0],6),s.color(a.gold).ball([0,3.75,0],.13,[0,0,0],6),s.pop()}function Td(s,t,e,i,n,r){s.push([t,e,i],[0,n,.04]).still().color(r.stone,r.stoneHi).box([0,.15,0],[1.5,.5,.8]).box([0,1.4,0],[1.05,2.2,.28]).ball([0,2.5,0],[.55,.32,.16],[0,0,0],10),s.color(r.gold,null,.1);for(let a=0;a<4;a++)s.box([.25,2.1-a*.4,.15],[.16,.24,.02]).box([-.2,2.1-a*.4,.15],[.16,.24,.02]);s.pop()}function Vc(s,t,e,i,n,r,a){s.push([t,e,i],[0,n,0]).still();let o=14;for(let l=0;l<o;l++){let c=(l+.5)/o-.5,h=.95*(1-4*c*c);if(s.color(a.stone,a.stoneHi).box([c*r,h-.1,0],[r/o+.03,.22,2.6],[0,0,-8*c*.95/r]),l%2===0)for(let f of[-1,1])s.color(a.pillar).box([c*r,h+.38,f*1.22],[.1,.8,.1])}for(let l of[-1,1])s.color(a.pillar).tube(Array.from({length:9},(c,h)=>{let f=h/8-.5;return[f*r,.95*(1-4*f*f)+.75,l*1.22]}),.06,5);s.pop()}function Ed(s,t,e,i,n,r,a,o){let l=ln(r),c=6+Math.floor(l()*5),h=l.range(3,6);s.still().color(a,o);for(let f=0;f<c;f++){let u=(f/(c-1)-.5)*2,d=(1-Math.abs(u)*.62)*l.range(.85,1.25);s.ball([t+u*h*n,e+d*.35*n,i+l.range(-.8,.8)*n],[d*1.5*n,d*.85*n,d*1.2*n],[0,0,0],10,p=>{p.y<0&&(p.y*=.3)})}}var Wt=si,Wc={bark:Wt("#4a3526"),bark2:Wt("#6b4c33"),stone:Wt("#8f8673"),stoneHi:Wt("#c9bfa6"),pillar:Wt("#a8321f"),gold:Wt("#e0ae45"),eave:Wt("#5b3a24"),tile:Wt("#1f5f7a"),lamp:Wt("#ffb24d"),iron:Wt("#3a4048"),ironHi:Wt("#a9b6bd"),bam:Wt("#3f7d4c"),bamHi:Wt("#8fbf6a"),leafLo:Wt("#123b33"),leafHi:Wt("#3a8a68"),petalLo:Wt("#c9546a"),petalHi:Wt("#ffd0cf")},Ur=[{id:"jiangshan",name:"\u5343\u91CC\u6C5F\u5C71",sub:"\u77F3\u9752\u77F3\u7EFF\uFF0C\u6CE5\u91D1\u4E3A\u9AA8",seed:1,char:"\u5C71",pal:Wc,trees:{pine:34,blossom:22,bamboo:14,dead:0},petal:Wt("#ff9fae"),uni:{uPalA:"#1c5fa6",uPalB:"#23806a",uPalC:"#8f5a2c",uGround:"#887048",uGrass:"#33694b",uWater:"#2c7a86"},glow:0,env:[{sun:[1.7,1.3,.82],dir:[.55,.72,.42],sky:[.42,.52,.6],bn:[.36,.28,.18],fog:[.52,.38,.2],rim:[1,.78,.42],ex:1,n:0},{sun:[2,1.12,.55],dir:[.72,.42,.3],sky:[.42,.4,.52],bn:[.4,.24,.16],fog:[.6,.27,.12],rim:[1.3,.62,.25],ex:1,n:.25},{sun:[.42,.62,1],dir:[-.4,.7,.45],sky:[.17,.25,.42],bn:[.12,.13,.17],fog:[.07,.13,.24],rim:[.45,.75,1.2],ex:1.08,n:1},{sun:[.95,.42,.36],dir:[-.3,.75,.3],sky:[.26,.16,.27],bn:[.2,.09,.08],fog:[.25,.05,.06],rim:[1.3,.4,.3],ex:1.05,n:1}]},{id:"yanyuan",name:"\u8D64\u7130\u708E\u6E0A",sub:"\u4E39\u7802\u4F5C\u5C71\uFF0C\u7194\u91D1\u4E3A\u6C34",seed:2,char:"\u7130",pal:{...Wc,bark:Wt("#241a1a"),bark2:Wt("#4a2a22"),leafLo:Wt("#5a1a14"),leafHi:Wt("#d9572a"),petalLo:Wt("#a82a18"),petalHi:Wt("#ff9a45"),tile:Wt("#3a2430"),stone:Wt("#4d4340"),stoneHi:Wt("#8a7468")},trees:{pine:8,blossom:24,bamboo:0,dead:26},petal:Wt("#ff7a2a"),uni:{uPalA:"#d8482a",uPalB:"#7c2430",uPalC:"#2b1d24",uGround:"#6b3f30",uGrass:"#5a2a26",uWater:"#ff5a14"},glow:1,env:[{sun:[1.7,1,.62],dir:[.6,.6,.4],sky:[.42,.3,.34],bn:[.42,.18,.1],fog:[.42,.15,.08],rim:[1.4,.55,.2],ex:1,n:.2},{sun:[1.6,.72,.4],dir:[.7,.42,.2],sky:[.32,.2,.3],bn:[.42,.14,.07],fog:[.5,.15,.09],rim:[1.5,.5,.2],ex:1.05,n:.6},{sun:[.7,.45,.62],dir:[-.4,.7,.4],sky:[.22,.17,.34],bn:[.34,.11,.06],fog:[.2,.06,.1],rim:[1.4,.5,.4],ex:1.1,n:1},{sun:[1.1,.4,.3],dir:[-.3,.75,.3],sky:[.28,.13,.2],bn:[.4,.1,.05],fog:[.3,.05,.04],rim:[1.6,.45,.25],ex:1.08,n:1}]},{id:"yuegong",name:"\u5BD2\u6708\u743C\u5BAB",sub:"\u7389\u9AA8\u51B0\u808C\uFF0C\u5B64\u8F6E\u7167\u96EA",seed:3,char:"\u6708",pal:{...Wc,bark:Wt("#3a3a4a"),bark2:Wt("#6a6a7c"),leafLo:Wt("#2b5a72"),leafHi:Wt("#f0f7ff"),petalLo:Wt("#b8486c"),petalHi:Wt("#ffe6ee"),tile:Wt("#2b4a86"),stone:Wt("#8b9ab0"),stoneHi:Wt("#e8f0fa"),pillar:Wt("#f0f2f5"),lamp:Wt("#8fdcff")},trees:{pine:40,blossom:20,bamboo:0,dead:6},petal:Wt("#eaf6ff"),uni:{uPalA:"#eef6ff",uPalB:"#7fb2d8",uPalC:"#3b5688",uGround:"#8397ae",uGrass:"#a9bccf",uWater:"#4aa6d8"},glow:.35,env:[{sun:[.95,1.1,1.35],dir:[.45,.72,.4],sky:[.32,.4,.56],bn:[.22,.26,.36],fog:[.26,.36,.52],rim:[.6,.85,1.2],ex:.95,n:.4},{sun:[1.1,.85,1.1],dir:[.65,.45,.3],sky:[.32,.32,.52],bn:[.24,.2,.32],fog:[.28,.22,.4],rim:[1,.7,1.2],ex:.95,n:.5},{sun:[.5,.75,1.2],dir:[-.4,.7,.4],sky:[.16,.24,.44],bn:[.1,.14,.22],fog:[.08,.16,.32],rim:[.5,.9,1.5],ex:1.05,n:1},{sun:[.7,.45,1.05],dir:[-.3,.75,.3],sky:[.2,.15,.4],bn:[.13,.09,.2],fog:[.14,.07,.26],rim:[1,.5,1.5],ex:1.05,n:1}]}],zx=Oe({frag:`
  vec2 q=vW.xz; float n1=fbm(q*.045+3.), n2=vn(q*.7), n3=fbm(q*.35);
  vec3 silk=uGround*(.78+.42*fbm(q*.12+9.)); silk=mix(silk,silk*vec3(.72,.7,.66),smoothstep(.55,.75,n3)*.5);
  float g=smoothstep(.47,.58,n1+(n2-.5)*.10+(n3-.5)*.12);
  vec3 grass=mix(uGrass,uPalB,.45*n3)*(.72+.5*n2);
  alb=mix(silk,grass,g*.92);
  alb*=1.-.3*smoothstep(.0,.5,g)*smoothstep(1.,.5,g);          // \u8349\u7F18\u58A8\u6655
  float dotp=smoothstep(.80,.9,vn(q*2.6))*smoothstep(.4,.6,n3); alb=mix(alb,alb*.55,dotp*.5); // \u82D4\u70B9
  float wet=smoothstep(.45,-.4,vW.y)*step(-3.,vW.y); alb=mix(alb,uPalC*.55,wet*.55);
  // \u9661\u5761\u663E\u5CA9\uFF1A\u77F3\u9752\u77F3\u7EFF + \u76B4\u7EBF
  float sl=smoothstep(.86,.62,N.y); float t=clamp((vW.y+26.)/27.,0.,1.);
  float st=vn(vec2(atan(q.y,q.x)*36.,vW.y*.35)); vec3 rock=mix(uPalC,uPalB,smoothstep(.35,.85,t+(st-.5)*.3)); rock=mix(rock,uPalA,smoothstep(.75,1.05,t+(n3-.5)*.4)*.7);
  rock*=.62+.6*st; rock*=1.-.45*smoothstep(.62,.7,vn(vec2(atan(q.y,q.x)*90.,vW.y*.9+n3*4.)));
  alb=mix(alb,rock,sl);
  // \u4E2D\u592E\u592A\u6781\u77F3\u576A
  float r=length(q); if(r<9.6){
    float a=atan(q.y,q.x); vec2 u=q/6.; float R=length(u);
    float yy=step(0.,u.x); yy=mix(yy,1.,step(length(u-vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u+vec2(0.,.5)),.5));
    yy=mix(yy,0.,step(length(u-vec2(0.,.5)),.15)); yy=mix(yy,1.,step(length(u+vec2(0.,.5)),.15));
    vec3 pv=mix(vec3(.10,.095,.09),vec3(.60,.55,.45),yy);
    float seg=8.*a/6.28318+.5, sx=fract(seg)-.5; float bar=0.; float id=floor(mod(seg,8.));
    for(int k=0;k<3;k++){ float rr=6.75+float(k)*.62; float on=step(abs(r-rr),.17)*step(abs(sx)*6.28*r/8.,1.25); float br=step(.5,fract(floor(id/pow(2.,float(k)))*.5)); on*=mix(1.,step(.22,abs(sx)*6.28*r/8.),br); bar=max(bar,on); }
    pv=mix(pv,vec3(.42,.37,.29),step(6.,r)); pv=mix(pv,vec3(.85,.62,.22),bar);
    float ring=smoothstep(.09,.03,abs(r-6.12))+smoothstep(.12,.05,abs(r-9.)); pv=mix(pv,vec3(.75,.55,.2),clamp(ring,0.,1.));
    float jt=smoothstep(.03,.0,abs(fract(r*.62)-.5)-.47); pv*=.78+.35*fbm(q*1.3); pv*=1.-.25*jt*step(6.,r);
    alb=mix(alb,pv,smoothstep(9.55,9.2,r+(n2-.5)*.6)); }
  rim=.05; edge=.35; wrap=.25;`}),Ox=Oe({occl:!0,frag:`
  float t=vC.r, cr=vC.g; float n=fbm(vec2(vUv.x*26.,t*5.)), n2=vn(vec2(vUv.x*70.,t*9.));
  vec3 c=mix(uPalC,uPalB,smoothstep(.12,.42,t+(n-.5)*.35)); c=mix(c,uPalA,smoothstep(.42,.86,t+(n-.5)*.45));
  c*=.72+.55*n; c=mix(c,c*vec3(.26,.27,.34),clamp(cr*.62,0.,.7));
  c*=1.-.5*smoothstep(.6,.72,vn(vec2(vUv.x*52.+n*3.,t*13.)))*(.35+.65*(1.-t));  // \u62AB\u9EBB\u76B4
  float gv=vn(vec2(vUv.x*34.+sin(t*9.)*.5,t*2.2)); float gl=smoothstep(.03,.0,abs(gv-.55))*smoothstep(.2,.5,t)*smoothstep(1.,.8,t)*smoothstep(.5,.62,n2+.12)*(1.-uNight*.4); c=mix(c,vec3(.9,.62,.2),gl*.32); // \u6CE5\u91D1\u52FE\u52D2
  alb=c; rim=.28;`}),Bx="{ float k=aAnim.z; if(k>0.){ float s=sin(uReal*1.3+w.x*.35+w.z*.3+aAnim.w)+.5*sin(uReal*2.7+w.x+aAnim.w); w.xyz+=vec3(s*k,.3*s*k,.6*s*k); } }",kx=Oe({occl:!0,vHead:"in vec4 aAnim;",world:Bx,frag:`float n=vn(vW.xz*4.+vW.y*5.);
    if(vC.a<-.5){ emis=vec3(0.); vec3 a=abs(N); vec2 q=a.y>.5?vW.xz:(a.x>a.z?vW.zy:vW.xy); float c=vn(q*2.2)*6.28; vec2 r=mat2(cos(c),-sin(c),sin(c),cos(c))*q;
      float s1=vn(r*vec2(26.,5.)), s2=vn(r.yx*vec2(22.,4.)+9.); float st=max(s1,s2); float isP=step(vC.g,vC.r); float dab=vn(q*7.)*.6+vn(q*13.)*.4; alb=mix(mix(alb*.42,alb*1.5,smoothstep(.42,.86,st)), mix(alb*vec3(.72,.42,.5),alb*1.12,smoothstep(.3,.56,dab)), isP); alb*=mix(.55,1.12,smoothstep(-.3,.9,N.y)); wrap=.2; }
    else alb*=.8+.4*n; emis*=mix(.35,1.6,uNight)*(.9+.1*sin(uReal*5.+vW.x)); `}),Hx=Oe({vHead:"in vec4 aAnim;",world:"w.x+=sin(uReal*.03+w.z*.02)*6.;",frag:"alb=mix(alb,uFog*1.1,.35); wrap=.5; rim=.5; edge=.45; alb*=.9+.2*fbm(vW.xz*.12+vW.y*.2);"}),Gx=Ri({vertexShader:"out vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:`in vec3 vW;
  void main(){ vec2 q=vW.xz; float gy=groundY(q); float d=vW.y-gy; if(d<0.||gy<-3.) discard;
    float sh=smoothstep(0.,.3,d); float w1=fbm(q*.5+vec2(0.,uTime*.35)), w2=fbm(q*.9+vec2(uTime*.2,uTime*.5));
    float ln=smoothstep(.055,.0,abs(fract((q.y*.55+w1*2.6)*1.)-.5)*.5)*smoothstep(.45,.6,w2);  // \u4F20\u7EDF\u6C34\u7EB9\u7EBF
    vec3 c=uWater*(.55+.6*w1)*(uSky+uSunCol*.45); c=mix(c,vec3(.95,.97,.92)*(uSky+uSunCol*.4),ln*.55);
    float foam=smoothstep(.1,.02,d+(w2-.5)*.08); c=mix(c,vec3(1.)*(uSky+uSunCol*.45),foam*.7);
    c+=uWater*uWaterGlow*(1.4+2.6*pow(w1,2.)+ln*1.5); 
    vec3 V=normalize(cameraPosition-vW); vec3 H=normalize(V+uSunDir); float sp=pow(max(0.,H.y+(w2-.5)*.12),90.); c+=uSunCol*sp*.7;
    float a=mix(.35,.86,sh); emit(c*a,a); }`}),qc=9e3,ls=64,Vx=Oe({side:ye,vHead:"in vec4 iG; out float vH;",vert:`
  vec2 o=mod(iG.xy-uHero.xz+${ls/2}.,${ls}.)-${ls/2}.; vec2 q=uHero.xz+o; float gy=groundY(q);
  float n1=fbm(q*.045+3.), n3=fbm(q*.35), n2=vn(q*.7); float g=smoothstep(.48,.6,n1+(n2-.5)*.10+(n3-.5)*.12);
  float e=smoothstep(${ls/2}.,${ls/2-5}.,max(abs(o.x),abs(o.y))); float rare=step(.93,fract(iG.z*7.31));
  float s=max(g,rare*.75)*e*(.55+.75*iG.z)*step(9.8,length(q))*step(-.25,gy); vH=p.y;
  float ca=cos(iG.w),sa=sin(iG.w); p.xz=mat2(ca,-sa,sa,ca)*p.xz; n=normalize(vec3(n.x*.3,1.,n.z*.3));
  p*=s; float wv=sin(uReal*1.7+q.x*.4+q.y*.25)+.4*sin(uReal*4.1+q.x*1.3); p.xz+=vec2(.13,.07)*wv*p.y*1.4;
  vec2 dh=q-uHero.xz; float dl=length(dh); float push=smoothstep(1.7,.2,dl); p.xz+=normalize(dh+.001)*push*p.y*1.1; p.y*=1.-.55*push;
  p+=vec3(q.x,gy-.03,q.y);
  vec3 base=mix(uGrass,uPalB,.45*n3)*.85, tip=mix(uGrass,uGround,.45)*1.35; c.rgb=mix(base,tip,vH*1.3);
  float fl=step(.965,fract(iG.z*37.7)); if(fl>.5&&vH>.45) c=vec4(mix(vec3(.95,.45,.42),vec3(1.,.86,.55),step(.5,fract(iG.z*91.))),0.);`,frag:"N=normalize(vec3(vN.x*.2,1.,vN.z*.2)); rim=.0; edge=0.; wrap=.3;",fHead:"in float vH;"}),Wx=new Ge({glslVersion:rn,side:Ve,depthWrite:!1,uniforms:{...Gt},vertexShader:"out vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",fragmentShader:`precision highp float; in vec3 vD; uniform vec3 uFog,uSunCol,uSunDir,uSky; uniform float uReal,uNight; layout(location=0) out vec4 oC; layout(location=1) out vec4 oG;
  float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y); }
  float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
  void main(){ vec3 d=normalize(vD); float y=max(d.y,0.); vec3 top=mix(uSky*.95,uFog,.25)*mix(.9,.35,uNight); vec3 c=mix(uFog*1.06,top,pow(smoothstep(-.02,.75,y),.65));
    // \u65E5\u6708\uFF1A\u53D6\u592A\u9633\u65B9\u4F4D\u3001\u538B\u4F4E\u9AD8\u5EA6\uFF0C\u4F9B\u8FDC\u666F\u6784\u56FE
    vec3 sd=normalize(vec3(uSunDir.x*-.35-.12,.27,-1.)); float ang=acos(clamp(dot(d,sd),-1.,1.)); vec3 disc=mix(vec3(2.3,.62,.26),vec3(1.7,1.85,2.0),uNight);
    disc=mix(disc,vec3(2.2,.35,.25),step(.8,uNight)*smoothstep(.1,.25,uSunCol.r-uSunCol.b));
    float s=smoothstep(.108,.105,ang); c=mix(c,disc*(.82+.25*fbm(d.xy*14.)),s*.92); c+=disc*.16*exp(-ang*5.);
    float cl=smoothstep(.45,.85,fbm(vec2(d.x*2.2+uReal*.004,d.y*11.))); c=mix(c,uFog*1.25+uSunCol*.08,cl*.55*smoothstep(.9,.05,y));
    vec2 sp=d.xy*180./(1.+abs(d.z)); float st=step(.9965,h21(floor(sp)))*smoothstep(.5,.1,length(fract(sp)-.5)); c+=st*uNight*smoothstep(.1,.4,y)*1.6*(.6+.4*sin(uReal*2.+sp.x));
    oC=vec4(c,1.); oG=vec4(0.,0.,0.,0.0005); }`}),qx=Oe({frag:`vec2 q=vW.xz*.013; float a=fbm(q+vec2(uReal*.006,0.)); float b=fbm(q*2.3+a*1.6+vec2(-uReal*.009,uReal*.004)); float k=smoothstep(.25,.8,b);
   vec3 cs=mix(uFog*.82+uSky*.1,(uFog*1.15+uSunCol*.16),k); float ln=smoothstep(.03,.0,abs(b-.5))*.25; cs*=1.-ln; edge=0.; alb=cs*.0; emis=cs; rim=0.;`}),Xx=Oe({side:ye,vHead:"in vec4 iC;",vert:"float fl=sin(uReal*(4.+iC.w)+iC.w*9.); p.y+=abs(p.x)*fl*.55; float a=uReal*.05*(.7+.3*sin(iC.w*7.))+iC.x; float sc=1.5; vec2 cs=vec2(cos(a),sin(a)); p*=sc; p.xz=mat2(cs.y,cs.x,-cs.x,cs.y)*p.xz; p+=vec3(cs.x*iC.y,iC.z+sin(uReal*.6+iC.w)*1.5,cs.y*iC.y);",frag:"rim=.4; edge=0.; wrap=.6;"}),Jo=class{constructor(t){this.root=new ti,t.add(this.root),this.meshes=[],this.grid=new Map,this.obst=[],this.buildShared()}buildShared(){let t=(g,_,b)=>{let y=new we(g,_);return y.frustumCulled=!1,b&&y.layers.enable(1),this.root.add(y),y},e=t(new es(1,48,24),Wx);e.renderOrder=-10;let i=new ur(900,48).rotateX(-Math.PI/2);i.setAttribute("aCol",new $t(new Float32Array(i.attributes.position.count*4).fill(1),4)),this.sea=t(i,qx),this.sea.position.y=-19;let n=new tn(200,200,1,1).rotateX(-Math.PI/2);this.water=t(n,Gx),this.water.position.y=zc,this.water.renderOrder=1;let r=new qt,a=new ie,o=[],l=[];for(let g=0;g<4;g++){let _=g*1.7,b=.035,y=.36+.17*(g%3),E=Math.cos(_)*.2,S=Math.sin(_)*.2,x=Math.cos(_)*.08,M=Math.sin(_)*.08,w=-Math.sin(_)*b,T=Math.cos(_)*b;o.push(x+w,0,M+T,x-w,0,M-T,x+E*.45+w*.7,y*.6,M+S*.45+T*.7,x-w,0,M-T,x+E*.45-w*.7,y*.6,M+S*.45-T*.7,x+E*.45+w*.7,y*.6,M+S*.45+T*.7,x+E*.45+w*.7,y*.6,M+S*.45+T*.7,x+E*.45-w*.7,y*.6,M+S*.45-T*.7,x+E,y,M+S)}for(let g=0;g<o.length/3;g++)l.push(0,1,0);a.setAttribute("position",new Lt(o,3)),a.setAttribute("normal",new Lt(l,3)),r.add(a);let c=new ri,h=r.build();c.index=h.index;for(let g in h.attributes)c.setAttribute(g,h.attributes[g]);let f=ln(4),u=new Float32Array(qc*4);for(let g=0;g<qc;g++)u.set([f()*ls,f()*ls,f(),f()*nt],g*4);c.setAttribute("iG",new Qi(u,4)),c.instanceCount=qc,this.grass=t(c,Vx);let d=new qt;d.color("#ffffff").ball([0,0,0],[.1,.1,.42],[0,0,0],8).tube([[0,.02,.35],[0,.12,.7],[0,.1,.95]],[.05,.035,.03],5).color("#1a1a1a").tube([[0,0,-.35],[0,-.04,-.95]],[.04,.015],4).color("#d03a24",null,.3).ball([0,.14,.98],[.05,.04,.07],[0,0,0],6);for(let g of[-1,1]){let _=new ie;_.setAttribute("position",new Lt([0,0,.2,0,0,-.25,g*.8,0,.22,0,0,-.25,g*.8,0,-.2,g*.8,0,.22,g*.8,0,.22,g*.8,0,-.2,g*1.5,0,-.18],3)),_.setAttribute("normal",new Lt(new Array(27).fill(0).map((b,y)=>y%3===1?1:0),3)),d.color("#ffffff").add(_)}let p=d.build(),v=new ri;v.index=p.index;for(let g in p.attributes)v.setAttribute(g,p.attributes[g]);let m=[];for(let g=0;g<18;g++)m.push(Math.floor(g/6)*2.1+g%6*.045+.5,60+Math.floor(g/6)*32+Math.abs(g%6-2.5)*2.5,12+Math.floor(g/6)*9,f()*6);v.setAttribute("iC",new Qi(new Float32Array(m),4)),v.instanceCount=18,this.cranes=t(v,Xx)}clear(){for(let t of this.meshes)this.root.remove(t),t.geometry.dispose();this.meshes=[],this.grid.clear(),this.obst=[]}addObst(t,e,i){let n={x:t,z:e,r:i};this.obst.push(n);for(let r=Math.floor((t-i-1.5)/4);r<=Math.floor((t+i+1.5)/4);r++)for(let a=Math.floor((e-i-1.5)/4);a<=Math.floor((e+i+1.5)/4);a++){let o=r*1e3+a;this.grid.has(o)||this.grid.set(o,[]),this.grid.get(o).push(n)}}collide(t,e){let i=this.grid.get(Math.floor(t.x/4)*1e3+Math.floor(t.z/4));if(i)for(let a of i){let o=t.x-a.x,l=t.z-a.z,c=a.r+e,h=o*o+l*l;if(h<c*c&&h>1e-6){let f=Math.sqrt(h);t.x=a.x+o/f*c,t.z=a.z+l/f*c}}let n=Math.hypot(t.x,t.z),r=hn-e;n>r&&(t.x*=r/n,t.z*=r/n)}free(t,e,i){if(Math.hypot(t,e)<13+i)return!1;for(let n of this.obst)if(Math.hypot(t-n.x,e-n.z)<n.r+i+1)return!1;return!0}load(t){this.clear();let e=this.def=Ur[t],i=e.pal;md(e.seed),gd();for(let _ in e.uni){let b=Wt(e.uni[_]);Gt[_].value.set(...b)}Gt.uWaterGlow.value=e.glow;let n=(_,b,y=!0)=>{let E=new we(_,b);return E.frustumCulled=!1,y&&E.layers.enable(1),this.root.add(E),this.meshes.push(E),E},r=230,a=new tn(2,2,r,r).rotateX(-Math.PI/2),o=a.attributes.position;for(let _=0;_<o.count;_++){let b=o.getX(_),y=o.getZ(_),E=M=>Math.sign(M)*(Math.abs(M)*.72+.28*Math.pow(Math.abs(M),3))*132,S=E(b),x=E(y);o.setXYZ(_,S,Zo(S,x),x)}a.computeVertexNormals(),a.setAttribute("aCol",new $t(new Float32Array(o.count*4),4)),n(a,zx,!0);let l=ln(e.seed*131+7),c=new qt,h=new qt,f=new qt,u=(_,b,y,E=7)=>{for(let S=0;S<80;S++){let x=l()*nt,M=Math.sqrt(l.range((b/y)**2,1))*y,w=Math.cos(x)*M,T=Math.sin(x)*M;if(os(w,T)>E&&this.free(w,T,_))return[w,T]}return null},d=(_,b)=>Zo(_,b);for(let _=0;_<3;_++){let b=u(4.5,24,66);b&&(Hc(h,b[0],d(...b),b[1],1.15,l()*nt,i),this.addObst(b[0],b[1],3.2))}{let b=cn(30);Vc(h,b,.25,30,Math.atan2(-(cn(31)-cn(29))/2,1)*1,13,i);let y=-34;Vc(h,cn(y),.25,y,Math.atan2(-(cn(y+1)-cn(y-1))/2,1),13,i)}{let _=l()*nt,b=Math.cos(_)*19,y=Math.sin(_)*19;if(os(b,y)>8){Sd(h,b,d(b,y),y,1.2,-_+Math.PI/2,i);let E=-Math.sin(_)*3.1,S=Math.cos(_)*3.1;this.addObst(b+E,y+S,.7),this.addObst(b-E,y-S,.7)}}{let _=u(8,30,62);if(_)for(let b=0;b<15;b++){let y=l()*nt,E=Math.sqrt(l())*8,S=_[0]+Math.cos(y)*E,x=_[1]+Math.sin(y)*E,M=b===0?2.6:l.range(.6,1.3);wd(h,S,d(S,x),x,M,l,i),M>1&&this.addObst(S,x,.35*M)}}for(let _=0;_<17;_++){let b=u(4,17,78,9);if(!b)continue;let y=4+Math.floor(l()*4),E=l()*nt,S=l.range(.8,1.35);for(let x=0;x<y;x++){let M=E+(x%2?0:Math.PI)+l.range(-.7,.7),w=x?l.range(1.1,1.7)*Math.ceil(x/2)*S:0,T=b[0]+Math.cos(M)*w,P=b[1]+Math.sin(M)*w,D=(x?l.range(2.2,4.4)*(1.15-x*.08):l.range(5,7.4))*S,N=D*l.range(.26,.38)+.5;kc(c,T,d(T,P)-.3,P,D,N,_*7+x+e.seed*50),this.addObst(T,P,N*.8)}}let p=e.trees,v=(_,b,y,E,S,x,M,w)=>{for(let T=0;T<_;T++){let P=u(y,E,S,6);if(P){let D=l.range(x,M);b(h,P[0],d(...P),P[1],D,Math.floor(l()*1e6),i),this.addObst(P[0],P[1],w*D)}}};v(p.pine,vd,1.6,15,86,.75,1.25,.4),v(p.blossom,_d,1.6,14,84,.85,1.35,.4),v(p.bamboo,Md,2,18,84,.8,1.15,1),v(p.dead,yd,1.6,14,86,.9,1.6,.4);for(let _=0;_<8;_++){let b=_/8*nt+nt/16,y=Math.cos(b)*11.2,E=Math.sin(b)*11.2;os(y,E)>5&&(Gc(h,y,d(y,E),E,i),this.addObst(y,E,.4))}for(let _=0;_<14;_++){let b=u(1,16,80);b&&(_%3===0?Td(h,b[0],d(...b),b[1],l()*nt,i):Gc(h,b[0],d(...b),b[1],i),this.addObst(b[0],b[1],.6))}for(let _=0;_<64;_++){let b=_/64*nt+l.range(-.04,.04),y=l.range(118,300),E=l.range(26,62)*(.55+y/260),S=E*l.range(.26,.5);for(let x=0;x<6;x++){let M=l()*nt,w=x?S*l.range(.5,1.15):0,T=x?l.range(.32,.74):1;kc(c,Math.cos(b)*y+Math.cos(M)*w,-26,Math.sin(b)*y+Math.sin(M)*w,E*T,S*(x?l.range(.4,.7):.85),_*9+x+300+e.seed*90,12,24)}_%7===3&&Hc(h,Math.cos(b)*y+S*.55,-26+E*.42,Math.sin(b)*y+S*.3,2.2,l()*6,i,3)}let m=Wt("#a9b8bf"),g=Wt("#fffaf0");for(let _=0;_<70;_++){let b=l()*nt,y=l.range(97,260),E=l.range(2.2,5.5)*(.6+y/220);Ed(f,Math.cos(b)*y,l.range(-20,-9)+(_%5===0?l.range(10,26):0),Math.sin(b)*y,E,_+5,m,g)}n(c.build(),Ox),n(h.build(),kx),n(f.build(),Hx,!1),this.setTime(0)}setTime(t,e=0){let i=this.def.env;t=Ot(t,0,i.length-1.0001);let n=Math.floor(t),r=Ci(0,1,t-n),a=i[n],o=i[Math.min(n+1,i.length-1)],l=(c,h,f=1)=>h.value.set(at(a[c][0],o[c][0],r)*f,at(a[c][1],o[c][1],r)*f,at(a[c][2],o[c][2],r)*f);l("sun",Gt.uSunCol),l("dir",Gt.uSunDir),Gt.uSunDir.value.normalize(),l("sky",Gt.uSky),l("bn",Gt.uBounce),l("fog",Gt.uFog),l("rim",Gt.uRim),Gt.uNight.value=at(a.n,o.n,r),this.expo=at(a.ex,o.ex,r)}};var Yx={qing:{robe:"#f1ede2",robeLo:"#5fa9ae",inner:"#2b6f80",trim:"#d9a441",sash:"#c23a24",hair:"#15151c",hairHi:"#33405a",skin:"#f4d3ba",cape:"#2e7f8a",mark:[.8,.12,.08],glow:[.35,1,.95],female:!1},hong:{robe:"#d63a2a",robeLo:"#5c0f22",inner:"#f3dcc0",trim:"#f0b84a",sash:"#ffd9a0",hair:"#1b0f12",hairHi:"#5a2a2a",skin:"#fbdcc8",cape:"#8c1628",mark:[1,.55,.1],glow:[1,.45,.14],female:!0},shuang:{robe:"#e9f3fb",robeLo:"#4d7fd0",inner:"#a9d6f2",trim:"#b9cbe0",sash:"#7fb6ea",hair:"#dfe9f5",hairHi:"#ffffff",skin:"#f7dfd6",cape:"#5d8fd8",mark:[.2,.55,1],glow:[.45,.75,1.25],female:!0},xiao:{robe:"#2b2550",robeLo:"#0f0d22",inner:"#6a4bb0",trim:"#e2c05a",sash:"#9a6cf0",hair:"#17131f",hairHi:"#4c3f78",skin:"#efcdb4",cape:"#4a3a92",mark:[.65,.35,1],glow:[.72,.45,1.3],female:!1}};function jo(s=0){let t=new qt,e=1,i=.042,n=.012,r=[],a=[],o=(h,f)=>[[i*f,0,h],[0,n*f,h],[-i*f,0,h],[0,-n*f,h]],l=[o(0,1),o(e*.86,.82),[[0,0,e],[0,0,e],[0,0,e],[0,0,e]]];for(let h=0;h<2;h++)for(let f=0;f<4;f++){let u=l[h][f],d=l[h][(f+1)%4],p=l[h+1][f],v=l[h+1][(f+1)%4],m=r.length/3;r.push(...u,...d,...p,...v),a.push(m,m+1,m+2,m+1,m+3,m+2)}let c=new ie;return c.setAttribute("position",new Lt(r,3)),c.setIndex(a),c.computeVertexNormals(),t.color("#dfeef2",null,s).add(c),t.color("#e0ae45",null,s*.4).ball([0,0,-.01],[.1,.022,.03],[0,0,0],8).ball([.09,0,.012],.022,[0,0,0],6).ball([-.09,0,.012],.022,[0,0,0],6),t.color("#1f5a60").cyl([0,0,-.12],.016,.018,.2,[Math.PI/2,0,0],6),t.color("#e0ae45").ball([0,0,-.235],.026,[0,0,0],6),t.build()}var $c=class{constructor({n:t=9,len:e=.7,w:i=p=>.03,flat:n=.3,c0:r,c1:a,anchor:o,dir:l=[0,-1,0],side:c=[1,0,0],stiff:h=0,wind:f=1,sc:u=1,emis:d=0}){Object.assign(this,{n:t,seg:e*u/(t-1),w:i,flat:n,anchor:o,dir:l,side:c,stiff:h,wind:f,sc:u}),this.p=Array.from({length:t},()=>new I),this.q=this.p.map(E=>E.clone()),this.init=!1,this.K=6;let p=t*(this.K+1),v=this.geo=new ie;this.P=new Float32Array(p*3),this.N=new Float32Array(p*3);let m=new Float32Array(p*4),g=new Float32Array(p*2),_=[],b=si(r),y=si(a||r);for(let E=0;E<t;E++)for(let S=0;S<=this.K;S++){let x=E*(this.K+1)+S,M=E/(t-1);if(m.set([at(b[0],y[0],M),at(b[1],y[1],M),at(b[2],y[2],M),d],x*4),g.set([S/this.K,M],x*2),E<t-1&&S<this.K){let w=x+this.K+1;_.push(x,x+1,w,w,x+1,w+1)}}v.setAttribute("position",new $t(this.P,3)),v.setAttribute("normal",new $t(this.N,3)),v.setAttribute("aCol",new $t(m,4)),v.setAttribute("uv",new $t(g,2)),v.setIndex(_)}step(t,e,i,n){let{p:r,q:a,n:o,seg:l}=this,c=Ad.set(...this.anchor).applyMatrix4(e),h=Rd.set(...this.dir).transformDirection(e),f=this.sc;if(!this.init||r[0].distanceToSquared(c)>36*f*f){for(let p=0;p<o;p++)r[p].copy(c).addScaledVector(h,l*p),a[p].copy(r[p]);this.init=!0}r[0].copy(c),r[1].copy(c).addScaledVector(h,l),a[1].copy(r[1]);let u=-7.5*f*t*t,d=Math.pow(.035,t);for(let p=2;p<o;p++){let v=r[p],m=a[p],g=(v.x-m.x)*d,_=(v.y-m.y)*d,b=(v.z-m.z)*d;m.copy(v);let y=Math.sin(n*3.1+p*.8+this.anchor[0]*20)*.9+Math.sin(n*5.3+p*1.3)*.5,E=this.wind*f*t*t*(p/o)*3.4;v.x+=g+i.x*E*(1+.35*y)+y*E*.25,v.y+=_+u+E*.35*y,v.z+=b+i.z*E*(1+.35*y),this.stiff&&v.addScaledVector(Fr.copy(c).addScaledVector(h,l*p).sub(v),Math.min(1,this.stiff*t))}for(let p=0;p<3;p++)for(let v=2;v<o;v++){Fr.subVectors(r[v],r[v-1]);let m=Fr.length()||1e-4;r[v].copy(r[v-1]).addScaledVector(Fr,l/m)}}skin(t){let{p:e,n:i,K:n,P:r,N:a}=this,o=Ad.set(...this.side).transformDirection(t),l=0;for(let c=0;c<i;c++){let h=Rd.subVectors(e[Math.min(i-1,c+1)],e[Math.max(0,c-1)]).normalize(),f=Fr.copy(o).addScaledVector(h,-o.dot(h)).normalize(),u=$x.crossVectors(h,f),d=this.w(c/(i-1))*this.sc,p=d*this.flat;for(let v=0;v<=n;v++){let m=v/n*nt,g=Math.cos(m),_=Math.sin(m);r[l]=e[c].x+f.x*g*d+u.x*_*p,r[l+1]=e[c].y+f.y*g*d+u.y*_*p,r[l+2]=e[c].z+f.z*g*d+u.z*_*p;let b=f.x*g*this.flat+u.x*_,y=f.y*g*this.flat+u.y*_,E=f.z*g*this.flat+u.z*_,S=Math.hypot(b,y,E)||1;a[l]=b/S,a[l+1]=y/S,a[l+2]=E/S,l+=3}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0}},Ad=new I,Rd=new I,Fr=new I,$x=new I,Kx=s=>Oe({side:ye,frag:"if(vC.a<-.5){ emis=vec3(0.); float e=min(min(vUv.x,1.-vUv.x)*2.6,(1.-vUv.y)*.95); float w1=smoothstep(.022,.016,e); float w2=smoothstep(.006,.003,abs(e-.034)); float cl=sin(vUv.x*62.)*.012; float wv=smoothstep(.007,.003,abs(vUv.y-.84-cl))*.6*step(.06,e); alb=mix(alb,uTrim,clamp(w1+w2+wv,0.,1.)); } if(!gl_FrontFacing) alb*=.55; alb*=.93+.14*vn(vUv*vec2(60.,8.)); rim=.4; wrap=.12;",fHead:"uniform vec3 uTrim;",uniforms:{uTrim:{value:new I(...si(s))}}}),Zx=Oe({side:ye,frag:"if(!gl_FrontFacing) alb*=.55; rim=.38; wrap=.12;"}),Jx=(s,t)=>Oe({uniforms:{uMark:{value:new I(...s)},uLash:{value:t}},fHead:"uniform vec3 uMark; uniform float uLash;",frag:`
  rim=.18; wrap=.35; edge=.8; vec2 f=vL.xy/vec2(.115,.142); if(vL.z>0.02){
    float ax=abs(f.x); vec2 e=vec2(ax-.40,f.y+.02);
    float br=smoothstep(.035,.012,abs(f.y-.24-.10*(ax-.15)+.5*pow(max(ax-.45,0.),2.)))*step(.17,ax)*step(ax,.66); alb=mix(alb,vec3(.03,.025,.03),br*.85);
    float up=.085*sqrt(max(0.,1.-pow(e.x/.20,2.)))+.05*e.x, lo=-.05*sqrt(max(0.,1.-pow(e.x/.20,2.)))+.05*e.x;
    float in_=step(abs(e.x),.20)*step(lo,e.y)*step(e.y,up); alb=mix(alb,vec3(.93,.92,.9),in_);
    float ir=smoothstep(.088,.075,length(vec2(e.x+.01,(e.y-.018)*1.0)))*in_; alb=mix(alb,mix(vec3(.02,.02,.03),uMark*.35,smoothstep(0.,-.06,e.y)),ir); emis+=vec3(.8)*smoothstep(.022,.012,length(vec2(e.x-.02,e.y-.05)))*ir;
    float ls=smoothstep(.024,.008,abs(e.y-up))*step(abs(e.x),.235); alb=mix(alb,vec3(.02),ls); float tail=smoothstep(.02,.006,abs(e.y-.02-.35*(e.x-.19)))*step(.17,e.x)*step(e.x,.17+.09*uLash+.03); alb=mix(alb,vec3(.02),tail);
    float lp=smoothstep(.0,.015,.052*(1.-pow(abs(f.x)/.17,1.7))-abs(f.y+.60)); alb=mix(alb,vec3(.62,.13,.11),lp*mix(.45,.95,uLash)); alb=mix(alb,vec3(.25,.05,.05),smoothstep(.012,.004,abs(f.y+.60))*step(abs(f.x),.15)*.8);
    alb=mix(alb,vec3(.95,.45,.36),smoothstep(.26,.0,length(vec2(ax-.52,f.y+.27)))*mix(.18,.5,uLash));
    vec2 m=vec2(f.x,f.y-.42); float mk=smoothstep(.0,.02,.075*(1.-abs(m.y)/.115)-abs(m.x)*1.6)*step(abs(m.y),.115); alb=mix(alb,uMark,mk); emis+=uMark*mk*.9;
  }`}),Pd={uHolo:{value:0},uHoloCol:{value:new I(1,.85,.4)}},jx="out vec3 vN,vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }",Qx="in vec3 vN,vW; uniform float uHolo; uniform vec3 uHoloCol; void main(){ vec3 V=normalize(cameraPosition-vW); float f=pow(1.-abs(dot(normalize(vN),V)),2.2); float l=.75+.25*sin(vW.y*7.-uTime*5.); float n=fbm(vW.xy*.8+uTime*.3); float b=smoothstep(.0,3.5,vW.y-uHero.y); emit(uHoloCol*(f*1.25+.05)*l*(.55+.9*n)*uHolo*(.25+.75*b),0.); }",Xc=Ri({vertexShader:jx,fragmentShader:Qx,uniforms:Pd,side:Ei}),Or=Pd,Re=21,Pi=8,zr=class{constructor(t,e,{scale:i=1,holo:n=!1}={}){let r=this.C=Yx[e];this.key=e,this.scale=i,this.scene=t,this.holo=n,this.root=new ti,this.root.scale.setScalar(i),t.add(this.root),this.free=new ti,t.add(this.free);let a=n?Xc:Zx,o=n?Xc:Kx(r.trim),l=n?Xc:Jx(r.mark,r.female?1:0);this.mats={mB:a,mC:o};let c=(w,T,P=a)=>{let D=new we(w,P);return D.frustumCulled=!1,n?D.renderOrder=5:D.layers.enable(1),T.add(D),D},h=(w,T,P,D)=>{let N=new ti;return N.position.set(T,P,D),w.add(N),N},f=r.female,u=f?.158:.19,d=this.j={};d.body=h(this.root,0,0,0),d.hips=h(d.body,0,.99,0),d.torso=h(d.hips,0,.02,0),d.head=h(d.torso,0,.6,.012);for(let w of[-1,1]){let T=w<0?"R":"L";d["arm"+T]=h(d.torso,w*u,.425,0),d["fore"+T]=h(d["arm"+T],0,-.26,0),d["hand"+T]=h(d["fore"+T],0,-.25,0),d["leg"+T]=h(d.hips,w*.082,-.02,0),d["shin"+T]=h(d["leg"+T],0,-.46,0)}let p=new qt,v=f?.108:.135,m=f?.142:.172,g=[[.155,-.06],[v+.012,.03],[v,.1],[v+.02,.18],[m,.3],[m+.012,.37],[m*.86,.445],[.062,.495],[.05,.53]];if(p.color(r.robe).lathe(g,[0,0,0],[0,0,0],[1,1,.74],22),f)for(let w of[-1,1])p.ball([w*.058,.315,.082],[.062,.06,.05],[0,0,0],10);let _=(w,T)=>{let P=.05;for(let D=0;D<g.length-1;D++)T>=g[D][1]&&T<=g[D+1][1]&&(P=at(g[D][0],g[D+1][0],(T-g[D][1])/(g[D+1][1]-g[D][1])));return Math.sqrt(Math.max(0,P*P-w*w))*.74+(f?.03*Math.exp(-Math.pow((T-.3)/.07,2)):0)},b=(w,T,P,D,N)=>{let U=[];for(let O=0;O<=8;O++){let V=O/8,B=at(.5,.1,V),$=at(w,T,Math.pow(V,.9));U.push([$,B,_($,B)+N])}p.color(P).add(t1(U,D))};b(-.052,.085,r.inner,.05,.006),b(.052,-.095,r.inner,.05,.011),b(.062,-.075,r.trim,.012,.016),b(-.062,.065,r.trim,.012,.01),p.color(r.sash).lathe([[v+.02,.03],[v+.024,.045],[v+.02,.115],[v+.012,.13]],[0,0,0],[0,0,0],[1,1,.76],22),p.color(r.trim).lathe([[v+.03,.058],[v+.034,.066],[v+.03,.074]],[0,0,0],[0,0,0],[1,1,.76],22),p.color("#9fe0c0",null,.25).ball([0,.075,(v+.03)*.76],[.026,.026,.014],[0,0,0],10);let y=[[.055,.5],[.12,.47],[m+.05,.405],[m+.075,.345]];p.color(r.cape).add(new yn(y.map(([w,T])=>new Rt(w,T)),40),[0,.012,0],[0,0,0],[1,1,.82],w=>{let T=Math.atan2(w.z,w.x),P=Math.hypot(w.x,w.z),D=Ot((P-.08)/.16);w.y-=D*.05*Math.pow(Math.abs(Math.cos(T*4)),1.5)-D*.02}),p.color(r.trim);{let w=[];for(let T=0;T<=64;T++){let P=T/64*nt,D=m+.077;w.push([Math.cos(P)*D,.357-.05*Math.pow(Math.abs(Math.cos(P*4)),1.5)+.02,Math.sin(P)*D*.82])}p.tube(w,.008,5)}p.color(r.skin).cyl([0,.52,.004],.044,.04,.09,[0,0,0],12),c(p.build(),d.torso),p=new qt,p.color(r.skin).ball([0,.075,0],[.108,.137,.116],[0,0,0],28,w=>{if(w.y<0){let T=-w.y;w.x*=1-(f?.42:.33)*T*T,w.z*=1-.2*T*T,w.z>0&&(w.z+=.05*T)}}),p.add(new Ke(.014,.04,6),[0,.055,.117],[-.28,0,0]);for(let w of[-1,1])p.ball([w*.108,.06,-.005],[.014,.028,.018],[0,0,0],8);let E=p.build();{let w=E.attributes.position;for(let T=0;T<w.count;T++)w.setY(T,w.getY(T)-.075)}let S=c(E,d.head,l);S.position.y=.075,p=new qt,p.color(r.hair,r.hairHi),p.ball([0,.098,-.014],[.121,.138,.124],[0,0,0],26,w=>{let T=.4+.16*Math.abs(w.x)*0-.28*Math.pow(Math.abs(w.x),1.6);w.z>.05&&w.y<T+.05&&(w.z=Math.min(w.z,.05),w.x*=.985),w.y<-.35&&(w.y=-.35-(w.y+.35)*.1)});for(let w of[-1,1])for(let T=0;T<3;T++)p.tube(Ae([[w*(.008+T*.012),.226-T*.006,.066],[w*(.05+T*.012),.197-T*.016,.104],[w*(.098+T*.006),.115-T*.018,.074-T*.012],[w*.112,.055-T*.02,.028-T*.012]],10),P=>.021*Math.sin(Math.PI*(.18+.72*P)),6,[1,.62]);if(f){p.ball([0,.255,-.055],[.066,.06,.06],[0,0,0],14);for(let w of[-1,1])p.add(new en(.05,.021,8,18),[w*.052,.285,-.06],[.3,w*.65,w*.35])}else p.ball([0,.262,-.03],[.05,.056,.05],[0,0,0],14).tube(Ae([[0,.3,-.03],[0,.345,-.06],[0,.32,-.12]],8),w=>.026*(1-w*.7),6);if(p.color(r.trim,null,.2),f){p.tube(Ae([[-.13,.245,-.03],[0,.262,-.085],[.13,.25,-.03]],8),.006,5);for(let w of[-1,1]){p.ball([w*.135,.248,-.03],.014,[0,0,0],6);for(let T=0;T<4;T++)p.ball([w*(.137+T*.001),.225-T*.022,-.028],.0065,[0,0,0],5)}p.add(new en(.02,.006,6,12),[0,.262,.012],[.6,0,0]);for(let w=-2;w<=2;w++)p.cone([w*.02,.252,.01],.008,.055-Math.abs(w)*.008,[.2,0,-w*.3],5)}else{p.cyl([0,.246,-.03],.052,.058,.05,[0,0,0],12,!0).tube([[-.11,.262,-.03],[.11,.262,-.03]],[.006,.003],6);for(let w=-1;w<=1;w++)p.cone([w*.026,.262,.022],.013,.05-Math.abs(w)*.015,[.15,0,-w*.35],5)}c(p.build(),d.head);for(let w of[-1,1]){let T=w<0?"R":"L";p=new qt,p.color(r.robe).tube([[0,.02,0],[w*.012,-.1,0],[0,-.27,0]],[.062,.058,.05],10),c(p.build(),d["arm"+T]),p=new qt,p.color(r.inner).tube([[0,.01,0],[0,-.23,0]],[.045,.034],8),p.color(r.skin).ball([0,-.275,.004],[.022,.042,.03],[0,0,0],8);for(let st=0;st<2;st++)p.tube([[0,-.29,.012-st*.014],[0,-.35,.016-st*.012]],[.009,.006],5);c(p.build(),d["fore"+T]);let P=d["sleeve"+T]=h(d["fore"+T],0,.02,0);p=new qt,p.color(r.robe,r.robe);let D=9,N=18,U=[],O=[],V=[];for(let st=0;st<=D;st++){let ot=st/D;for(let Pt=0;Pt<=N;Pt++){let Y=Pt/N*nt,lt=Math.pow(ot,1.4),Mt=at(.054,.072,ot),Et=at(.054,f?.17:.2,lt),ht=1+.06*ot*Math.sin(Y*5);U.push(Math.cos(Y)*Mt*ht,-ot*.27-.05*lt*(Math.sin(Y)<0?1:.2),Math.sin(Y)*Et*ht-lt*.13),O.push(Pt/N,ot)}}for(let st=0;st<D;st++)for(let ot=0;ot<N;ot++){let Pt=st*(N+1)+ot,Y=Pt+N+1;V.push(Pt,Pt+1,Y,Y,Pt+1,Y+1)}let B=new ie;B.setAttribute("position",new Lt(U,3)),B.setAttribute("uv",new Lt(O,2)),B.setIndex(V),B.computeVertexNormals(),p.add(B);let $=si(r.robe),q=si(r.robeLo),j=si(r.trim);for(let st=0;st<U.length/3;st++){let ot=O[st*2+1],Pt=Math.pow(ot,2)*.75;for(let Y=0;Y<3;Y++)p.col[st*4+Y]=ot>.95?j[Y]:at($[Y],q[Y],Pt)}c(p.build(),P,o),p=new qt,p.color(r.inner).tube([[0,0,0],[0,-.46,0]],[.075,.052],8),c(p.build(),d["leg"+T]),p=new qt,p.color(r.inner).tube([[0,.02,0],[0,-.3,0]],[.054,.044],8),p.color("#26262e").tube([[0,-.24,0],[0,-.42,0]],[.053,.046],8).ball([0,-.445,.05],[.045,.035,.1],[0,0,0],10),p.color(r.trim).cyl([0,-.245,0],.056,.056,.02,[0,0,0],10),c(p.build(),d["shin"+T])}n||(this.sword=c(jo(.25),d.handR),this.sword.rotation.set(Math.PI*.5,0,0),this.sword.position.set(0,-.03,.03),this.rideSword=c(jo(.9),this.free),this.rideSword.visible=!1),this.initSkirt(r,c,o),this.ropes=[];let x=(w,T,P=a)=>{let D=new $c({sc:i,...T});D.par=w,c(D.geo,this.free,P),this.ropes.push(D)},M=f?.95:.78;for(let w=-3;w<=3;w++)x(d.head,{n:10,len:M-Math.abs(w)*.06-(w&1)*.05,w:T=>.056*Math.pow(1-T,.55)*(.75+.5*Math.sin(Math.PI*Math.min(1,T+.25)))+.002,flat:.5,c0:r.hair,c1:r.hairHi,anchor:[w*.028,.1-Math.abs(w)*.014,-.098+Math.abs(w)*.016],dir:[w*.035,-.86,-.42],stiff:3.2,wind:.8});for(let w of[-1,1])x(d.head,{n:8,len:f?.5:.36,w:T=>.014*(1-T*.8),flat:.5,c0:r.hair,c1:r.hairHi,anchor:[w*.106,.075,.03],dir:[w*.1,-1,.05],stiff:5,wind:.6}),x(d.head,{n:11,len:.8,w:T=>.015+.012*T,flat:.1,c0:r.sash,c1:r.sash,anchor:[w*.03,.235,-.07],dir:[w*.4,.1,-.9],side:[0,1,0],wind:1.5},o),x(d.torso,{n:13,len:1.05,w:T=>.028+.022*T,flat:.08,c0:r.sash,c1:r.robeLo,anchor:[w*.05,.07,-.12],dir:[w*.35,-.5,-.8],wind:1.3},o);if(f)for(let w of[-1,1])x(d["fore"+(w<0?"R":"L")],{n:16,len:1.5,w:T=>.05+.035*Math.sin(T*3),flat:.06,c0:r.robe,c1:r.trim,anchor:[0,-.06,-.05],dir:[0,-.4,-.9],wind:1.9},o);x(d.torso,{n:8,len:.74,w:w=>.062+.02*w,flat:.07,c0:r.inner,c1:r.trim,anchor:[0,.04,.132],dir:[0,-1,.12],stiff:6,wind:.5},o),this.t=Math.random()*9,this.cyc=0,this.v=0,this.fly=0,this.cast=0,this.dash=0,this.ult=0,this.lean=0,this.yaw=0,this.sleeve=0,this.pos=new I,this.wind=new I(.5,0,.35),this.hover=0,this.bank=0,this.idleArm=1}initSkirt(t,e,i){this.gap=.3;let n=Re*Pi;this.sp=new Float32Array(n*3),this.sv=new Float32Array(n*3),this.rest=new Float32Array(n*3),this.sInit=!1;let r=t.female;for(let f=0;f<Pi;f++)for(let u=0;u<Re;u++){let d=f/(Pi-1),p=Math.PI/2+this.gap+u/(Re-1)*(nt-2*this.gap),v=1+.07*d*Math.sin(p*9),m=at(r?.135:.155,r?.44:.38,Math.pow(d,r?1.05:.9))*v,g=Math.max(0,-Math.sin(p));this.rest.set([Math.cos(p)*m,.09-d*(r?.99:.93),Math.sin(p)*m*.82-g*d*(r?.16:.07)],(f*Re+u)*3)}let a=(f,u)=>{let d=new ie,p=f*Pi,v=new Float32Array(p*4),m=new Float32Array(p*2),g=[];for(let _=0;_<Pi;_++)for(let b=0;b<f;b++){let y=_*f+b;v.set(u(_/(Pi-1),b),y*4),m.set([b/(f-1),_/(Pi-1)],y*2),_<Pi-1&&b<f-1&&g.push(y,y+1,y+f,y+f,y+1,y+f+1)}return d.setAttribute("position",new $t(new Float32Array(p*3),3)),d.setAttribute("normal",new $t(new Float32Array(p*3),3)),d.setAttribute("aCol",new $t(v,4)),d.setAttribute("uv",new $t(m,2)),d.setIndex(g),d},o=si(t.robe),l=si(t.robeLo),c=si(t.trim),h=si(t.inner);this.gOut=a(Re,(f,u)=>{let d=Math.pow(f,1.9)*.95;return[...[at(o[0],l[0],d),at(o[1],l[1],d),at(o[2],l[2],d)],-1]}),this.gIn=a(Re+1,f=>[h[0]*at(1,.6,f),h[1]*at(1,.6,f),h[2]*at(1,.6,f),0]),e(this.gOut,this.free,i),e(this.gIn,this.free,i)}stepSkirt(t){let e=this.j.hips.matrixWorld.elements,{sp:i,sv:n,rest:r,scale:a}=this,o=Re*Pi,l=[];for(let d of["L","R"]){let p=Yc[0].setFromMatrixPosition(this.j["leg"+d].matrixWorld).clone(),v=Yc[1].setFromMatrixPosition(this.j["shin"+d].matrixWorld).clone(),m=Yc[2].set(0,-.44,.03).applyMatrix4(this.j["shin"+d].matrixWorld).clone();l.push([p,v],[v,m])}let c=!this.sInit||Math.hypot(i[0]-e[12],i[1]-e[13],i[2]-e[14])>5*a;this.sInit=!0;let h=e[12],f=e[14],u=.135*a;for(let d=0;d<Pi;d++){let p=d/(Pi-1),v=at(150,26,Math.pow(p,.6)),m=at(16,5.2,p);for(let g=0;g<Re;g++){let _=(d*Re+g)*3,b=r[_],y=r[_+1],E=r[_+2],S=e[0]*b+e[4]*y+e[8]*E+e[12],x=e[1]*b+e[5]*y+e[9]*E+e[13],M=e[2]*b+e[6]*y+e[10]*E+e[14];if(d===0||c){i[_]=S,i[_+1]=x,i[_+2]=M,n[_]=n[_+1]=n[_+2]=0;continue}let w=Math.sin(this.t*2.6+g*.7+d*.5)*.7+Math.sin(this.t*4.3+g*1.9)*.3;n[_]+=((S-i[_])*v-n[_]*m+this.wind.x*a*p*5*(1+w*.6))*t,n[_+1]+=((x-i[_+1])*v-n[_+1]*m+w*p*1.3*a)*t,n[_+2]+=((M-i[_+2])*v-n[_+2]*m+this.wind.z*a*p*5*(1+w*.6))*t,i[_]+=n[_]*t,i[_+1]+=n[_+1]*t,i[_+2]+=n[_+2]*t;for(let[V,B]of l){let $=B.x-V.x,q=B.y-V.y,j=B.z-V.z,st=$*$+q*q+j*j,ot=Ot(((i[_]-V.x)*$+(i[_+1]-V.y)*q+(i[_+2]-V.z)*j)/st),Pt=V.x+$*ot,Y=V.z+j*ot,lt=V.y+q*ot,Mt=i[_]-Pt,Et=i[_+1]-lt,ht=i[_+2]-Y,Dt=Math.hypot(Mt,Et,ht);if(Dt<u){let fe=i[_]-h,Ct=i[_+2]-f,ae=Math.hypot(fe,Ct)||1,ue=u-Dt;i[_]+=fe/ae*ue,i[_+2]+=Ct/ae*ue}}let T=_-Re*3,P=i[_]-i[T],D=i[_+1]-i[T+1],N=i[_+2]-i[T+2],U=Math.hypot(P,D,N),O=.165*a;if(U>O){let V=O/U;i[_]=i[T]+P*V,i[_+1]=i[T+1]+D*V,i[_+2]=i[T+2]+N*V}}}}skinSkirt(){let{sp:t}=this,e=this.j.hips.matrixWorld.elements,i=this.gOut.attributes.position.array,n=this.gIn.attributes.position.array;i.set(t);for(let r=0;r<Pi;r++){let a=0,o=0,l=0;for(let c=0;c<Re;c++){let h=(r*Re+c)*3;a+=t[h],o+=t[h+1],l+=t[h+2]}a/=Re,o/=Re,l/=Re;for(let c=0;c<=Re;c++){let h=(r*Re+c%Re)*3,f=(r*(Re+1)+c)*3;n[f]=at(a,t[h],.9),n[f+1]=t[h+1]+.012*this.scale,n[f+2]=at(l,t[h+2],.9)}}Cd(this.gOut,Re),Cd(this.gIn,Re+1)}update(t,e){t=Math.min(t,.05),this.t+=t;let i=this.j,n=(M,w,T)=>le(M,w,T,t);this.v=n(this.v,e.speed,10),this.fly=n(this.fly,e.fly?1:0,4);let r=ci(this.yaw,e.yaw);this.yaw+=r*(1-Math.exp(-14*t)),this.bank=n(this.bank,Ot(-r*.6,-.5,.5),7),this.cast=Math.max(0,this.cast-t*3.4),this.dash=n(this.dash,e.dash?1:0,e.dash?30:8),this.ult=n(this.ult,e.ult?1:0,5);let a=Ot(this.v)*(1-this.fly),o=this.t,l=this.fly,c=this.ult,h=Math.sin(o*1.7);this.cyc+=t*(7+6*this.v)*(a>.05?1:0);let f=Math.sin(this.cyc),u=Math.sin(this.cyc+Math.PI);this.hover=n(this.hover,l*(.62+.09*Math.sin(o*2.1))+c*2.4,5),this.pos.set(e.x,e.y,e.z),this.root.position.set(e.x,e.y+this.hover*this.scale,e.z),this.root.rotation.y=this.yaw+l*.45*(1-c),i.body.rotation.set(a*.3+l*this.v*.26+this.dash*.5,0,this.bank*(.5+l)),i.body.position.y=a*Math.abs(f)*.05-l*.06,i.hips.position.y=.99+h*.004-a*.03,i.torso.rotation.set(h*.012+a*.08-c*.15,f*a*.16-l*.35,0),i.head.rotation.set(-a*.28-l*this.v*.2-c*.25-this.dash*.3,-l*.12+Math.sin(o*.6)*.06*(1-a),0),i.legL.rotation.x=at(at(.02,-f*.72,a),-.34,l)-this.dash*.5,i.legR.rotation.x=at(at(-.03,-u*.72,a),.3,l)+this.dash*.5,i.shinL.rotation.x=at(at(.03,Math.max(0,Math.sin(this.cyc-1.9))*.85+.12,a),.42,l),i.shinR.rotation.x=at(at(.05,Math.max(0,Math.sin(this.cyc+Math.PI-1.9))*.85+.12,a),.34,l),i.legL.rotation.z=.05+l*.05,i.legR.rotation.z=-.05-l*.05;let d=(M,w,T,P)=>{M.rotation.x=n(M.rotation.x,w,18),M.rotation.y=n(M.rotation.y,T,18),M.rotation.z=n(M.rotation.z,P,18)},p=Math.sin(Math.min(1,this.cast*1.35)*Math.PI*.62),v=Math.max(a,l*Ot(this.v)),m=at(.62,.85+u*.12,v),g=at(.14,.38,v),_=at(-.5,-.3,v),b=at(.5,0,v),y=at(.08,.7+f*.12,v),E=at(-.2,-.42,v),S=at(-.25,-.3,v);l>.4&&v<.3&&(y=-.9,E=-.35,S=-.35),y=at(y,-1.75,p),E=at(E,-.25,p),S=at(S,-.12,p),m=at(m,-.7,c),g=at(g,1.75,c),_=at(_,-.35,c),b=at(b,0,c),y=at(y,-.7,c),E=at(E,-1.75,c),S=at(S,-.35,c),d(i.armL,m,b,g),d(i.armR,y,0,E),d(i.foreL,_,at(.9,0,v)*(1-c),0),d(i.foreR,S,0,0),this.sleeve=n(this.sleeve,.25*v+Math.sin(o*1.9)*.05,6);for(let M of["L","R"]){let w=i["sleeve"+M];w.rotation.x=Ot(-(i["arm"+M].rotation.x+i["fore"+M].rotation.x)*.35,-.5,.7)+this.sleeve}if(this.sword){let M=l>.35;this.sword.visible=!M,this.rideSword.visible=l>.05,this.sword.visible&&(this.sword.rotation.x=at(Math.PI*.72,Math.PI*.5,p))}if(this.root.updateMatrixWorld(!0),this.rideSword?.visible){let M=this.rideSword,w=2.35*l;M.scale.set(w*1.5,w*1.3,w),M.rotation.set(0-this.v*.05,this.yaw,this.bank*.8,"YXZ"),M.position.set(e.x-Math.sin(this.yaw)*.95*l,e.y+this.hover*this.scale+0-.02,e.z-Math.cos(this.yaw)*.95*l)}let x=t>.02?3:2;for(let M=0;M<x;M++){this.stepSkirt(t/x);for(let w of this.ropes)w.step(t/x,w.par.matrixWorld,this.wind,o)}this.skinSkirt();for(let M of this.ropes)M.skin(M.par.matrixWorld)}get handPos(){return new I(0,-.3,0).applyMatrix4(this.j.foreR.matrixWorld)}setVisible(t){this.root.visible=this.free.visible=t}dispose(){this.scene.remove(this.root,this.free);for(let t of[this.root,this.free])t.traverse(e=>e.geometry?.dispose())}},Yc=[new I,new I,new I];function Cd(s,t){let e=s.attributes.position.array,i=s.attributes.normal.array,n=e.length/3/t;for(let r=0;r<n;r++)for(let a=0;a<t;a++){let o=(r*t+Math.max(0,a-1))*3,l=(r*t+Math.min(t-1,a+1))*3,c=(Math.max(0,r-1)*t+a)*3,h=(Math.min(n-1,r+1)*t+a)*3,f=e[l]-e[o],u=e[l+1]-e[o+1],d=e[l+2]-e[o+2],p=e[h]-e[c],v=e[h+1]-e[c+1],m=e[h+2]-e[c+2],g=u*m-d*v,_=d*p-f*m,b=f*v-u*p,y=Math.hypot(g,_,b)||1,E=(r*t+a)*3;i[E]=g/y,i[E+1]=_/y,i[E+2]=b/y}s.attributes.position.needsUpdate=!0,s.attributes.normal.needsUpdate=!0}function t1(s,t){let e=s.map(l=>new I(...l)),i=[],n=[],r=new I,a=e.length;for(let l=0;l<a;l++){r.subVectors(e[Math.min(a-1,l+1)],e[Math.max(0,l-1)]).normalize();let c=e[l].x*3,h=new I().crossVectors(r,new I(c,0,1).normalize()).multiplyScalar(t*.5);if(i.push(e[l].x-h.x,e[l].y-h.y,e[l].z-h.z,e[l].x+h.x,e[l].y+h.y,e[l].z+h.z),l<a-1){let f=l*2;n.push(f,f+2,f+1,f+1,f+2,f+3)}}let o=new ie;return o.setAttribute("position",new Lt(i,3)),o.setIndex(n),o.computeVertexNormals(),o}var Qo="#ff3a1c";var Id=(s,t,e,i,n,r,a,o,l)=>{let c=0;for(let[h,f]of[[-1,e],[1,e],[-1,i],[1,i]]){let u=c===0||c===3?0:Math.PI;c++,s.swing(0,t,f,.75,u).color(o,l).tube([[h*n,t+.05,f],[h*n*1.15,t-r*.45,f+(f>0?.03:-.12)],[h*n*1.1,t-r*.95,f+(f>0,.02)]],[a*1.5,a,a*.62],7).ball([h*n*1.1,t-r,f+.06],[a*.95,a*.6,a*1.5],[0,0,0],7)}s.still()},Kc={wang(){let s=new qt;s.swing(3,0,0,.07,0).color("#0f0e14","#34324a"),s.add(new yn([[.5,.05],[.44,.22],[.33,.5],[.31,.72],[.27,.92],[.13,1.1],[0,1.2]].map(([t,e])=>new Rt(t,e)),18),[0,0,0],[0,0,0],1,t=>{let e=Math.atan2(t.z,t.x);t.y<.3&&(t.y+=.13*Math.sin(e*7)*(.3-t.y)*3),t.y>.85&&(t.z-=(t.y-.85)*.75)}),s.color("#e9e2d0","#fffaf0").ball([0,.78,.2],[.19,.23,.12],[.1,0,0],12),s.color(Qo,null,3).ball([-.075,.8,.305],[.05,.028,.025],[0,0,-.45],7).ball([.075,.8,.305],[.05,.028,.025],[0,0,.45],7),s.color("#a8281a").box([0,.93,.295],[.03,.09,.02]).box([0,.665,.3],[.09,.02,.02]);for(let t of[-1,1])s.swing(0,.66,0,.35,t).color("#0f0e14","#3a3850").tube([[t*.28,.66,.02],[t*.44,.52,.2],[t*.4,.46,.42]],[.09,.08,.13],7).color("#e9e2d0").cone([t*.38,.45,.45],.025,.14,[1.7,0,.2],4).cone([t*.43,.45,.45],.025,.14,[1.7,0,-.2],4);return s.build()},zheng(){let s=new qt;s.color("#1b1720","#4a3440").tube(Ae([[0,.62,-.62],[0,.7,-.35],[0,.66,0],[0,.72,.36],[0,.88,.6]],10),t=>.15+.1*Math.sin(t*2.6+.5)+(t>.6?.03:0),10,[.82,1.05]),s.ball([0,.98,.72],[.15,.15,.2],[.15,0,0],10).color("#2a2430","#5a4450").ball([0,.92,.9],[.085,.075,.14],[.2,0,0],8),s.color("#f2ead8").cone([0,1.08,.78],.05,.52,[.55,0,0],6);for(let t of[-1,1]){s.color("#1b1720").cone([t*.1,1.06,.64],.055,.2,[-.4,0,-t*.4],5),s.color(Qo,null,3).ball([t*.085,1,.86],[.022,.025,.04],[0,0,0],6),s.color("#f2ead8").cone([t*.045,.88,.99],.016,.09,[Math.PI,0,0],4);for(let e=0;e<4;e++)s.color("#e0341c",null,.9).tube([[t*.13,.86-e*.01,.28-e*.24],[t*.225,.7,.24-e*.24],[t*.17,.54,.3-e*.24]],[.008,.022,.006],4)}for(let t=0;t<6;t++)s.color("#0d0c12","#7a2a20").cone([0,.86+(t<2?.12-t*.06:0),.46-t*.17],.045,.22,[-.75,0,0],4);Id(s,.62,.36,-.45,.15,.58,.062,"#5a4450","#1b1720");for(let t=0;t<3;t++)s.swing(2,.66,-.6,.35,t*1.2).color("#e0341c","#2a1a20",0).tube(Ae([[0,.68,-.6],[(t-1)*.16,.85,-.95],[(t-1)*.3,1.12-Math.abs(t-1)*.1,-1.25]],7),e=>.055*(1-e*.8),5);return s.build()},zhu(){let s=new qt;s.color("#14121a","#3a2c4a").ball([0,.42,-.32],[.33,.29,.4],[.25,0,0],12).ball([0,.36,.14],[.2,.16,.22],[0,0,0],10),s.color("#b04cff",null,1.6).ball([0,.68,-.36],[.07,.03,.2],[.25,0,0],6).ball([-.12,.64,-.3],[.05,.03,.07],[0,0,0],5).ball([.12,.64,-.3],[.05,.03,.07],[0,0,0],5),s.color(Qo,null,3);for(let[t,e]of[[-.09,.42],[.09,.42],[-.04,.47],[.04,.47]])s.ball([t,e,.31],.027,[0,0,0],5);for(let t=0;t<4;t++)for(let e of[-1,1]){let i=.24-t*.14,n=(1.5-t)*.26;s.swing(0,.36,i,.3,t*1.6+(e>0?Math.PI:0)).color("#0f0d14","#4a3a60").tube([[e*.14,.38,i],[e*.46,.76,i+n*.6],[e*.78,.02,i+n*1.5]],[.045,.035,.012],5)}return s.still().color("#e9e2d0").cone([-.05,.3,.33],.025,.13,[2.4,0,0],4).cone([.05,.3,.33],.025,.13,[2.4,0,0],4).build()},deng(){let s=new qt;s.swing(3,0,0,.12,0).color("#c2301a","#ff9a3c",.9).ball([0,1.15,0],[.42,.48,.42],[0,0,0],16,t=>{let e=Math.atan2(t.z,t.x),i=1-.07*Math.pow(Math.abs(Math.cos(e*5)),6);t.x*=i,t.z*=i}),s.color("#17120f").cyl([0,1.62,0],.24,.2,.09,[0,0,0],12).cyl([0,.69,0],.18,.22,.09,[0,0,0],12).tube([[0,1.65,0],[.04,1.85,0],[-.02,2.02,0]],.018,5),s.color("#0b0807").ball([0,1.26,.35],[.17,.15,.09],[0,0,0],10).ball([0,1,.36],[.26,.07,.09],[0,0,0],10),s.color("#fff3c0",null,2.4).ball([0,1.26,.42],[.085,.1,.04],[0,0,0],8),s.color("#0b0807").ball([0,1.26,.455],[.02,.07,.02],[0,0,0],6),s.color("#efe5cc");for(let t=-2;t<=2;t++)s.cone([t*.085,1.05,.42],.025,.08,[Math.PI,0,0],4);s.swing(2,.95,.4,.3,0).color("#e2503c","#8f1a1a").tube(Ae([[0,.98,.42],[0,.86,.6],[0,.55,.6],[0,.4,.72]],7),t=>.07*(1-t*.5),6,[1,.35]);for(let t=0;t<5;t++)s.swing(2,.66,0,.12,t).color("#c2301a").tube([[Math.cos(t*1.256)*.1,.66,Math.sin(t*1.256)*.1],[Math.cos(t*1.256)*.13,.3,Math.sin(t*1.256)*.13]],[.018,.008],4);return s.build()},bi(){let s=new qt;s.swing(3,0,0,.12,0).color("#12305a","#3f86b8").tube(Ae([[0,1.05,-.5],[0,1.1,-.1],[0,1.22,.3],[0,1.52,.5],[0,1.66,.62]],10),t=>t<.6?.09+.15*Math.sin(t*5):at(.09,.075,(t-.6)/.4),9),s.color("#fff6e6").cone([0,1.66,.66],.045,.44,[1.75,0,0],6),s.color(Qo,null,1.4).cone([0,1.72,.58],.05,.3,[-.8,0,0],5).cone([0,1.7,.52],.04,.24,[-1.2,0,0],5),s.color("#fff3c0",null,3).ball([-.065,1.69,.66],.022,[0,0,0],5).ball([.065,1.69,.66],.022,[0,0,0],5);for(let t of[-1,1]){s.swing(1,1.18,t*.14,t*.75,0);for(let e=0;e<6;e++){let i=1.25-e*.12,n=.1+e*.2;s.color(e%2?"#e0461c":"#1c4a80",e%2?"#ff9a3c":"#4fa0d0",e%2?.7:0).ball([t*(.12+i*.5*Math.cos(n)),1.2,.12-i*.5*Math.sin(n)-e*.03],[i*.53,.025,.115],[0,t*n,0],7)}}for(let t=-1;t<=1;t++)s.swing(2,1.02,-.45,.2,t).color("#ff7a2a","#c2301a",.9).tube([[t*.05,1.05,-.45],[t*.22,.98,-.95],[t*.36,.84,-1.35]],[.05,.07,.012],5,[1,.3]);return s.swing(3,0,0,.12,0).color("#e8a040").tube([[0,1,0],[0,.62,-.08],[0,.42,.04]],[.05,.028,.02],5),s.build()},shi(){let s=new qt;s.color("#3a2a1c","#4f8a78").rock([0,1.15,0],[.72,.68,.56],[0,.3,0],1).rock([0,.72,.02],[.5,.34,.42],[0,1,0],2),s.color("#1c5a6a","#2f6fb0").rock([0,1.78,-.12],[.48,.36,.4],[0,0,0],3).cone([-.3,1.8,-.2],.2,.6,[0,0,.4],5).cone([.34,1.78,-.22],.17,.52,[0,0,-.45],5),s.color("#2a221c","#5a4a38").rock([0,1.6,.36],[.28,.25,.25],[0,0,0],4),s.color("#ffb03a",null,3).ball([-.1,1.64,.58],[.05,.028,.03],[0,0,-.3],6).ball([.1,1.64,.58],[.05,.028,.03],[0,0,.3],6),s.color("#ff8a2a",null,1.8).tube([[-.2,1.4,.5],[0,1.2,.58],[.05,.95,.5]],[.012,.03,.01],4).tube([[0,1.2,.58],[.25,1.1,.5]],[.025,.008],4);for(let t of[-1,1])s.swing(0,1.4,0,.5,t>0?0:Math.PI).color("#3a2a1c","#3f8a78").rock([t*.82,1.3,0],[.32,.32,.3],[0,0,0],5+t).rock([t*.94,.86,.08],[.22,.34,.22],[0,0,0],7+t),s.color("#2a221c","#6a5640").rock([t*.98,.44,.16],[.32,.28,.32],[0,0,0],9+t),s.swing(0,.6,0,.5,t>0?Math.PI:0).color("#2a221c","#5a4a38").rock([t*.3,.32,.02],[.24,.36,.26],[0,0,0],11+t);return s.build()},bing(){let s=new qt;s.color("#1d2430","#46566a").lathe([[.3,.62],[.24,.8],[.22,.95],[.3,1.2],[.27,1.36],[.08,1.44]],[0,0,0],[0,0,0],[1,1,.72],12),s.color("#a8321f");for(let t=0;t<6;t++)s.box([0,.72+t*.11,.2-Math.abs(t-2)*.004],[.34-t%2*.04,.045,.05]);s.color("#161a22","#3a4656");for(let t=0;t<7;t++){let e=t/7*nt;s.box([Math.sin(e)*.27,.56,Math.cos(e)*.2],[.17,.3,.035],[0,e,0])}s.color("#e9e2d0","#fffaf0").ball([0,1.58,.03],[.15,.18,.16],[0,0,0],10).box([0,1.44,.1],[.15,.07,.12]),s.color("#0b0a10").ball([-.06,1.58,.16],[.042,.045,.03],[0,0,0],6).ball([.06,1.58,.16],[.042,.045,.03],[0,0,0],6),s.color("#3affb0",null,3).ball([-.06,1.58,.185],.022,[0,0,0],5).ball([.06,1.58,.185],.022,[0,0,0],5),s.color("#2a3442","#64788e").ball([0,1.68,0],[.19,.16,.2],[0,0,0],10).cone([0,1.8,0],.045,.24,[0,0,0],6),s.swing(2,1.95,0,.3,0).color("#c2301a").tube([[0,2,0],[0,2.08,-.14],[0,1.86,-.36]],[.035,.06,.015],5);for(let t of[-1,1])s.still().color("#2a3442","#64788e").ball([t*.33,1.3,0],[.16,.12,.17],[0,0,-t*.4],8),s.swing(0,.62,0,.7,t>0?0:Math.PI).color("#d8d0bc","#2a3442").tube([[t*.12,.6,0],[t*.13,.32,.05],[t*.13,.06,0]],[.09,.05,.07],6).ball([t*.13,.05,.05],[.07,.05,.13],[0,0,0],6);return s.swing(0,1.28,0,.35,Math.PI).color("#d8d0bc").tube([[-.34,1.28,0],[-.42,1,.12],[-.38,.98,.38]],[.05,.04,.04],6),s.color("#4a2a1c").tube([[-.38,.2,.4],[-.38,2.15,.36]],[.024,.024],5),s.color("#9fb0be","#eef6fa").cone([-.38,2.12,.36],.05,.4,[0,0,0],4).ball([-.38,2.12,.52],[.02,.2,.13],[0,0,0],8),s.swing(0,1.28,0,.45,0).color("#d8d0bc").tube([[.34,1.28,0],[.42,1,.05],[.36,.82,.25]],[.05,.04,.035],6),s.build()},hu(){let s=new qt;s.color("#e8dccb","#ffffff").tube(Ae([[0,1.55,-1.5],[0,1.75,-.8],[0,1.62,0],[0,1.85,.85],[0,2.35,1.35]],14),t=>.3+.24*Math.sin(t*2.7+.45),14,[.86,1.05]),s.ball([0,2,1],[.52,.62,.46],[.5,0,0],14,t=>{let e=1+.12*Math.sin(Math.atan2(t.x,t.y)*9);t.multiplyScalar(e)}),s.ball([0,2.68,1.62],[.4,.35,.42],[.1,0,0],14).color("#fff","#ffe6da").tube([[0,2.6,1.85],[0,2.52,2.2],[0,2.47,2.48]],[.24,.14,.05],9,[1,.8]),s.color("#1a1014").ball([0,2.51,2.5],.05,[0,0,0],6);for(let t of[-1,1])s.color("#fff","#d23a28").cone([t*.24,2.88,1.48],.16,.72,[-.25,0,-t*.28],6),s.color("#ff5a7a",null,.6).cone([t*.24,2.92,1.54],.09,.5,[-.22,0,-t*.28],5),s.color("#ffce3a",null,3.2).ball([t*.22,2.72,1.95],[.1,.035,.05],[0,t*.5,t*.4],8),s.color("#d2281a",null,.9).tube([[t*.12,2.74,2],[t*.3,2.8,1.88],[t*.42,2.95,1.6]],[.015,.03,.008],5).tube([[t*.2,2.56,2],[t*.36,2.52,1.75]],[.022,.006],5);s.color("#ff3a1c",null,2).ball([0,2.95,1.86],[.05,.11,.05],[.4,0,0],6),Id(s,1.55,.85,-1.15,.36,1.42,.13,"#ffffff","#c23a28");for(let t=0;t<9;t++){let e=(t-4)/4,i=1-Math.abs(e)*.4,n=Ae([[e*.12,1.7,-1.5],[e*.8,2+i*.5,-2.1],[e*1.9,2.6+i*1.5,-2.5],[e*2.7,3+i*2.5,-2.2],[e*3,3.1+i*3.1,-1.6]],16);s.swing(2,1.7,-1.5,.34,t*.75).color("#ffffff").tube(n,o=>.09+.31*Math.pow(Math.sin(Math.min(1,o*1.03)*Math.PI*.97),.75)*(.45+.6*o),9);let r=s.col.length/4,a=172;for(let o=0;o<a;o++){let l=r-a+o,c=o<170?Math.floor(o/10)/16:o===171?1:0,h=Math.max(0,(c-.62)/.38);s.col[l*4]=at(.9,.85,h),s.col[l*4+1]=at(.8,.07,h),s.col[l*4+2]=at(.72,.04,h),s.col[l*4+3]=h*.8}}return s.build()},xing(){let s=new qt;s.color("#4a2018","#a8553a").lathe([[.5,1.7],[.62,2],[.72,2.5],[.98,3.1],[1.02,3.5],[.8,3.85],[.34,3.98],[0,3.95]],[0,0,0],[0,0,0],[1,1,.68],20),s.color("#d2301a","#3a0a08",.8).cyl([0,3.98,0],.3,.24,.12,[0,0,0],12),s.color("#ff7a2a",null,1.6);for(let t=0;t<7;t++)s.swing(2,4,0,.2,t).cone([Math.cos(t*.9)*.16,4,Math.sin(t*.9)*.16],.1,.55+t%3*.22,[Math.sin(t)*.3,0,Math.cos(t*2)*.3],5);s.still();for(let t of[-1,1])s.color("#7a3524","#b8654a").ball([t*.4,3.22,.5],[.36,.28,.2],[0,0,0],12),s.color("#fff3c0",null,1.6).ball([t*.4,3.22,.66],[.21,.13,.08],[0,0,t*.18],10),s.color("#c2180a",null,2.4).ball([t*.38,3.2,.72],[.08,.1,.05],[0,0,0],8),s.color("#1a0c0a").tube([[t*.1,3.36,.68],[t*.4,3.46,.7],[t*.72,3.52,.56]],[.03,.07,.03],5);s.color("#1a0605").ball([0,2.42,.44],[.44,.2,.14],[0,0,0],12),s.color("#f2ead8");for(let t=-3;t<=3;t++)s.cone([t*.115,2.56,.54],.045,.15,[Math.PI,0,0],4).cone([t*.115,2.27,.54],.045,.13,[0,0,0],4);s.color("#d9a441","#f0c86a",.1).lathe([[.58,1.66],[.66,1.75],[.64,1.95],[.58,2.02]],[0,0,0],[0,0,0],[1,1,.74],20),s.color("#2a1a14","#6a2a1a");for(let t=0;t<12;t++){let e=t/12*nt;s.swing(2,1.7,0,.07,t).box([Math.sin(e)*.55,1.35,Math.cos(e)*.42],[.3,.75,.06],[.12*Math.cos(e),e,0])}for(let t of[-1,1])s.swing(0,1.6,0,.5,t>0?0:Math.PI).color("#3a1812","#8a4430").tube([[t*.32,1.65,0],[t*.4,.95,.12],[t*.38,.2,-.02]],[.32,.24,.17],10).color("#d9a441").cyl([t*.38,.45,0],.23,.2,.3,[0,0,0],10).color("#2a1410").ball([t*.38,.13,.12],[.2,.13,.34],[0,0,0],8);s.swing(5,3.5,0,-2.5,0).color("#7a3524","#a8553a").tube([[-.95,3.5,0],[-1.45,2.9,.1],[-1.4,2.35,.75]],[.33,.26,.2],10).ball([-1.4,2.32,.85],.22,[0,0,0],8).color("#d9a441").ball([-1.02,3.6,0],[.42,.34,.42],[0,0,0],10),s.color("#3a2016").tube([[-1.4,1.5,.2],[-1.4,4.2,2.3]],[.075,.075],7),s.push([-1.4,3.75,1.95],[.66,0,0]),s.color("#5a6672","#dfe9ef").add(new Ti(1.05,1.05,.12,20,1,!1,-.95,1.9),[0,.1,0],[0,0,Math.PI/2],[1,1,1]),s.color("#ff5a2a",null,1.4).tube([[.08,-.4,.5],[.08,.1,.72],[.08,.6,.5]],.025,5),s.pop(),s.swing(5,3.5,0,-.7,0).color("#7a3524","#a8553a").tube([[.95,3.5,0],[1.4,2.95,.2],[1.2,2.6,.8]],[.33,.25,.18],10).color("#d9a441").ball([1.02,3.6,0],[.42,.34,.42],[0,0,0],10),s.push([1.2,2.6,1],[0,.25,0]),s.color("#4a2a1a","#7a3a24").ball([0,0,0],[.8,1,.18],[0,0,0],18),s.color("#d9a441",null,.2).add(new en(.8,.07,6,28),[0,0,0],[0,0,0],[1,1.25,1]).ball([0,0,.15],[.24,.24,.14],[0,0,0],10);for(let t=0;t<6;t++)s.cone([Math.cos(t*1.047)*.5,Math.sin(t*1.047)*.62,.13],.07,.2,[Math.PI/2,0,0],5);return s.pop(),s.build()}},e1=s=>Oe({uniforms:{uFoeTint:{value:s}},shadowDiscard:!0,vHead:"in vec4 aAnim; in float aKind; in vec4 f0,f1,f2; out vec4 vF; out vec3 vO;",vert:`
  float ph=f1.y, k=aKind, am=aAnim.z; 
  if(k<.5){ if(am!=0.){ float a=am*sin(ph+aAnim.w); float cs=cos(a),sn=sin(a); vec2 q=p.yz-aAnim.xy; p.yz=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+aAnim.xy; n.yz=vec2(cs*n.y-sn*n.z,sn*n.y+cs*n.z); } }
  else if(k<1.5){ float a=am*sin(ph*1.6+aAnim.w); float cs=cos(a),sn=sin(a); vec2 q=p.xy-vec2(aAnim.y,aAnim.x); p.xy=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+vec2(aAnim.y,aAnim.x); n.xy=vec2(cs*n.x-sn*n.y,sn*n.x+cs*n.y); }
  else if(k<2.5){ float d=length(p.yz-aAnim.xy); p.x+=am*d*sin(ph*.7+aAnim.w-d*2.1); p.y+=am*d*.4*cos(ph*.6+aAnim.w-d*1.7); }
  else if(k<3.5){ p.y+=am*sin(ph*.5)+am; }
  else if(k>4.5){ float a=am*f2.w; float cs=cos(a),sn=sin(a); vec2 q=p.yz-aAnim.xy; p.yz=vec2(cs*q.x-sn*q.y,sn*q.x+cs*q.y)+aAnim.xy; n.yz=vec2(cs*n.y-sn*n.z,sn*n.y+cs*n.z); }
  vO=p; float dth=max(f1.w,0.), sp=max(-f1.w,0.);
  if(dth>0.){ float a=-dth*1.9; float cs=cos(a),sn=sin(a); p.yz=vec2(cs*p.y-sn*p.z,sn*p.y+cs*p.z); p*=1.-.25*dth; }
  p.y*=1.-sp; p.xz*=1.+sp*.8; p*=f1.x; float cy=cos(f0.w),sy=sin(f0.w); p.xz=mat2(cy,-sy,sy,cy)*p.xz; n.xz=mat2(cy,-sy,sy,cy)*n.xz; p+=f0.xyz; vF=vec4(f1.z,dth,f2.x,f2.y);`,fHead:"in vec4 vF; in vec3 vO; uniform vec3 uFoeTint;",frag:`
  float nn=fbm(vO.xy*4.+vO.z*3.); if(vF.y>0.){ float e=nn-vF.y*1.15+.12; if(e<0.) discard; alb=mix(alb,vec3(.02),vF.y); emis=mix(emis,uFoeTint*2.*smoothstep(.09,.0,e),step(.02,vF.y)); }
  alb*=.72+.6*nn; alb=mix(alb,vec3(.16,.42,.8)*(.6+.8*nn),vF.z*.8); emis*=1.-vF.z*.8; emis+=uFoeTint*vF.w*pow(1.-abs(dot(N,normalize(cameraPosition-vW))),2.)*1.8;
  rim=.55; wrap=.05;`,after:"col=mix(col,vec3(2.2,2.1,1.9),vF.x);"}),i1=new I(1,.25,.1),tl=class{constructor(t,e,i){let n=new ri;n.index=e.index;for(let o in e.attributes)n.setAttribute(o,e.attributes[o]);this.max=i;let r=o=>{let l=new Qi(new Float32Array(i*4),4);return l.setUsage(Bn),n.setAttribute(o,l),l};this.f0=r("f0"),this.f1=r("f1"),this.f2=r("f2"),n.instanceCount=0,this.g=n,this.n=0;let a=new we(n,e1(i1));a.frustumCulled=!1,a.layers.enable(1),t.add(a),this.mesh=a}begin(){this.n=0}put(t,e,i,n,r,a,o,l,c,h,f=0){if(this.n>=this.max)return;let u=this.n++*4,d=this.f0.array,p=this.f1.array,v=this.f2.array;d[u]=t,d[u+1]=e,d[u+2]=i,d[u+3]=n,p[u]=r,p[u+1]=a,p[u+2]=o,p[u+3]=l,v[u]=c,v[u+1]=h,v[u+2]=0,v[u+3]=f}end(){if(this.g.instanceCount=this.n,!!this.n)for(let t of[this.f0,this.f1,this.f2])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*4),t.needsUpdate=!0}},n1=s=>Oe({uniforms:s,side:ye,fHead:"uniform vec3 uDa,uDb,uDg; uniform float uDe,uFl;",frag:`
  if(vC.a>.95){ // \u9CDE\u7532\uFF1A\u4EA4\u9519\u5F27\u7EBF
    vec2 s=vUv*vec2(12.,150.); s.x+=.5*mod(floor(s.y),2.); vec2 f=fract(s)-vec2(.5,0.); float d=length(f*vec2(1.,.8)); float ln=smoothstep(.10,.02,abs(d-.52)); float bel=smoothstep(.62,.8,cos((vUv.x-vC.r)*6.2832));
    alb=mix(uDa,uDb,smoothstep(.2,.55,d)*.6+.4*vn(vUv*vec2(6.,30.))); alb=mix(alb,alb*.3,ln); alb=mix(alb,uDg*(.75+.35*step(.5,fract(vUv.y*70.))),bel); emis=uDb*uDe*(.25+ln*1.4); }
  else { alb=vC.r>.5?(vC.g>.5?vec3(.95,.92,.85):uDg):mix(uDa,uDb,vC.b); emis=alb*(vC.a*2.6+uDe*.8); }
  rim=.8; emis+=vec3(1.5)*uFl;`}),Vs=class{constructor(t,{len:e=15,r:i=.42,a:n=[.03,.09,.12],b:r=[.1,.4,.5],g:a=[.85,.6,.2],e:o=0,seg:l=78}={}){this.len=e,this.r=i,this.seg=l,this.K=11,this.u={uDa:{value:new I(...n)},uDb:{value:new I(...r)},uDg:{value:new I(...a)},uDe:{value:o},uFl:{value:0}},this.glow=[r[0]*2.5,r[1]*2.5,r[2]*2.5],this.gold=a;let c=this.mat=n1(this.u),h=(l+1)*(this.K+1),f=this.geo=new ie;this.P=new Float32Array(h*3),this.N=new Float32Array(h*3);let u=new Float32Array(h*2),d=new Float32Array(h*4),p=[];for(let x=0;x<=l;x++)for(let M=0;M<=this.K;M++){let w=x*(this.K+1)+M;if(u.set([M/this.K,x/l],w*2),d.set([.75,0,0,1],w*4),x<l&&M<this.K){let T=w+this.K+1;p.push(w,w+1,T,T,w+1,T+1)}}f.setAttribute("position",new $t(this.P,3)),f.setAttribute("normal",new $t(this.N,3)),f.setAttribute("uv",new $t(u,2)),f.setAttribute("aCol",new $t(d,4)),f.setIndex(p),this.root=new ti,t.add(this.root),this.scene=t;let v=(x,M=this.root)=>{let w=new we(x,c);return w.frustumCulled=!1,w.layers.enable(1),M.add(w),w};v(f);let m=x=>[0,0,x],g=[1,0,0],_=[1,1,0],b=new qt,y=(x,M=0)=>b.color(x,null,M);y(m(.4)).ball([0,.1,0],[.62,.56,.78],[0,0,0],14).tube(Ae([[0,.12,.4],[0,.08,1],[0,.12,1.6],[0,.08,1.82]],9),x=>at(.5,.3,x)*(x>.9?.7:1),12,[1.05,.62]),y(m(.9)).ball([-.2,.3,1.68],[.14,.12,.17],[0,0,0],8).ball([.2,.3,1.68],[.14,.12,.17],[0,0,0],8).ball([0,.36,.9],[.16,.12,.6],[0,0,0],8);for(let x of[-1,1]){y(g,.95*.9).ball([x*.4,.38,.5],[.1,.12,.16],[0,0,0],8),y(m(1)).ball([x*.38,.55,.45],[.2,.09,.32],[.1,x*.3,x*.3],8),y(_).tube(Ae([[x*.3,.5,-.1],[x*.55,1.1,-.65],[x*.6,1.5,-1.35],[x*.85,2.05,-1.75]],10),M=>.13*(1-M*.8),7).tube(Ae([[x*.56,1.22,-.85],[x*.95,1.5,-.8],[x*1.15,1.85,-.95]],6),M=>.08*(1-M*.8),6);for(let M=0;M<6;M++)y(M%2?g:m(1),M%2?.25:0).add(new Ke(.16,1.15-M*.07,4),[x*(.5+.05*M),.42-M*.19,-.55-.03*M],[-1.75-M*.05,0,-x*(.55+M*.05)],[1,1,.4]);for(let M=0;M<6;M++)y(_).cone([x*(.36-M*.012),-.08,.85+M*.17],.045,.2+(M===5?.16:0),[Math.PI,0,0],5)}this.head=v(b.build()),b=new qt,y(m(.3)).tube(Ae([[0,0,0],[0,-.06,.7],[0,.02,1.35]],7),x=>at(.4,.2,x),10,[1,.4]),y(g,.6).ball([0,.1,.65],[.2,.05,.6],[0,0,0],8);for(let x of[-1,1])for(let M=0;M<5;M++)y(_).cone([x*(.3-M*.025),.08,.5+M*.18],.04,.2,[0,0,0],5);for(let x=-2;x<=2;x++)y(g,.2).add(new Ke(.09,.8,4),[x*.1,-.3,.6-Math.abs(x)*.1],[2.6,0,x*.2],[1,1,.4]);this.jaw=v(b.build(),this.head),this.jaw.position.set(0,-.26,.3),this.feet=[];for(let[x,M]of[[.2,-1],[.2,1],[.55,-1],[.55,1]]){b=new qt,y(m(.6)).tube(Ae([[0,0,0],[M*.7,-.35,-.25],[M*1,-1,.25]],7),T=>at(.3,.13,T),8);for(let T=0;T<4;T++)y(_).tube(Ae([[M*1,-1,.25],[M*(1+(T-1.5)*.24),-1.05,.6-(T===3?.65:0)],[M*(1+(T-1.5)*.3),-1.35,.78-(T===3?.95:0)]],5),P=>.085*(1-P*.9),5);y(g,.25).add(new Ke(.13,.8,4),[M*.95,-.55,-.35],[-1.9,0,0],[1,1,.4]);let w=v(b.build());this.feet.push({o:w,f:x})}b=new qt,y(g,.3).add(new Ke(.24,.8,4),[0,.35,-.12],[-.7,0,0],[.35,1,1]);let E=b.build(),S=new ri;this.fins=[],this.finG=E;for(let x=0;x<34;x++){let M=v(E);this.fins.push({o:M,f:.03+x/34*.93})}this.H=[],this.pos=new I,this.dir=new I(0,0,1),this.open=0,this.scale=1,this.t=0,this.pts=Array.from({length:l+1},()=>new I),this.w1=new Float32Array(60),this.w2=new Float32Array(60)}reset(t,e,i,n=0,r=0,a=1){this.H.length=0;let o=new I(n,r,a).normalize();this.pos.set(t,e,i),this.dir.copy(o);for(let l=0;l<200;l++)this.H.push(new I(t-o.x*l*.2*this.scale,e-o.y*l*.2*this.scale,i-o.z*l*.2*this.scale))}move(t,e,i,n){this.t+=n;let r=this.H,a=.2*this.scale,o=r[0],l=Math.hypot(t-o.x,e-o.y,i-o.z),c=this.len*this.scale;l>.001&&(hi.set(t-this.pos.x,e-this.pos.y,i-this.pos.z),hi.lengthSq()>1e-7&&this.dir.lerp(hi.normalize(),1-Math.exp(-14*n)).normalize()),this.pos.set(t,e,i);let h=0;for(;l>a&&h++<40;){let U=r[0],O=a/l;r.unshift(new I(U.x+(t-U.x)*O,U.y+(e-U.y)*O,U.z+(i-U.z)*O)),l-=a}let f=Math.ceil(c/a)+4;r.length>f&&(r.length=f);let{pts:u,seg:d,K:p,P:v,N:m,r:g,scale:_}=this,b=0,y=-1,E=this.pos,S=0;u[0].copy(this.pos);let x=this.pos,M=0,w=0,T=c/d;for(let U=1;U<=d;U++){let O=T;for(;;){let V=r[Math.min(r.length-1,M)],B=x.distanceTo(V);if(B>=O||M>=r.length-1){let $=B>1e-5?O/B:0;u[U].copy(x).lerp(V,Math.min(1,$)),M>=r.length-1&&B<O&&u[U].copy(u[U-1]).addScaledVector(hi.subVectors(u[U-1],u[Math.max(0,U-2)]),1);break}O-=B,x=V,M++}x=u[U]}let P=0;for(let U=0;U<=d;U++){let O=U/d,V=u[U],B=u[Math.max(0,U-1)],$=u[Math.min(d,U+1)];hi.subVectors(B,$).normalize(),Gi.crossVectors(Nd,hi),Gi.lengthSq()<1e-4&&Gi.set(1,0,0),Gi.normalize(),cs.crossVectors(hi,Gi);let q=Math.sin(this.t*5-O*13)*.35*Math.sin(O*3.1)*_,j=Math.sin(this.t*3.4-O*10)*.3*Math.sin(O*3.1)*_,st=g*_*(O<.06?.85+O*3:Math.pow(1-(O-.06)/.94,.62)*1.03+.015),ot=V.x+Gi.x*q+cs.x*j,Pt=V.y+Gi.y*q+cs.y*j,Y=V.z+Gi.z*q+cs.z*j;V.set(ot,Pt,Y);for(let lt=0;lt<=p;lt++){let Mt=lt/p*nt,Et=Math.cos(Mt),ht=Math.sin(Mt),Dt=Gi.x*Et+cs.x*ht,fe=Gi.y*Et+cs.y*ht,Ct=Gi.z*Et+cs.z*ht;v[P]=ot+Dt*st,v[P+1]=Pt+fe*st,v[P+2]=Y+Ct*st,m[P]=Dt,m[P+1]=fe,m[P+2]=Ct,P+=3}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0;let D=g/.52*_;this.head.position.copy(u[0]),this.head.scale.setScalar(D),hi.copy(this.dir).add(u[0]),this.head.up.set(0,1,0),Dd(this.head,this.dir),this.jaw.rotation.x=.1+this.open*.55;let N=(U,O,V)=>{let B=Math.min(d-1,Math.floor(O*d));hi.subVectors(u[Math.max(0,B-1)],u[B+1]).normalize(),U.position.copy(u[B]),U.scale.setScalar(V),Dd(U,hi)};for(let U of this.feet)N(U.o,U.f,D*.85);for(let U of this.fins){let O=D*(1.1-U.f*.8);N(U.o,U.f,O),U.o.translateY(g*_*.55*Math.pow(1-U.f,.6))}}whiskers(t){for(let e of[-1,1]){let i=e<0?this.w1:this.w2,n=14,r=this.r/.52*this.scale;for(let a=0;a<n;a++){let o=a/(n-1);hi.set(e*(.3+1.1*o+.2*Math.sin(this.t*4+o*5)),.25+.5*Math.sin(this.t*3+o*4+e)*o,1.75-2.9*o*o).multiplyScalar(r).applyQuaternion(this.head.quaternion).add(this.head.position);let l=(n-1-a)*3;i[l]=hi.x,i[l+1]=hi.y,i[l+2]=hi.z}t.ribbon(i,n,.09*r,this.gold.map(a=>a*1.4),1,.8)}}set visible(t){this.root.visible=t}get visible(){return this.root.visible}dispose(){this.scene.remove(this.root),this.root.traverse(t=>t.geometry?.dispose())}},hi=new I,Gi=new I,cs=new I,Nd=new I(0,1,0),Ld=new he;function Dd(s,t){let e=s1.crossVectors(Nd,t);e.lengthSq()<1e-5&&e.set(1,0,0),e.normalize();let i=r1.crossVectors(t,e);Ld.makeBasis(e,i,t),s.quaternion.setFromRotationMatrix(Ld)}var s1=new I,r1=new I;var Ud=()=>{let s=new ri;return s.setAttribute("position",new Lt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]),s},hs=(s,t,e,i=!0)=>{let n=new Qi(new Float32Array(s._n*e),e);return i&&n.setUsage(Bn),s.setAttribute(t,n),n},us=class{constructor(t,e,i){this.n=e,t._n=e,t.instanceCount=e,this.i=0,this.a=i.map(([n,r])=>hs(t,n,r)),this.lo=e,this.hi=0,this.wrap=!1}next(){let t=this.i;return this.i=(t+1)%this.n,t<this.lo&&(this.lo=t),t+1>this.hi&&(this.hi=t+1),t}touch(t){t<this.lo&&(this.lo=t),t+1>this.hi&&(this.hi=t+1)}flush(){if(!(this.hi<=this.lo)){for(let t of this.a)t.clearUpdateRanges(),t.addUpdateRange(this.lo*t.itemSize,(this.hi-this.lo)*t.itemSize),t.needsUpdate=!0;this.lo=this.n,this.hi=0}}},Ht={GLOW:0,SPARK:1,INK:2,SMOKE:3,PETAL:4,RING:5,FLAME:6,STAR:7},a1=Ri({vertexShader:`
  in vec4 a0,a1,a2,a3; out vec2 vP; out vec4 vCo; out vec3 vT; // a0 \u4F4D\u7F6E+\u51FA\u751F a1 \u901F\u5EA6+\u5BFF\u547D a2 \u8272+\u8986\u76D6 a3 \u8D77\u6B62\u5C3A\u5BF8/\u7C7B\u578B/\u91CD\u529B
  void main(){ float t=uTime-a0.w, k=t/a1.w; if(k<0.||k>=1.||a1.w<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    float dr=2.6; vec3 v=a1.xyz; vec3 p=a0.xyz+v*(1.-exp(-dr*t))/dr; p.y+=a3.w*t*t*.5; float s=mix(a3.x,a3.y,1.-pow(1.-k,2.)); float ty=a3.z;
    if(a3.w<0.){ float gy=groundY(p.xz)+.04; p.y=max(p.y,gy); }
    float seed=fract(a0.x*13.7+a0.z*7.3+a0.w*3.1);
    if(ty==4.){ p.x+=sin(t*1.7+seed*20.)*.5; p.z+=cos(t*1.3+seed*9.)*.4; }
    vec4 mv=viewMatrix*vec4(p,1.); vec2 q=position.xy; vP=q;
    if(ty==1.){ vec3 cv=mat3(viewMatrix)*(v*exp(-dr*t)+vec3(0.,a3.w*t,0.)); vec2 d=normalize(cv.xy+1e-4); float L=clamp(length(cv.xy)*.045,.4,4.); mv.xy+=(d*q.y*L+vec2(-d.y,d.x)*q.x*.32)*s; }
    else { float an=seed*6.28+(ty==4.?t*3.:ty==3.?t*.5:0.); if(ty==6.||ty==7.) an=ty==7.?seed*.6:0.; float c=cos(an),n=sin(an); mv.xy+=mat2(c,n,-n,c)*q*s; }
    vCo=a2; vT=vec3(ty,k,seed); gl_Position=projectionMatrix*mv; }`,fragmentShader:`
  in vec2 vP; in vec4 vCo; in vec3 vT; void main(){ float r=length(vP), k=vT.y, ty=vT.x, a; vec3 c=vCo.rgb;
    if(ty==0.){ a=pow(max(0.,1.-r),2.)*(1.-k); c+=c*a*1.5; }
    else if(ty==1.){ a=max(0.,1.-abs(vP.x))*max(0.,1.-abs(vP.y)); a=pow(a,1.4)*(1.-k*k); c*=1.+a*2.; }
    else if(ty==2.){ float n=fbm(vP*2.6+vT.z*40.); a=smoothstep(.02,.16,1.-r-(n-.35)*1.1-k*.55); }
    else if(ty==3.){ float n=fbm(vP*1.8+vT.z*30.+k); a=smoothstep(1.,.1,r+(n-.5)*.7)*(1.-k)*min(1.,k*8.)*.55; }
    else if(ty==4.){ vec2 q=vP; q.x*=1.7+sin(k*20.+vT.z*9.); a=smoothstep(.75,.6,length(q)+q.y*.25)*smoothstep(0.,.1,k)*smoothstep(1.,.8,k); }
    else if(ty==5.){ a=smoothstep(.16,.0,abs(r-.82))*(1.-k); }
    else if(ty==6.){ vec2 q=vP; q.y=q.y*.5+.5; float n=fbm(vec2(vP.x*2.1+vT.z*20.,q.y*2.-k*3.+vT.z*7.)), n2=fbm(vec2(vP.x*4.+vT.z*9.,q.y*3.5-k*5.)); q.x+=(n-.5)*.9*q.y+(n2-.5)*.35; float w=.62*pow(clamp(q.y*3.2,0.,1.),.5)*pow(clamp(1.-q.y,0.,1.),.75); float f=w-abs(q.x)-(1.-n2)*.22*q.y-k*.22; a=smoothstep(0.,.22,f)*(1.-k*.6); c=mix(c*vec3(.95,.55,.5),vec3(1.7,.95,.28),smoothstep(.1,.42,f)); }
    else { vec2 q=abs(vP); a=max(0.,1.-q.x*8.-q.y)+max(0.,1.-q.y*8.-q.x); a=(a+pow(max(0.,1.-r),4.))*(1.-k); c*=1.6; }
    if(a<.004) discard; emit(c*a,a*vCo.a); }`}),se={RING:0,ARRAY:1,TELE:2,RECT:3,SPLAT:4,FIRE:5,FROST:6,CRACK:7,SECTOR:8,TAIJI:9,GLOW:10,LOTUS:11,POOL:12};function o1(){let s=document.createElement("canvas");s.width=s.height=1024;let t=s.getContext("2d");t.translate(512,512),t.strokeStyle=t.fillStyle="#fff",t.textAlign="center",t.textBaseline="middle";let e=(r,a)=>{t.lineWidth=a,t.beginPath(),t.arc(0,0,r,0,nt),t.stroke()};e(500,7),e(484,2),e(396,4),e(300,3),e(200,5),e(188,2);let i="\u4E7E\u574E\u826E\u9707\u5DFD\u79BB\u5764\u5151";t.font='64px "MSZ","STKaiti","KaiTi",serif';for(let r=0;r<24;r++)t.save(),t.rotate(r/24*nt),t.fillText("\u7532\u4E59\u4E19\u4E01\u620A\u5DF1\u5E9A\u8F9B\u58EC\u7678\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5\u5929\u5730"[r],0,-440),t.restore();t.font='74px "MSZ","STKaiti","KaiTi",serif';for(let r=0;r<8;r++){t.save(),t.rotate(r/8*nt),t.fillText(i[r],0,-248);for(let a=0;a<3;a++){let o=-312-a*26;r>>a&1?t.fillRect(-46,o-8,92,14):(t.fillRect(-46,o-8,38,14),t.fillRect(8,o-8,38,14))}t.restore()}t.lineWidth=5;for(let r of[0,nt/8]){t.beginPath();for(let a=0;a<=4;a++){let o=r+a/4*nt;t.lineTo(Math.cos(o)*200,Math.sin(o)*200)}t.stroke()}t.beginPath(),t.arc(0,0,96,-nt/4,nt/4),t.arc(0,48,48,nt/4,-nt/4,!0),t.arc(0,-48,48,nt/4,-nt/4),t.fill(),e(96,4);let n=new Is(s);return n.anisotropy=8,n.generateMipmaps=!0,n.minFilter=nn,n}var zd={uRune:{value:null}},Zc=s=>{let t=Ri({uniforms:zd,vertexShader:`
  in vec4 g0,g1,g2,g3; out vec2 vP; out vec4 vCo; out vec4 vT; out vec2 vS; // g0 x,z,rot,lift g1 sx,sz,type,param g2 birth,life g3 rgba
  void main(){ float t=uTime-g2.x,k=t/g2.y; if(k<0.||k>=1.||g2.y<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; }
    vec2 q=position.xy; vP=q; vS=g1.xy; float c=cos(g0.z),s=sin(g0.z); vec2 o=q*g1.xy; vec2 w=g0.xy+vec2(c*o.x+s*o.y,-s*o.x+c*o.y);
    float y=max(groundY(w),-.4)+.07+g0.w; vCo=g3; vT=vec4(g1.z,k,g1.w,t); gl_Position=projectionMatrix*viewMatrix*vec4(w.x,y,w.y,1.); gl_Position.z-=.0009*gl_Position.w; }`,fragmentShader:`
  uniform sampler2D uRune; in vec2 vP; in vec4 vCo; in vec4 vT; in vec2 vS;
  void main(){ float r=length(vP), k=vT.y, ty=vT.x, pr=vT.z, t=vT.w, a=0., op=vCo.a; vec3 c=vCo.rgb; float an=atan(vP.y,vP.x);
    if(ty<.5){ float R=1.-pow(1.-k,3.); R*=.97; float ws=clamp(3.2/vS.x,.16,1.); float w=mix(.28,.05,k)*ws; float n=fbm(vec2(an*4.,k*3.)); a=smoothstep(w,0.,abs(r-R+.02))*(1.-k)*(.7+.6*n); a+=smoothstep(R,R-.5,r)*step(r,R)*.0; float tr=smoothstep(R-.45*ws,R,r)*step(r,R)*.25*(1.-k); a+=tr; c*=1.+a; }
    else if(ty<1.5){ float s=t*pr; mat2 m=mat2(cos(s),-sin(s),sin(s),cos(s)); vec2 u=m*vP; float x=texture(uRune,u*.5+.5).a*step(r,1.); mat2 m2=mat2(cos(s*2.),sin(s*2.),-sin(s*2.),cos(s*2.)); if(r<.585) x=texture(uRune,(m2*vP)*.5+.5).a; float ap=smoothstep(0.,.12,k)*smoothstep(1.,.75,k); a=x*ap*smoothstep(0.,.25,k*4.-r)+pow(max(0.,1.-r),1.5)*.16*ap; }
    else if(ty<2.5){ float ed=smoothstep(.035,.0,abs(r-.97)); float fill=smoothstep(k+.01,k-.03,r)*.42; float hz=step(.5,fract((an/6.283)*24.+t*.6))*smoothstep(.06,.02,abs(r-.88)); a=(ed+fill+hz*.6+.13)*step(r,1.); a*=smoothstep(0.,.08,k); c*=1.+fill; }
    else if(ty<3.5){ vec2 e=(1.-abs(vP))*vS; float ed=smoothstep(.12,.03,min(e.x,e.y)); float f=step(vP.y*.5+.5,k); float ch=smoothstep(.1,.0,abs(fract((vP.y*vS.y-abs(vP.x)*vS.x*.6)*.5-t*1.5)-.5)-.12); a=ed+f*.34+.12+ch*.25; a*=smoothstep(0.,.08,k); }
    else if(ty<4.5){ float n=fbm(vP*3.+pr*37.), n2=fbm(vP*9.+pr*11.); float sp=pow(vn(vec2(an*5.+pr*50.,pr*9.)),2.); float R=.42+sp*.5+(n-.5)*.5; a=smoothstep(R,R-.1,r); float dr=smoothstep(.62,.7,vn(vP*8.+pr*70.))*smoothstep(1.,.5,r)*smoothstep(.3,.6,r); a=max(a,dr); a*=(.72+.5*n2)*smoothstep(1.,.6,k)*1.05; a=min(a,.96); c*=.8+.5*n2; }
    else if(ty<5.5){ float n=fbm(vP*3.-vec2(0.,t*1.2)+pr*9.), n2=fbm(vP*6.+vec2(t*.8,-t*1.5)); float ap=smoothstep(0.,.08,k)*smoothstep(1.,.8,k); float b=smoothstep(1.,.35,r+(n-.5)*.6); a=b*ap; float h=smoothstep(.35,.8,n2*b+.2*b); c=mix(c*.35,c*1.15+vec3(.5,.26,.02)*h,h); op*=.6*(1.-h); a*=(.35+.65*h)*.62; }
    else if(ty<6.5){ float ap=smoothstep(0.,.1,k)*smoothstep(1.,.7,k); float n=vn(vP*7.+pr*5.); float cr=smoothstep(.05,.0,abs(vn(vP*5.+pr*3.)-.5))+smoothstep(.04,.0,abs(vn(vP*11.+pr*7.)-.5))*.6; a=smoothstep(1.,.7,r+(n-.5)*.35)*ap*(.22+.4*cr); c=mix(c*.6,vec3(.8,1.15,1.4),cr); }
    else if(ty<7.5){ float s=fbm(vec2(an*2.5+pr*40.,3.)); float cr=smoothstep(.07*(1.-r)+.008,.0,abs(fract(an/6.283*7.+s*1.4+sin(r*9.+pr*20.)*.05)-.5)*r*.9); a=cr*smoothstep(1.,.2,r+k*.3)*(1.-k); c*=1.+2.*(1.-r); a+=pow(max(0.,1.-r),3.)*(1.-k)*.6; }
    else if(ty<8.5){ float A=abs(an-1.5708); if(vP.x<0.&&vP.y<0.) A=6.2832-abs(an-1.5708); A=min(A,6.2832-A); float in_=step(A,pr)*step(r,1.); float ed=smoothstep(.03,.0,abs(r-.98))+smoothstep(.03,.0,abs(A-pr)*r); a=in_*(.14+ed+smoothstep(k+.01,k-.03,r)*.42)*smoothstep(0.,.08,k); }
    else if(ty<9.5){ float s=t*pr; mat2 m=mat2(cos(s),-sin(s),sin(s),cos(s)); vec2 u=m*vP/.8; float R=length(u); float yy=step(0.,u.x); yy=mix(yy,1.,step(length(u-vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u+vec2(0.,.5)),.5)); yy=mix(yy,0.,step(length(u-vec2(0.,.5)),.14)); yy=mix(yy,1.,step(length(u+vec2(0.,.5)),.14)); float ap=smoothstep(0.,.05,k)*smoothstep(1.,.95,k); float in_=smoothstep(1.,.985,R); float ed=smoothstep(.03,.0,abs(R-1.))+smoothstep(.02,.0,abs(r-.97)); a=(in_*mix(.62,.55,yy)+ed)*ap; vec3 yin=vec3(.015,.02,.035), yang=c*1.15; op=mix(.85,.12,yy); c=mix(yin,yang,yy)+c*ed*1.6; op*=in_; if(R>1.) op=0.; }
    else if(ty<10.5){ a=pow(max(0.,1.-r),2.)*smoothstep(0.,.1,k)*(1.-k); }
    else if(ty<11.5){ float ap=smoothstep(0.,.18,k)*smoothstep(1.,.85,k); float gr=smoothstep(0.,.25,k); float pet=0.; for(int i=0;i<3;i++){ float fi=float(i); float n=8.; float aa=an+fi*.39+t*(.2-.12*fi); float w=abs(cos(aa*n*.5)); float R=(1.-.27*fi)*gr*(.55+.45*pow(w,.7)); float e=smoothstep(.05,.0,abs(r-R))*(1.+.4*fi); float f=smoothstep(R,R-.3,r)*.18; pet+=e+f; } a=pet*ap; c=mix(c,c*1.3+vec3(.7,.45,.1),smoothstep(.5,.0,r)); }
    else { float n=fbm(vP*2.4+pr*9.+t*.15); a=smoothstep(1.,.55,r+(n-.5)*.7)*smoothstep(0.,.1,k)*smoothstep(1.,.75,k); c*=.7+.9*n; float b=smoothstep(.08,.0,abs(fract(n*3.+t*.4)-.5)-.1); c+=c*b*.7; }
    if(a<.004) discard; emit(c*a,clamp(a*op,0.,1.)); }`});return t.polygonOffset=!0,t.polygonOffsetFactor=s,t.polygonOffsetUnits=s*4,t},l1=Ri({vertexShader:"in vec4 aC; out vec2 vU; out vec4 vCo; void main(){ vU=uv; vCo=aC; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }",fragmentShader:"in vec2 vU; in vec4 vCo; void main(){ float x=clamp(abs(vU.x*2.-1.),0.,1.); float a=pow(1.-x,1.5); float core=smoothstep(.45,.0,x); vec3 c=vCo.rgb*(a*1.1)+vec3(1.,.98,.92)*core*dot(vCo.rgb,vec3(.33))*1.3; float k=vU.y; c*=k; if(k*a<.004) discard; emit(c,clamp(a*k*vCo.a,0.,1.)); }"}),Ws=3e4;function c1(){let s=document.createElement("canvas");s.width=1024,s.height=128;let t=s.getContext("2d");t.font='104px "MSZ","STXingkai","KaiTi",serif',t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",[..."0123456789.\u4E07\u4EBF\u66B4+\u514D"].forEach((i,n)=>{let r=32+n*64;t.save(),t.beginPath(),t.rect(n*64,0,64,128),t.clip();let a=/[万亿暴免]/.test(i)?.62:1;t.translate(r,66),t.scale(a,1),t.lineWidth=15,t.strokeStyle="#000",t.strokeText(i,0,0),t.fillStyle="#fff",t.fillText(i,0,0),t.restore()});let e=new Is(s);return e.minFilter=nn,e.generateMipmaps=!0,e.premultiplyAlpha=!1,e}var h1=Object.fromEntries([..."0123456789.\u4E07\u4EBF\u66B4+\u514D"].map((s,t)=>[s,t])),el=class{constructor(t){zd.uRune.value=o1(),this.scene=t;let e=(u,d,p)=>{let v=new we(u,d);return v.frustumCulled=!1,v.renderOrder=p,t.add(v),v},i=Ud();this.P=new us(i,14e3,[["a0",4],["a1",4],["a2",4],["a3",4]]),e(i,a1,8);let n=()=>{let d=[],p=[];for(let m=0;m<=14;m++)for(let g=0;g<=14;g++)if(d.push(g/14*2-1,m/14*2-1,0),g<14&&m<14){let _=m*15+g;p.push(_,_+1,_+14+1,_+1,_+14+2,_+14+1)}let v=new ri;return v.setAttribute("position",new Lt(d,3)),v.setIndex(p),v},r=[["g0",4],["g1",4],["g2",4],["g3",4]];i=n(),this.gd=new us(i,420,r),e(i,Zc(-1),2),i=n(),this.gf=new us(i,400,r),e(i,Zc(-2),3),i=n(),this.gt=new us(i,160,r),e(i,Zc(-3),4),i=this.rg=new ie,this.rp=new Float32Array(Ws*3),this.ru=new Float32Array(Ws*2),this.rc=new Float32Array(Ws*4),i.setAttribute("position",new $t(this.rp,3).setUsage(Bn)),i.setAttribute("uv",new $t(this.ru,2).setUsage(Bn)),i.setAttribute("aC",new $t(this.rc,4).setUsage(Bn));let a=new Uint32Array((Ws/2-1)*6);for(let u=0;u<Ws/2-1;u++){let d=u*2;a.set([d,d+1,d+2,d+1,d+3,d+2],u*6)}i.setIndex(new $t(a,1)),e(i,l1,6),this.rn=0,this.bolts=[],i=Ud(),this.N=new us(i,1400,[["n0",4],["n1",4],["n2",4]]);let o=Ri({depthTest:!1,uniforms:{uDig:{value:c1()}},vertexShader:"in vec4 n0,n1,n2; out vec2 vU; out vec4 vCo; void main(){ float t=uTime-n0.w,k=t/n1.w; if(k<0.||k>=1.||n1.w<=0.){ gl_Position=vec4(2.,2.,2.,1.); return; } vec3 p=n0.xyz; p.y+=1.6*(1.-pow(1.-k,3.)); vec4 mv=viewMatrix*vec4(p,1.); float pop=1.+1.1*exp(-t*16.)-.35*smoothstep(.6,1.,k); float s=n1.y*pop; mv.xy+=vec2((n1.x*.8+position.x*.5)*.62,position.y*.62)*s; gl_Position=projectionMatrix*mv; vU=vec2((n1.z+position.x*.5+.5)/16.,position.y*.5+.5); vCo=vec4(n2.rgb,smoothstep(1.,.65,k)); }",fragmentShader:"uniform sampler2D uDig; in vec2 vU; in vec4 vCo; void main(){ vec4 t=texture(uDig,vU); float a=t.a*vCo.a; if(a<.02) discard; vec3 c=mix(vec3(.04,.025,.02),vCo.rgb*mix(.72,1.12,vU.y),t.r); emit(c*a,a); }"});e(i,o,20),this.swordMax=900;let l=jo(1),c=new ri;c.index=l.index;for(let u in l.attributes)c.setAttribute(u,l.attributes[u]);c._n=this.swordMax,this.s0=hs(c,"s0",4),this.s1=hs(c,"s1",4),this.s2=hs(c,"s2",4),this.sg=c,c.instanceCount=0,this.sn=0;let h=Oe({side:ye,vHead:"in vec4 s0,s1,s2;",vert:"vec3 f=normalize(s1.xyz); vec3 r=normalize(cross(abs(f.y)>.98?vec3(0.,0.,1.):vec3(0.,1.,0.),f)); vec3 u=cross(f,r); float cr=cos(s1.w),sr=sin(s1.w); vec3 r2=r*cr+u*sr; u=u*cr-r*sr; r=r2; p=(r*p.x*1.5+u*p.y*1.5+f*(p.z-.35))*s0.w+s0.xyz; n=r*n.x+u*n.y+f*n.z; c.rgb=mix(c.rgb,s2.rgb,.8*step(.5,c.a)); c.a*=s2.a;",frag:"edge=.8; rim=.5;"});e(c,h,0).layers.enable(1),this.meshes={},this.lists={},this.buildSolids(e),this.q=1}buildSolids(t){let e=(r,a,o,l={})=>{let c=new ri;c.index=a.index;for(let v in a.attributes)c.setAttribute(v,a.attributes[v]);c._n=o;let h=hs(c,"s0",4),f=hs(c,"s1",4),u=hs(c,"s2",4);c.instanceCount=0;let d=(l.fx?Ri:Oe)(l.mat),p=t(c,d,l.order||0);!l.fx&&!l.noShadow&&p.layers.enable(1),this.lists[r]={ig:c,a:h,b:f,c:u,max:o,n:0}},i="float ya=s1.x, cy=cos(ya), sy=sin(ya); float pt=s1.y, cp=cos(pt), sp=sin(pt); p*=vec3(s1.z,s1.w,s1.z)*s0.w; p.yz=mat2(cp,sp,-sp,cp)*p.yz; n.yz=mat2(cp,sp,-sp,cp)*n.yz; p.xz=mat2(cy,-sy,sy,cy)*p.xz; n.xz=mat2(cy,-sy,sy,cy)*n.xz; p+=s0.xyz;",n=new qt;n.color("#3f8fd0","#e8fbff",.35),n.add(new Ke(.34,2.2,5),[0,1,0]),n.add(new Ke(.22,1.4,5),[.32,.55,.1],[.1,0,-.42]).add(new Ke(.2,1.2,5),[-.28,.45,-.12],[-.12,0,.5]),e("ice",Fd(n.build()),260,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i,frag:"rim=1.1; alb*=.9; wrap=.3;"}}),n=new qt,n.color("#2f8f74","#8fe0b8",.05).box([0,.55,0],[2,1.1,2]),n.color("#d9a441",null,.25);for(let r of[.04,1.08])for(let[a,o]of[[1,0],[0,1]])for(let l of[-1,1])n.box([a?l*1:0,r,o?l*1:0],[a?.09:2.1,.09,a?2.1:.09]);n.color("#1d6b57","#a8f0cc",.05).tube([[-.6,1.1,.2],[-.5,1.6,-.1],[0,1.8,.15],[.45,1.6,-.1],[.62,1.12,.1]],[.2,.24,.25,.22,.14],9).ball([-.62,1.32,.42],[.26,.22,.3],[0,0,0],9).cone([-.75,1.5,.35],.06,.3,[-.5,0,.3],5).cone([-.5,1.52,.35],.06,.3,[-.5,0,-.2],5),n.color("#d9a441",null,.5);for(let r=0;r<4;r++){n.push([0,0,0],[0,r*Math.PI/2,0]);for(let a=0;a<3;a++)n.box([-.5+a*.5,.56,1.01],[.07,.62,.03]).box([-.5+a*.5,.4+.16*a,1.01],[.34,.07,.03]);n.pop()}e("seal",n.build(),24,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i+"c.rgb=mix(c.rgb,s2.rgb,s2.a);",frag:"rim=.7;"}}),n=new qt,n.color("#c98a2a",null,.25).add(new en(.62,.075,6,28),[0,0,0],[Math.PI/2,0,0]),n.color("#1a1410").cyl([0,0,0],.6,.6,.07,[0,0,0],28),n.color("#ffe9b0",null,1.3);for(let r=0;r<8;r++){n.push([0,0,0],[0,r/8*nt,0]);for(let a=0;a<2;a++)r>>a&1?n.box([0,.045,.5-a*.09],[.24,.03,.045]):n.box([-.07,.045,.5-a*.09],[.1,.03,.045]).box([.07,.045,.5-a*.09],[.1,.03,.045]);n.cone([0,0,.64],.07,.22,[Math.PI/2,0,0],4),n.pop()}n.color("#f5efe0",null,.7).ball([.11,.03,0],[.17,.05,.24],[0,0,0],10),n.color("#0b0b10").ball([-.11,.03,0],[.17,.05,.24],[0,0,0],10),e("disc",n.build(),40,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i+"c.rgb=mix(c.rgb,s2.rgb,s2.a);",frag:"rim=.7;"}}),n=new qt,n.color("#ffffff").ball([0,0,0],1,[0,0,0],12),e("orb",n.build(),420,{mat:{vHead:"in vec4 s0,s1,s2; out vec3 vK;",vert:"vK=s2.rgb; p*=1.+.12*sin(uTime*20.+p.y*4.+s0.x); "+i,fHead:"in vec3 vK;",frag:"vec3 VV=normalize(cameraPosition-vW); float f=1.-abs(dot(N,VV)); float n=vn(vL.xy*3.+uTime*6.); alb=vec3(.02,.01,.015); emis=vK*(smoothstep(.25,.75,f+n*.25)*2.6+.05); rim=0.;"}}),e("gem",Fd(new qt().color("#ffffff").add(new mr(.5,0),[0,0,0],[0,0,0],[.62,1,.62]).build()),900,{noShadow:!0,mat:{vHead:"in vec4 s0,s1,s2; out vec3 vK;",vert:"vK=s2.rgb;"+i,fHead:"in vec3 vK;",frag:"alb=vK*.5; emis=vK*(.55+.9*pow(max(0.,N.y),2.)+.5*step(.6,N.x)); rim=.6; edge=.6;"}}),n=new qt,n.color("#c98a1a","#ffe08a",.35).ball([0,.16,0],[.5,.2,.26],[0,0,0],12,r=>{r.y+=.9*r.x*r.x-.1}).ball([0,.26,0],[.2,.16,.18],[0,0,0],10),e("gold",n.build(),120,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i,frag:"rim=1.;"}}),n=new qt,n.color("#7a1f1a","#b83226").box([0,.35,0],[1.1,.7,.75]),n.color("#c23a24","#e0553a").ball([0,.7,0],[.55,.3,.375],[0,0,0],14),n.color("#f0c050",null,.6);for(let r of[-.42,0,.42])n.box([r,.36,0],[.09,.74,.79]);n.box([0,.68,0],[1.16,.09,.8]).ball([0,.62,.4],[.13,.13,.06],[0,0,0],10),e("chest",n.build(),12,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i,frag:"rim=.9;"}}),n=new qt,n.color("#ffd9b0","#ff7a86",.25).ball([0,.4,0],[.4,.42,.4],[0,0,0],14,r=>{r.y>.7&&(r.y+=.25)}),n.color("#3f9a5a").ball([.2,.86,0],[.24,.03,.1],[0,0,.5],8).ball([-.2,.84,0],[.22,.03,.1],[0,0,-.5],8),e("peach",n.build(),20,{mat:{vHead:"in vec4 s0,s1,s2;",vert:i,frag:"rim=.8;"}}),n=new qt,n.color("#f2c84a",null,.4).box([0,.5,0],[.5,.95,.04]),n.color("#c8281a",null,.9).box([0,.72,0],[.3,.06,.07]).box([0,.5,0],[.06,.6,.07]).box([0,.42,0],[.24,.05,.07]).box([0,.27,0],[.3,.05,.07]),e("talis",n.build(),20,{mat:{side:ye,vHead:"in vec4 s0,s1,s2;",vert:i,frag:"rim=.8;"}});{let a=[],o=[],l=[],c=[],h=[];for(let u=0;u<=24;u++){let d=u/24,p=(d-.5)*2.7,v=Math.pow(Math.sin(d*Math.PI),.8)*.42;for(let m=0;m<2;m++){let g=1-m*v;a.push(Math.sin(p)*g,0,Math.cos(p)*g-.6),o.push(d,m),c.push(0,1,0),h.push(1,1,1,1)}if(u<24){let m=u*2;l.push(m,m+1,m+2,m+1,m+3,m+2)}}let f=new ie;f.setAttribute("position",new Lt(a,3)),f.setAttribute("uv",new Lt(o,2)),f.setAttribute("normal",new Lt(c,3)),f.setAttribute("aCol",new Lt(h,4)),f.setIndex(l),e("slash",f,200,{fx:!0,order:7,mat:{vertexShader:`in vec4 s0,s1,s2; out vec2 vU; out vec4 vK; void main(){ vU=uv; vK=s2; vec3 p=position; vec3 n=vec3(0.,1.,0.); ${i} gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"in vec2 vU; in vec4 vK; void main(){ float e=vU.y; float n=fbm(vec2(vU.x*14.,e*2.-uTime*5.)); float a=smoothstep(1.,.15,e+(n-.5)*.9)*smoothstep(0.,.12,vU.x)*smoothstep(1.,.88,vU.x); float core=smoothstep(.3,.0,e); float th=mix(smoothstep(1.,.15,e+(n-.5)*.9),pow(max(0.,1.-e),2.)*.8+core*.4,step(vK.a,.6)); a*=mix(th,1.,step(.6,vK.a)); vec3 c=vK.rgb*(a*1.2)+vec3(1.)*core*1.2; if(a<.01) discard; emit(c*vK.a,a*vK.a*.5); }"}})}{let r=new Ti(1,1,1,28,1,!0).translate(0,.5,0);r.setAttribute("aCol",new $t(new Float32Array(r.attributes.position.count*4).fill(1),4)),e("beam",r,40,{fx:!0,order:7,mat:{side:ye,vertexShader:`in vec4 s0,s1,s2; out vec2 vU; out vec4 vK; out vec3 vN2,vW2; void main(){ vU=uv; vK=s2; vec3 p=position,n=normal; ${i} vN2=n; vW2=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:"in vec2 vU; in vec4 vK; in vec3 vN2,vW2; void main(){ vec3 V=normalize(cameraPosition-vW2); V.y=0.; float f=abs(dot(normalize(vN2),normalize(V))); float n=fbm(vec2(vU.x*18.,vU.y*3.-uTime*2.2)); float a=pow(f,1.6)*(.35+1.1*n)*pow(clamp(1.-vU.y,0.,1.),.8)*smoothstep(0.,.01,vU.y); emit(vK.rgb*a*.85*vK.a,a*.12*vK.a); }"}})}}put(t,e,i,n,r,a=0,o=0,l=1,c=1,h=1,f=1,u=1,d=0){let p=this.lists[t];if(p.n>=p.max)return;let v=p.n++*4,m=p.a.array,g=p.b.array,_=p.c.array;m[v]=e,m[v+1]=i,m[v+2]=n,m[v+3]=r,g[v]=a,g[v+1]=o,g[v+2]=l,g[v+3]=c,_[v]=h,_[v+1]=f,_[v+2]=u,_[v+3]=d}sword(t,e,i,n,r,a,o,l,c,h=1){if(this.sn>=this.swordMax)return;let f=this.sn++*4,u=this.s0.array,d=this.s1.array,p=this.s2.array;u[f]=t,u[f+1]=e,u[f+2]=i,u[f+3]=o,d[f]=n,d[f+1]=r,d[f+2]=a,d[f+3]=l,p[f]=c[0],p[f+1]=c[1],p[f+2]=c[2],p[f+3]=h}part(t,e,i,n,r,a,o,l,c,h,f,u=0,d=0,p=0){let v=this.P,m=v.next()*4,[g,_,b,y]=v.a;g.array[m]=e,g.array[m+1]=i,g.array[m+2]=n,g.array[m+3]=Gt.uTime.value+p,_.array[m]=r,_.array[m+1]=a,_.array[m+2]=o,_.array[m+3]=l,b.array[m]=f[0],b.array[m+1]=f[1],b.array[m+2]=f[2],b.array[m+3]=u,y.array[m]=c,y.array[m+1]=h,y.array[m+2]=t,y.array[m+3]=d}burst(t,e,i,n,r,a,o,l,c,h,f=0,u=0,d=.6){r=Math.max(1,Math.round(r*this.q));for(let p=0;p<r;p++){let v=k(nt),m=a*(.35+Math.random()*.85);this.part(t,e,i,n,Math.cos(v)*m,k(.1,1)*m*d,Math.sin(v)*m,o*k(.6,1.2),l*k(.7,1.3),c,h,f,u)}}ground(t,e,i,n,r,a,o,l,c,h=0,f=0,u=0,d=0){let p=t==="d"?this.gd:t==="t"?this.gt:this.gf,v=p.next(),m=v*4,[g,_,b,y]=p.a;return g.array[m]=i,g.array[m+1]=n,g.array[m+2]=o,g.array[m+3]=d,_.array[m]=r,_.array[m+1]=a,_.array[m+2]=e,_.array[m+3]=f,b.array[m]=Gt.uTime.value+u,b.array[m+1]=l,y.array[m]=c[0],y.array[m+1]=c[1],y.array[m+2]=c[2],y.array[m+3]=h,v}moveGround(t,e,i,n){let r=t==="t"?this.gt:this.gf;r.a[0].array[e*4]=i,r.a[0].array[e*4+1]=n,r.touch(e)}ring(t,e,i,n,r=.5,a=0,o=0){return this.ground("f",se.RING,t,e,i,i,k(nt),r,n,a,0,o)}splat(t,e,i,n=[.03,.025,.03]){this.ground("d",se.SPLAT,t,e,i,i,k(nt),26,n,.92,Math.random())}ribbon(t,e,i,n,r=1,a=.25,o=!0,l=0){if(e<2||this.rn+e*2+4>Ws)return;let c=this.cx,h=this.cy,f=this.cz,u=this.rn,d=this.rp,p=this.ru,v=this.rc,m=t.length/3;for(let g=0;g<e;g++){let _=(l+g)%m*3,b=(l+Math.max(0,g-1))%m*3,y=(l+Math.min(e-1,g+1))%m*3,E=t[y]-t[b],S=t[y+1]-t[b+1],x=t[y+2]-t[b+2],M=c-t[_],w=h-t[_+1],T=f-t[_+2],P=S*T-x*w,D=x*M-E*T,N=E*w-S*M,U=Math.hypot(P,D,N)||1,O=g/(e-1),V=i*(o?.12+.88*O:1)/U;P*=V,D*=V,N*=V;let B=(o?O*O:1)*r;for(let $=0;$<2;$++){let q=$?1:-1;g===0&&$===0&&u>0&&(this.dup(u,t[_]-P,t[_+1]-D,t[_+2]-N),u+=2),d[u*3]=t[_]+P*q,d[u*3+1]=t[_+1]+D*q,d[u*3+2]=t[_+2]+N*q,p[u*2]=$,p[u*2+1]=B,v[u*4]=n[0],v[u*4+1]=n[1],v[u*4+2]=n[2],v[u*4+3]=a,u++}}this.rn=u}dup(t,e,i,n){let r=this.rp;r[t*3]=r[t*3-3],r[t*3+1]=r[t*3-2],r[t*3+2]=r[t*3-1],r[t*3+3]=e,r[t*3+4]=i,r[t*3+5]=n,this.ru[t*2+1]=0,this.ru[t*2+3]=0}bolt(t,e,i,n,r,a,o,l=.22,c=.22,h=.16,f=1){let u=(p,v,m,g,_,b,y,E)=>{let S=1<<y,x=new Float32Array((S+1)*3),M=Math.hypot(g-p,_-v,b-m);x.set([p,v,m]),x.set([g,_,b],S*3);for(let w=S;w>1;w>>=1){let T=w>>1,P=M*E*(w/S);for(let D=T;D<S;D+=w)for(let N=0;N<3;N++)x[D*3+N]=(x[(D-T)*3+N]+x[(D+T)*3+N])/2+(Math.random()-.5)*P}return x},d=u(t,e,i,n,r,a,4,h);this.bolts.push({P:d,c:o,w:l,life:c,t:0});for(let p=0;p<f;p++){let v=4+Math.floor(Math.random()*9),m=Math.hypot(n-t,r-e,a-i)*.28;this.bolts.push({P:u(d[v*3],d[v*3+1],d[v*3+2],d[v*3]+k(-m,m),d[v*3+1]-m*k(.2,.9),d[v*3+2]+k(-m,m),3,h*1.3),c:o,w:l*.5,life:c*.8,t:0})}}num(t,e,i,n,r,a){let o=(r?"\u66B4":"")+Dr(n),l=this.N,c=o.length,h=r?.8:.55;t+=k(-.4,.4),i+=k(-.3,.3);for(let f=0;f<c;f++){let u=l.next()*4,[d,p,v]=l.a;d.array[u]=t,d.array[u+1]=e,d.array[u+2]=i,d.array[u+3]=Gt.uTime.value,p.array[u]=f-(c-1)/2,p.array[u+1]=h,p.array[u+2]=h1[o[f]]??0,p.array[u+3]=r?.95:.65,v.array[u]=a[0],v.array[u+1]=a[1],v.array[u+2]=a[2]}}begin(t){this.cx=t.position.x,this.cy=t.position.y,this.cz=t.position.z,this.rn=0,this.sn=0;for(let e in this.lists)this.lists[e].n=0}end(t){for(let n=this.bolts.length-1;n>=0;n--){let r=this.bolts[n];if(r.t+=t,r.t>=r.life){this.bolts.splice(n,1);continue}let a=1-r.t/r.life;if(Math.random()<.45)for(let o=3;o<r.P.length-3;o++)r.P[o]+=(Math.random()-.5)*.12;this.ribbon(r.P,r.P.length/3,r.w*(.5+.5*a),r.c,(.4+.6*Math.random())*Math.min(1,a*2),.15,!1)}for(let n of[this.P,this.gd,this.gf,this.gt,this.N])n.flush();let e=this.rg,i=(n,r)=>{n.clearUpdateRanges(),n.addUpdateRange(0,r),n.needsUpdate=!0};i(e.attributes.position,this.rn*3),i(e.attributes.uv,this.rn*2),i(e.attributes.aC,this.rn*4),e.setDrawRange(0,Math.max(0,(this.rn/2-1)*6)),this.sg.instanceCount=this.sn;for(let n of[this.s0,this.s1,this.s2])i(n,this.sn*4);for(let n in this.lists){let r=this.lists[n];if(r.ig.instanceCount=r.n,r.n)for(let a of[r.a,r.b,r.c])i(a,r.n*4)}}clear(){for(let t of[this.P,this.gd,this.gf,this.gt,this.N]){for(let e of t.a)e.array.fill(0);t.lo=0,t.hi=t.n}this.bolts.length=0}};function Fd(s){let t=s.toNonIndexed();return t.computeVertexNormals(),t.setIndex([...Array(t.attributes.position.count).keys()]),t}var Gr={};Zd(Gr,{BOSSES:()=>Hn,FOES:()=>Qc,FOE_CAP:()=>th,FRUITS:()=>kn,HEROES:()=>dn,MAXP:()=>Br,MAXW:()=>qs,META:()=>kr,PASSIVES:()=>wn,RANKS:()=>ih,REALMS:()=>un,SLOT_P:()=>jc,SLOT_W:()=>Jc,WAVES:()=>eh,WEAPONS:()=>me,metaCost:()=>Hr,need:()=>il});var un=[{name:"\u7EC3\u6C14",lv:1,line:"\u4E00\u7F15\u6E05\u6C14\uFF0C\u81EA\u4E39\u7530\u751F"},{name:"\u7B51\u57FA",lv:6,line:"\u767E\u65E5\u7B51\u57FA\uFF0C\u8131\u80CE\u6362\u9AA8"},{name:"\u91D1\u4E39",lv:13,line:"\u4E00\u7C92\u91D1\u4E39\u541E\u5165\u8179\uFF0C\u59CB\u77E5\u6211\u547D\u4E0D\u7531\u5929"},{name:"\u5143\u5A74",lv:21,line:"\u795E\u4E0E\u5F62\u5408\uFF0C\u6CD5\u76F8\u521D\u6210"},{name:"\u5316\u795E",lv:30,line:"\u51FA\u5165\u9752\u51A5\uFF0C\u671D\u6E38\u5317\u6D77"},{name:"\u5408\u4F53",lv:40,line:"\u8EAB\u4E0E\u9053\u5408\uFF0C\u4E07\u6CD5\u5F52\u5B97"},{name:"\u5927\u4E58",lv:50,line:"\u4E00\u5FF5\u82B1\u5F00\uFF0C\u4E00\u5FF5\u5C71\u5D29"},{name:"\u6E21\u52AB",lv:60,line:"\u4E5D\u5929\u96F7\u52A8\uFF0C\u53EA\u95EE\u4E00\u5251"}],il=s=>Math.round(6+s*7+s*s*.85),me={sword:{ch:"\u5251",name:"\u5FA1\u5251\u672F",evo:"\u4E07\u5251\u5F52\u5B97",pair:"heart",col:[.35,1,.95],css:"#3cc8c0",d:["\u796D\u51FA\u4E24\u67C4\u98DE\u5251\uFF0C\u81EA\u884C\u5BFB\u654C\u8D2F\u7A7F","\u98DE\u5251 +1","\u4F24\u5BB3\u63D0\u5347\uFF0C\u53EF\u591A\u8D2F\u7A7F\u4E00\u654C","\u98DE\u5251 +1\uFF0C\u51FA\u5251\u66F4\u5FEB","\u4F24\u5BB3\u5927\u5E45\u63D0\u5347","\u98DE\u5251 +2"],ed:"\u5251\u610F\u957F\u6CB3\uFF1A\u98DE\u5251\u4E0D\u518D\u5F52\u9798\uFF0C\u7ED5\u8EAB\u6210\u9635\uFF0C\u6C38\u65E0\u6B62\u606F"},thunder:{ch:"\u96F7",name:"\u638C\u5FC3\u96F7",evo:"\u4E5D\u9704\u795E\u96F7",pair:"purple",col:[.75,.6,1.8],css:"#9a7cf0",d:["\u53EC\u5929\u96F7\u5288\u5411\u4E00\u654C\uFF0C\u5E76\u5728\u5996\u7FA4\u4E2D\u8FDE\u9501","\u8FDE\u9501 +2","\u96F7\u51FB +1","\u4F24\u5BB3\u63D0\u5347\uFF0C\u8FDE\u9501 +2","\u96F7\u51FB +1\uFF0C\u66F4\u9891\u7E41","\u4F24\u5BB3\u5927\u5E45\u63D0\u5347"],ed:"\u4E5D\u9704\u540C\u9707\uFF1A\u6BCF\u4E00\u51FB\u5316\u4F5C\u96F7\u67F1\uFF0C\u8303\u56F4\u8F70\u6740"},fire:{ch:"\u706B",name:"\u4E09\u6627\u771F\u706B",evo:"\u7EA2\u83B2\u4E1A\u706B",pair:"yang",col:[1.7,.55,.12],css:"#ee6a2c",d:["\u5728\u5996\u7FA4\u811A\u4E0B\u7EFD\u5F00\u4E00\u6735\u706B\u83B2\uFF0C\u6301\u7EED\u707C\u70E7","\u706B\u83B2\u66F4\u5927","\u706B\u83B2 +1","\u707C\u70E7\u66F4\u75DB","\u706B\u83B2 +1","\u706B\u83B2\u66F4\u5927\u66F4\u4E45"],ed:"\u4E1A\u706B\u711A\u4E16\uFF1A\u7EA2\u83B2\u51CB\u843D\u65F6\u7206\u88C2\uFF0C\u88AB\u711A\u8005\u6B7B\u540E\u518D\u7EFD\u4E00\u6735"},ice:{ch:"\u51B0",name:"\u7384\u51B0\u8BC0",evo:"\u51B0\u5C01\u4E07\u91CC",pair:"jade",col:[.5,1,1.7],css:"#5aa8ea",d:["\u5BD2\u6F6E\u81EA\u8EAB\u5468\u8361\u5F00\uFF0C\u4F24\u654C\u5E76\u51CF\u901F","\u8303\u56F4\u6269\u5927","\u4F24\u5BB3\u63D0\u5347\uFF0C\u51E0\u7387\u51B0\u5C01","\u65BD\u653E\u66F4\u9891\u7E41","\u8303\u56F4\u6269\u5927","\u4F24\u5BB3\u4E0E\u51B0\u5C01\u51E0\u7387\u5927\u589E"],ed:"\u4E09\u91CD\u5BD2\u6F6E\uFF1A\u6240\u8FC7\u4E4B\u5904\u5C3D\u6570\u51B0\u5C01\uFF0C\u51B0\u5C01\u4E4B\u654C\u6613\u788E"},disc:{ch:"\u5366",name:"\u516B\u5366\u76D8",evo:"\u4E24\u4EEA\u5FAE\u5C18\u9635",pair:"body",col:[1.5,1,.35],css:"#dba53a",d:["\u4E24\u9762\u516B\u5366\u76D8\u7ED5\u8EAB\u98DE\u65CB\uFF0C\u51FB\u9000\u6765\u654C","\u516B\u5366\u76D8 +1","\u4F24\u5BB3\u63D0\u5347\uFF0C\u8F6C\u901F\u66F4\u5FEB","\u516B\u5366\u76D8 +1","\u534A\u5F84\u6269\u5927\uFF0C\u4F24\u5BB3\u63D0\u5347","\u516B\u5366\u76D8 +2"],ed:"\u811A\u4E0B\u592A\u6781\u5E38\u8F6C\uFF1A\u9635\u4E2D\u5996\u9B54\u88AB\u7275\u5F15\u3001\u78BE\u78E8\u6210\u58A8"},seal:{ch:"\u5370",name:"\u756A\u5929\u5370",evo:"\u7FFB\u5929\u8986\u5730",pair:"tai",col:[.45,1.4,.8],css:"#3fae7c",d:["\u7389\u73BA\u4ECE\u5929\u800C\u964D\uFF0C\u9547\u538B\u5996\u7FA4\u5E76\u9707\u6655","\u8303\u56F4\u6269\u5927","\u4F24\u5BB3\u63D0\u5347","\u7389\u73BA +1","\u843D\u5370\u66F4\u9891\u7E41","\u4F24\u5BB3\u5927\u5E45\u63D0\u5347"],ed:"\u4E09\u5C71\u538B\u9876\uFF1A\u5DE8\u73BA\u8FDE\u843D\uFF0C\u4F59\u9707\u518D\u4F24\u56DB\u65B9"},wave:{ch:"\u6C14",name:"\u9752\u950B\u5251\u6C14",evo:"\u4E00\u5251\u5F00\u5929",pair:"wind",col:[.55,1.3,1],css:"#58c49a",d:["\u671D\u51C6\u661F\u65B9\u5411\u65A9\u51FA\u5251\u6C14\uFF0C\u8D2F\u7A7F\u4E00\u5207","\u5251\u6C14 +1","\u4F24\u5BB3\u63D0\u5347","\u5251\u6C14\u66F4\u5BBD\u66F4\u8FDC","\u5251\u6C14 +1","\u4F24\u5BB3\u5927\u5E45\u63D0\u5347\uFF0C\u51FA\u624B\u66F4\u5FEB"],ed:"\u5F00\u5929\u4E00\u7EBF\uFF1A\u5DE8\u578B\u5251\u6C14\u524D\u540E\u9F50\u51FA\uFF0C\u65A9\u65AD\u5C71\u6CB3"},dragon:{ch:"\u9F99",name:"\u5524\u9F99\u8BC0",evo:"\u53CC\u9F99\u51FA\u6D77",pair:"pearl",col:[.3,1.1,1.3],css:"#38a9c4",d:["\u5524\u4E00\u6761\u9752\u9F99\u4E4B\u7075\uFF0C\u76D8\u65CB\u6495\u54AC\u5996\u7FA4","\u4F24\u5BB3\u63D0\u5347","\u9F99\u7075\u505C\u7559\u66F4\u4E45","\u4F24\u5BB3\u63D0\u5347\uFF0C\u8EAB\u5F62\u66F4\u957F","\u53EC\u5524\u66F4\u9891\u7E41","\u4F24\u5BB3\u5927\u5E45\u63D0\u5347"],ed:"\u91D1\u9752\u4E8C\u9F99\u5E38\u4F34\u5DE6\u53F3\uFF0C\u6C38\u4E0D\u79BB\u53BB"}},wn={heart:{ch:"\u5FC3",name:"\u5251\u5FC3\u901A\u660E",d:"\u4F24\u5BB3 +12%",css:"#3cc8c0"},purple:{ch:"\u5E9C",name:"\u7D2B\u5E9C\u5143\u6C14",d:"\u65BD\u6CD5\u95F4\u9694 -7%",css:"#9a7cf0"},yang:{ch:"\u9633",name:"\u7EAF\u9633\u4E39",d:"\u8303\u56F4 +10%",css:"#ee6a2c"},jade:{ch:"\u7389",name:"\u5BD2\u7389\u9AD3",d:"\u6C14\u8840\u4E0A\u9650 +18%\uFF0C\u7ACB\u5373\u56DE\u590D",css:"#5aa8ea"},body:{ch:"\u91D1",name:"\u4E0D\u574F\u91D1\u8EAB",d:"\u51CF\u4F24 +7%\uFF0C\u6BCF\u79D2\u56DE\u8840 +0.6",css:"#dba53a"},tai:{ch:"\u5CB3",name:"\u6CF0\u5CB3\u77F3",d:"\u66B4\u51FB\u7387 +7%\uFF0C\u66B4\u4F24 +20%",css:"#3fae7c"},wind:{ch:"\u98CE",name:"\u75BE\u98CE\u5C65",d:"\u79FB\u901F +8%\uFF0C\u5FA1\u5251\u51B7\u5374 -8%",css:"#58c49a"},pearl:{ch:"\u73E0",name:"\u795E\u9F99\u73E0",d:"\u6240\u6709\u6CD5\u672F\u6570\u91CF\uFF1A\u7B2C 1\u30013\u30015 \u91CD\u5404 +1",css:"#38a9c4"},spirit:{ch:"\u7075",name:"\u805A\u7075\u9635",d:"\u7075\u6C14 +10%\uFF0C\u62FE\u53D6\u8303\u56F4 +30%",css:"#c86ab0"}},qs=6,Br=5,Jc=5,jc=5,kn={dashsword:{ch:"\u5F71",name:"\u5251\u5F71\u968F\u884C",d:"\u5FA1\u5251\u51B2\u523A\u65F6\uFF0C\u6CBF\u9014\u7EFD\u51FA\u516B\u67C4\u98DE\u5251"},burst:{ch:"\u7206",name:"\u6CFC\u58A8\u5C71\u6CB3",d:"\u5996\u9B54\u6B7B\u65F6\u6709\u56DB\u5206\u4E4B\u4E00\u51E0\u7387\u70B8\u6210\u4E00\u56E2\u58A8\uFF0C\u6CE2\u53CA\u56DB\u5468"},greed:{ch:"\u72C2",name:"\u5165\u9B54",d:"\u4F24\u5BB3 +60%\uFF0C\u6C14\u8840\u4E0A\u9650 -30%"},body2:{ch:"\u96F7",name:"\u96F7\u52AB\u4E4B\u4F53",d:"\u8EAB\u5468\u6BCF\u534A\u79D2\u81EA\u964D\u4E00\u9053\u5929\u96F7"},revive:{ch:"\u6D85",name:"\u51E4\u51F0\u6D85\u69C3",d:"\u9668\u843D\u65F6\u6EE1\u8840\u91CD\u751F\u4E00\u6B21\uFF0C\u5E76\u711A\u5C3D\u56DB\u5468"},will:{ch:"\u610F",name:"\u5251\u610F\u5982\u6F6E",d:"\u7EDD\u6280\u84C4\u52BF\u5FEB\u4E00\u500D"},eat:{ch:"\u541E",name:"\u541E\u5929\u566C\u5730",d:"\u6BCF\u65A9\u767E\u5996\uFF0C\u6C14\u8840\u4E0A\u9650 +2.5%\uFF0C\u4F24\u5BB3 +1.5%"},giant:{ch:"\u5DE8",name:"\u6CD5\u5929\u8C61\u5730",d:"\u8EAB\u5F62\u66B4\u6DA8\uFF0C\u8303\u56F4 +35%\uFF0C\u51CF\u4F24 +12%"},leech:{ch:"\u566C",name:"\u8840\u6D77\u6ED4\u5929",d:"\u6BCF\u6B21\u65A9\u6740\u56DE\u590D\u5C11\u91CF\u6C14\u8840"},twin:{ch:"\u53CC",name:"\u4E00\u6C14\u5316\u4E09\u6E05",d:"\u6240\u6709\u529F\u6CD5\u6709\u4E09\u6210\u51E0\u7387\u8FDE\u653E\u4E24\u6B21"},time:{ch:"\u65F6",name:"\u5149\u9634\u505C\u9A7B",d:"\u53D7\u4F24\u65F6\u51BB\u7ED3\u5468\u56F4\u5996\u9B54\uFF0C\u6BCF\u5341\u79D2\u4E00\u6B21"},gem:{ch:"\u6167",name:"\u918D\u9190\u704C\u9876",d:"\u7075\u6C14 +30%\uFF0C\u7ACB\u5373\u63D0\u5347\u4E24\u7EA7"},crit:{ch:"\u9510",name:"\u5929\u5916\u98DE\u4ED9",d:"\u66B4\u51FB\u7387 +15%\uFF0C\u66B4\u51FB\u4F24\u5BB3 +80%"},haste:{ch:"\u75BE",name:"\u77AC\u606F\u5343\u91CC",d:"\u65BD\u6CD5\u95F4\u9694 -18%\uFF0C\u79FB\u901F +12%"}},dn={qing:{name:"\u6C88\u9752\u7384",title:"\u9752\u4E91\u5251\u4ED9",start:"sword",ult:"\u4E07\u5251\u671D\u5B97",desc:"\u4F24\u5BB3 +10%\uFF0C\u98DE\u5251\u6570\u91CF +1",cost:0,col:"#3cc8c0",quote:"\u5251\u5728\uFF0C\u9053\u5728\u3002"},hong:{name:"\u7EA2\u7EE1",title:"\u8D64\u7130\u4ED9\u5B50",start:"fire",ult:"\u51E4\u821E\u4E5D\u5929",desc:"\u8303\u56F4 +20%\uFF0C\u707C\u70E7\u66F4\u70C8",cost:900,col:"#ee5a2c",quote:"\u5C71\u6CB3\u592A\u51B7\uFF0C\u501F\u4F60\u4E00\u628A\u706B\u3002"},shuang:{name:"\u971C\u6708",title:"\u5BD2\u5BAB\u7384\u5973",start:"ice",ult:"\u6708\u843D\u971C\u5929",desc:"\u6C14\u8840 +25%\uFF0C\u51B0\u5C01\u66F4\u4E45",cost:2200,col:"#6fb4f2",quote:"\u6708\u8272\u4E0E\u96EA\u8272\u4E4B\u95F4\uFF0C\u4F60\u662F\u7B2C\u4E09\u79CD\u7EDD\u8272\u3002"},xiao:{name:"\u7384\u9704",title:"\u7D2B\u5E9C\u96F7\u541B",start:"thunder",ult:"\u5929\u7F5A\u96F7\u72F1",desc:"\u66B4\u51FB\u7387 +12%\uFF0C\u79FB\u901F +8%",cost:4500,col:"#a17cf5",quote:"\u5929\u82E5\u538B\u6211\uFF0C\u5288\u5F00\u90A3\u5929\u3002"}},kr={atk:{name:"\u609F\u5251",d:"\u4F24\u5BB3 +5%",max:10,c:60},hp:{name:"\u70BC\u4F53",d:"\u6C14\u8840 +8%",max:10,c:50},cd:{name:"\u901A\u8109",d:"\u65BD\u6CD5\u95F4\u9694 -2.5%",max:6,c:140},area:{name:"\u89C2\u60F3",d:"\u8303\u56F4 +4%",max:6,c:120},spd:{name:"\u8EAB\u6CD5",d:"\u79FB\u901F +3%",max:5,c:100},regen:{name:"\u5410\u7EB3",d:"\u6BCF\u79D2\u56DE\u8840 +0.4",max:5,c:90},mag:{name:"\u6444\u7269",d:"\u62FE\u53D6\u8303\u56F4 +20%",max:5,c:60},xp:{name:"\u6167\u6839",d:"\u7075\u6C14 +5%",max:6,c:150},gold:{name:"\u70B9\u91D1",d:"\u7075\u77F3 +12%",max:6,c:100},reroll:{name:"\u63A8\u6F14",d:"\u6BCF\u5C40\u591A\u4E00\u6B21\u91CD\u9009",max:5,c:180},life:{name:"\u66FF\u6B7B\u7B26",d:"\u6BCF\u5C40\u591A\u4E00\u6B21\u91CD\u751F",max:2,c:900},start:{name:"\u5BBF\u6167",d:"\u5F00\u5C40\u5373\u5347\u4E00\u7EA7",max:5,c:220}},Hr=(s,t)=>Math.round(kr[s].c*Math.pow(1.55,t)),Qc={wang:{hp:95,spd:2.7,dmg:7,r:.42,xp:1,s:1.05,gait:4},zhu:{hp:65,spd:3.9,dmg:6,r:.5,xp:1,s:.8,gait:13},zheng:{hp:150,spd:5,dmg:9,r:.5,xp:2,s:1.05,gait:9},deng:{hp:190,spd:2.3,dmg:10,r:.45,xp:3,s:1.05,gait:3,fly:1},bi:{hp:130,spd:8.5,dmg:9,r:.55,xp:2,s:1.05,gait:7,fly:1},shi:{hp:900,spd:1.9,dmg:18,r:.95,xp:8,s:1.15,gait:3.4,heavy:1},bing:{hp:420,spd:3.1,dmg:13,r:.5,xp:4,s:1.15,gait:6}},th={wang:420,zhu:320,zheng:260,deng:120,bi:140,shi:70,bing:260,hu:1,xing:1},eh=[[0,35,{wang:1},34,5],[35,75,{wang:3,zhu:2},64,8],[75,125,{wang:2,zheng:2,zhu:1},95,11],[125,180,{zheng:2,zhu:3,deng:.5},130,15],[180,250,{wang:3,zheng:1.5,deng:.7},165,19],[250,310,{zhu:4,shi:.35,zheng:1},205,25],[310,370,{bing:2,wang:3,deng:.6},240,30],[370,440,{bing:2.5,zheng:2,shi:.4},275,35],[440,510,{zhu:4,bing:2,deng:.8,shi:.4},320,44],[510,600,{bing:3,zheng:2,wang:3,shi:.6,deng:.7},370,55],[600,99999,{bing:3,zheng:3,zhu:3,shi:.8,deng:.8},420,70]],Hn=[{t:200,id:"hu",name:"\u4E5D\u5C3E\u5929\u72D0",sub:"\u9752\u4E18\u4E4B\u4E3B",hp:6e4},{t:400,id:"xing",name:"\u5211\u5929",sub:"\u65AD\u9996\u4E0D\u5C48",hp:62e4},{t:600,id:"long",name:"\u70DB\u9F99",sub:"\u89C6\u4E3A\u663C\uFF0C\u7791\u4E3A\u591C",hp:13e6}],ih=[[30,"\u5C0F\u8BD5\u950B\u8292"],[80,"\u52BF\u5982\u7834\u7AF9"],[150,"\u6A2A\u626B\u5343\u519B"],[300,"\u4E07\u592B\u83AB\u654C"],[500,"\u8840\u67D3\u5C71\u6CB3"],[800,"\u795E\u9B3C\u8F9F\u6613"],[1200,"\u5929\u4E0B\u65E0\u53CC"],[2e3,"\u552F\u6211\u72EC\u4ED9"]];var nl=9,sl=(s,t,e)=>({x:s.x+Math.cos(t)*1.1,y:s.y+1.9+k(-.3,.5),z:s.z+Math.sin(t)*1.1,a:t,vy:0,v:12,t:0,tgt:null,hit:new Map,s:e,P:new Float32Array(nl*3),ti:0,tn:0,alive:!0,roll:k(nt)});function nh(s,t,e,i,n,r){if(t.t+=e,(!t.tgt||t.tgt.dead||t.tgt.death>0)&&(t.tgt=s.pickFoe(t.x,t.z,15,t.hit,t.t)||null),t.tgt){let o=t.tgt,l=o.x-t.x,c=o.z-t.z,h=Math.hypot(l,c),f=ci(t.a,Math.atan2(c,l)),u=(h<2.4?22:11)*e;t.a+=Ot(f,-u,u),t.v=le(t.v,25,5,e),t.vy=le(t.vy,(o.y+.8*o.sc-t.y)*7,9,e),t.hit.has(o)&&(t.tgt=null)}else{let o=s.hero,l=ci(t.a,Math.atan2(o.z-t.z,o.x-t.x)+1.1);t.a+=Ot(l,-5*e,5*e),t.v=le(t.v,13,3,e),t.vy=le(t.vy,(o.y+2-t.y)*3,6,e)}t.x+=Math.cos(t.a)*t.v*e,t.z+=Math.sin(t.a)*t.v*e,t.y+=t.vy*e,s.near(t.x,t.z,.75*t.s+.2,o=>{let l=t.hit.get(o);l!==void 0&&t.t-l<.5||(t.hit.set(o,t.t),s.hit(o,i,{id:n,kx:Math.cos(t.a)*2,kz:Math.sin(t.a)*2}),t.pierce--,t.tgt=null)}),t.hit.size>24&&t.hit.clear();let a=t.ti*3;t.P[a]=t.x,t.P[a+1]=t.y,t.P[a+2]=t.z,t.ti=(t.ti+1)%nl,t.tn=Math.min(nl,t.tn+1)}var Od=(s,t,e,i=1)=>{s.sword(t.x,t.y,t.z,Math.cos(t.a),Ot(t.vy/Math.max(4,t.v),-.8,.8),Math.sin(t.a),t.s*1.25,t.roll,e,i),s.ribbon(t.P,t.tn,.17*t.s,e,.95,.2,!0,t.tn<nl?0:t.ti)},Vi={sword:{init(s){s.L=[],s.cd=.3},update(s,t,e){let i=e.S,n=s.lv,r=92*(1+.2*(n-1)+(n>=3?.2:0)+(n>=5?.45:0))*(s.evo?1.25:1),a=[2,3,3,4,4,6][n-1]+i.count+(e.heroKey==="qing"?1:0);if(s.evo){let o=18+i.count*3;for(;s.L.length<o;){let l=sl(e.hero,k(nt),1.15*Math.sqrt(i.area));l.evo=1,s.L.push(l)}for(let l of s.L)l.pierce=9,nh(e,l,t*(1+.5*(1/i.cd-1)),r,"sword",!0)}else{if(s.cd-=t,s.cd<=0){s.cd=(n>=4?.85:1.05)*i.cd,e.castAnim(),e.snd("sword");for(let o=0;o<a;o++){let l=sl(e.hero,e.hero.yawA+((o+.5)/a-.5)*2.6,.95*Math.sqrt(i.area));l.pierce=2+(n>=3?1:0)+Math.floor(n/3),s.L.push(l)}}for(let o=s.L.length-1;o>=0;o--){let l=s.L[o];l.pierce>0&&l.t<2.6?nh(e,l,t,r,"sword"):(e.fx.burst(Ht.STAR,l.x,l.y,l.z,1,1,.3,.5,.1,[.5,1.4,1.3]),s.L.splice(o,1))}}if(s.extra)for(let o=s.extra.length-1;o>=0;o--){let l=s.extra[o];nh(e,l,t,r,"sword"),(l.pierce<=0||l.t>1.6)&&s.extra.splice(o,1)}},draw(s,t){let e=s.evo?[.55,1.25,1.15]:me.sword.col;for(let i of s.L)Od(t.fx,i,i.evo&&i.roll>4.2?[1.6,1.1,.4]:e);if(s.extra)for(let i of s.extra)Od(t.fx,i,e)}},thunder:{init(s){s.cd=.8},update(s,t,e){if(s.cd-=t,s.cd>0)return;let i=e.S,n=s.lv,r=(n>=5?3:n>=3?2:1)+Math.ceil(i.count*.6)+(s.evo?2:0),a=3+(n>=2?2:0)+(n>=4?2:0)+(s.evo?3:0),o=210*(1+.16*(n-1)+(n>=4?.3:0)+(n>=6?.7:0));s.cd=(n>=5?1.1:1.3)*i.cd*(s.evo?.72:1);let l=me.thunder.col,c=e.fx,h=!1;for(let f=0;f<r;f++){let u=e.randomFoe(15);if(!u)break;h=!0,c.bolt(u.x+k(-3,3),u.y+17,u.z-k(2,5),u.x,u.y+.4,u.z,l,s.evo?.55:.34,.26,.13,2),c.burst(Ht.SPARK,u.x,u.y+.4,u.z,7,11,.35,.35,.05,l,0,-14,1),c.ring(u.x,u.z,(s.evo?3.4:1.7)*i.area,l,.35),s.evo&&(c.ground("f",se.CRACK,u.x,u.z,2.6*i.area,2.6*i.area,k(nt),.9,l,0,Math.random()),e.beam(u.x,u.z,.75*i.area,15,l,.4),e.area(u.x,u.z,3*i.area,o,{id:"thunder",stun:.35,kb:2}));let d=new Set([u]);s.evo||e.hit(u,o,{id:"thunder",stun:.25});let p=u;for(let v=0;v<a;v++){let m=e.pickFoe(p.x,p.z,5.5,d);if(!m)break;d.add(m),c.bolt(p.x,p.y+.8,p.z,m.x,m.y+.8,m.z,l,.2,.2,.2,0),e.hit(m,o*.7,{id:"thunder",stun:.2}),p=m}}h&&(e.snd("thunder"),e.shake(s.evo?.16:.07))}},fire:{init(s){s.cd=.6,s.L=[]},add(s,t,e,i,n=1){let r=1/(1+.1*s.L.length),a=t.S,o=s.lv,l=(o>=6?2.9:o>=2?2.4:2)*a.area*n*(s.evo?1.45:1),c=o>=6?4.2:3.2,h=me.fire.col;s.L.push({x:e,z:i,r:l,t:0,life:c,tick:0,k:n}),t.fx.ground("f",se.FIRE,e,i,l*1.12,l*1.12,k(nt),c,h.map(f=>f*(.35+.65*r)),.75,Math.random()),t.fx.ground("f",se.LOTUS,e,i,l,l,k(nt),c,[1.5*r,.55*r,.13*r])},update(s,t,e){let i=e.S,n=s.lv,r=e.fx,a=46*(1+.16*(n-1)+(n>=4?.45:0))*(e.heroKey==="hong"?1.25:1)*(s.evo?1.45:1);if(s.cd-=t,s.cd<=0){s.cd=2.5*i.cd;let o=1+(n>=3)+(n>=5)+Math.ceil(i.count*.7);for(let l=0;l<o;l++){let c=e.dense(13),h=c?c.x:e.hero.x+k(-6,6),f=c?c.z:e.hero.z+k(-6,6);this.add(s,e,h+k(-.8,.8),f+k(-.8,.8))}e.snd("fire"),e.castAnim()}for(let o=s.L.length-1;o>=0;o--){let l=s.L[o];if(l.t+=t,l.tick-=t,Math.random()<t*14*r.q*l.r*.4){let c=k(nt),h=Math.sqrt(Math.random())*l.r*.85,f=l.x+Math.cos(c)*h,u=l.z+Math.sin(c)*h;r.part(Ht.FLAME,f,Zt(f,u)+.45,u,0,1.6,0,k(.5,.9),k(.7,1.2),.5,[1.7,.5,.1],.35),Math.random()<.4&&r.part(Ht.GLOW,f,Zt(f,u)+.3,u,k(-1,1),k(2,5),k(-1,1),.9,.14,.04,[2,.8,.2])}l.tick<=0&&(l.tick=.4,e.area(l.x,l.z,l.r,a,{id:"fire",kb:0,burn:s.evo?1:0,quiet:!0})),l.t>=l.life&&(s.L.splice(o,1),s.evo&&(e.area(l.x,l.z,l.r*1.35,a*6,{id:"fire",kb:6}),r.ring(l.x,l.z,l.r*1.7,[2,.7,.15],.5),r.burst(Ht.FLAME,l.x,Zt(l.x,l.z)+.6,l.z,14,9,.6,1.1,.4,[1.8,.55,.1],.3,0,.8),e.snd("boom",.5)))}}},ice:{init(s){s.cd=1,s.L=[],s.sp=[]},nova(s,t,e){let i=t.S,n=s.lv,r=(n>=5?8.2:n>=2?6.8:5.4)*i.area*(s.evo?1.25:1);s.L.push({t:-e,r,done:new Set,x:0,z:0,go:!1})},update(s,t,e){let i=e.S,n=s.lv,r=e.fx,a=me.ice.col,o=135*(1+.16*(n-1)+(n>=3?.25:0)+(n>=6?.6:0))*(s.evo?1.3:1),l=s.evo?1:n>=6?.45:n>=3?.2:0;if(s.cd-=t,s.cd<=0){s.cd=(n>=4?2.5:3.1)*i.cd;let c=(s.evo?3:1)+Math.floor(i.count/2);for(let h=0;h<c;h++)this.nova(s,e,h*.28);e.castAnim()}for(let c=s.L.length-1;c>=0;c--){let h=s.L[c];if(h.t+=t,h.t<0)continue;if(!h.go){h.go=!0,h.x=e.hero.x,h.z=e.hero.z,r.ring(h.x,h.z,h.r,a,.6),r.ground("f",se.FROST,h.x,h.z,h.r*.95,h.r*.95,k(nt),1.7,a,.25,Math.random()),e.snd("ice");let u=Math.round((s.evo?26:12)*(.6+.4*r.q));for(let d=0;d<u;d++){let p=d/u*nt+k(.2),v=h.r*(d%2?k(.75,.95):k(.4,.65));s.sp.push({x:h.x+Math.cos(p)*v,z:h.z+Math.sin(p)*v,a:k(nt),t:-v/h.r*.3,s:k(.55,1.05)*(s.evo?1.35:1),tl:k(.2,.45),dir:p})}for(let d=0;d<14*r.q;d++){let p=k(nt);r.part(Ht.SMOKE,h.x,Zt(h.x,h.z)+.3,h.z,Math.cos(p)*h.r*2.4,.4,Math.sin(p)*h.r*2.4,.8,.6,2,[.35,.6,.85],.35)}}let f=h.r*(1-Math.pow(1-Ot(h.t/.45),3));e.near(h.x,h.z,f,u=>{h.done.has(u)||(h.done.add(u),e.hit(u,o*(u.freeze>0?1.5:1),{id:"ice",slow:1.8,freeze:Math.random()<l?e.heroKey==="shuang"?2.2:1.5:0}))}),h.t>.5&&s.L.splice(c,1)}for(let c=s.sp.length-1;c>=0;c--){let h=s.sp[c];h.t+=t,h.t>1.15&&(Math.random()<.5&&r.burst(Ht.SPARK,h.x,Zt(h.x,h.z)+.6,h.z,2,4,.4,.2,.05,a,0,-9),s.sp.splice(c,1))}},draw(s,t){for(let e of s.sp){if(e.t<0)continue;let i=Math.min(1,e.t/.12),n=Ot((1.15-e.t)/.25);t.fx.put("ice",e.x,Zt(e.x,e.z)-.15,e.z,e.s,-e.dir+Math.PI/2,e.tl,1,i*(.3+.7*n))}}},disc:{init(s){s.a=0,s.hit=new Map,s.tk=0,s.L=[]},update(s,t,e){let i=e.S,n=s.lv,r=e.hero,a=[2,3,3,4,4,6][n-1]+i.count+(s.evo?1:0),o=78*(1+.17*(n-1)+(n>=3?.2:0)+(n>=5?.35:0)),l=(n>=5?3.9:3.1)*Math.sqrt(i.area)+(s.evo?2.6*i.area:0),c=(n>=3?3.3:2.6)/i.cd;s.a+=t*c*(s.evo?.8:1),s.L.length=0,s.T=(s.T||0)+t;for(let h=0;h<a;h++){let f=s.a+h/a*nt,u=r.x+Math.cos(f)*l,d=r.z+Math.sin(f)*l;s.L.push(u,d,f),e.near(u,d,.95*i.area,p=>{let v=s.hit.get(p);v&&s.T-v<.4||(s.hit.set(p,s.T),e.hit(p,o,{id:"disc",kx:Math.cos(f)*7,kz:Math.sin(f)*7}))}),Math.random()<t*20&&e.fx.part(Ht.GLOW,u,r.y+.9,d,0,.3,0,.35,.35,.05,[1.2,.75,.2])}if(s.hit.size>500&&s.hit.clear(),s.evo){let h=6.3*i.area;s.tk-=t,(!s.g||s.gt<=0)&&(s.g=e.fx.ground("f",se.TAIJI,r.x,r.z,h,h,0,6,[1,.85,.55],.6,.9),s.gt=5.7),s.gt-=t,e.fx.moveGround("f",s.g,r.x,r.z),e.near(r.x,r.z,h,f=>{if(f.boss||f.heavy)return;let u=r.x-f.x,d=r.z-f.z,p=Math.hypot(u,d)||1;p>2.6&&(f.x+=(u/p*1.7-d/p*2.6)*t,f.z+=(d/p*1.7+u/p*2.6)*t)}),s.tk<=0&&(s.tk=.3,e.area(r.x,r.z,h,o*.62,{id:"disc",kb:0,quiet:!0}))}},draw(s,t){let e=t.hero,i=1.15*Math.sqrt(t.S.area)*(s.evo?1.25:1);for(let n=0;n<s.L.length;n+=3)t.fx.put("disc",s.L[n],e.y+.85+Math.sin(s.a*2+n)*.12,s.L[n+1],i,-s.a*5,.28,1,1)}},seal:{init(s){s.cd=1.2,s.L=[]},update(s,t,e){let i=e.S,n=s.lv,r=e.fx,a=me.seal.col,o=390*(1+.16*(n-1)+(n>=3?.3:0)+(n>=6?.7:0))*(s.evo?1.5:1),l=(n>=2?2.9:2.35)*i.area*(s.evo?1.5:1);if(s.cd-=t,s.cd<=0){s.cd=(n>=5?2.6:3.3)*i.cd;let c=1+(n>=4)+Math.ceil(i.count*.6)+(s.evo?1:0);for(let h=0;h<c;h++){let f=e.dense(13),u=f?f.x:e.hero.x+k(-5,5),d=f?f.z:e.hero.z+k(-5,5);s.L.push({x:u,z:d,r:l,t:-h*.17,a:k(nt),hit:!1}),r.ground("f",se.ARRAY,u,d,l*1.15,l*1.15,0,.9+h*.17,a,0,1.4)}e.castAnim()}for(let c=s.L.length-1;c>=0;c--){let h=s.L[c];if(h.t+=t,!h.hit&&h.t>=.42){h.hit=!0;let f=Zt(h.x,h.z);e.area(h.x,h.z,h.r,o,{id:"seal",stun:.9,kb:5}),e.shake(s.evo?.4:.22),e.snd("slam"),r.ring(h.x,h.z,h.r*1.8,a,.45),r.ground("f",se.CRACK,h.x,h.z,h.r*1.4,h.r*1.4,k(nt),1.4,a,0,Math.random());for(let u=0;u<12*r.q;u++){let d=k(nt);r.part(Ht.SMOKE,h.x+Math.cos(d)*h.r*.6,f+.2,h.z+Math.sin(d)*h.r*.6,Math.cos(d)*9,1.6,Math.sin(d)*9,.7,.6,1.7,[.42,.33,.2],.55)}r.burst(Ht.SPARK,h.x,f+.3,h.z,8,12,.4,.35,.05,a,0,-16,.9),s.evo&&e.after(.3,()=>{e.area(h.x,h.z,h.r*2,o*.45,{id:"seal",kb:4}),r.ring(h.x,h.z,h.r*2.5,a,.5)})}h.t>.85&&s.L.splice(c,1)}},draw(s,t){for(let e of s.L){if(e.t<0)continue;let i=Ot(e.t/.42),n=Zt(e.x,e.z)+15*(1-i*i*i),r=Ot((.85-e.t)/.14),a=e.r*.62;t.fx.put("seal",e.x,n,e.z,a*r,e.a+(1-i)*2.5,0,1,e.hit?1-.18*Math.max(0,1-(e.t-.42)*9):1),e.hit||t.fx.part(Ht.GLOW,e.x+k(-1,1)*a,n+1.5*a,e.z+k(-1,1)*a,0,5,0,.3,.6,.1,[.4,1.4,.8])}}},wave:{init(s){s.cd=.4,s.L=[]},update(s,t,e){let i=e.S,n=s.lv,r=e.hero,a=125*(1+.16*(n-1)+(n>=3?.25:0)+(n>=6?.6:0))*(s.evo?1.3:1),o=(n>=4?1.75:1.35)*i.area*(s.evo?1.95:1),l=(n>=4?17:13)*(s.evo?1.3:1);if(s.cd-=t,s.cd<=0){s.cd=(n>=6?1:1.35)*i.cd;let c=1+(n>=2)+(n>=5)+i.count,h=r.aimA;e.castAnim(),e.snd("slash");let f=u=>s.L.push({x:r.x+Math.cos(u)*.8,z:r.z+Math.sin(u)*.8,a:u,d:0,hit:new Set,s:o});for(let u=0;u<c;u++)f(h+(u-(c-1)/2)*.27);if(s.evo)for(let u=0;u<Math.ceil(c/2);u++)f(h+Math.PI+(u-(Math.ceil(c/2)-1)/2)*.35);s.evo&&e.shake(.12)}for(let c=s.L.length-1;c>=0;c--){let h=s.L[c],f=21*t;h.d+=f,h.x+=Math.cos(h.a)*f,h.z+=Math.sin(h.a)*f;let u=-Math.sin(h.a),d=Math.cos(h.a);for(let p of[-.6,0,.6])e.near(h.x+u*p*h.s*1.1,h.z+d*p*h.s*1.1,.72*h.s,v=>{h.hit.has(v)||(h.hit.add(v),e.hit(v,a,{id:"wave",kx:Math.cos(h.a)*5,kz:Math.sin(h.a)*5}))});h.d>l?s.L.splice(c,1):h.f=Ot((l-h.d)/4)}},draw(s,t){for(let e of s.L){let i=s.evo?[1.5,1.35,.7]:me.wave.col;t.fx.put("slash",e.x,Zt(e.x,e.z)+.75,e.z,e.s*1.5*(.7+.3*Math.min(1,e.d/2)),Math.PI/2-e.a,0,1,1,i[0],i[1],i[2],e.f*(s.evo?.55:.95))}}},dragon:{init(s){s.cd=.6,s.D=[],s.act=0,s.pool=[]},spawn(s,t,e){let i=e===1,n=10+s.lv*.5+(s.evo?3:0),r=s.pool[e]||=new Vs(t.scene,{len:n,r:.36,a:i?[.25,.12,.02]:[.02,.12,.16],b:i?[.85,.5,.1]:[.1,.62,.66],g:i?[1,.8,.35]:[.75,.95,.8],e:.85,seg:58});r.len=n,r.visible=!0;let a=t.hero;r.reset(a.x,a.y-2,a.z,0,1,.3),r.a=k(nt),r.ph=e*Math.PI,r.vx=0,r.vz=0,r.hx=a.x,r.hz=a.z,r.hy=a.y,r.tgt=null,r.hits=new Map,r.T=0,s.D.push(r),t.snd("dragon")},update(s,t,e){let i=e.S,n=s.lv,r=125*(1+.17*(n-1)+(n>=2?.15:0)+(n>=4?.25:0)+(n>=6?.6:0))*(s.evo?1.4:1),a=(n>=3?5.5:4)+i.count*.4,o=s.evo?2:1;if(s.evo){for(;s.D.length<o;)this.spawn(s,e,s.D.length);s.act=9}else if(s.act>0){if(s.act-=t,s.act<=0){s.cd=(n>=5?3:4.6)*i.cd;for(let l of s.D)e.fx.burst(Ht.GLOW,l.pos.x,l.pos.y,l.pos.z,16,6,.6,.7,.1,[.3,1,1.1]),l.visible=!1;s.D.length=0}}else s.cd-=t,s.cd<=0&&(s.act=a,this.spawn(s,e,0));for(let l of s.D){l.T+=t,(!l.tgt||l.tgt.dead||l.tgt.death>0||l.tt<0)&&(l.tgt=e.dense(15),l.tt=1.1),l.tt-=t;let c=e.hero,h=l.tgt,f=h?h.x:c.x+Math.cos(l.T*1.5+l.ph)*6,u=h?h.z:c.z+Math.sin(l.T*1.5+l.ph)*6,d=f-l.hx,p=u-l.hz,v=Math.hypot(d,p),m=ci(l.a,Math.atan2(p,d)+Math.sin(l.T*4)*.5);l.a+=Ot(m,-4.6*t,4.6*t),v<1.6&&(l.tgt=null);let g=15.5;l.hx+=Math.cos(l.a)*g*t,l.hz+=Math.sin(l.a)*g*t;let _=Zt(l.hx,l.hz)+1.5+Math.sin(l.T*3.1+l.ph)*.9;l.hy=le(l.hy,_,6,t),l.open=.5+.5*Math.sin(l.T*6),l.scale=1,l.move(l.hx,l.hy,l.hz,t);let b=(y,E,S)=>e.near(y,E,S,x=>{let M=l.hits.get(x);M&&l.T-M<.38||(l.hits.set(x,l.T),e.hit(x,r,{id:"dragon",kx:Math.cos(l.a)*4,kz:Math.sin(l.a)*4}))});b(l.hx,l.hz,1.7*i.area);for(let y=6;y<50;y+=7)b(l.pts[y].x,l.pts[y].z,.85*i.area);if(l.hits.size>400&&l.hits.clear(),Math.random()<t*40){let y=l.pts[Math.floor(k(50))];e.fx.part(Ht.GLOW,y.x,y.y,y.z,k(-1,1),k(1),k(-1,1),.7,.4,.05,l.glow)}}},draw(s,t){for(let e of s.D)e.whiskers(t.fx)},dispose(s){for(let t of s.pool)t?.dispose();s.D.length=0,s.pool=[]}}};var Tn=2.5,ui=84,Gn=ui*Tn/2,Bd=900,fn=[1.7,.22,.08],Xs=[1.7,1.15,.35],kd=[.4,1.4,1.1],Hd=Ri({uniforms:{uPk:{value:1}},vertexShader:"in vec4 aAnim; in float aKind; out vec3 vN2,vW2; void main(){ vec3 p=position,n=normal; if(aKind>.5&&aKind<1.5){ float a=aAnim.z*sin(uTime*7.); float c=cos(a),s=sin(a); vec2 q=p.xy-vec2(aAnim.y,aAnim.x); p.xy=vec2(c*q.x-s*q.y,s*q.x+c*q.y)+vec2(aAnim.y,aAnim.x); } vec4 w=modelMatrix*vec4(p,1.); vW2=w.xyz; vN2=mat3(modelMatrix)*n; gl_Position=projectionMatrix*viewMatrix*w; }",fragmentShader:"uniform float uPk; in vec3 vN2,vW2; void main(){ float f=1.-abs(dot(normalize(vN2),normalize(cameraPosition-vW2))); float n=fbm(vW2.xz*1.1-uTime*vec2(1.,3.)+vW2.y); vec3 c=mix(vec3(1.9,.32,.05),vec3(2.4,1.5,.4),smoothstep(.35,.75,n+f*.3)); emit(c*(.45+f)*uPk,.5*uPk); }"}),rl=class{constructor(t,{heroKey:e,stageIdx:i,tier:n,meta:r}){Object.assign(this,{game:t,fx:t.fx,scene:t.scene,stage:t.stage,heroKey:e,stageIdx:i,tier:n,meta:r}),this.model=t.model,this.B=t.batches,this.t=0,this.time=0,this.kills=0,this.gold=0,this.lv=1,this.xp=0,this.need=il(1),this.realm=0,this.pend=0,this.queue=[],this.weapons=[],this.passives=[],this.fruits=[],this.combo=0,this.comboT=0,this.rank=-1,this.bestCombo=0,this.dmgBy={},this.total=0,this.over=!1,this.won=!1,this.endless=!1,this.sudden=0,this.foes=[],this.gems=[],this.items=[],this.shots=[],this.jobs=[],this.beams=[],this.boss=null,this.bossI=0,this.spawnAcc=0,this.eliteT=42,this.ringT=72,this.flockT=95,this.trib=null,this.ult=null,this.ultC=0,this.ultN=0,this.ultNeed=70,this.slow=0,this.slowK=1,this.fz=0,this.shakeA=0,this.timeStopCd=0,this.eat=0,this.fatT=0,this.kick=0,this.zoomK=0,this.auraT=0,this.petT=0,this.head=new Int32Array(ui*ui).fill(-1),this.nxt=new Int32Array(Bd),this.rerolls=1+(r.reroll||0),this.revives=r.life||0,this.hero={x:0,z:3,y:0,vx:0,vz:0,yaw:Math.PI,yawA:-Math.PI/2,aimA:-Math.PI/2,hp:1,inv:0,dashT:0,dashN:2,dashCd:0,dashA:0,hurtT:0},this.hero.y=Zt(0,3),this.calc(),this.hero.hp=this.S.hp,this.addWeapon(dn[e].start);for(let a=0;a<(r.start||0);a++)this.pend++;this.mul={hp:(1+.55*n)*[1,1.25,1.55][i],dmg:(1+.25*n)*[1,1.15,1.3][i],spd:1+.03*n}}calc(){let t=this.meta,e=l=>this.passives.find(c=>c.id===l)?.lv||0,i=l=>this.fruits.includes(l),n=this.heroKey,r=this.realm,a=this.S?.hp,o=this.S={};o.dmg=(1+.05*(t.atk||0))*(1+.12*e("heart"))*Math.pow(1.21,r)*(n==="qing"?1.1:1)*(i("greed")?1.6:1)*(1+this.eat*.015),o.hp=120*(1+.08*(t.hp||0))*(1+.18*e("jade"))*(1+.14*r)*(n==="shuang"?1.25:1)*(i("greed")?.7:1)*(1+this.eat*.025),o.cd=Math.pow(.975,t.cd||0)*Math.pow(.93,e("purple"))*(i("haste")?.82:1),o.area=(1+.04*(t.area||0))*(1+.1*e("yang"))*(1+.03*r)*(n==="hong"?1.2:1)*(i("giant")?1.35:1),o.count=Math.ceil(e("pearl")/2),o.speed=7.3*(1+.03*(t.spd||0))*(1+.08*e("wind"))*(n==="xiao"?1.08:1)*(i("haste")?1.12:1)*(1+.02*r),o.crit=.05+.07*e("tai")+(n==="xiao"?.12:0)+(i("crit")?.15:0),o.critD=2+.2*e("tai")+(i("crit")?.8:0),o.armor=1-(1-Math.pow(.93,e("body"))*(i("giant")?.88:1)),o.regen=.4*(t.regen||0)+.6*e("body")+.15*r,o.mag=3.1*(1+.2*(t.mag||0))*(1+.3*e("spirit")),o.xp=(1+.05*(t.xp||0))*(1+.1*e("spirit"))*(i("gem")?1.3:1),o.gold=1+.12*(t.gold||0)+.3*this.tier,o.dashCd=2.1*Math.pow(.92,e("wind")),o.scale=i("giant")?1.5:1,a&&o.hp>a&&(this.hero.hp+=o.hp-a),this.hero.hp>o.hp&&(this.hero.hp=o.hp)}addWeapon(t){let e={id:t,lv:1,evo:!1};return Vi[t].init(e),this.weapons.push(e),e}options(){let t=[],e=[],i=this.weapons,n=this.passives;for(let a of i)!a.evo&&a.lv>=qs&&n.some(o=>o.id===me[a.id].pair)&&t.push({kind:"evo",id:a.id});for(let a of i)a.lv<qs&&e.push([{kind:"w",id:a.id,lv:a.lv+1},3.2]);for(let a of n)a.lv<Br&&e.push([{kind:"p",id:a.id,lv:a.lv+1},2]);if(i.length<Jc)for(let a in me)i.some(o=>o.id===a)||e.push([{kind:"w",id:a,lv:1,isNew:!0},i.length<3?1.9:1.1]);if(n.length<jc){for(let a in wn)if(!n.some(o=>o.id===a)){let o=i.some(l=>me[l.id].pair===a);e.push([{kind:"p",id:a,lv:1,isNew:!0},o?2.4:.8])}}for(;t.length<3&&e.length;){let a=0;for(let f of e)a+=f[1];let o=Math.random()*a,l=0;for(;l<e.length-1&&(o-=e[l][1])>0;)l++;let c=e.splice(l,1)[0][0],h=c.kind==="w"?qs:Br;Math.random()<.11&&c.lv<h&&(c.up=2,c.lv++),t.push(c)}let r=[{kind:"heal"},{kind:"gold"},{kind:"power"}];for(;t.length<3;)t.push(r.shift());return t}take(t){if(t.kind==="w"){let e=this.weapons.find(i=>i.id===t.id);e?e.lv=Math.min(qs,t.lv):this.addWeapon(t.id).lv=t.lv}else if(t.kind==="p"){let e=this.passives.find(i=>i.id===t.id);e?e.lv=Math.min(Br,t.lv):this.passives.push({id:t.id,lv:t.lv}),t.id==="jade"&&(this.hero.hp+=this.S.hp*.3)}else if(t.kind==="evo"){let e=this.weapons.find(i=>i.id===t.id);Vi[e.id].dispose?.(e),e.evo=!0,Vi[e.id].init(e),this.game.stat("evo"),this.inkFlash(.5),this.nova(16,900,Xs),this.snd("realm"),this.game.ui.title(me[t.id].evo,"\u4ED9\u672F\u5927\u6210",me[t.id].css)}else t.kind==="fruit"?(this.fruits.push(t.id),t.id==="gem"&&(this.pend+=2),t.id==="revive"&&this.revives++):t.kind==="heal"?this.hero.hp=this.S.hp:t.kind==="gold"?this.gold+=60:t.kind==="power"&&(this.eat+=3);this.calc(),this.hero.hp=Math.min(this.hero.hp,this.S.hp)}fruitOptions(){return dd(Object.keys(kn).filter(t=>!this.fruits.includes(t))).slice(0,3).map(t=>({kind:"fruit",id:t}))}buildGrid(){let{head:t,nxt:e,foes:i}=this;t.fill(-1);for(let n=0;n<i.length;n++){let r=i[n];if(r.death>0)continue;let a=Ot((r.x+Gn)/Tn|0,0,ui-1),o=Ot((r.z+Gn)/Tn|0,0,ui-1),l=o*ui+a;e[n]=t[l],t[l]=n}}near(t,e,i,n){let r=i+1.9,a=Ot((t-r+Gn)/Tn|0,0,ui-1),o=Ot((t+r+Gn)/Tn|0,0,ui-1),l=Ot((e-r+Gn)/Tn|0,0,ui-1),c=Ot((e+r+Gn)/Tn|0,0,ui-1);for(let h=l;h<=c;h++)for(let f=a;f<=o;f++)for(let u=this.head[h*ui+f];u!==-1;u=this.nxt[u]){let d=this.foes[u];if(!d||d.death>0)continue;let p=d.x-t,v=d.z-e,m=i+d.r;p*p+v*v<m*m&&n(d)}}pickFoe(t,e,i,n){let r=null,a=i*i,o=n?l=>n.has(l):()=>!1;return this.near(t,e,i,l=>{if(o(l))return;let c=(l.x-t)**2+(l.z-e)**2;c<a&&(a=c,r=l)}),r}randomFoe(t){let e=this.hero;for(let i=0;i<14;i++){let n=this.foes[Math.random()*this.foes.length|0];if(n&&n.death<=0&&(n.x-e.x)**2+(n.z-e.z)**2<t*t)return n}return this.pickFoe(e.x,e.z,t)}dense(t){let e=null,i=0;for(let n=0;n<5;n++){let r=this.randomFoe(t);if(!r)return null;let a=r.boss?12:r.elite?5:0;this.near(r.x,r.z,2.5,()=>a++),a>i&&(i=a,e=r)}return e}hit(t,e,i={}){if(t.death>0||t.inv)return;let n=this.S,r=e*n.dmg*k(.88,1.12),a=Math.random()<n.crit;a&&(r*=n.critD),t.freeze>0&&(r*=1.15);let o=t.proxy||t;if(t.boss){let h=o.max/15;o.rate=o.rate||0,r/=1+Math.max(0,o.rate/h-.6)*2.2,o.rate+=r}let l=Math.min(o.hp,r);if(o.hp-=r,t.boss?o.flash<.02&&(t.flash=o.flash=.55):t.flash=1,this.total+=l,i.id&&(this.dmgBy[i.id]=(this.dmgBy[i.id]||0)+l),i.burn&&(t.burn=1),!t.boss){let h=t.heavy||t.elite?.25:1;i.kx!==void 0&&(t.kx+=i.kx*h,t.kz+=i.kz*h),i.slow&&(t.slow=Math.max(t.slow,i.slow)),i.freeze&&!t.elite&&(t.freeze=Math.max(t.freeze,i.freeze)),i.stun&&(t.stun=Math.max(t.stun,i.stun*(t.elite?.4:1)))}let c=a?[1,.72,.12]:i.id==="ice"?[.7,.92,1]:i.id==="fire"?[1,.62,.3]:[1,.98,.92];(a?this.critB>=1:this.numB>=1)&&(a?this.critB--:this.numB--,this.fx.num(t.x,t.y+1.5*t.sc,t.z,r,a,c)),!i.quiet&&this.sparkB-- >0&&(this.fx.part(Ht.STAR,t.x+k(-.3,.3),t.y+.8*t.sc,t.z+k(-.3,.3),0,0,0,.18,a?1.5:.8,.2,a?Xs:[1.2,1.2,1.1]),this.snd(a?"crit":"hit")),o.hp<=0&&this.kill(o,i)}area(t,e,i,n,r={}){let a=0;return this.near(t,e,i,o=>{if(a++,r.kb){let l=o.x-t,c=o.z-e,h=Math.hypot(l,c)||1;this.hit(o,n,{...r,kx:l/h*r.kb,kz:c/h*r.kb})}else this.hit(o,n,r)}),a}kill(t,e={}){if(t.death>0)return;t.death=.001;let i=this.fx,n=t.y+.6*t.sc;if(t.boss)return this.bossDown(t);this.kills++,this.combo++,this.comboT=2.2,this.bestCombo=Math.max(this.bestCombo,this.combo);let r=ih;for(;this.rank+1<r.length&&this.combo>=r[this.rank+1][0];)this.rank++,this.game.ui.rank(r[this.rank][1],this.combo,this.rank),this.snd("rank");this.ult||(this.ultC=Math.min(this.ultNeed,this.ultC+(this.fruits.includes("will")?2:1)*(t.elite?12:1)));let a=t.elite?2.4:t.heavy?1.6:1;if(this.inkB-- >0&&(i.burst(Ht.INK,t.x,n,t.z,3*a,4.5,.55,.5*a,.85*a,[.025,.02,.028],.95,-9,1),Math.random()<.6&&i.splat(t.x+t.kx*.12,t.z+t.kz*.12,k(1,1.75)*a,Math.random()<.13?[.3,.03,.02]:[.03,.025,.03]),i.part(Ht.GLOW,t.x,n,t.z,0,.5,0,.25,1.1*a,.3,fn)),this.snd("kill"),this.drop(t),this.fruits.includes("burst")&&Math.random()<.25&&this.after(.08,()=>{this.area(t.x,t.z,2.6*this.S.area,150+t.max*.12/this.S.dmg,{id:"burst",kb:5}),i.burst(Ht.INK,t.x,n,t.z,8,10,.5,.9,1.6,[.02,.018,.025],.95,0,.6),i.ring(t.x,t.z,3*this.S.area,fn,.35)}),t.burn&&Math.random()<.09){let o=this.weapons.find(l=>l.id==="fire");o&&o.L.length<26&&Vi.fire.add(o,this,t.x,t.z,.6)}this.fruits.includes("leech")&&(this.hero.hp=Math.min(this.S.hp,this.hero.hp+this.S.hp*.0035)),this.fruits.includes("eat")&&this.kills%100===0&&this.eat<25&&(this.eat++,this.calc(),this.fx.ring(this.hero.x,this.hero.z,4,Xs)),t.elite&&(this.items.push(this.mkItem("chest",t.x,t.z)),this.shake(.3),this.hitstop(.07),i.ring(t.x,t.z,6,Xs,.6),this.snd("boom"))}mkItem(t,e,i){let n={k:t,x:e,z:i};return this.stage.collide(n,.6),{k:t,x:n.x,z:n.z,y:Zt(n.x,n.z),t:0,vy:6,h:.5}}drop(t){let e=t.xp;if(this.gems.length>720){let n=this.gems[Math.random()*this.gems.length|0];n.v+=e}else this.gems.push({x:t.x+k(-.3,.3),z:t.z+k(-.3,.3),y:t.y,h:.4,vy:k(3,5),v:e,m:0,s:0});let i=Math.random();i<.0035&&this.hero.hp<this.S.hp*.5?this.items.push(this.mkItem("peach",t.x,t.z)):i<.011?this.items.push(this.mkItem("gold",t.x,t.z)):i<.0145?this.items.push(this.mkItem("peach",t.x,t.z)):i<.0163&&this.items.push(this.mkItem("talis",t.x,t.z))}nova(t,e,i,n={}){let r=this.hero;this.fx.ring(r.x,r.z,t,i,.7),this.fx.ring(r.x,r.z,t*.7,[2,2,1.8],.5),this.area(r.x,r.z,t*.8,e,{kb:14,stun:.8,...n}),this.shake(.45)}hurt(t,e){let i=this.hero;if(!(i.inv>0||i.hurtT>0||this.over||this.ult||this.god)&&(this.combo=0,this.rank=-1,t*=this.mul.dmg*this.S.armor*(.5+.5*Ci(20,200,this.time)),i.hp-=t,i.hurtT=.5,this.game.pipe.fx.hurt=Math.min(1,.35+t/this.S.hp*2.5),this.shake(.22),this.snd("hurt"),this.fx.burst(Ht.SPARK,i.x,i.y+1,i.z,6,7,.35,.25,.04,fn,0,-9),this.dashBuf&&(this.dashBuf=0),this.fruits.includes("time")&&this.timeStopCd<=0&&(this.timeStopCd=10,this.near(i.x,i.z,12,n=>{n.boss||(n.freeze=2.6)}),this.fx.ring(i.x,i.z,12,[.8,1.2,1.9],.8),this.fx.ground("f",se.ARRAY,i.x,i.z,8,8,0,2.4,[.7,1.1,1.8],0,-.6)),i.hp<=0))if(this.revives>0){this.revives--,i.hp=this.S.hp,i.inv=3;let n=this.fruits.indexOf("revive");this.inkFlash(.8),this.slowmo(.25,.8),this.nova(26,5e3,[2,.8,.2]);for(let r=0;r<40;r++){let a=k(nt);this.fx.part(Ht.FLAME,i.x,i.y+.8,i.z,Math.cos(a)*14,3,Math.sin(a)*14,1,1.4,.5,[1.9,.6,.1],.3)}this.snd("realm"),this.game.ui.title("\u6D85\u69C3","\u8EAB\u6B7B\u9053\u672A\u6D88","#ee6a2c")}else this.die()}die(){this.over=!0,this.hero.hp=0,this.slowmo(.18,1.6),this.game.pipe.fx.ink=1,this.snd("death"),this.fx.burst(Ht.INK,this.hero.x,this.hero.y+1,this.hero.z,26,9,1.4,.8,2,[.02,.018,.025],.95,-3),this.model.setVisible(!1),this.game.onOver(!1)}after(t,e){this.jobs.push({t,fn:e})}snd(t,e,i){this.game.audio.play(t,e,i)}shake(t){this.shakeA=Math.min(1,Math.max(this.shakeA,t))}hitstop(t){this.fz=Math.max(this.fz,t)}slowmo(t,e){this.slowK=t,this.slow=e}inkFlash(t){this.inkT=t}castAnim(){this.model.cast=1}beam(t,e,i,n,r,a){this.beams.push({x:t,z:e,r:i,h:n,c:r,life:a,t:0})}hpMul(){let t=this.time/60;return this.mul.hp*(1+.7*t+.75*t*t+.5*t*t*t+(t>10?Math.pow(t-10,2.4)*6:0))}spawn(t,e,i,n={}){if(this.foes.length>=Bd-20)return null;let r=Qc[t],a=!!n.elite,o={id:t,x:e,z:i,y:Zt(e,i),yaw:0,r:r.r*(a?2:1),sc:r.s*(a?2.15:1)*k(.92,1.1),hp:r.hp*this.hpMul()*(a?22:1),spd:r.spd*k(.88,1.12)*this.mul.spd*(1+this.time/1900)*(a?.95:1),dmg:r.dmg*(1+this.time/190+(this.time/330)**2)*(a?1.7:1),xp:r.xp*(a?14:1)*(1+Math.floor(this.time/150)*.35),ph:k(nt),gait:r.gait,fly:r.fly,heavy:r.heavy,elite:a,kx:0,kz:0,slow:0,freeze:0,stun:0,flash:0,death:0,sp:.9,burn:0,cd:k(1,3),dir:0,act:0,wob:k(nt)};return o.max=o.hp,Object.assign(o,n),this.foes.push(o),o}edge(t){let e=this.hero;for(let n=0;n<12;n++){let r=k(nt),a=e.x+Math.cos(r)*t,o=e.z+Math.sin(r)*t;if(Math.hypot(a,o)<hn-1)return[a,o,r]}let i=Math.atan2(-e.z,-e.x)+k(-1,1);return[e.x+Math.cos(i)*t,e.z+Math.sin(i)*t,i]}director(t){let e=this.time,i=eh.find(l=>e<l[1]),n=i[3]*(this.boss?.55:1)*(1+.05*this.tier),r=i[4]*(this.boss?.6:1);this.trib&&(r*=1.6),this.spawnAcc+=r*t;let a=this.foes.length;for(;this.spawnAcc>=1;){if(this.spawnAcc--,a>=n){this.spawnAcc=0;break}let l=0;for(let u in i[2])l+=i[2][u];let c=Math.random()*l,h;for(h in i[2])if((c-=i[2][h])<=0)break;let f=this.edge(k(19,27));this.spawn(h,f[0],f[1])}if((this.eliteT-=t)<=0){this.eliteT=46;let l=this.edge(17),c=e<110?"zheng":e<260?Ir(["zheng","shi"]):Ir(["shi","bing","zheng"]);this.spawn(c,l[0],l[1],{elite:!0}),this.game.ui.toast("\u5996\u5C06\u73B0\u4E16"),this.snd("elite")}if((this.ringT-=t)<=0){this.ringT=62;let l=18+Math.floor(e/11),c=this.hero,h=e<200?"wang":e<400?"zhu":"bing";for(let f=0;f<l;f++){let u=f/l*nt,d=c.x+Math.cos(u)*15,p=c.z+Math.sin(u)*15;Math.hypot(d,p)<hn-1&&this.spawn(h,d,p,{sp:1})}this.game.ui.toast("\u5996\u9635\u5408\u56F4"),this.snd("elite")}if(e>90&&(this.flockT-=t)<=0){this.flockT=k(20,30);let l=k(nt),c=this.hero,h=9+Math.floor(e/45),f=-Math.sin(l),u=Math.cos(l);for(let d=0;d<h;d++){let p=(d-h/2)*1.5,v=26+Math.abs(d-h/2)*.9;this.spawn("bi",c.x-Math.cos(l)*v+f*p,c.z-Math.sin(l)*v+u*p,{dir:l,life:6.5,sp:0})}this.snd("bird")}let o=Hn[this.bossI];o&&e>=o.t&&!this.boss&&!this.trib?this.spawnBoss(o):this.endless&&!this.boss&&e>this.nextBoss&&(this.nextBoss=e+110,this.spawnBoss({...Ir(Hn),hp:13e6*(1+(e-600)/90)}))}spawnBoss(t){this.bossI++;let e=this.hero,i=k(nt),n=e.x+Math.cos(i)*14,r=e.z+Math.sin(i)*14,a=Math.hypot(n,r);a>hn-8&&(n*=(hn-8)/a,r*=(hn-8)/a);let o={id:t.id,name:t.name,x:n,z:r,y:Zt(n,r),yaw:0,r:t.id==="long"?1.9:t.id==="xing"?1.7:1.5,sc:t.id==="xing"?1.35:1.15,hp:t.hp*this.mul.hp,spd:4,dmg:22*(1+this.time/260),xp:0,ph:0,gait:5,boss:!0,heavy:!0,kx:0,kz:0,slow:0,freeze:0,stun:0,flash:0,death:0,sp:1,act:0,st:"idle",tm:2.4,n:0,info:t};if(o.max=o.hp,this.boss=o,o.born=this.time,this.foes.push(o),t.id==="long"){let l=o.dr=this.game.bossDragon();l.visible=!0,l.scale=1,l.reset(n,-14,r,0,1,.2),o.hx=n,o.hz=r,o.hy=-14,o.a=k(nt),o.sp=0,o.parts=[];for(let c=0;c<6;c++){let h={id:"part",x:n,z:r,y:0,r:1.35,sc:1.4,hp:1,max:1,death:0,proxy:o,boss:!0,flash:0,freeze:0,stun:0,slow:0,kx:0,kz:0,i:8+c*9,sp:0,dmg:o.dmg*.7};o.parts.push(h),this.foes.push(h)}}this.game.ui.boss(t,!0),this.snd("bossin"),this.game.audio.mood("boss"),this.shake(.7),this.inkFlash(.7),this.slowmo(.35,.7),this.fx.ground("d",se.SPLAT,n,r,7,7,0,30,[.03,.02,.03],.95,.3);for(let l=0;l<30;l++)this.fx.part(Ht.INK,n,o.y+1,r,k(-11,11),k(2,12),k(-11,11),1,1,2.2,[.02,.018,.025],.95,-12)}bossDown(t){(this.bossLog||=[]).push(t.id+":"+(this.time-t.born).toFixed(0)+"s");let e=this.fx;this.game.stat("boss_"+t.id),this.hitstop(.12),this.slowmo(.2,1.3),this.inkFlash(1.1),this.shake(1),this.snd("bossdie"),this.kills++,this.gold+=Math.round([40,90,200][Hn.findIndex(n=>n.id===t.id)]*this.S.gold);for(let n=0;n<50;n++)e.part(Ht.INK,t.x,t.y+2,t.z,k(-16,16),k(2,15),k(-16,16),k(.8,1.6),1,2.4,[.02,.018,.025],.95,-12);for(let n=0;n<5;n++)e.splat(t.x+k(-4,4),t.z+k(-4,4),k(2,4.5)),e.ring(t.x,t.z,9+n*4,n%2?Xs:fn,.7+n*.12,0,n*.08);let i=[18,40,60][Hn.findIndex(n=>n.id===t.id)];for(let n=0;n<46;n++){let r=k(nt),a=k(1,6);this.gems.push({x:t.x+Math.cos(r)*a,z:t.z+Math.sin(r)*a,y:t.y,h:1,vy:k(6,11),v:i,m:0,s:0})}if((t.id!=="long"||this.endless)&&this.items.push(this.mkItem("chest",t.x,t.z)),this.items.push(this.mkItem("peach",t.x+1.6,t.z)),this.shots.length=0,t.parts)for(let n of t.parts)n.death=1;this.boss=null,this.game.ui.boss(null),this.game.audio.mood("battle"),this.after(.5,()=>{for(let n of[...this.foes])!n.boss&&n.death<=0&&this.kill(n)}),t.id==="long"&&!this.endless&&(this.won=!0,this.hero.inv=99,this.after(2.6,()=>this.game.onOver(!0)))}orb(t,e,i,n,r=fn,a=.3,o=12,l={}){this.shots.length<400&&this.shots.push({x:t,z:e,y:Zt(t,e)+.9,vx:Math.cos(i)*n,vz:Math.sin(i)*n,c:r,s:a,dmg:o*(1+this.time/230),t:0,life:6,...l})}tele(t,e,i,n,r,a,o,l=0,c=[1.6,.14,.05]){return this.fx.ground("t",t,e,i,n,r,a,o,c,.5,l)}strike(t,e,i,n,r,a){this.tele(se.TELE,t,e,i,i,0,n),this.after(n,()=>{let o=this.hero;Math.hypot(o.x-t,o.z-e)<i+.2&&this.hurt(r),a?.()})}bossAI(t,e){let i=this.hero,n=i.x-t.x,r=i.z-t.z,a=Math.hypot(n,r)||1,o=Math.atan2(r,n),l=this.fx,c=t.hp<t.max*.45,h=c?.72:1;t.tm-=e,t.rate=(t.rate||0)*Math.exp(-e),t.flash=Math.max(0,t.flash-e*9);let f=d=>{t.yaw+=Ot(ci(t.yaw,Math.PI/2-o),-d*e,d*e)},u=d=>{t.x+=n/a*d*e,t.z+=r/a*d*e,t.ph+=e*(3+d*.9)};if(t.id==="hu")if(t.st==="idle"){if(f(6),a>6)u(c?6.4:5.2);else{let d=o+Math.PI/2;t.x+=Math.cos(d)*3.4*e,t.z+=Math.sin(d)*3.4*e,t.ph+=e*6}t.tm<=0&&(t.st=["leap","fan","spiral","leap","foxfire"][t.n++%5],t.tm=0,t.go=!1)}else if(t.st==="leap"){t.go||(t.go=!0,t.tx=i.x+i.vx*.3,t.tz=i.z+i.vz*.3,t.ox=t.x,t.oz=t.z,t.T=0,t.D=.85*h,this.strike(t.tx,t.tz,4.2,t.D,t.dmg*1.3,()=>{this.shake(.4),this.snd("slam"),l.ring(t.tx,t.tz,7,fn,.5),l.ground("f",se.CRACK,t.tx,t.tz,5,5,k(nt),1.4,fn,0,Math.random());for(let v=0;v<14;v++)this.orb(t.tx,t.tz,v/14*nt,7.5,fn,.32,11)})),t.T+=e;let d=Ot(t.T/t.D),p=Ci(.25,1,d);t.x=at(t.ox,t.tx,p),t.z=at(t.oz,t.tz,p),t.lift=Math.sin(p*Math.PI)*5,t.yaw+=Ot(ci(t.yaw,Math.PI/2-Math.atan2(t.tz-t.oz,t.tx-t.ox)),-9*e,9*e),t.ph+=e*3,t.T>t.D+.35&&(t.lift=0,t.leaps=(t.leaps||0)+1,t.go=!1,c&&t.leaps%3?t.T=0:(t.st="idle",t.tm=1.5*h))}else if(t.st==="fan"){if(f(5),!t.go){t.go=!0;let d=o;for(let p=0;p<(c?4:3);p++)this.after(.45+p*.42,()=>{if(t.death)return;this.snd("fire",.7);let v=Math.atan2(i.z-t.z,i.x-t.x);for(let m=-4;m<=4;m++)this.orb(t.x,t.z,v+m*.19+p%2*.095,9.5,[1.9,.5,.1],.36,11)});t.tm=2.1}t.tm<=0&&(t.st="idle",t.tm=1.3*h,t.go=!1)}else if(t.st==="spiral"){if(t.go||(t.go=!0,t.T=0,t.sa=k(nt),t.tm=2.6),t.T+=e,t.yaw+=e*5,(t.acc=(t.acc||0)+e)>.075){t.acc=0,t.sa+=.29;for(let d=0;d<(c?4:3);d++)this.orb(t.x,t.z,t.sa+d*nt/(c?4:3),7,[1.7,.2,.5],.3,10)}t.tm<=0&&(t.st="idle",t.tm=1.6*h,t.go=!1)}else{if(!t.go){t.go=!0;for(let d=0;d<9;d++)this.after(d*.16,()=>{let p=i.x+k(-6,6),v=i.z+k(-6,6);this.strike(p,v,2.1,.85,t.dmg,()=>{this.beam(p,v,1.2,9,[1.8,.4,.7],.4),l.ring(p,v,3,fn,.4),this.snd("boom",.3)})});t.tm=1.9}t.tm<=0&&(t.st="idle",t.tm=1.2*h,t.go=!1)}else if(t.id==="xing")if(t.act=le(t.act,t.wind?1:0,t.wind?7:22,e),t.st==="idle")f(4),a>4.5&&u(c?5.4:4.1),t.tm<=0&&(t.st=a>11?Ir(["charge","quake"]):["slam","charge","slam","quake","spin"][t.n++%5],t.go=!1,t.T=0);else if(t.st==="slam"){let d=.95*h;t.go||(t.go=!0,t.wind=!0,t.sa=o,this.tele(se.SECTOR,t.x,t.z,10,10,Math.PI/2-o,d,.75),this.after(d,()=>{if(t.death)return;t.wind=!1,this.shake(.6),this.snd("slam");let p=Math.abs(ci(t.sa,Math.atan2(i.z-t.z,i.x-t.x)));Math.hypot(i.x-t.x,i.z-t.z)<10&&p<.78&&this.hurt(t.dmg*1.6);for(let m=1;m<4;m++){let g=t.x+Math.cos(t.sa)*m*3,_=t.z+Math.sin(t.sa)*m*3;l.ground("f",se.CRACK,g,_,3.4,3.4,k(nt),1.4,[2,.5,.1],0,Math.random()),l.burst(Ht.SMOKE,g,Zt(g,_)+.4,_,5,7,.8,.8,1.9,[.35,.25,.16],.5)}for(let m=-5;m<=5;m++)this.orb(t.x+Math.cos(t.sa)*3,t.z+Math.sin(t.sa)*3,t.sa+m*.17,10,[2,.6,.12],.4,13)}),t.tm=d+.7),t.yaw+=Ot(ci(t.yaw,Math.PI/2-t.sa),-6*e,6*e),t.tm<=0&&(t.st="idle",t.tm=1.1*h)}else if(t.st==="charge"){let d=.8*h;if(t.go||(t.go=!0,t.sa=o,t.L=Math.min(24,a+7),this.tele(se.RECT,t.x+Math.cos(o)*t.L/2,t.z+Math.sin(o)*t.L/2,2.1,t.L/2,Math.PI/2-o,d),t.T=0,t.ox=t.x,t.oz=t.z),t.T+=e,t.yaw+=Ot(ci(t.yaw,Math.PI/2-t.sa),-8*e,8*e),t.T>d){let p=Ot((t.T-d)/(t.L/27));t.x=t.ox+Math.cos(t.sa)*t.L*p,t.z=t.oz+Math.sin(t.sa)*t.L*p,t.ph+=e*22,this.shake(.15),a<2.9&&this.hurt(t.dmg*1.4),l.part(Ht.SMOKE,t.x,t.y+.4,t.z,k(-3,3),2,k(-3,3),.8,1,2.2,[.35,.25,.16],.5),p>=1&&(t.chain=(t.chain||0)+1,t.go=!1,c&&t.chain%3||(t.st="idle",t.tm=1.2*h))}}else if(t.st==="spin"){if(t.go||(t.go=!0,t.tm=3.2,t.sa=k(nt),t.wind=!0),t.yaw+=e*11,u(c?5.5:4.2),a<4.4&&this.hurt(t.dmg),(t.acc=(t.acc||0)+e)>.13){t.acc=0,t.sa+=.41;for(let d=0;d<3;d++)this.orb(t.x,t.z,t.sa+d*nt/3,8,[2,.6,.12],.36,12);l.ring(t.x,t.z,4.6,[1.4,.5,.15],.25)}t.tm<=0&&(t.wind=!1,t.st="idle",t.tm=1.6*h)}else{if(!t.go){t.go=!0,t.wind=!0;let d=t.x,p=t.z;for(let v=0;v<4;v++){let m=.8+v*.38;this.after(v*.3,()=>{let g=3.2+v*3.4;for(let _=0;_<6+v*4;_++){let b=_/(6+v*4)*nt,y=d+Math.cos(b)*g,E=p+Math.sin(b)*g;this.strike(y,E,1.75,.8,t.dmg,()=>{_%2&&l.burst(Ht.SPARK,y,Zt(y,E)+.3,E,4,10,.4,.4,.05,[2,.6,.1],0,-12,1.4),l.ground("f",se.CRACK,y,E,2.2,2.2,k(nt),.9,[2,.5,.1],0,Math.random()),_===0&&(this.shake(.35),this.snd("slam",.7))})}})}t.tm=2.6}t.tm<1.6&&(t.wind=!1),t.tm<=0&&(t.st="idle",t.tm=1.3*h)}else{let d=t.dr,p=Zt(t.hx,t.hz)+3.2,v=11,m=2.1,g=i.x,_=i.z;if(d.open=le(d.open,t.mouth||0,8,e),t.T=(t.T||0)+e,t.st==="idle"){let y=t.T*.75;g=i.x+Math.cos(y)*12,_=i.z+Math.sin(y)*12,p+=1.5+Math.sin(t.T*1.3)*1.8,t.mouth=.1,(t.acc=(t.acc||0)+e)>(c?.4:.65)&&(t.acc=0,this.orb(t.x,t.z,o,9.5,[2,.35,.06],.38,13)),t.tm<=0&&(t.st=["dive","rain","dive","breath","night"][t.n++%5],t.go=!1)}else if(t.st==="dive"){if(!t.go){t.go=!0,t.sa=o,t.T2=0,t.D0=.85*h;let y=30;t.sx=i.x-Math.cos(o)*14,t.sz=i.z-Math.sin(o)*14,this.tele(se.RECT,i.x,i.z,2.4,15,Math.PI/2-o,t.D0+.55),this.snd("dragon")}t.T2+=e,t.mouth=1,t.T2<t.D0?(g=t.sx,_=t.sz,v=24,m=7,p+=5):(g=t.sx+Math.cos(t.sa)*60,_=t.sz+Math.sin(t.sa)*60,v=33,m=9,p-=2,this.shake(.2),t.T2>t.D0+1.25&&(t.dv=(t.dv||0)+1,t.go=!1,c&&t.dv%3||(t.st="idle",t.tm=1.5*h)))}else if(t.st==="rain"){let y=t.T*1;if(g=i.x+Math.cos(y)*10,_=i.z+Math.sin(y)*10,p+=5,!t.go){t.go=!0,t.tm=3.6;for(let E=0;E<(c?30:20);E++)this.after(E*.12,()=>{let S=E%4===0,x=S?i.x:i.x+k(-10,10),M=S?i.z:i.z+k(-10,10);this.strike(x,M,2.3,1,t.dmg,()=>{this.beam(x,M,.8,14,[2,.5,.1],.3),l.ring(x,M,3.2,[2,.5,.1],.4),l.ground("f",se.FIRE,x,M,2.4,2.4,k(nt),1.4,[1.7,.45,.08],.7,Math.random()),this.snd("boom",.35)})})}t.tm<=0&&(t.st="idle",t.tm=1.4*h)}else if(t.st==="breath"){t.go||(t.go=!0,t.tm=3.4,t.sw=Math.random()<.5?-1:1,t.sa=o-t.sw*1);let y=t.T*.5;if(g=i.x+Math.cos(y)*13,_=i.z+Math.sin(y)*13,v=5,p-=.4,t.mouth=1,t.tm<2.7&&(t.sa+=t.sw*e*.95,(t.acc+=e)>.05)){t.acc=0;for(let E=0;E<2;E++)this.orb(t.x,t.z,t.sa+k(-.13,.13),k(14,18),[2.1,.55,.08],k(.35,.6),12,{life:1.5,flame:1});this.snd("fire",.2)}t.tm<=0&&(t.st="idle",t.tm=1.4*h)}else{t.go||(t.go=!0,t.tm=4.2,this.dimT=3.6,this.snd("bossin"),t.sa=k(nt),this.game.ui.toast("\u7791\u76EE\u4E3A\u591C"));let y=t.T*1.3;if(g=i.x+Math.cos(y)*14,_=i.z+Math.sin(y)*14,p+=3,(t.acc+=e)>.32){t.acc=0,t.sa+=.23;let E=14,S=i.x,x=i.z,M=ud(0,E-1);for(let w=0;w<E;w++)if(w!==M&&w!==(M+1)%E){let T=t.sa+w/E*nt;this.orb(S+Math.cos(T)*15,x+Math.sin(T)*15,T+Math.PI,5.2,[1.9,.2,.35],.34,11,{life:2.6})}}t.tm<=0&&(t.st="idle",t.tm=1.5)}let b=Math.atan2(_-t.hz,g-t.hx);t.a+=Ot(ci(t.a,b),-m*e,m*e),t.v=le(t.v||8,v,4,e),t.hx+=Math.cos(t.a)*t.v*e,t.hz+=Math.sin(t.a)*t.v*e,t.hy=le(t.hy,p,3.2,e),d.move(t.hx,t.hy,t.hz,e),d.u.uFl.value=t.flash*.35,t.x=t.hx,t.z=t.hz,t.y=Math.max(Zt(t.x,t.z),t.hy-1.5);for(let y of t.parts){let E=d.pts[y.i];y.x=E.x,y.z=E.z,y.y=E.y-.8}}if(t.id!=="long")this.stage.collide(t,1.2),t.y=Zt(t.x,t.z)+(t.lift||0),a<t.r+.5&&!t.lift&&this.hurt(t.dmg*.8);else if(t.hy-i.y<4.5)for(let d of[t,...t.parts])(d.x-i.x)**2+(d.z-i.z)**2<2.4&&d.y-i.y<2.2&&this.hurt(t.dmg*.8)}startTrib(){let t=this.realm+1;this.trib={r:t,t:0,n:0,acc:0,dodged:0,D:5.2+t*.35},this.game.audio.mood("trib"),this.game.ui.title("\u5929\u52AB",`${un[t].name}\u4E4B\u52AB \xB7 \u5F15\u96F7\u6DEC\u4F53`,"#b9a2ff",1.4),this.snd("bossin"),this.shake(.4)}updTrib(t){let e=this.trib,i=this.hero,n=this.fx,r=[1.1,.95,2.2];if(e.t+=t,e.t<e.D){if(e.t>.9&&(e.acc+=t)>.3-e.r*.012){e.acc=0;let a=1+Math.floor(e.r/3);for(let o=0;o<a+1;o++){let l=o===0&&e.n++%2===0,c=k(nt),h=k(3,13),f=l?i.x+i.vx*.35:i.x+Math.cos(c)*h,u=l?i.z+i.vz*.35:i.z+Math.sin(c)*h,d=2.3;this.tele(se.TELE,f,u,d,d,0,.75,0,[.38,.2,1.25]),this.after(.75,()=>{if(e.done)return;let p=Zt(f,u);n.bolt(f+k(-4,4),p+22,u-6,f,p,u,r,.8,.32,.12,3),this.beam(f,u,.9,18,r,.35),n.ring(f,u,4.2,r,.4),n.ground("f",se.CRACK,f,u,3,3,k(nt),1.2,r,0,Math.random()),n.burst(Ht.SPARK,f,p+.3,u,8,13,.45,.4,.05,r,0,-15,1),this.snd("thunder",1),this.shake(.3),this.near(f,u,3.6,v=>this.hit(v,700+.5*Math.min(v.hp,v.boss?4e3:1e9)/this.S.dmg*(v.boss?.2:2.2),{id:"trib",stun:.5})),Math.hypot(i.x-f,i.z-u)<d?this.hurt(17):e.dodged++})}}}else if(e.done)(e.t2+=t)>.85&&(this.trib=null,this.game.audio.mood(this.boss?"boss":"battle"),this.magnet(),this.queue.push("fruit"));else{e.done=!0,e.t2=0,this.shots.length=0;for(let o of[n.gf,n.gt])o.a[2].array.fill(0),o.lo=0,o.hi=o.n;this.auraT=0;for(let o of this.weapons)o.id==="disc"&&(o.gt=0);n.bolts.length=0,this.beams.length=0,i.inv=3,this.slowmo(.3,1.3),this.inkFlash(.35),this.kick=1,this.realm=e.r,this.calc(),i.hp=this.S.hp;let a=un[e.r];this.game.ui.title(a.name,a.line,"#ffd97a",2.6,!0),this.snd("realm"),this.beam(i.x,i.z-.8,1.6,40,[.5,.34,.1],2.2);for(let o=0;o<2;o++)this.fx.ring(i.x,i.z,14+o*12,[.9,.62,.2],1+o*.2,0,o*.12);n.ground("f",se.ARRAY,i.x,i.z,5,5,0,3.4,[.95,.65,.2],0,.7),this.game.onRealm(this.realm),this.after(.12,()=>{for(let o of[...this.foes])if(!o.boss&&o.death<=0&&(o.x-i.x)**2+(o.z-i.z)**2<900){let l=o.x-i.x,c=o.z-i.z,h=Math.hypot(l,c)||1;o.kx=l/h*16,o.kz=c/h*16,o.elite?this.hit(o,6e3):this.kill(o)}});for(let o=0;o<60;o++){let l=k(nt),c=k(3,20);n.part(Ht.GLOW,i.x,i.y+1,i.z,Math.cos(l)*c,k(1,14),Math.sin(l)*c,k(.8,1.8),.16,.04,o%2?Xs:kd,0,-6)}}}magnet(){for(let t of this.gems)t.m=1}castUlt(){if(this.ult||this.ultC<this.ultNeed||this.over||this.trib&&this.trib.done)return;this.ultC=0,this.ultN++,this.ultNeed=Math.min(420,70+this.ultN*45);let t=this.heroKey,e=dn[t];this.ult={k:t,t:0,L:[],n:0,D:t==="shuang"?4.2:3.9},this.game.ui.title(e.ult,e.name,e.col,1.5),this.inkFlash(.6),this.slowmo(.3,.55),this.snd("ult"),this.shake(.4),this.hero.inv=this.ult.D+.5,this.game.stat("ult");let i=this.hero;this.fx.ground("f",se.ARRAY,i.x,i.z,9,9,0,this.ult.D,this.model.C.glow.map(n=>n*1.4),0,.9),this.fx.ring(i.x,i.z,14,this.model.C.glow,.7)}updUlt(t){let e=this.ult,i=this.hero,n=this.fx,r=this.model.C.glow,a=this.S;e.t+=t;let o=520*(1+this.lv*.045);if(e.k==="qing"){if(!e.go){e.go=!0;for(let c=0;c<260;c++)e.L.push({i:c,a:c*2.399,r:1.6+Math.sqrt(c)*.42,y0:i.y-1-k(3),t:-c*.0028,st:0})}let l=e.t;for(let c of e.L)if(c.t+=t,c.st===0){let h=Ci(0,.9,c.t);if(c.x=i.x+Math.cos(c.a+l*2.4)*c.r,c.z=i.z+Math.sin(c.a+l*2.4)*c.r,c.y=at(c.y0,i.y+4+c.i%7*.7+c.r*.25,h),c.dx=0,c.dy=1,c.dz=0,l>1+c.i*.0085){c.st=1;let f=this.randomFoe(24);c.tx=f?f.x+k(-.8,.8):i.x+k(-13,13),c.tz=f?f.z+k(-.8,.8):i.z+k(-13,13),c.ty=Zt(c.tx,c.tz),c.sx=c.x,c.sy=c.y,c.sz=c.z,c.k=0}}else if(c.st===1){c.k+=t*3.1;let h=Math.min(1,c.k),f=h*h,u=Math.sin(h*Math.PI)*5,d=c.x,p=c.y,v=c.z;c.x=at(c.sx,c.tx,f),c.z=at(c.sz,c.tz,f),c.y=at(c.sy,c.ty,f)+u,c.dx=c.x-d,c.dy=c.y-p,c.dz=c.z-v,h>=1&&(c.st=2,c.k=0,this.area(c.tx,c.tz,1.7*a.area,o*.62,{id:"ult",kb:3}),c.i%2===0&&n.ring(c.tx,c.tz,2,r,.3),c.i%3===0&&n.burst(Ht.SPARK,c.tx,c.ty+.3,c.tz,3,9,.3,.3,.05,r,0,-12,1),c.i%9===0&&(this.snd("sword",.8),this.shake(.16)))}else c.k+=t;if(l>3.35&&!e.fin&&(e.fin=!0,e.f=this.dense(18)||i,e.fx=e.f.x,e.fz=e.f.z,e.ft=0),e.fin&&(e.ft+=t,!e.boom&&e.ft>.3)){e.boom=!0,this.shake(1),this.snd("bossdie"),this.hitstop(.06),this.area(e.fx,e.fz,11*a.area,o*9,{id:"ult",kb:12,stun:1});for(let c=0;c<4;c++)n.ring(e.fx,e.fz,8+c*5,c%2?[2,2,1.9]:r,.6+c*.12,0,c*.05);n.ground("f",se.CRACK,e.fx,e.fz,11,11,0,2,r,0,.4),this.game.pipe.fx.flash=.5,this.beam(e.fx,e.fz,2.4,30,r,.9)}}else if(e.k==="hong"){e.m||(e.m=new we(this.game.geo.bi,Hd),e.m.frustumCulled=!1,e.m.renderOrder=7,this.scene.add(e.m),e.p=-1);let l=Math.max(0,e.t-.5),c=Math.min(2,Math.floor(l/1.1)),h=Ot((l-c*1.1)/1.1);c!==e.p&&(e.p=c,e.a=(e.a??k(nt))+2.2,e.cx=i.x,e.cz=i.z,e.hit=new Set,this.snd("bird",1),this.snd("fire",1));let f=(h-.5)*46,u=e.cx+Math.cos(e.a)*f,d=e.cz+Math.sin(e.a)*f,p=Zt(u,d)+1+Math.pow(Math.abs(h-.5)*2,2)*7;if(e.m.position.set(u,p-3.5,d),e.m.scale.setScalar(4.6*Math.sqrt(a.area)),e.m.rotation.set(0,Math.PI/2-e.a,0),e.m.visible=e.t>.5,Hd.uniforms.uPk.value=Ot((e.D-e.t)*3),e.t>.5){let v=-Math.sin(e.a),m=Math.cos(e.a);for(let g of[-6,-3,0,3,6])this.near(u+v*g,d+m*g,3.2*a.area,_=>{e.hit.has(_)||(e.hit.add(_),this.hit(_,o*5.5,{id:"ult",kx:Math.cos(e.a)*9,kz:Math.sin(e.a)*9,burn:1}))});for(let g=0;g<5;g++){let _=k(-7,7),b=u+v*_,y=d+m*_;n.part(Ht.FLAME,b,Zt(b,y)+.7,y,0,2.5,0,k(.6,1.3),k(1,2.2),.6,[1.9,.55,.08],.3),n.part(Ht.GLOW,b,p,y,k(-2,2),k(1,5),k(-2,2),1.1,.3,.05,[2,.9,.2])}if((e.acc=(e.acc||0)+t)>.1){e.acc=0;for(let g of[-4,0,4])n.ground("f",se.FIRE,u+v*g,d+m*g,3.4,3.4,k(nt),1.8,[1.7,.5,.1],.6,Math.random())}this.shake(.2)}e.t>e.D-.4&&!e.boom&&(e.boom=!0,this.area(i.x,i.z,15,o*4,{id:"ult",kb:12}),n.ring(i.x,i.z,20,[2,.7,.15],.8),this.snd("boom"),this.shake(.8))}else if(e.k==="shuang"){if(!e.go&&e.t>.45){e.go=!0,this.snd("ice");for(let l of this.foes)l.death<=0&&(l.boss||(l.freeze=5));for(let l=0;l<3;l++)n.ground("f",se.FROST,i.x,i.z,10+l*7,10+l*7,k(nt),3.6,[.5,1,1.8],.2,l*.3),n.ring(i.x,i.z,14+l*8,[.7,1.2,2],.8,0,l*.12);e.cx=i.x,e.cz=i.z;for(let l=0;l<90;l++){let c=l*2.4,h=2.5+Math.sqrt(l)*2.1;e.L.push({x:i.x+Math.cos(c)*h,z:i.z+Math.sin(c)*h,t:-l*.022,a:c,s:k(.9,2.2),tl:k(.1,.4)})}}for(let l of e.L){let c=l.t;l.t+=t,c<0&&l.t>=0&&(this.area(l.x,l.z,2.3*a.area,o*1.1,{id:"ult"}),n.burst(Ht.SMOKE,l.x,Zt(l.x,l.z)+.3,l.z,2,3,.7,.6,1.6,[.4,.65,.95],.3))}if(n.part(Ht.STAR,i.x+k(-16,16),i.y+k(3,9),i.z+k(-16,12),0,-2,0,1.4,.4,.1,[.9,1.3,1.9]),e.t>3.6&&!e.boom){e.boom=!0,e.L.length=0,this.snd("ice",1),this.snd("bossdie"),this.shake(1),this.game.pipe.fx.flash=.45,this.area(i.x,i.z,24,o*8,{id:"ult",kb:9});for(let l=0;l<70;l++){let c=k(nt),h=k(18);n.part(Ht.SPARK,i.x+Math.cos(c)*h,i.y+1,i.z+Math.sin(c)*h,k(-9,9),k(3,13),k(-9,9),.8,.5,.08,[.6,1.2,2],0,-15)}for(let l=0;l<3;l++)n.ring(i.x,i.z,14+l*8,[.8,1.3,2.1],.7,0,l*.06)}}else{if(e.t>.45&&e.t<3.4&&(e.acc=(e.acc||0)+t)>.045){e.acc=0;let l=Math.random()<.8?this.randomFoe(22):null,c=l?l.x:i.x+k(-14,14),h=l?l.z:i.z+k(-14,14),f=Zt(c,h);n.bolt(c+k(-5,5),f+24,h-7,c,f,h,r,.75,.3,.13,2),this.beam(c,h,.7,15,r,.25),n.ring(c,h,3.4,r,.35),n.burst(Ht.SPARK,c,f+.3,h,4,11,.4,.35,.05,r,0,-14,1),this.area(c,h,2.7*a.area,o*1.7,{id:"ult",stun:.5,kb:2}),e.n++%4===0&&(this.snd("thunder",1),n.ground("f",se.CRACK,c,h,3,3,k(nt),1.2,r,0,Math.random())),this.shake(.3)}if(e.t>3.5&&!e.boom){e.boom=!0;let l=i.y;for(let c=0;c<12;c++){let h=c/12*nt;n.bolt(i.x,l+26,i.z,i.x+Math.cos(h)*13,l,i.z+Math.sin(h)*13,r,1.1,.5,.12,2)}this.game.pipe.fx.flash=.55,this.shake(1),this.snd("bossdie"),this.area(i.x,i.z,19,o*7,{id:"ult",kb:12,stun:1.2}),n.ring(i.x,i.z,24,r,.8)}}e.t>e.D&&(e.m&&this.scene.remove(e.m),this.ult=null)}update(t,e){this.fz>0&&(this.fz-=t,t*=.04);let i=1;this.slow>0&&(this.slow-=t,i=this.slowK);let n=t*i;this.dt=n,Gt.uTime.value+=n,this.t+=n,!this.over&&!this.won&&(this.time+=n),this.numB=Math.min(12,(this.numB??9)+n*42),this.critB=Math.min(6,(this.critB??6)+n*22),this.sparkB=6,this.inkB=14;let r=this.hero,a=this.S;this.buildGrid();for(let l=this.jobs.length-1;l>=0;l--){let c=this.jobs[l];(c.t-=n)<=0&&(this.jobs.splice(l,1),c.fn())}if(this.over||this.updHero(n,e),!this.over&&!this.won&&this.director(n),!this.over)for(let l of this.weapons)this.ult&&!l.evo||this.trib&&this.trib.done||Vi[l.id].update(l,n,this);if(this.fruits.includes("twin")&&!this.over)for(let l of this.weapons){let c=l._cd??0;l.cd>c+.3&&!l._tw&&Math.random()<.3?(l._tw=!0,l.cd=.16):l.cd>c+.3&&(l._tw=!1),l._cd=l.cd}if(this.fruits.includes("body2")&&!this.over&&(this.bz=(this.bz||0)-n)<=0){this.bz=.5;let l=this.randomFoe(9);l&&(this.fx.bolt(l.x,l.y+16,l.z-3,l.x,l.y+.3,l.z,[.9,.75,2],.4,.24,.13,1),this.area(l.x,l.z,1.8*a.area,240,{id:"trib",stun:.3}),this.fx.ring(l.x,l.z,2.2,[.9,.75,2],.3),this.snd("thunder",.4))}this.trib&&this.updTrib(n),this.ult&&this.updUlt(n),this.updFoes(n),this.updShots(n),this.updDrops(n),this.comboT>0&&(this.comboT-=n)<=0&&(this.combo=0,this.rank=-1),this.timeStopCd-=n,this.over||(r.hp=Math.min(a.hp,r.hp+a.regen*n)),this.shakeA=Math.max(0,this.shakeA-t*1.9),this.kick=Math.max(0,this.kick-t*.45),this.inkT=Math.max(0,(this.inkT||0)-t),this.dimT=Math.max(0,(this.dimT||0)-n);let o=un[this.realm+1];o&&this.lv>=o.lv&&!this.trib&&!this.ult&&this.pend===0&&!this.over&&!this.won&&this.startTrib()}updHero(t,e){let i=this.hero,n=this.S,r=e.mx,a=e.mz,o=Math.hypot(r,a);if(o>1&&(r/=o,a/=o),i.inv=Math.max(0,i.inv-t),i.hurtT=Math.max(0,i.hurtT-t),i.dashN<2&&(i.dashCd-=t)<=0&&(i.dashN++,i.dashCd=n.dashCd),e.dash&&i.dashN>0&&i.dashT<=0&&(i.dashN===2&&(i.dashCd=n.dashCd),i.dashN--,i.dashT=.2,i.inv=Math.max(i.inv,.36),i.dashA=o>.1?Math.atan2(a,r):i.yawA,this.dashHit=new Set,this.snd("dash"),this.fx.ring(i.x,i.z,2.6,this.model.C.glow,.35),this.fruits.includes("dashsword"))){let l=this.weapons.find(c=>c.id==="sword");l||(l=this.ghost||=(()=>{let c={id:"sword",lv:3,evo:!1};return Vi.sword.init(c),c.cd=1e9,this.ghostW=c,c})()),l.extra||=[];for(let c=0;c<8;c++){let h=sl(i,i.dashA+c/8*nt,1.05);h.pierce=3,l.extra.push(h)}}if(this.ghostW&&Vi.sword.update(this.ghostW,t,this),i.dashT>0){i.dashT-=t;let l=34;i.vx=Math.cos(i.dashA)*l,i.vz=Math.sin(i.dashA)*l,this.near(i.x,i.z,1.7,c=>{this.dashHit.has(c)||(this.dashHit.add(c),this.hit(c,170,{id:"dash",kx:i.vx*.3,kz:i.vz*.3}))});for(let c=0;c<3;c++)this.fx.part(Ht.GLOW,i.x+k(-.4,.4),i.y+k(.3,1.6),i.z+k(-.4,.4),0,0,0,.35,.8,.1,this.model.C.glow);i.dashT<=0&&(i.vx*=.25,i.vz*=.25)}else{let l=n.speed*(this.ult?.55:1);i.vx=le(i.vx,r*l,13,t),i.vz=le(i.vz,a*l,13,t)}if(i.x+=i.vx*t,i.z+=i.vz*t,this.stage.collide(i,.42),i.y=le(i.y,Zt(i.x,i.z),18,t),o>.1&&(i.yawA=Math.atan2(a,r)),e.aim!==null&&e.aim!==void 0)i.aimA=e.aim;else{let l=this.pickFoe(i.x,i.z,14);i.aimA=l?Math.atan2(l.z-i.z,l.x-i.x):i.yawA}i.yaw=Math.PI/2-(o>.1||i.dashT>0?i.yawA:i.aimA),i.dashT>0&&(i.yaw=Math.PI/2-i.dashA),e.ult&&this.castUlt()}updFoes(t){let e=this.hero,i=this.foes,n=(this.fr=(this.fr||0)+1)&1,r=this.fx;for(let a=i.length-1;a>=0;a--){let o=i[a];if(o.flash=Math.max(0,o.flash-t*9),o.death>0){o.death+=t*(o.boss?.55:2.3),o.dr&&(o.dr.open=1,o.hy=(o.hy||0)-t*5,o.hx+=Math.cos(o.a)*5*t,o.hz+=Math.sin(o.a)*5*t,o.dr.move(o.hx,o.hy,o.hz,t)),o.boss||(o.x+=o.kx*t*1.6,o.z+=o.kz*t*1.6,o.y+=(1-o.death*2)*3*t),o.death>=1&&(o.dr&&(o.dr.visible=!1),o.dead=!0,i[a]=i[i.length-1],i.pop());continue}if(o.proxy)continue;if(o.sp>0){if(o.sp-=t*(o.boss?1.2:2.2),!o.boss&&Math.random()<t*5&&r.part(Ht.INK,o.x+k(-.4,.4),o.y+.2,o.z,k(-1,1),2,k(-1,1),.5,.3,.6,[.03,.02,.03],.9,-6),o.sp>0)continue;o.sp=0}if(o.boss){this.bossAI(o,t);continue}if(o.freeze>0){o.freeze-=t,o.freeze<=0&&r.burst(Ht.SPARK,o.x,o.y+.7,o.z,2,4,.4,.2,.05,[.6,1.1,1.8],0,-9),o.kx=o.kz=0;continue}let l=e.x-o.x,c=e.z-o.z,h=Math.hypot(l,c)||1,f=o.spd;o.slow>0&&(o.slow-=t,f*=.5),o.stun>0&&(o.stun-=t,f=0);let u=l/h,d=c/h;if(o.id==="deng"){if(h<9)u=-u*.5,d=-d*.5;else if(h<13){let m=u;u=-d*.7,d=m*.7}if((o.cd-=t)<=0&&h<17){o.cd=k(2.6,3.8);let m=Math.atan2(c,l);if(o.elite)for(let g=-1;g<=1;g++)this.orb(o.x,o.z,m+g*.25,7,[2,.6,.1],.32,10);else this.orb(o.x,o.z,m,6.8,[2,.6,.1],.27,9);o.flash=.4}}else if(o.id==="bi"){if(u=Math.cos(o.dir),d=Math.sin(o.dir),(o.life-=t)<=0){o.dead=!0,i[a]=i[i.length-1],i.pop();continue}}else if(o.id==="zheng"){let m=Math.sin(this.t*1.7+o.wob)*.55,g=Math.cos(m),_=Math.sin(m),b=u;u=u*g-d*_,d=b*_+d*g,o.elite&&((o.cd-=t)<=0&&(o.cd=3.6,o.rush=.75,o.dir=Math.atan2(c,l),this.tele(se.RECT,o.x+Math.cos(o.dir)*6,o.z+Math.sin(o.dir)*6,1.1,6,Math.PI/2-o.dir,.6)),o.rush>0&&(o.rush-=t,f=o.rush>.35?0:26,u=Math.cos(o.dir),d=Math.sin(o.dir)))}else if(o.elite&&(o.cd-=t)<=0){o.cd=4;let m=o.x,g=o.z;if(h<14)if(o.id==="shi")this.strike(e.x,e.z,3,1,o.dmg,()=>{r.ring(e.x,e.z,4,fn),this.shake(.3),this.snd("slam",.6)});else for(let _=0;_<10;_++)this.orb(m,g,_/10*nt,6.5,[.3,2,1.1],.3,10)}o.x+=(u*f+o.kx)*t,o.z+=(d*f+o.kz)*t;let p=Math.exp(-7*t);o.kx*=p,o.kz*=p,o.ph+=t*o.gait*(.35+.65*(f/o.spd));let v=Math.PI/2-Math.atan2(d,u);if(o.yaw+=ci(o.yaw,o.id==="deng"?Math.PI/2-Math.atan2(c,l):v)*Math.min(1,t*8),(a&1)===n&&o.id!=="bi"){let m=0,g=Ot((o.x+Gn)/Tn|0,1,ui-2),_=Ot((o.z+Gn)/Tn|0,1,ui-2);for(let b=_-1;b<=_+1&&m<7;b++)for(let y=g-1;y<=g+1&&m<7;y++)for(let E=this.head[b*ui+y];E!==-1&&m<7;E=this.nxt[E]){let S=i[E];if(!S||S===o||S.death>0)continue;let x=o.x-S.x,M=o.z-S.z,w=(o.r+S.r)*.95,T=x*x+M*M;if(T<w*w&&T>1e-5){let P=Math.sqrt(T),D=(w-P)/P*(S.heavy&&!o.heavy?.5:.27);o.x+=x*D,o.z+=M*D,m++}}o.fly||this.stage.collide(o,o.r*.7)}if(o.y=le(o.y,Zt(o.x,o.z),14,t),h<o.r+.42&&this.hurt(o.dmg,o),h>42&&!o.elite&&o.id!=="bi"){let m=this.edge(24);o.x=m[0],o.z=m[1],o.sp=.9}else if(h>40&&o.elite){let m=this.edge(20);o.x=m[0],o.z=m[1],o.sp=.9}}}updShots(t){let e=this.hero,i=this.shots;for(let n=i.length-1;n>=0;n--){let r=i[n];r.t+=t,r.x+=r.vx*t,r.z+=r.vz*t,r.y=le(r.y,Zt(r.x,r.z)+.85,8,t),r.flame&&Math.random()<.4&&this.fx.part(Ht.FLAME,r.x,r.y,r.z,r.vx*.3,1,r.vz*.3,.4,r.s*2,r.s,[1.9,.5,.08],.2);let a=(r.x-e.x)**2+(r.z-e.z)**2,o=r.s*.8+.32;a<o*o&&e.dashT<=0&&(e.inv<=0&&this.hurt(r.dmg),r.t=99),(r.t>r.life||Math.hypot(r.x,r.z)>hn+6)&&(r.t>90&&this.fx.burst(Ht.GLOW,r.x,r.y,r.z,3,3,.3,.5,.1,r.c),i[n]=i[i.length-1],i.pop())}}updDrops(t){let e=this.hero,i=this.S,n=this.gems;if(!this.over){this.pitchT=Math.max(0,(this.pitchT||0)-t),this.pitchT<=0&&(this.pitch=0);for(let r=n.length-1;r>=0;r--){let a=n[r];(a.h>0||a.vy>0)&&(a.vy-=20*t,a.h+=a.vy*t,a.h<0&&(a.h=0,a.vy=0));let o=e.x-a.x,l=e.z-a.z,c=o*o+l*l;if(!a.m&&c<i.mag*i.mag&&(a.m=1,a.s=-5),a.m){a.s=Math.min(42,a.s+62*t);let h=Math.sqrt(c)||1,f=Math.min(a.s*t,h);a.x+=o/h*f,a.z+=l/h*f,h<.75&&a.s>0&&(this.gainXp(a.v),this.pitch=Math.min(24,(this.pitch||0)+1),this.pitchT=.5,this.snd("gem",1,this.pitch),n[r]=n[n.length-1],n.pop())}}for(let r=this.items.length-1;r>=0;r--){let a=this.items[r];a.t+=t,(a.h>0||a.vy>0)&&(a.vy-=22*t,a.h+=a.vy*t,a.h<0&&(a.h=0,a.vy=a.vy<-3?-a.vy*.35:0));let o=Math.hypot(a.x-e.x,a.z-e.z);if(a.k!=="chest"&&o<i.mag&&a.t>.4&&(a.x+=(e.x-a.x)/o*12*t,a.z+=(e.z-a.z)/o*12*t),o<(a.k==="chest"?1.5:.9)&&a.t>.4)if(this.items.splice(r,1),a.k==="gold"){let l=Math.round(k(3,8)*(1+this.time/200)*i.gold);this.gold+=l,this.snd("gold")}else a.k==="peach"?(e.hp=Math.min(i.hp,e.hp+i.hp*.35),this.fx.burst(Ht.PETAL,e.x,e.y+1,e.z,14,5,1.2,.18,.1,[1,.5,.55],.9,-3),this.snd("heal"),this.game.ui.toast("\u87E0\u6843 \xB7 \u6C14\u8840\u56DE\u590D")):a.k==="talis"?(this.magnet(),this.fx.ring(e.x,e.z,30,kd,1),this.snd("heal"),this.game.ui.toast("\u6444\u7075\u7B26 \xB7 \u4E07\u6C14\u5F52\u5143")):(this.queue.push("chest"),this.snd("chest"))}}}gainXp(t){for(this.xp+=t*u1(this);this.xp>=this.need;)this.xp-=this.need,this.lv++,this.need=il(this.lv),this.pend++}chestLoot(){let t=Math.random(),e=t<.1?5:t<.38?3:1,i=[];for(let r=0;r<e;r++){let a=this.options().filter(l=>l.kind!=="gold"&&l.kind!=="heal"&&!(l.isNew&&this.weapons.length+this.passives.length>5&&Math.random()<.6)),o=a.find(l=>l.kind==="evo")||a[0]||{kind:"power"};this.take(o),i.push(o)}let n=Math.round(k(14,30)*e*this.S.gold);return this.gold+=n,{out:i,gold:n}}draw(t){let e=this.fx,i=this.B,n=this.hero,r=this.t,a=Gt.uReal.value;for(let u in i)i[u].begin();for(let u of this.foes)u.proxy||u.dr||(i[u.id].put(u.x,u.y,u.z,u.yaw,u.sc,u.ph,u.flash*.5,u.death>0?u.death:u.sp>0?-u.sp:0,u.freeze>0?1:u.slow>0?.35:0,u.elite?.8+.3*Math.sin(r*5):0,u.act||0),u.elite&&u.death<=0&&(u.gT=(u.gT||0)-t)<=0&&(u.gT=.12,e.part(Ht.FLAME,u.x+k(-1,1),u.y+.3,u.z+k(-1,1),0,2,0,.7,.9,.3,[1.6,.4,.1],.2)));for(let u in i)i[u].end();this.boss?.dr&&this.boss.dr.whiskers(e);for(let u of this.weapons)Vi[u.id].draw?.(u,this);this.ghostW&&Vi.sword.draw(this.ghostW,this);for(let u of this.shots)e.put("orb",u.x,u.y,u.z,u.s,0,0,1,1,u.c[0],u.c[1],u.c[2]);for(let u of this.gems){if((u.x-n.x)**2+(u.z-n.z)**2>2e3)continue;let d=u.v,p=d>=16?[2.2,1.35,.3]:d>=6?[1.5,.5,1.9]:d>=2.5?[.3,.9,2]:[.25,1.6,1];e.put("gem",u.x,Zt(u.x,u.z)+.42+u.h+Math.sin(r*3+u.x)*.08,u.z,d>=16?.72:d>=6?.6:.46,r*2.4+u.z,0,1,1,p[0],p[1],p[2])}for(let u of this.items){let d=Zt(u.x,u.z)+u.h+(u.k==="chest"?0:.35+Math.sin(r*3)*.1);e.put(u.k,u.x,d,u.z,u.k==="chest"?1.15:.9,u.k==="chest"?.5:r*1.7),u.k==="chest"&&e.put("beam",u.x,d,u.z,1,0,0,.5,9,1.4,.9,.25,.8)}for(let u=this.beams.length-1;u>=0;u--){let d=this.beams[u];d.t+=t;let p=d.t/d.life;if(p>=1){this.beams.splice(u,1);continue}e.put("beam",d.x,Zt(d.x,d.z)-.3,d.z,1,0,0,d.r*(1+.4*p),d.h,d.c[0]*1.3,d.c[1]*1.3,d.c[2]*1.3,1-p*p)}let o=this.ult;if(o){if(o.k==="qing"){for(let u of o.L)u.st<2&&u.t>0?e.sword(u.x,u.y,u.z,u.dx,u.dy,u.dz,1.5,u.a,this.model.C.glow,1):u.st===2&&u.k<.6&&e.sword(u.tx,u.ty+.5-u.k*.4,u.tz,.1,-1,.1,1.5*(1-u.k),u.a,this.model.C.glow,1);if(o.fin){let u=Ot(o.ft/.3);e.sword(o.fx,Zt(o.fx,o.fz)+at(32,7.5,u*u),o.fz,.001,-1,.02,17,.6,this.model.C.glow,.7)}}else if(o.k==="shuang")for(let u of o.L)u.t>0&&e.put("ice",u.x,Zt(u.x,u.z)-.2,u.z,u.s,-u.a+Math.PI/2,u.tl,1,Math.min(1,u.t/.1))}let l=this.over?0:[0,3,5,7,9,12,16,20][this.realm];if(l&&!(o&&o.k==="qing")){let u=this.model.yaw,d=-Math.sin(u),p=-Math.cos(u),v=Math.cos(u),m=-Math.sin(u),g=d1(this),_=n.y+(1.35+this.model.hover)*g,b=(.75+.03*l)*g;for(let y=0;y<l;y++){let E=y/l*nt+r*.6,S=Math.cos(E),x=Math.sin(E),M=v*S,w=x,T=m*S;e.sword(n.x+d*.5*g+M*b,_+w*b,n.z+p*.5*g+T*b,M,w,T,.42*g,E,this.model.C.glow,.8)}}this.over||(this.mkT=(this.mkT||0)-t,(this.mkT<=0||this.mkG===void 0)&&(this.mkT=3.8,this.mkG=e.ground("t",se.GLOW,n.x,n.z,1.5,1.5,0,8,[.02,.03,.04],.9)),e.moveGround("t",this.mkG,n.x,n.z)),this.realm>=3&&!this.over&&(this.auraT-=t,this.auraT<=0&&(this.auraT=5.6,this.auraG=e.ground("f",se.ARRAY,n.x,n.z,1.7+this.realm*.22,1.7+this.realm*.22,0,6,this.model.C.glow.map(u=>u*.55),0,.5)),this.auraG!==void 0&&e.moveGround("f",this.auraG,n.x,n.z)),(n.dashT>0||(this.dashFade=Math.max(0,(this.dashFade||0)-t*4))>0)&&n.dashT>0&&(this.dashFade=1,this.DP||=[]);let c=this.DP||=[];c.push(n.x,n.y+.9+this.model.hover,n.z),c.length>36&&c.splice(0,3);let h=Math.hypot(n.vx,n.vz),f=Math.max(this.dashFade||0,this.realm>=2?Math.min(.5,h/16):0);if(f>.02&&!this.over&&e.ribbon(c,c.length/3,this.dashFade>0?.6:.24,this.model.C.glow,f,.1),(this.petT-=t)<=0){this.petT=.11;let u=this.stage.def.petal;e.part(Ht.PETAL,n.x+k(-19,19),n.y+k(5,9),n.z+k(-17,12),1.2,-.7,.8,7,.1,.1,u,.95,-.12)}}dispose(){for(let t of this.weapons)Vi[t.id].dispose?.(t);this.ult?.m&&this.scene.remove(this.ult.m),this.boss?.dr&&(this.boss.dr.visible=!1);for(let t of this.foes)t.dr&&(t.dr.visible=!1);for(let t in this.B)this.B[t].begin(),this.B[t].end()}},u1=s=>s.S.xp,d1=s=>s.S.scale;var Ys=(s,t=document)=>t.querySelector(s),f1=["#2a7f78","#b8432a","#4f7fc4"],al=class{constructor(t){this.g=t,this.hud=Ys("#hud"),this.tt=Ys("#title"),this.md=Ys("#modal"),this.buildHud(),addEventListener("keydown",e=>this.key(e)),document.addEventListener("mouseover",e=>{let i=e.target.closest?.("button");i&&i!==this.lh&&t.audio.play("hover"),this.lh=i})}title_(){let t=this.g,e=t.save,i=dn[e.hero],n=e.heroes.includes(e.hero),r=e.stage,a=r===0||e.open>r-1&&e.open>=r;this.tt.innerHTML=`<div class="tl"><div class="logo"><h1>\u4E00\u5251\u98DE\u5347</h1><div><span class="seal">\u9752\u7EFF<br>\u5251\u4ED9</span><p>\u65A9\u4E07\u5996 \xB7 \u6E21\u5929\u52AB \xB7 \u8BC1\u957F\u751F</p></div></div>
      <div class="menu"><button class="go" data-a="${n?"start":"buy"}">${n?"\u8E0F\u5165\u4ED9\u9014":`\u7ED3\u7F18 ${i.cost}`}<small>${n?`${i.name} \xB7 ${Ur[r].name}${e.tier?` \xB7 \u7B2C${"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[e.tier-1]}\u52AB`:""}`:e.gold>=i.cost?"\u4EE5\u7075\u77F3\u7ED3\u4E0B\u6B64\u7F18":`\u5C1A\u7F3A ${i.cost-e.gold} \u7075\u77F3`}</small></button><div class="sub"><button data-a="meta">\u609F\u9053</button><button data-a="set">\u8BBE\u7F6E</button></div></div></div><div></div>
      <div class="tr"><div class="purse">\u7075\u77F3<b>${e.gold}</b></div>
      <div class="panel"><h3>\u5251\u4ED9</h3><div class="hs">${Object.entries(dn).map(([o,l])=>`<button data-a="hero" data-k="${o}" style="--c:${l.col}" class="${o===e.hero?"on":""} ${e.heroes.includes(o)?"":"lock"}" aria-label="${l.name}">${me[l.start].ch}</button>`).join("")}</div><div class="hi"><b>${i.name}</b><span>${i.title}</span><p>\u8D77\u624B ${me[i.start].name} \xB7 \u7EDD\u6280 ${i.ult}<br>${i.desc}</p><q>${i.quote}</q></div></div>
      <div class="panel"><h3>\u5929\u5730</h3><div class="st">${Ur.map((o,l)=>`<button data-a="stage" data-k="${l}" class="${l===r?"on":""} ${l<=e.open?"":"lock"}"><i style="background:${f1[l]}">${o.char}</i><span><b>${o.name}</b><small>${l<=e.open?e.best[l]?`\u6700\u4E45 ${Nr(e.best[l].t)} \xB7 \u65A9\u5996 ${e.best[l].k}`:o.sub:`\u5728${Ur[l-1].name}\u65A9\u6740\u5211\u5929\u540E\u5F00\u542F`}</small></span></button>`).join("")}</div>
      <div class="tier"><span>\u52AB\u6570 <b>${e.tier?"\u7B2C"+"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[e.tier-1]+"\u52AB":"\u5E73\u5883"}</b>${e.tier?`\u3000\u7075\u77F3 +${e.tier*30}%`:""}</span><span><button data-a="tier" data-k="-1">\uFF0D</button> <button data-a="tier" data-k="1">\uFF0B</button></span></div></div></div>`,this.tt.classList.remove("hide"),this.hud.classList.add("hide"),this.tt.onclick=o=>{let l=o.target.closest("[data-a]");l&&this.act(l.dataset.a,l.dataset.k)}}act(t,e){let i=this.g,n=i.save;if(i.audio.start(),i.audio.play("click"),t==="start"){if(n.stage>n.open)return this.shakeEl();i.startRun()}else if(t==="hero")n.hero=e,i.setHero(e),i.persist(),this.title_();else if(t==="buy"){let r=dn[n.hero];n.gold>=r.cost?(n.gold-=r.cost,n.heroes.push(n.hero),i.persist(),i.audio.play("jackpot"),this.title_()):this.shakeEl()}else if(t==="stage"){let r=+e;if(r>n.open)return this.shakeEl();n.stage=r,n.tier=Math.min(n.tier,n.tiers[r]||0),i.persist(),i.setStage(r),this.title_()}else t==="tier"?(n.tier=Ot(n.tier+ +e,0,Math.min(9,n.tiers[n.stage]||0)),i.persist(),this.title_()):t==="meta"?this.meta():t==="set"&&this.settings()}shakeEl(){Ys(".go")?.animate([{transform:"translateX(-9px)"},{transform:"translateX(9px)"},{transform:"none"}],{duration:90,iterations:3})}open(t,e){return this.md.innerHTML=`<div class="ui modal" id="${t}">${e}</div>`,this.cur=t,this.md.firstChild}close(){this.md.innerHTML="",this.cur=null,this.cards=null}meta(){let t=this.g,e=t.save,i=()=>{let n=this.open("metaP",`<h2>\u609F\u9053</h2><p>\u7075\u77F3 ${e.gold}</p><div class="wd">${Object.entries(kr).map(([r,a])=>{let o=e.meta[r]||0,l=Hr(r,o);return`<button data-k="${r}" class="${o<a.max&&e.gold<l?"poor":""}"><b>${a.name}<em>${o>=a.max?"\u5706\u6EE1":l}</em></b><p>${a.d}</p><i>${'<s class="on"></s>'.repeat(o)}${"<s></s>".repeat(a.max-o)}</i></button>`}).join("")}</div><div class="row"><button class="btn" data-k="reset">\u5C3D\u6570\u5F52\u8FD8</button><button class="btn pri" data-k="x">\u5F52\u53BB</button></div>`);n.onclick=r=>{let a=r.target.closest("[data-k]")?.dataset.k;if(!a)return;if(a==="x"){t.audio.play("click"),this.close(),this.title_();return}if(a==="reset"){for(let c in e.meta)for(let h=0;h<e.meta[c];h++)e.gold+=Hr(c,h);return e.meta={},t.audio.play("gold"),t.persist(),i()}let o=e.meta[a]||0,l=Hr(a,o);o<kr[a].max&&e.gold>=l?(e.gold-=l,e.meta[a]=o+1,t.persist(),t.audio.play("pick"),i()):t.audio.play("hover")}};i()}setHtml(){let t=this.g.save.set,e=(i,n)=>`<label>${n}<input type="range" min="0" max="1" step="0.05" value="${t[i]}" data-s="${i}"></label>`;return`<div class="panel set">${e("master","\u603B\u97F3\u91CF")}${e("music","\u4E50\u66F2")}${e("sfx","\u97F3\u6548")}<label>\u753B\u8D28<select data-s="quality">${[["auto","\u81EA\u52A8"],["high","\u9AD8"],["mid","\u4E2D"],["low","\u4F4E"]].map(([i,n])=>`<option value="${i}" ${t.quality===i?"selected":""}>${n}</option>`).join("")}</select></label><label>\u955C\u5934\u9707\u52A8<input type="range" min="0" max="1" step="0.1" value="${t.shake}" data-s="shake"></label></div>`}bindSet(t){t.addEventListener("input",e=>{let i=e.target.dataset.s;i&&(this.g.save.set[i]=i==="quality"?e.target.value:+e.target.value,this.g.applySet(),this.g.persist())})}settings(){let t=this.open("setP",`<h2>\u8BBE\u7F6E</h2>${this.setHtml()}<div class="row"><button class="btn pri" data-k="x">\u5F52\u53BB</button></div>`);this.bindSet(t),t.onclick=e=>{e.target.dataset.k==="x"&&(this.g.audio.play("click"),this.close())}}pause(){let t=this.g,e=t.run,i=this.open("pauseP",`<h2>\u5165\u5B9A</h2><div class="build">${this.slotHtml(e.weapons,me)}${this.slotHtml(e.passives,wn)}${e.fruits.map(n=>`<span class="sl" style="--c:#c9972f" title="${kn[n].name}\uFF1A${kn[n].d}">${kn[n].ch}</span>`).join("")}</div>${this.setHtml()}<div class="row"><button class="btn pri" data-k="x">\u7EE7\u7EED</button><button class="btn" data-k="q">\u6563\u529F\u5F52\u5C71</button></div>`);this.bindSet(i),i.onclick=n=>{let r=n.target.dataset.k;r==="x"?t.resume():r==="q"&&(this.close(),t.finish(!1,!0))}}slotHtml(t,e){return t.map(i=>`<span class="sl ${i.evo?"ev":""}" style="--c:${e[i.id].css}" title="${i.evo?e[i.id].evo:e[i.id].name}">${e[i.id].ch}<em>${i.evo?"\u4ED9":i.lv}</em></span>`).join("")}cardHtml(t,e){let i,n,r,a,o="",l="",c="",h="",f=this.g.run;if(t.kind==="w"){let u=me[t.id];i=u.css,n=u.ch,r=u.name,a=u.d[t.lv-1],o=`\u529F\u6CD5 \xB7 \u7B2C ${t.lv} \u91CD`,t.isNew&&(l="\u65B0\u5F97"),h=`\u5706\u6EE1 + ${wn[u.pair].name} \u2192 ${u.evo}`,f.passives.some(p=>p.id===u.pair)&&(h="\u2726 "+h)}else if(t.kind==="p"){let u=wn[t.id];i=u.css,n=u.ch,r=u.name,a=u.d,o=`\u5FC3\u6CD5 \xB7 \u7B2C ${t.lv} \u91CD`,t.isNew&&(l="\u65B0\u5F97");let d=Object.entries(me).find(([,p])=>p.pair===t.id);d&&(h=(f.weapons.some(p=>p.id===d[0])?"\u2726 ":"")+`\u52A9 ${d[1].name} \u5316\u4ED9`)}else if(t.kind==="evo"){let u=me[t.id];i=u.css,n=u.ch,r=u.evo,a=u.ed,o="\u4ED9\u672F\u5927\u6210",c="evo",l="\u98DE\u5347"}else if(t.kind==="fruit"){let u=kn[t.id];i="#d9a441",n=u.ch,r=u.name,a=u.d,o="\u9053\u679C",c="fruit"}else t.kind==="heal"?(i="#d0566a",n="\u6843",r="\u87E0\u6843",a="\u6C14\u8840\u5C3D\u590D"):t.kind==="gold"?(i="#c9972f",n="\u77F3",r="\u7075\u77F3",a="\u7075\u77F3 +60"):(i="#7a4ad0",n="\u6781",r="\u7CBE\u8FDB",a="\u4F24\u5BB3 +4.5%\uFF0C\u6C14\u8840\u4E0A\u9650 +7.5%");return t.up&&(l="\u987F\u609F \xB7 \u8FDE\u5347\u4E24\u91CD"),`<button class="card ${c}" data-i="${e}" style="--c:${i};--i:${e}">${l?`<span class="tag ${t.up?"up":""}">${l}</span>`:""}<span class="tk">${n}</span><b>${r}</b><span class="lv">${o}</span><p>${a}</p>${h?`<span class="pr">${h}</span>`:""}<span class="key">\u6309 ${e+1}</span></button>`}choose(t,e,i){let n=this.g.run,r=a=>{this.cards=a;let o=this.open("cardP",`<h2>${t==="fruit"?"\u9053\u679C":"\u987F\u609F"}</h2><p>${t==="fruit"?`${un[n.realm].name}\u5DF2\u6210\uFF0C\u62E9\u4E00\u9053\u679C`:`\u4FEE\u4E3A\u7B2C ${n.lv-n.pend+1} \u5C42`}</p><div class="cards">${a.map((l,c)=>this.cardHtml(l,c)).join("")}</div><div class="row">${t==="fruit"?"":`<button class="btn" data-k="r" ${n.rerolls>0?"":"disabled"}>\u91CD\u65B0\u63A8\u6F14 (R) \xB7 \u4F59 ${n.rerolls}</button>`}</div>`);this.t0=performance.now(),this.pickI=l=>{!a[l]||performance.now()-this.t0<180||(this.pickI=null,this.g.audio.play("pick"),this.close(),i(a[l]))},this.reroll=()=>{t==="fruit"||n.rerolls<=0||(n.rerolls--,this.g.audio.play("roll",1,4),r(n.options()))},o.onclick=l=>{let c=l.target.closest(".card");c?this.pickI?.(+c.dataset.i):l.target.dataset.k==="r"&&this.reroll()}};r(e),t==="fruit"?this.g.audio.play("chest"):this.g.audio.play("level")}chest(t,e){let i=this.open("chest",`<h2>${t.out.length>=5?"\u5929\u964D\u6D2A\u798F":t.out.length>=3?"\u798F\u7F18\u6DF1\u539A":"\u5B9D\u5323"}</h2><p>\u7075\u77F3 +${t.gold}</p><div class="loot"></div><div class="row"><button class="btn pri" data-k="x">\u6536\u4E0B</button></div>`),n=Ys(".loot",i);this.g.audio.play("chest"),t.out.forEach((o,l)=>setTimeout(()=>{if(!n.isConnected)return;let c=o.kind==="w"?me[o.id]:o.kind==="p"?wn[o.id]:o.kind==="evo"?me[o.id]:{ch:"\u6781",css:"#7a4ad0",name:"\u7CBE\u8FDB"};n.insertAdjacentHTML("beforeend",`<div class="lo"><span class="tk" style="--c:${c.css}">${c.ch}</span><b>${o.kind==="evo"?c.evo:c.name}</b><small>${o.kind==="evo"?"\u4ED9\u672F\u5927\u6210":o.lv?`\u7B2C ${o.lv} \u91CD`:"\u4F24\u5BB3\u4E0E\u6C14\u8840\u63D0\u5347"}</small></div>`),this.g.audio.play("roll",1,l*2+2),l===t.out.length-1&&t.out.length>=3&&this.g.audio.play("jackpot")},330+l*260));let r=()=>{performance.now()-a<350||(this.chestOk=null,this.close(),e())},a=performance.now();this.chestOk=r,i.onclick=o=>{o.target.dataset.k==="x"&&(this.g.audio.play("click"),r())}}result(t,e,i,n,r,a,o){let l=Object.entries(t.dmgBy).sort((d,p)=>p[1]-d[1]).slice(0,7),c=l[0]?.[1]||1,h={ult:["\u7EDD\u6280","#e3b456"],trib:["\u5929\u96F7","#a78cf5"],dash:["\u5FA1\u5251\u51B2\u523A","#6ff0dc"],burst:["\u6CFC\u58A8","#8a8494"]},f=!e&&!t.endless?Hn.find(d=>d.t>t.time):null,u=this.open("resP",`<h2>${e?"\u7FBD\u5316\u767B\u4ED9":"\u8EAB\u6B7B\u9053\u6D88"}</h2><p>${e?"\u6B64\u53BB\u5929\u4E0A\uFF0C\u518D\u65E0\u5F52\u671F":f?`\u518D\u6491 ${Nr(f.t-t.time)} \u4FBF\u53EF\u76F4\u9762${f.name}`:"\u4FEE\u884C\u8DEF\u8FDC\uFF0C\u6765\u4E16\u518D\u6218"}</p><div class="res"><div class="panel"><table><tr><td>\u5883\u754C</td><td>${un[t.realm].name} \xB7 ${t.lv} \u5C42</td></tr><tr><td>\u5386\u65F6</td><td>${Nr(t.time)}</td></tr><tr><td>\u65A9\u5996</td><td>${t.kills}</td></tr><tr><td>\u6700\u9AD8\u8FDE\u65A9</td><td>${t.bestCombo}</td></tr><tr><td>\u603B\u4F24\u5BB3</td><td>${Dr(t.total)}</td></tr><tr><td>\u6240\u5F97\u7075\u77F3</td><td style="color:#ffd97a">+${i}</td></tr></table>${n.map(d=>`<p class="warn">\u2726 ${d}</p>`).join("")}</div><div class="panel"><h3>\u529F\u6CD5\u6218\u7EE9</h3>${l.map(([d,p])=>{let v=me[d],m=t.weapons.find(_=>_.id===d);return`<div class="bar">${v?m?.evo?v.evo:v.name:h[d]?.[0]||d}<i style="--w:${p/c*100}%;--c:${v?.css||h[d]?.[1]||"#aaa"}"></i><span>${Dr(p)}</span></div>`}).join("")}</div></div><div class="row">${o?'<button class="btn" data-k="e">\u9006\u5929\u518D\u6218</button>':""}<button class="btn pri" data-k="a">\u518D\u6765\u4E00\u4E16</button><button class="btn" data-k="h">\u5F52\u5C71\u609F\u9053</button></div>`);u.onclick=d=>{let p=d.target.dataset.k;p&&(this.g.audio.play("click"),this.close(),p==="a"?r():p==="h"?a():o())},this.again=r}key(t){let e=this.g;if(t.repeat)return;let i=t.key.toLowerCase();this.cur==="cardP"?"123".includes(i)?this.pickI?.(+i-1):i==="r"&&this.reroll?.():this.cur==="chest"?(i===" "||i==="enter"||i==="1")&&this.chestOk?.():this.cur==="resP"?i==="enter"&&(this.close(),this.again()):this.cur==="pauseP"?(i==="escape"||i==="p")&&e.resume():!this.cur&&e.state==="run"&&(i==="escape"||i==="p")?e.pause():!this.cur&&e.state==="title"&&i==="enter"?this.act(e.save.heroes.includes(e.save.hero)?"start":"buy"):e.state==="title"&&this.cur&&i==="escape"&&(this.close(),this.title_())}buildHud(){this.hud.innerHTML='<div id="xp"><i></i></div><div class="rl"><div class="rs"></div><div><b></b><small></small></div></div><div id="slots"><div class="ws"></div><div class="ps"></div></div><div id="tm"><b></b></div><div id="kl"></div><button id="pz" aria-label="\u6682\u505C">\u275A\u275A</button><div id="boss" class="off"><b></b><small></small><div><u></u><i></i></div></div><div id="cb"><b></b><span>\u8FDE\u65A9</span></div><div id="rank"></div><div id="toast"></div><div id="arws"></div><div id="hint"><span><kbd>W A S D</kbd>\u79FB\u52A8</span><span><kbd>\u7A7A\u683C</kbd>\u5FA1\u5251\u51B2\u523A</span><span><kbd>\u9F20\u6807</kbd>\u5251\u6C14\u51C6\u661F</span><span><kbd>Q / \u53F3\u952E</kbd>\u7EDD\u6280</span></div><div id="bot"><div class="dash"><i></i><i></i></div><div id="hp"><div><u></u><i></i><span></span></div></div><div id="ult"><b></b><small>Q</small></div></div><div id="big"></div><div id="touch"></div>';let t=e=>Ys(e,this.hud);this.e={xp:t("#xp i"),rs:t(".rs"),rn:t(".rl b"),rl:t(".rl small"),ws:t(".ws"),ps:t(".ps"),tm:t("#tm b"),kl:t("#kl"),boss:t("#boss"),bn:t("#boss b"),bs:t("#boss small"),bi:t("#boss i"),bu:t("#boss u"),cb:t("#cb"),cbn:t("#cb b"),rank:t("#rank"),toast:t("#toast"),arws:t("#arws"),hint:t("#hint"),d:this.hud.querySelectorAll(".dash i"),hi:t("#hp i"),hu:t("#hp u"),hs:t("#hp span"),ult:t("#ult"),un:t("#ult b"),big:t("#big")},t("#pz").onclick=()=>this.g.pause(),this.c={}}startHud(t){this.tt.classList.add("hide"),this.hud.classList.remove("hide"),this.c={},this.e.big.innerHTML=this.e.rank.innerHTML=this.e.toast.innerHTML=this.e.arws.innerHTML="",this.boss(null),this.e.hint.style.opacity=1,this.e.ult.style.setProperty("--c",dn[t.heroKey].col),this.e.un.textContent=me[dn[t.heroKey].start].ch}set(t,e,i){this.c[t]!==e&&(this.c[t]=e,i(e))}upd(t){let e=this.e,i=t.hero,n=t.S;this.set("xp",(Ot(t.xp/t.need)*100).toFixed(1),o=>e.xp.style.width=o+"%"),this.set("rl",t.realm+"|"+t.lv,()=>{let o=un[t.realm],l=un[t.realm+1];e.rs.textContent=o.name,e.rn.textContent=`${t.lv} \u5C42`,e.rl.textContent=l?`${l.lv} \u5C42\u6E21${l.name}\u52AB`:"\u5DF2\u81F3\u7EDD\u9876"}),this.set("tm",Nr(t.time),o=>e.tm.textContent=o),this.set("kl",t.kills+"|"+t.gold,()=>e.kl.innerHTML=`\u65A9\u5996 <b>${t.kills}</b><br>\u7075\u77F3 <b>${t.gold}</b>`),this.set("hp",Math.ceil(i.hp)+"/"+Math.round(n.hp),o=>{let l=Ot(i.hp/n.hp);e.hi.style.transform=e.hu.style.transform=`scaleX(${l})`,e.hs.textContent=o}),this.set("d",i.dashN,o=>e.d.forEach((l,c)=>l.classList.toggle("on",c<o)));let r=Math.floor(t.ultC/t.ultNeed*100);this.set("u",r,()=>{e.ult.style.setProperty("--p",r),e.ult.classList.toggle("rdy",r>=100)});let a=t.weapons.map(o=>o.id+o.lv+o.evo).join()+t.passives.map(o=>o.id+o.lv).join();this.set("ws",a,()=>{e.ws.innerHTML=this.slotHtml(t.weapons,me),e.ps.innerHTML=this.slotHtml(t.passives,wn)}),t.boss&&this.set("bh",(t.boss.hp/t.boss.max).toFixed(3),o=>{e.bi.style.transform=e.bu.style.transform=`scaleX(${Math.max(0,o)})`}),this.set("cb",t.combo>=10?t.combo:0,o=>{e.cb.style.opacity=o?1:0,o&&(e.cbn.textContent=o)}),t.time>9&&this.set("hint",0,()=>e.hint.style.opacity=0)}boss(t){this.e.boss.classList.toggle("off",!t),t&&(this.e.bn.textContent=t.name,this.e.bs.textContent=t.sub,this.c.bh=null,this.title(t.name,t.sub,"#ff5a2a",1.8))}title(t,e,i,n=1.7){this.e.big.innerHTML=`<div style="--c:${i};--d:${n}s"><b>${t}</b><span>${e||""}</span></div>`}rank(t,e,i){this.e.rank.innerHTML=`<div style="--c:${["#e9dcc0","#9fe6c8","#7fd0ff","#c9a2ff","#ff9a5a","#ff6a3a","#ffd24a","#fff2a8"][i]}"><b>${t}</b></div>`}toast(t){let e=document.createElement("p");for(e.textContent=t,this.e.toast.append(e),setTimeout(()=>e.remove(),1900);this.e.toast.children.length>2;)this.e.toast.firstChild.remove()}arrows(t){let e=this.e.arws;for(;e.children.length<t.length;)e.append(Object.assign(document.createElement("div"),{className:"arw"}));for(;e.children.length>t.length;)e.lastChild.remove();t.forEach((i,n)=>{let r=e.children[n];r.style.left=i.x+"px",r.style.top=i.y+"px",r.style.setProperty("--r",i.r+"deg"),r.style.setProperty("--c",i.c),r.textContent!==i.t&&(r.textContent=i.t)})}};var p1=[0,3,5,7,10],Ie=(s,t=220)=>t*Math.pow(2,(p1[(s%5+5)%5]+12*Math.floor(s/5))/12),m1={title:[[[5,3],[7,1],[8,4],[7,2],[5,2],[3,4]],[[3,3],[5,1],[7,2],[5,2],[4,2],[3,2],[2,4]],[[5,2],[7,2],[8,2],[10,4],[8,2],[7,4]],[[8,3],[7,1],[5,2],[4,2],[3,2],[2,2],[0,4]]],battle:[[[5,2],[5,1],[7,1],[8,2],[7,2],[5,2],[3,2],[5,4]],[[8,2],[8,1],[9,1],[10,3],[8,1],[7,2],[5,2],[7,4]],[[10,3],[9,1],[8,2],[7,2],[8,1],[7,1],[5,2],[3,4]],[[3,1],[5,1],[7,2],[5,2],[3,2],[2,1],[3,1],[2,2],[0,4]]],boss:[[[5,1],[5,1],[4,1],[5,1],[7,2],[5,2],[3,3],[4,1],[5,4]],[[10,2],[9,1],[10,1],[8,2],[7,2],[5,1],[7,1],[8,2],[7,4]],[[0,1],[3,1],[5,1],[7,1],[8,2],[10,2],[12,3],[10,1],[8,4]],[[8,1],[7,1],[5,1],[3,1],[4,2],[2,2],[0,1],[2,1],[3,2],[0,4]]]},g1={title:[0,0,-2,-3],battle:[0,-2,-3,0],boss:[0,0,-1,-2]},ol=class{constructor(){this.last={},this.vol={master:.8,music:.55,sfx:.8},this.moodName="title",this.inten=0}start(){if(this.c){this.c.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,i.attack.value=.003,i.release.value=.18,i.connect(e.destination),this.m=e.createGain(),this.m.connect(i),this.sg=e.createGain(),this.mg=e.createGain(),this.sg.connect(this.m),this.mg.connect(this.m);let n=e.sampleRate*2.6,r=e.createBuffer(2,n,e.sampleRate);for(let l=0;l<2;l++){let c=r.getChannelData(l);for(let h=0;h<n;h++)c[h]=(Math.random()*2-1)*Math.pow(1-h/n,2.6)}this.rv=e.createConvolver(),this.rv.buffer=r;let a=e.createGain();a.gain.value=.32,this.rv.connect(a),a.connect(this.m),this.nb=e.createBuffer(1,e.sampleRate,e.sampleRate);let o=this.nb.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1;this.pl=this.pluckBuf(220,2.2,.994,.5),this.pb=this.pluckBuf(82.5,2.4,.995,.75),this.setVol(),this.next=e.currentTime+.1,this.step=0,this.bar=0,this.timer=setInterval(()=>this.tick(),30)}setVol(){this.c&&(this.m.gain.value=this.vol.master,this.sg.gain.value=this.vol.sfx*.9,this.mg.gain.value=this.vol.music*.8)}pluckBuf(t,e,i,n){let r=this.c,a=Math.floor(r.sampleRate*e),o=r.createBuffer(1,a,r.sampleRate),l=o.getChannelData(0),c=Math.round(r.sampleRate/t),h=new Float32Array(c),f=0;for(let v=0;v<c;v++){let m=Math.random()*2-1;f=f*n+m*(1-n),h[v]=f}let u=0,d=0;for(let v=0;v<a;v++){let m=h[u],g=h[(u+1)%c];h[u]=(m*.5+g*.5)*i,l[v]=m*Math.min(1,(a-v)/2e3),u=(u+1)%c}let p=0;for(let v=0;v<a;v++)p=Math.max(p,Math.abs(l[v]));for(let v=0;v<a;v++)l[v]/=p;return o}buf(t,e,i,n,r,a=.4,o=0){let l=this.c,c=l.createBufferSource();c.buffer=t,c.playbackRate.value=i;let h=l.createGain();h.gain.value=n,c.connect(h);let f=l.createStereoPanner();if(f.pan.value=o,h.connect(f),f.connect(r),a){let u=l.createGain();u.gain.value=a,f.connect(u),u.connect(this.rv)}return c.start(e),c}tone(t,e,i,n,r="sine",a=0,o=this.sg,l=.004,c=0){let h=this.c,f=h.createOscillator(),u=h.createGain(),d=Math.max(a,h.currentTime);if(f.type=r,f.frequency.setValueAtTime(t,d),e!==t&&f.frequency.exponentialRampToValueAtTime(Math.max(20,e),d+i),u.gain.setValueAtTime(1e-4,d),u.gain.exponentialRampToValueAtTime(n,d+l),u.gain.exponentialRampToValueAtTime(1e-4,d+i),f.connect(u),u.connect(o),c){let p=h.createGain();p.gain.value=c,u.connect(p),p.connect(this.rv)}return f.start(d),f.stop(d+i+.02),f}noise(t,e,i,n,r,a="bandpass",o=0,l=this.sg,c=.003,h=0){let f=this.c,u=f.createBufferSource(),d=f.createBiquadFilter(),p=f.createGain(),v=Math.max(o,f.currentTime);if(u.buffer=this.nb,u.loop=!0,d.type=a,d.Q.value=i,d.frequency.setValueAtTime(t,v),d.frequency.exponentialRampToValueAtTime(Math.max(30,e),v+n),p.gain.setValueAtTime(1e-4,v),p.gain.exponentialRampToValueAtTime(r,v+c),p.gain.exponentialRampToValueAtTime(1e-4,v+n),u.connect(d),d.connect(p),p.connect(l),h){let m=f.createGain();m.gain.value=h,p.connect(m),m.connect(this.rv)}u.start(v,Math.random()),u.stop(v+n+.02)}bell(t,e,i=0,n=this.sg,r=2){for(let[a,o]of[[1,1],[2.01,.5],[2.98,.28],[4.2,.15],[5.43,.08]])this.tone(t*a,t*a,r/(.6+a*.4),e*o,"sine",i,n,.003,.5)}drum(t,e,i=92,n=this.mg){this.tone(i*1.7,i*.62,.42,e,"sine",t,n,.002,.25),this.noise(420,130,.8,.09,e*.55,"lowpass",t,n)}play(t,e=1,i=0){let n=this.c;if(!n||n.state!=="running")return;let r=n.currentTime,a={hit:.045,kill:.05,crit:.06,gem:.028,sword:.09,thunder:.08,boom:.08,fire:.09,slash:.08,slam:.09,ice:.12}[t]??.05;if(this.last[t]&&r-this.last[t]<a)return;this.last[t]=r;let o=(c,h,f,u,d,p=0,v=0)=>this.tone(c,h,f,u*e,d,r+p,this.sg,.004,v),l=(c,h,f,u,d,p,v=0,m=0,g=.003)=>this.noise(c,h,f,u,d*e,p,r+v,this.sg,g,m);switch(t){case"hit":l(k(1800,2600),700,1.2,.06,.16),o(k(210,260),90,.06,.12,"triangle");break;case"crit":l(3800,900,1,.12,.26),o(620,160,.13,.16,"square"),o(1900,1400,.16,.06,"sine",0,.4);break;case"kill":l(k(600,900),160,.9,.14,.24,"lowpass"),o(k(150,190),50,.13,.2,"sine");break;case"gem":{let c=Ie(5+i%20,330);o(c,c,.16,.085,"sine",0,.35),o(c*2,c*2,.1,.03,"triangle");break}case"sword":l(5200,1700,4,.2,.13,"bandpass",0,.3),o(k(2300,2700),1500,.18,.035,"triangle",0,.5);break;case"slash":l(900,4200,1.4,.2,.26,"bandpass",0,.2,.03);break;case"thunder":l(6500,220,.5,.42,.42,"lowpass",0,.5),l(9e3,2500,.8,.07,.3,"highpass"),o(110,34,.4,.34,"sawtooth");break;case"fire":l(320,1300,.8,.45,.24,"bandpass",0,.2,.07),o(130,60,.35,.16,"sine");break;case"ice":for(let c=0;c<5;c++)o(k(1900,4200),k(1500,3e3),.3,.05,"sine",c*.035,.6);l(7e3,3e3,2,.35,.1,"highpass",0,.4);break;case"slam":o(130,30,.5,.6,"sine",0,.3),l(700,80,.7,.38,.45,"lowpass",0,.3);break;case"boom":o(170,38,.42,.42,"sine",0,.2),l(1500,110,.6,.36,.36,"lowpass",0,.3);break;case"dash":l(700,5200,1.1,.26,.3,"bandpass",0,.35,.02),o(420,1500,.2,.06,"sine",0,.4);break;case"hurt":o(240,70,.22,.42,"sawtooth"),l(900,200,.8,.16,.36,"lowpass");break;case"gold":for(let c=0;c<3;c++)o(2100+c*520,2100+c*520,.2,.08,"triangle",c*.045,.4);break;case"heal":[0,2,4,5].forEach((c,h)=>o(Ie(c+5),Ie(c+5),.4,.12,"sine",h*.06,.6));break;case"level":[0,2,3,5,7].forEach((c,h)=>this.buf(this.pl,r+h*.055,Ie(c+5)/220,.4*e,this.sg,.7)),this.bell(Ie(10),.1*e,r+.24);break;case"pick":this.buf(this.pl,r,2,.45,this.sg,.6),this.buf(this.pl,r+.06,3,.35,this.sg,.6),o(90,45,.2,.3,"sine");break;case"hover":o(1300,1500,.05,.04,"sine");break;case"click":this.buf(this.pl,r,1.5,.35,this.sg,.5);break;case"chest":[0,3,5,7,8,10].forEach((c,h)=>this.bell(Ie(c+5),.1,r+h*.08,this.sg,1.2));break;case"roll":this.buf(this.pl,r,Ie(5+i)/220,.4,this.sg,.5);break;case"jackpot":[0,2,3,5,7,8,10,12].forEach((c,h)=>{this.buf(this.pl,r+h*.05,Ie(c+5)/220,.4,this.sg,.7),this.bell(Ie(c+5),.05,r+h*.05)}),this.drum(r,.7,92,this.sg),this.drum(r+.4,.9,80,this.sg);break;case"realm":this.bell(110,.4,r,this.sg,5),this.bell(165,.25,r+.02,this.sg,4),this.drum(r,1,70,this.sg),[0,3,5,7,10,12,15].forEach((c,h)=>this.buf(this.pl,r+.15+h*.07,Ie(c)/220,.42,this.sg,.9)),l(200,5e3,.7,1.3,.2,"bandpass",0,.6,.5);break;case"ult":l(180,6500,.8,.95,.4,"bandpass",0,.6,.6),this.bell(220,.25,r+.1,this.sg,3),this.drum(r,1,75,this.sg),this.drum(r+.18,.8,75,this.sg),this.drum(r+.36,1,65,this.sg);break;case"bossin":this.drum(r,1,55,this.sg),this.drum(r+.5,1,50,this.sg),o(58,44,2.2,.4,"sawtooth",0,.6),l(90,420,.8,2,.35,"lowpass",0,.7,.5);break;case"bossdie":o(200,24,1.6,.7,"sine",0,.6),l(4500,60,.5,1.7,.6,"lowpass",0,.8),this.bell(110,.25,r+.25,this.sg,4);break;case"dragon":o(95,210,.45,.26,"sawtooth",0,.8),o(210,70,.9,.24,"sawtooth",.4,.8),l(300,900,1.2,1.1,.24,"bandpass",0,.8,.2);break;case"bird":o(900,2100,.22,.09,"sawtooth",0,.7),o(2100,1e3,.45,.09,"sawtooth",.2,.7);break;case"elite":this.drum(r,.8,62,this.sg),this.drum(r+.16,.8,62,this.sg),o(146,138,.8,.13,"sawtooth",0,.6);break;case"rank":this.drum(r,.7,85,this.sg),[5,7,10].forEach((c,h)=>this.buf(this.pl,r+h*.05,Ie(c+3)/220,.3,this.sg,.6));break;case"death":this.bell(82,.5,r,this.sg,6),o(220,40,2.4,.35,"sine",0,.8),[7,5,3,2,0].forEach((c,h)=>this.buf(this.pl,r+.5+h*.22,Ie(c)/220,.4,this.sg,.9));break}}mood(t){t!==this.moodName&&(this.moodName=t,this.step=0,this.bar=0,this.c&&(this.next=Math.max(this.next,this.c.currentTime+.05)))}xiao(t,e,i,n){let r=this.c,a=r.createOscillator(),o=r.createOscillator(),l=r.createGain(),c=r.createOscillator(),h=r.createGain();a.type="sine",o.type="triangle",a.frequency.setValueAtTime(t*.97,e),a.frequency.linearRampToValueAtTime(t,e+.07),o.frequency.value=t*2,c.frequency.value=5.2,h.gain.setValueAtTime(0,e),h.gain.linearRampToValueAtTime(t*.009,e+Math.min(i,.5)),c.connect(h),h.connect(a.frequency);let f=r.createGain();f.gain.value=.14,l.gain.setValueAtTime(1e-4,e),l.gain.linearRampToValueAtTime(n,e+.07),l.gain.setValueAtTime(n*.85,e+i*.75),l.gain.linearRampToValueAtTime(1e-4,e+i+.08),a.connect(l),o.connect(f),f.connect(l),l.connect(this.mg);let u=r.createGain();u.gain.value=.7,l.connect(u),u.connect(this.rv);for(let d of[a,o,c])d.start(e),d.stop(e+i+.12);this.noise(t*2,t*2.2,3,i*.7,n*.12,"bandpass",e,this.mg,.05,.4)}tick(){let t=this.c;if(!(!t||t.state!=="running"))for(this.next<t.currentTime-.5&&(this.next=t.currentTime+.05);this.next<t.currentTime+.16;){this.schedule(this.next,this.step);let e={title:74,battle:126+this.inten*14,boss:146,trib:138}[this.moodName];this.next+=60/e/4,++this.step>=32&&(this.step=0,this.bar++)}}schedule(t,e){let i=this.moodName,n=this.inten,r=this.mg,a=i==="trib"?"boss":i,o=m1[a][this.bar%4],l=g1[a][this.bar%4];if(e===0){let m=0;this.ev={};for(let[g,_]of o)this.ev[m*2]=[g,_],m+=_}let c=this.ev?.[e],h=60/{title:74,battle:126,boss:146,trib:138}[i]/4,f=(m,g,_=.5,b=0,y=0)=>this.buf(this.pl,t+y,Ie(m)/220,g,r,_,b);if(i==="title"){if(c&&(this.bar%8<4?f(c[0],.42,.8):this.xiao(Ie(c[0],440),t,c[1]*h*2*.95,.15)),e%8===0&&this.buf(this.pb,t,Ie(l)/220*1.333,.4,r,.6),e%4===2&&f(l+[0,2,3,5][(e>>2)%4],.13,.7,e%8<4?-.4:.4),e===0){for(let m of[0,3])this.tone(Ie(l+m,110),Ie(l+m,110),h*34,.05,"triangle",t,r,1.2,.8);if(this.bar%4===0)for(let m=0;m<9;m++)f(m+1,.09,.9,-.6+m*.14,m*.045)}return}if(i==="trib"){e%4===0&&this.drum(t,.55+.25*(e%16===0),62),e%2===0&&this.buf(this.pb,t,Ie((e>>1)%2)/220*1.333,.4,r,.3),e===0&&this.bell(110,.12,t,r,3),e>23&&this.drum(t,.2+(e-23)*.05,100);return}let u=i==="boss",d=u?[1,0,0,1,0,0,1,0,1,0,1,0,0,0,1,1]:[1,0,0,0,0,0,1,0,1,0,0,1,0,0,1,0],p=e%16;d[p]&&this.drum(t,(p===0?.75:.5)*(.6+.4*n),p===0?72:88),n>.25&&e%4===2&&this.noise(7500,5200,1.5,.05,.075,"highpass",t,r),(u||n>.5)&&(p===4||p===12)&&(this.noise(1700,900,1,.13,.2,"bandpass",t,r,.002,.3),this.tone(230,150,.1,.16,"triangle",t,r)),e===0&&this.bar%4===0&&this.noise(5200,3e3,.6,1.6,.13,"highpass",t,r,.004,.6),(e%4===0||p===14||u&&e%2===0)&&this.buf(this.pb,t,Ie(l+(p===14?2:0))/220*1.333,.52,r,.15);let v=u?[0,5,3,5,2,5,3,5]:[0,3,5,3,7,5,3,5];if((n>.12||u)&&f(l+v[e%8]+(e%16>11?1:0),(e%4===0?.2:.13)*(.6+.5*n),.3,e%2?.35:-.35),c){let m=this.bar%8;if((m<4||u)&&(f(c[0]+5,.34,.6,.1),c[1]>=3))for(let g=1;g<c[1]*2;g++)f(c[0]+5,.13,.4,.1,g*h);(m>=4||u&&this.bar%2)&&this.xiao(Ie(c[0],440),t,c[1]*h*2*.94,.13+.03*n)}}};var Vd="yijian_feisheng_v3",ll={gold:0,meta:{},heroes:["qing"],hero:"qing",stage:0,tier:0,open:0,tiers:[0,0,0],best:{},stats:{},set:{master:.8,music:.55,sfx:.8,quality:"auto",shake:1}},x1=()=>{try{let s=JSON.parse(localStorage.getItem(Vd));return s?{...ll,...s,set:{...ll.set,...s.set}}:structuredClone(ll)}catch{return structuredClone(ll)}},sh=class{constructor(){this.save=x1(),this.audio=new ol,this.scene=new jn,this.cam=new Qe(48,1,.3,900),this.pipe=new Yo(document.getElementById("cv")),this.state="load",this.keys=new Set,this.mouse={x:0,y:0,t:-99},this.inp={mx:0,mz:0,dash:!1,ult:!1,aim:null},this.camP=new I(0,8,14),this.look=new I,this.cy=0,this.fps={n:0,t:0,bad:0}}async boot(){let t=document.getElementById("load"),e=async(r,a)=>{t.style.setProperty("--p",r+"%"),document.getElementById("ldt").textContent=a,await new Promise(o=>setTimeout(o,30))};await e(12,"\u7814\u58A8\u94FA\u7EE2\u2026\u2026"),await Promise.race([Promise.all([document.fonts.load("40px MSZ","\u4E00\u5251\u98DE\u53470123"),document.fonts.load("600 16px NSS","\u4E00\u5251\u98DE\u5347")]),new Promise(r=>setTimeout(r,4e3))]).catch(()=>{}),await e(30,"\u70B9\u67D3\u5C71\u6CB3\u2026\u2026"),this.stage=new Jo(this.scene),this.stage.load(Math.min(this.save.stage,this.save.open)),this.stageI=Math.min(this.save.stage,this.save.open),await e(58,"\u5851\u5996\u5F62\u2026\u2026"),this.geo={},this.batches={};for(let r in Kc)this.geo[r]=Kc[r](),this.batches[r]=new tl(this.scene,this.geo[r],th[r]);await e(76,"\u796D\u98DE\u5251\u2026\u2026"),this.fx=new el(this.scene),this.setHero(this.save.hero),this.dr=new Vs(this.scene,{len:34,r:1.12,a:[.07,.012,.016],b:[.42,.06,.03],g:[.95,.52,.14],e:.32,seg:110}),this.dr.visible=!1,this.ui=new al(this),this.applySet(),this.bind(),await e(92,"\u8BD5\u5251\u2026\u2026"),this.warm(),this.toTitle(),await e(100,"\u5C71\u95E8\u5DF2\u5F00"),t.classList.add("out");let i=performance.now(),n=r=>{requestAnimationFrame(n);let a=Math.min(.1,(r-i)/1e3);i=r,this.manual||this.frame(a)};requestAnimationFrame(n)}warm(){this.fx.begin(this.cam);for(let t in this.batches){let e=this.batches[t];e.begin(),e.put(0,-50,0,0,1,0,0,0,0,0),e.end()}for(let t in this.fx.lists)this.fx.put(t,0,-50,0,1);this.fx.sword(0,-50,0,0,0,1,1,0,[1,1,1]),this.dr.visible=!0,this.dr.reset(0,-50,0),this.dr.move(0,-50,1,.016),this.holo.setVisible(!0),this.fx.end(0),this.frameCam(.016),this.pipe.render(this.scene,this.cam),this.dr.visible=!1,this.holo.setVisible(!1)}setHero(t){this.model?.dispose(),this.holo?.dispose(),this.model=new zr(this.scene,t),this.holo=new zr(this.scene,t,{scale:5.4,holo:!0}),this.holo.setVisible(!1)}setStage(t){this.stageI!==t&&(this.stageI=t,this.stage.load(t),this.fx.clear())}bossDragon(){return this.dr}persist(){try{localStorage.setItem(Vd,JSON.stringify(this.save))}catch{}}stat(t){this.save.stats[t]=(this.save.stats[t]||0)+1,t==="boss_xing"&&this.run&&this.save.open===this.run.stageIdx&&this.save.open<2&&(this.save.open++,this.run.unlock=["\u65B0\u5929\u5730\u5DF2\u5F00\u542F"])}applySet(){let t=this.save.set;Object.assign(this.audio.vol,{master:t.master,music:t.music,sfx:t.sfx}),this.audio.setVol();let e=t.quality==="auto"?this.autoQ||"high":t.quality;e!==this.pipe.qName&&this.pipe.setQuality(e),this.fx&&(this.fx.q={high:1,mid:.75,low:.5}[e])}toTitle(){this.run?.dispose(),this.run=null,this.state="title",this.fx.clear(),this.stage.setTime(.15),this.model.setVisible(!0),this.model.sInit=!1;let t=(this.stage.def.seed===1,0);this.tp=this.findCliff(),this.audio.mood("title"),this.ui.title_(),Object.assign(this.pipe.fx,{ink:0,hurt:0,dark:0,flash:0,sat:1,zoom:0})}findCliff(){let t=null,e=-1;for(let i=-32;i<=32;i+=4){let n=-60;for(;n>-115&&!(Bc(i,n)<-1.2);n-=.5);n+=2.6;let r=99;for(let o of this.stage.obst)r=Math.min(r,Math.hypot(o.x-i,o.z-n-2)-o.r);let a=Math.min(os(i,n),22)+Math.min(r,7)*3;a>e&&(e=a,t={x:i,z:n})}return t}startRun(){this.fx.clear(),this.run?.dispose(),this.model.setVisible(!0),this.holo.setVisible(!1),this.run=new rl(this,{heroKey:this.save.hero,stageIdx:this.stageI,tier:this.save.tier,meta:this.save.meta}),this.state="run",this.ui.startHud(this.run),this.audio.mood("battle"),this.intro=1,this.camP.set(0,Zt(0,3)+3.2,12);let t=this.stage.def;this.ui.title(t.name,t.sub,"#ffd97a",2.4),Object.assign(this.pipe.fx,{ink:1,hurt:0,dark:0,flash:0})}pause(){this.state!=="run"||this.run.over||(this.state="pause",this.ui.pause(),this.audio.play("click"))}resume(){this.ui.close(),this.state="run",this.audio.play("click")}onOver(t){setTimeout(()=>this.finish(t),t?200:1500)}finish(t,e){let i=this.run;if(!i||this.state==="over")return;let n=this.save;this.state="over";let r=Math.round(i.gold+i.kills*.07*i.S.gold+i.time*.15*i.S.gold+(t?250*i.S.gold:0)-(i.paid||0));i.paid=(i.paid||0)+r,n.gold+=r;let a=i.unlock||[];t&&i.tier>=(n.tiers[i.stageIdx]||0)&&i.tier<9&&(n.tiers[i.stageIdx]=i.tier+1,a.push(`${this.stage.def.name} \xB7 \u66F4\u9AD8\u52AB\u6570\u5DF2\u5F00\u542F`));let o=n.best[i.stageIdx];(!o||i.time>o.t)&&(n.best[i.stageIdx]={t:i.time,k:i.kills}),this.persist(),this.ui.result(i,t,r,a,()=>this.startRun(),()=>this.toTitle(),t?()=>{i.won=!1,i.endless=!0,i.nextBoss=i.time+45,i.hero.inv=2,i.unlock=[],this.state="run",this.ui.title("\u9006\u5929\u518D\u6218","\u5929\u9053\u65E0\u5C3D\uFF0C\u6B64\u5251\u4E0D\u4F11","#ff7a4a")}:null)}onRealm(t){t===2&&this.ui.toast("\u91D1\u4E39\u5DF2\u6210 \xB7 \u5FA1\u5251\u51CC\u7A7A"),t===4&&this.ui.toast("\u6CD5\u76F8\u5E38\u9A7B")}pump(){let t=this.run;if(!(this.state!=="run"||t.over||t.won||t.ult||t.trib&&t.trib.done)){if(t.pend>0){let e=t.options();if(e.every(i=>["heal","gold","power"].includes(i.kind))){t.pend--;let i=e[t.hero.hp<t.S.hp*.5?0:2];t.take(i),this.ui.toast(i.kind==="heal"?"\u987F\u609F \xB7 \u6C14\u8840\u5C3D\u590D":"\u987F\u609F \xB7 \u4FEE\u4E3A\u7CBE\u8FDB"),this.audio.play("level",.5);return}this.state="pick",t.model.cast=0,this.ui.choose("lv",e,i=>{t.pend--,t.take(i),this.state="run",t.hero.inv=Math.max(t.hero.inv,.6),t.pend||this.fx.ring(t.hero.x,t.hero.z,5,[.5,1.6,1.2],.5)})}else if(t.queue.length){let e=t.queue.shift();this.state="pick",e==="fruit"?this.ui.choose("fruit",t.fruitOptions(),i=>{t.take(i),this.state="run",t.hero.inv=Math.max(t.hero.inv,1)}):this.ui.chest(t.chestLoot(),()=>{this.state="run",t.hero.inv=Math.max(t.hero.inv,.6)})}}}bind(){let t=this.keys,e=this.inp;addEventListener("resize",()=>this.pipe.resize(innerWidth,innerHeight)),addEventListener("keydown",n=>{["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(n.code)&&n.preventDefault(),!n.repeat&&(t.add(n.code),(n.code==="Space"||n.code==="ShiftLeft")&&(e.dash=!0),(n.code==="KeyQ"||n.code==="KeyE")&&(e.ult=!0))}),addEventListener("keyup",n=>t.delete(n.code)),addEventListener("blur",()=>{t.clear(),this.state==="run"&&!this.manual&&this.pause()}),addEventListener("contextmenu",n=>n.preventDefault()),addEventListener("mousemove",n=>{this.mouse.x=n.clientX,this.mouse.y=n.clientY,this.mouse.t=performance.now()}),addEventListener("mousedown",n=>{this.state==="run"&&n.button===2&&(e.ult=!0),this.state==="run"&&n.button===0&&n.target.id!=="pz"&&(e.dash=!0)}),addEventListener("pointerdown",()=>this.audio.start(),{once:!1});let i=document.getElementById("touch");if(matchMedia("(pointer:coarse)").matches){i.innerHTML='<button class="tb" style="right:26px;bottom:104px" data-t="dash">\u5F71</button><button class="tb" style="right:116px;bottom:70px" data-t="ult">\u7EDD</button>',i.addEventListener("touchstart",h=>{let f=h.target.dataset?.t;f&&(e[f]=!0,h.preventDefault())});let n=document.getElementById("cv"),r=null,a,o,l,c=()=>{r=null,l?.remove(),l=null,this.joy=null};n.addEventListener("touchstart",h=>{if(this.state!=="run"||r!==null)return;let f=h.changedTouches[0];r=f.identifier,a=f.clientX,o=f.clientY,l=document.createElement("div"),l.id="joy",l.innerHTML="<i></i>",l.style.left=a+"px",l.style.top=o+"px",i.append(l)}),addEventListener("touchmove",h=>{for(let f of h.changedTouches)if(f.identifier===r){let u=(f.clientX-a)/50,d=(f.clientY-o)/50,p=Math.hypot(u,d);p>1&&(u/=p,d/=p),this.joy=[u,d],l.firstChild.style.transform=`translate(${u*40}px,${d*40}px)`}},{passive:!0}),addEventListener("touchend",h=>{for(let f of h.changedTouches)f.identifier===r&&c()}),addEventListener("touchcancel",c)}}readInput(){let t=this.keys,e=this.inp,i=(...r)=>r.some(a=>t.has(a));e.mx=(i("KeyD","ArrowRight")?1:0)-(i("KeyA","ArrowLeft")?1:0),e.mz=(i("KeyS","ArrowDown")?1:0)-(i("KeyW","ArrowUp")?1:0),this.joy&&([e.mx,e.mz]=this.joy);let n=navigator.getGamepads?.()[0];if(e.aim=null,n){let[r,a,o,l]=n.axes;Math.hypot(r,a)>.2&&(e.mx=r,e.mz=a),Math.hypot(o,l)>.35&&(e.aim=Math.atan2(l,o));let c=h=>n.buttons[h]?.pressed;c(0)&&!this.gA&&(e.dash=!0),this.gA=c(0),(c(2)||c(3))&&!this.gB&&(e.ult=!0),this.gB=c(2)||c(3)}if(e.aim===null&&performance.now()-this.mouse.t<2500&&(We.set(this.mouse.x/innerWidth*2-1,1-this.mouse.y/innerHeight*2,.5).unproject(this.cam).sub(this.cam.position),We.y<-.01)){let r=(this.run.hero.y+.8-this.cam.position.y)/We.y;e.aim=Math.atan2(this.cam.position.z+We.z*r-this.run.hero.z,this.cam.position.x+We.x*r-this.run.hero.x)}}frame(t){Gt.uReal.value+=t;let e=this.pipe.fx,i=this.run;if(this.fx.begin(this.cam),this.state==="title"){Gt.uTime.value+=t;let n=this.tp,r=Zt(n.x,n.z);this.model.update(t,{x:n.x,y:r,z:n.z,yaw:Math.PI+.55,speed:0}),Math.random()<t*9&&this.fx.part(Ht.PETAL,n.x+k(-9,9),r+k(2,7),n.z+k(-10,7),1.6,-.5,-.5,7,.09,.09,this.stage.def.petal,.95,-.1);let a=this.model,o=Math.sin;for(let l=0;l<5;l++){let c=-.9+l*.45,h=1.25,f=a.yaw,u=-o(f),d=-Math.cos(f),p=Math.cos(f),v=-o(f);this.fx.sword(n.x+u*.75+p*o(c)*h,r+1.25+Math.cos(c)*h+.06*o(Gt.uReal.value*1.4+l),n.z+d*.75+v*o(c)*h,p*o(c),Math.cos(c),v*o(c),.95,c,a.C.glow,.45)}}else if(i){let n=this.state==="run"||this.state==="over"&&i.over;if(n){this.readInput(),i.update(t,this.inp),this.inp.dash=this.inp.ult=!1;let o=i.hero,l=Math.hypot(o.vx,o.vz)/i.S.speed;this.model.scale=1,this.model.root.scale.setScalar(1),i.over||(this.model.wind.set(.4-o.vx*.05,0,.3-o.vz*.05),this.model.update(i.dt,{x:o.x,y:o.y,z:o.z,yaw:o.yaw,speed:Math.min(1.3,l),fly:i.realm>=2,dash:o.dashT>0,ult:!!i.ult||i.trib&&i.trib.done})),this.pump()}i.draw(n?i.dt:0),this.ui.upd(i),this.stage.setTime(Math.min(3,i.time/205)),this.audio.inten=Ot(i.time/380+i.foes.length/700);let r=i.over?0:i.ult||i.trib?.done?1:i.realm>=6?.34:i.realm>=4?.22:0;Or.uHolo.value=le(Or.uHolo.value,r*(i.realm>=3||i.ult?1:.6),4,t);let a=Or.uHolo.value>.02;if(this.holo.setVisible(a),a){let o=this.model.C.glow;Or.uHoloCol.value.set(o[0],o[1],o[2]).lerp(Gd.set(1.3,.95,.45),.55);let l=i.hero;this.holo.ult=0,this.holo.update(n?i.dt:0,{x:l.x,y:l.y-.6,z:l.z-3.2,yaw:0,speed:0,ult:!!i.ult})}e.ink=le(e.ink,i.over||i.inkT>0?1:0,i.inkT>0?26:5,t),e.hurt=le(e.hurt,v1(i)?.35+.2*Math.sin(Gt.uReal.value*6):0,4,t),e.dark=le(e.dark,i.dimT>0?.8:i.trib&&!i.trib.done?.5:i.ult?.35:0,4,t),e.flash=Math.max(0,e.flash-t*2.2),e.ca=le(e.ca,i.shakeA>.3?i.shakeA:0,8,t),e.sat=le(e.sat,i.trib?.8:1.04,3,t),this.arrows(i)}Gt.uFx.value=le(Gt.uFx.value,i&&this.state!=="title"?at(1,.58,Ot((i.realm-1)/5)):1,3,t),e.expo=this.stage.expo,this.frameCam(t),this.fx.end(this.state==="run"||this.state==="title"?i?.dt??t:0),this.pipe.render(this.scene,this.cam),this.watch(t)}frameCam(t){let e=this.cam,i=innerWidth/innerHeight;e.aspect=i;let n=this.run,r=48;if(this.state==="title"||!n){let g=this.tp||{x:0,z:0},_=Zt(g.x,g.z),b=Gt.uReal.value*.11,y=i<1?0:.9;e.position.set(g.x+1.5+Math.sin(b)*.45,_+1.02+Math.sin(b*1.3)*.08,g.z+4.9),this.look.set(g.x+.35-y*.55,_+1.72,g.z-4),e.fov=46,e.updateProjectionMatrix(),e.lookAt(this.look),this.pipe.shadowSpan=9,this.pipe.shadowFocus.set(g.x,_,g.z),Gt.uHero.value.set(g.x,_,g.z),Gt.uHeroScr.value.set(-9,-9,0),e.updateMatrixWorld();return}let a=n.hero,o=i<1?1.35:1;this.intro=Math.max(0,(this.intro||0)-t*.55);let l=Ci(0,1,Math.max(this.intro,Math.min(1,n.kick*1.5))),c=(18.2+n.realm*.75+(n.boss?2.2:0)+(n.ult?3:0)+(n.S.scale-1)*5)*o,h=.8;c=at(c,8.5,l),h=at(h,.24,l),this.cd=le(this.cd||c,c,3.2,t),this.cp=le(this.cp||h,h,4.5,t);let f=a.x+a.vx*.12,u=a.z+a.vz*.12;Math.hypot(this.look.x-f,this.look.z-u)>30&&this.look.set(f,a.y,u),this.look.x=le(this.look.x,f,9,t),this.look.z=le(this.look.z,u,9,t),this.look.y=le(this.look.y,a.y+1+l*.7,6,t);let d=n.shakeA*n.shakeA*.95*this.save.set.shake,p=Gt.uReal.value*47,v=d*Math.sin(p*1.1)*.9,m=d*Math.sin(p*1.37+2);e.position.set(this.look.x+v,this.look.y+Math.sin(this.cp)*this.cd+m,this.look.z+Math.cos(this.cp)*this.cd+d*Math.sin(p*.9+4)*.6),e.fov=r,e.updateProjectionMatrix(),We.copy(this.look),We.x+=v*.7,We.z-=.8,e.lookAt(We),e.updateMatrixWorld(),this.pipe.shadowSpan=at(17+n.realm*.8,14,l)*o*1.2,this.pipe.shadowFocus.set(this.look.x,a.y,this.look.z-3.5),Gt.uHero.value.set(a.x,a.y,a.z),We.set(a.x,a.y+1.1,a.z).project(e),Gt.uHeroScr.value.set(We.x*.5+.5,We.y*.5+.5,e.position.distanceTo(Gd.set(a.x,a.y+1,a.z)))}arrows(t){let e=[],i=(n,r,a,o,l)=>{if(We.set(n,r+1,a).project(this.cam),Math.abs(We.x)<.94&&Math.abs(We.y)<.92)return;let c=We.x,h=-We.y,f=Math.max(Math.abs(c)/.9,Math.abs(h)/.8);c/=f,h/=f,e.push({x:(c*.5+.5)*innerWidth,y:(h*.5+.5)*innerHeight,r:Math.atan2(h*innerHeight,c*innerWidth)*180/Math.PI+90,c:o,t:l})};t.boss&&i(t.boss.x,t.boss.y,t.boss.z,"#ff5a2a","\u5996");for(let n of t.items)n.k==="chest"&&e.length<5&&i(n.x,n.y,n.z,"#e3b456","\u5B9D");this.ui.arrows(e)}watch(t){if(this.save.set.quality!=="auto"||this.manual||document.hidden||this.state!=="run")return;let e=this.fps;if(e.t+=t,e.n++,e.t>3){let i=e.t/e.n*1e3;if(e.t=e.n=0,e.bad=i>23?e.bad+1:0,e.bad>=2&&i<95){e.bad=0;let n={high:"mid",mid:"low"}[this.pipe.qName];n&&(this.autoQ=n,this.applySet())}}}},We=new I,Gd=new I,v1=s=>!s.over&&s.hero.hp<s.S.hp*.3;window.__gT=()=>Gt.uTime.value;var Vr=new sh;window.__game=Vr;Vr.D=Gr;Vr.PT=Ht;Vr.GT=se;Vr.boot().catch(s=>{console.error(s),document.getElementById("ldt").textContent="\u542F\u52A8\u5931\u8D25\uFF1A"+s.message+"\uFF08\u9700\u8981\u652F\u6301 WebGL2 \u7684\u6D4F\u89C8\u5668\uFF09"});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
