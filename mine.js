var wu=0,mc=1,Tu=2;var $i=1,Eu=2,Os=3,Hn=0,Le=1,ye=2,Vn=0,zs=1,gc=2,xc=3,_c=4,Au=5;var Ji=100,Ru=101,Cu=102,Iu=103,Pu=104,Lu=200,Du=201,Nu=202,Uu=203,yc=204,vc=205,ku=206,Fu=207,Ou=208,zu=209,Bu=210,Hu=211,Vu=212,Gu=213,Wu=214,Ra=0,Ca=1,Ia=2,Es=3,Pa=4,La=5,Da=6,Na=7,Mc=0,Xu=1,qu=2,An=0,bc=1,Sc=2,wc=3,Tc=4,Ec=5,Ac=6,Rc=7;var Cc=300,Ri=301,Ki=302,so=303,ro=304,Pr=306,ar=1e3,kn=1001,Ua=1002,Te=1003,Yu=1004;var Lr=1005;var Pe=1006,ao=1007;var Ci=1008;var sn=1009,Ic=1010,Pc=1011,Bs=1012,oo=1013,Rn=1014,gn=1015,Cn=1016,lo=1017,co=1018,Hs=1020,Lc=35902,Dc=35899,Nc=1021,Uc=1022,Xe=1023,Fn=1026,Ii=1027,ho=1028,uo=1029,Pi=1030,fo=1031;var po=1033,Dr=33776,Nr=33777,Ur=33778,kr=33779,mo=35840,go=35841,xo=35842,_o=35843,yo=36196,vo=37492,Mo=37496,bo=37488,So=37489,Fr=37490,wo=37491,To=37808,Eo=37809,Ao=37810,Ro=37811,Co=37812,Io=37813,Po=37814,Lo=37815,Do=37816,No=37817,Uo=37818,ko=37819,Fo=37820,Oo=37821,zo=36492,Bo=36494,Ho=36495,Vo=36283,Go=36284,Or=36285,Wo=36286;var or=2300,ka=2301,Ea=2302,ac=2303,oc=2400,lc=2401,cc=2402;var Zu=3200;var Xo=0,$u=1,oi="",We="srgb",lr="srgb-linear",cr="linear",se="srgb";var Aa=7680;var Ju=519,Ku=512,ju=513,Qu=514,qo=515,td=516,ed=517,Yo=518,nd=519,id=35044,Zo=35048;var kc="300 es",En=2e3,As=2001;function Qf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function tp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function hr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sd(){let s=hr("canvas");return s.style.display="block",s}var Jh={},Rs=null;function Fc(...s){let t="THREE."+s.shift();Rs?Rs("log",t,...s):console.log(t,...s)}function rd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Lt(...s){s=rd(s);let t="THREE."+s.shift();if(Rs)Rs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=rd(s);let t="THREE."+s.shift();if(Rs)Rs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Gi(...s){let t=s.join(" ");t in Jh||(Jh[t]=!0,Lt(...s))}function ad(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var od={[Ra]:Ca,[Ia]:Da,[Pa]:Na,[Es]:La,[Ca]:Ra,[Da]:Ia,[Na]:Pa,[La]:Es},On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kh=1234567,sr=Math.PI/180,Cs=180/Math.PI;function Vs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[s&255]+Ve[s>>8&255]+Ve[s>>16&255]+Ve[s>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Oc(s,t){return(s%t+t)%t}function ep(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function np(s,t,e){return s!==t?(e-s)/(t-s):0}function rr(s,t,e){return(1-e)*s+e*t}function ip(s,t,e,n){return rr(s,t,1-Math.exp(-e*n))}function sp(s,t=1){return t-Math.abs(Oc(s,t*2)-t)}function rp(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function ap(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function op(s,t){return s+Math.floor(Math.random()*(t-s+1))}function lp(s,t){return s+Math.random()*(t-s)}function cp(s){return s*(.5-Math.random())}function hp(s){s!==void 0&&(Kh=s);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function up(s){return s*sr}function dp(s){return s*Cs}function fp(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function pp(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function mp(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function gp(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ws(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var te={DEG2RAD:sr,RAD2DEG:Cs,generateUUID:Vs,clamp:$t,euclideanModulo:Oc,mapLinear:ep,inverseLerp:np,lerp:rr,damp:ip,pingpong:sp,smoothstep:rp,smootherstep:ap,randInt:op,randFloat:lp,randFloatSpread:cp,seededRandom:hp,degToRad:up,radToDeg:dp,isPowerOfTwo:fp,ceilPowerOfTwo:pp,floorPowerOfTwo:mp,setQuaternionFromProperEuler:gp,normalize:$e,denormalize:ws},Gc=class Gc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gc.prototype.isVector2=!0;var kt=Gc,mn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,o=Math.sin(o*M)/T,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wc=class Wc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zl.copy(this).projectOnVector(t),this.sub(zl)}reflect(t){return this.sub(zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wc.prototype.isVector3=!0;var U=Wc,zl=new U,jh=new mn,Xc=class Xc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],T=i[4],v=i[7],w=i[2],b=i[5],A=i[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*T+l*b,r[6]=a*p+o*v+l*A,r[1]=c*_+h*M+d*w,r[4]=c*m+h*T+d*b,r[7]=c*p+h*v+d*A,r[2]=u*_+f*M+g*w,r[5]=u*m+f*T+g*b,r[8]=u*p+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return Gi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return Gi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Xc.prototype.isMatrix3=!0;var Nt=Xc,Bl=new Nt,Qh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),tu=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let s={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===oi?cr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Gi("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Gi("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[lr]:{primaries:t,whitePoint:n,transfer:cr,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Qh,fromXYZ:tu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),s}var Zt=xp();function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var hs,Fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=hr("canvas")),hs.width=t.width,hs.height=t.height;let i=hs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=hr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Vs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Hl(i[a].image)):r.push(Hl(i[a]))}else r=Hl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Hl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var yp=0,Vl=new U,Je=class s extends On{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=kn,i=kn,r=Pe,a=Ci,o=Xe,l=sn,c=s.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=Vs(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Vl).x}get height(){return this.source.getSize(Vl).y}get depth(){return this.source.getSize(Vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Cc;Je.DEFAULT_ANISOTROPY=1;var qc=class qc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(f+1)/2,w=(p+1)/2,b=(h+u)/4,A=(d+_)/4,x=(g+m)/4;return T>v&&T>w?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=b/n,r=A/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=x/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=A/r,i=x/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qc.prototype.isVector4=!0;var xe=qc,Oa=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},r=new Je(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Oa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ur=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var io=class io{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new io().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),a=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vp,t,Mp)}lookAt(t,e,n){let i=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),pi.crossVectors(n,rn),pi.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),pi.crossVectors(n,rn)),pi.normalize(),sa.crossVectors(rn,pi),i[0]=pi.x,i[4]=sa.x,i[8]=rn.x,i[1]=pi.y,i[5]=sa.y,i[9]=rn.y,i[2]=pi.z,i[6]=sa.z,i[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],T=n[7],v=n[11],w=n[15],b=i[0],A=i[4],x=i[8],S=i[12],R=i[1],I=i[5],N=i[9],D=i[13],P=i[2],L=i[6],k=i[10],V=i[14],Z=i[3],O=i[7],X=i[11],J=i[15];return r[0]=a*b+o*R+l*P+c*Z,r[4]=a*A+o*I+l*L+c*O,r[8]=a*x+o*N+l*k+c*X,r[12]=a*S+o*D+l*V+c*J,r[1]=h*b+d*R+u*P+f*Z,r[5]=h*A+d*I+u*L+f*O,r[9]=h*x+d*N+u*k+f*X,r[13]=h*S+d*D+u*V+f*J,r[2]=g*b+_*R+m*P+p*Z,r[6]=g*A+_*I+m*L+p*O,r[10]=g*x+_*N+m*k+p*X,r[14]=g*S+_*D+m*V+p*J,r[3]=M*b+T*R+v*P+w*Z,r[7]=M*A+T*I+v*L+w*O,r[11]=M*x+T*N+v*k+w*X,r[15]=M*S+T*D+v*V+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],M=l*f-c*u,T=o*f-c*d,v=o*u-l*d,w=a*f-c*h,b=a*u-l*h,A=a*d-o*h;return e*(_*M-m*T+p*v)-n*(g*M-m*w+p*b)+i*(g*T-_*w+p*A)-r*(g*v-_*b+m*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=e*o-n*a,T=e*l-i*a,v=e*c-r*a,w=n*l-i*o,b=n*c-r*o,A=i*c-r*l,x=h*_-d*g,S=h*m-u*g,R=h*p-f*g,I=d*m-u*_,N=d*p-f*_,D=u*p-f*m,P=M*D-T*N+v*I+w*R-b*S+A*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(o*D-l*N+c*I)*L,t[1]=(i*N-n*D-r*I)*L,t[2]=(_*A-m*b+p*w)*L,t[3]=(u*b-d*A-f*w)*L,t[4]=(l*R-a*D-c*S)*L,t[5]=(e*D-i*R+r*S)*L,t[6]=(m*v-g*A-p*T)*L,t[7]=(h*A-u*v+f*T)*L,t[8]=(a*N-o*R+c*x)*L,t[9]=(n*R-e*N-r*x)*L,t[10]=(g*b-_*v+p*M)*L,t[11]=(d*v-h*b-f*M)*L,t[12]=(o*S-a*I-l*x)*L,t[13]=(e*I-n*S+i*x)*L,t[14]=(_*T-g*w-m*M)*L,t[15]=(h*w-d*T+u*M)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,M=l*c,T=l*h,v=l*d,w=n.x,b=n.y,A=n.z;return i[0]=(1-(_+p))*w,i[1]=(f+v)*w,i[2]=(g-T)*w,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+p))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(g+T)*A,i[9]=(m-M)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=us.set(i[0],i[1],i[2]).length(),o=us.set(i[4],i[5],i[6]).length(),l=us.set(i[8],i[9],i[10]).length();r<0&&(a=-a),bn.copy(this);let c=1/a,h=1/o,d=1/l;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=d,bn.elements[9]*=d,bn.elements[10]*=d,e.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===En)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===As)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=En,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===En)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===As)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};io.prototype.isMatrix4=!0;var Ot=io,us=new U,bn=new Ot,vp=new U(0,0,0),Mp=new U(1,1,1),pi=new U,sa=new U,rn=new U,eu=new Ot,nu=new mn,zn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nu.setFromEuler(this),this.setFromQuaternion(nu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bp=0,iu=new U,ds=new mn,Kn=new Ot,ra=new U,js=new U,Sp=new U,wp=new mn,su=new U(1,0,0),ru=new U(0,1,0),au=new U(0,0,1),ou={type:"added"},Tp={type:"removed"},fs={type:"childadded",child:null},Gl={type:"childremoved",child:null},Fe=class s extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new zn,n=new mn,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(su,t)}rotateY(t){return this.rotateOnAxis(ru,t)}rotateZ(t){return this.rotateOnAxis(au,t)}translateOnAxis(t,e){return iu.copy(t).applyQuaternion(this.quaternion),this.position.add(iu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(su,t)}translateY(t){return this.translateOnAxis(ru,t)}translateZ(t){return this.translateOnAxis(au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(js,ra,this.up):Kn.lookAt(ra,js,this.up),this.quaternion.setFromRotationMatrix(Kn),i&&(Kn.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(Kn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),fs.child=t,this.dispatchEvent(fs),fs.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),Gl.child=t,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),fs.child=t,this.dispatchEvent(fs),fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,Sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new U(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ep={type:"move"},Ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ep)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},aa={h:0,s:0,l:0};function Wl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Oc(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=ld[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return Zt.workingToColorSpace(Ge.copy(this),t),Math.round($t(Ge.r*255,0,255))*65536+Math.round($t(Ge.g*255,0,255))*256+Math.round($t(Ge.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,i=Ge.g,r=Ge.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=We){Zt.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,i=Ge.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(aa);let n=rr(mi.h,aa.h,e),i=rr(mi.s,aa.s,e),r=rr(mi.l,aa.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new bt;bt.NAMES=ld;var dr=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Sn=new U,jn=new U,Xl=new U,Qn=new U,ps=new U,ms=new U,lu=new U,ql=new U,Yl=new U,Zl=new U,$l=new xe,Jl=new xe,Kl=new xe,yi=class s{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),jn.subVectors(n,e),Xl.subVectors(t,e);let a=Sn.dot(Sn),o=Sn.dot(jn),l=Sn.dot(Xl),c=jn.dot(jn),h=jn.dot(Xl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return $l.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),$l.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector($l,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),jn.subVectors(t,e),Sn.cross(jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),jn.subVectors(this.a,this.b),Sn.cross(jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;ps.subVectors(i,n),ms.subVectors(r,n),ql.subVectors(t,n);let l=ps.dot(ql),c=ms.dot(ql);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,i);let h=ps.dot(Yl),d=ms.dot(Yl);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ps,a);Zl.subVectors(t,r);let f=ps.dot(Zl),g=ms.dot(Zl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ms,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return lu.subVectors(r,i),o=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(lu,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)),oa.applyMatrix4(t.matrixWorld),this.union(oa)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qs),la.subVectors(this.max,Qs),gs.subVectors(t.a,Qs),xs.subVectors(t.b,Qs),_s.subVectors(t.c,Qs),gi.subVectors(xs,gs),xi.subVectors(_s,xs),zi.subVectors(gs,_s);let e=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-zi.z,zi.y,gi.z,0,-gi.x,xi.z,0,-xi.x,zi.z,0,-zi.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-zi.y,zi.x,0];return!jl(e,gs,xs,_s,la)||(e=[1,0,0,0,1,0,0,0,1],!jl(e,gs,xs,_s,la))?!1:(ca.crossVectors(gi,xi),e=[ca.x,ca.y,ca.z],jl(e,gs,xs,_s,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ti=[new U,new U,new U,new U,new U,new U,new U,new U],wn=new U,oa=new Bn,gs=new U,xs=new U,_s=new U,gi=new U,xi=new U,zi=new U,Qs=new U,la=new U,ca=new U,Bi=new U;function jl(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Bi.fromArray(s,r);let o=i.x*Math.abs(Bi.x)+i.y*Math.abs(Bi.y)+i.z*Math.abs(Bi.z),l=t.dot(Bi),c=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new U,ha=new kt,Ap=0,he=class extends On{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=id,this.updateRanges=[],this.gpuType=gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),i=$e(i,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var fr=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Wt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=new Bn,tr=new U,Ql=new U,ii=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ql.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Ql)),this.expandByPoint(tr.copy(t.center).sub(Ql))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cp=0,pn=new Ot,tc=new Fe,ys=new U,an=new Bn,er=new Bn,ke=new U,oe=class s extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?pr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];er.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(an.min,er.min),an.expandByPoint(ke),ke.addVectors(an.max,er.max),an.expandByPoint(ke)):(an.expandByPoint(er.min),an.expandByPoint(er.max))}an.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(ys.fromBufferAttribute(t,c),ke.add(ys)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new U,l[x]=new U;let c=new U,h=new U,d=new U,u=new kt,f=new kt,g=new kt,_=new U,m=new U;function p(x,S,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(_),o[S].add(_),o[R].add(_),l[x].add(m),l[S].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let x=0,S=M.length;x<S;++x){let R=M[x],I=R.start,N=R.count;for(let D=I,P=I+N;D<P;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new U,v=new U,w=new U,b=new U;function A(x){w.fromBufferAttribute(i,x),b.copy(w);let S=o[x];T.copy(S),T.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(b,S);let I=v.dot(l[x])<0?-1:1;a.setXYZW(x,T.x,T.y,T.z,I)}for(let x=0,S=M.length;x<S;++x){let R=M[x],I=R.start,N=R.count;for(let D=I,P=I+N;D<P;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new he(u,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ec=new U,Ip=new U,Pp=new Nt,Tn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ec.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(ec),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pp.getNormalMatrix(t),i=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lp=0,si=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Vs(),this.name="",this.type="Material",this.blending=zs,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yc,this.blendDst=vc,this.blendEquation=Ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Tn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new kt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new kt().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ei=new U,nc=new U,ua=new U,da=new U,Ds=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ei.copy(this.origin).addScaledVector(this.direction,e),ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){nc.copy(t).add(e).multiplyScalar(.5),ua.copy(e).sub(t).normalize(),da.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ua),o=da.dot(this.direction),l=-da.dot(ua),c=da.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(nc).addScaledVector(ua,u),f}intersectSphere(t,e){if(t.radius<0)return null;ei.subVectors(t.center,this.origin);let n=ei.dot(this.direction),i=ei.dot(ei)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ei)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,T=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h),A,x,S,R,I,N,D,P,L,k,V,Z;if(v>=w&&v>=b?(S=l,N=d,L=g,Z=p,l>=0?(A=c,x=h,R=u,I=f,D=_,P=m,k=M,V=T):(A=h,x=c,R=f,I=u,D=m,P=_,k=T,V=M)):w>=b?(S=c,N=u,L=_,Z=M,c>=0?(A=h,x=l,R=f,I=d,D=m,P=g,k=T,V=p):(A=l,x=h,R=d,I=f,D=g,P=m,k=p,V=T)):(S=h,N=f,L=m,Z=T,h>=0?(A=l,x=c,R=d,I=u,D=g,P=_,k=p,V=M):(A=c,x=l,R=u,I=d,D=_,P=g,k=M,V=p)),S===0)return null;let O=A/S,X=x/S,J=1/S,rt=R-O*N,mt=I-X*N,Ht=D-O*L,Vt=P-X*L,Kt=k-O*Z,K=V-X*Z,et=Kt*Vt-K*Ht,Mt=rt*K-mt*Kt,Ut=Ht*mt-Vt*rt;if(i){if(et<0||Mt<0||Ut<0)return null}else if((et<0||Mt<0||Ut<0)&&(et>0||Mt>0||Ut>0))return null;let yt=et+Mt+Ut;if(yt===0)return null;let Gt=J*(et*N+Mt*L+Ut*Z);return(yt>0?Gt<0:Gt>0)?null:this.at(Gt/yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends si{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cu=new Ot,Hi=new Ds,fa=new ii,hu=new U,pa=new U,ma=new U,ga=new U,ic=new U,xa=new U,uu=new U,_a=new U,Jt=class extends Fe{constructor(t=new oe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){xa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(ic.fromBufferAttribute(d,t),a?xa.addScaledVector(ic,h):xa.addScaledVector(ic.sub(e),h))}e.add(xa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Hi.copy(t.ray).recast(t.near),!(fa.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(fa,hu)===null||Hi.origin.distanceToSquared(hu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),Hi.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Hi)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=T;v<w;v+=3){let b=o.getX(v),A=o.getX(v+1),x=o.getX(v+2);i=ya(this,p,t,n,c,h,d,b,A,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),T=o.getX(m+1),v=o.getX(m+2);i=ya(this,a,t,n,c,h,d,M,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,w=T;v<w;v+=3){let b=v,A=v+1,x=v+2;i=ya(this,p,t,n,c,h,d,b,A,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,T=m+1,v=m+2;i=ya(this,a,t,n,c,h,d,M,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Dp(s,t,e,n,i,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Hn,o),l===null)return null;_a.copy(o),_a.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:s}}function ya(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,pa),s.getVertexPosition(l,ma),s.getVertexPosition(c,ga);let h=Dp(s,t,e,n,pa,ma,ga,uu);if(h){let d=new U;yi.getBarycoord(uu,pa,ma,ga,d),i&&(h.uv=yi.getInterpolatedAttribute(i,o,l,c,d,new kt)),r&&(h.uv1=yi.getInterpolatedAttribute(r,o,l,c,d,new kt)),a&&(h.normal=yi.getInterpolatedAttribute(a,o,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};yi.getNormal(pa,ma,ga,u.normal),h.face=u,h.barycoord=d}return h}var ri=class extends Je{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Te,h=Te,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mr=class extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new Ot,du=new Ot,va=[],fu=new Bn,Np=new Ot,nr=new Jt,ir=new ii,vi=class extends Jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new mr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),fu.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(fu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,vs),ir.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(ir)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ir.copy(this.boundingSphere),ir.applyMatrix4(n),t.ray.intersectsSphere(ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,vs),du.multiplyMatrices(n,vs),nr.matrixWorld=du,nr.raycast(t,va);for(let a=0,o=va.length;a<o;a++){let l=va[a];l.instanceId=r,l.object=this,e.push(l)}va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ri(new Float32Array(i*this.count),i,this.count,ho,gn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vi=new ii,Up=new kt(.5,.5),Ma=new U,Ns=class{constructor(t=new Tn,e=new Tn,n=new Tn,i=new Tn,r=new Tn,a=new Tn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],T=r[13],v=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,p-g,w-M).normalize(),i[1].setComponents(c+a,f+h,p+g,w+M).normalize(),i[2].setComponents(c+o,f+d,p+_,w+T).normalize(),i[3].setComponents(c-o,f-d,p-_,w-T).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,f-u,p-m,w-v).normalize();else if(i[4].setComponents(c-l,f-u,p-m,w-v).normalize(),e===En)i[5].setComponents(c+l,f+u,p+m,w+v).normalize();else if(e===As)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=Up.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ma.x=i.normal.x>0?t.max.x:t.min.x,Ma.y=i.normal.y>0?t.max.y:t.min.y,Ma.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends si{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pu=new Ot,hc=new Ds,ba=new ii,Sa=new U,gr=class extends Fe{constructor(t=new oe,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(i),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;pu.copy(i).invert(),hc.copy(t.ray).applyMatrix4(pu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);Sa.fromBufferAttribute(d,m),mu(Sa,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)Sa.fromBufferAttribute(d,g),mu(Sa,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(s,t,e,n,i,r,a){let o=hc.distanceSqToPoint(s);if(o<e){let l=new U;hc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends Je{constructor(t=[],e=Ri,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mi=class extends Je{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var bi=class extends Je{constructor(t,e,n=Rn,i,r,a,o=Te,l=Te,c,h=Fn,d=1){if(h!==Fn&&h!==Ii)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ba=class extends bi{constructor(t,e=Rn,n=Ri,i,r,a=Te,o=Te,l,c=Fn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},_r=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Si=class s extends oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function g(_,m,p,M,T,v,w,b,A,x,S){let R=v/A,I=w/x,N=v/2,D=w/2,P=b/2,L=A+1,k=x+1,V=0,Z=0,O=new U;for(let X=0;X<k;X++){let J=X*I-D;for(let rt=0;rt<L;rt++){let mt=rt*R-N;O[_]=mt*M,O[m]=J*T,O[p]=P,c.push(O.x,O.y,O.z),O[_]=0,O[m]=0,O[p]=b>0?1:-1,h.push(O.x,O.y,O.z),d.push(rt/A),d.push(1-X/x),V+=1}}for(let X=0;X<x;X++)for(let J=0;J<A;J++){let rt=u+J+L*X,mt=u+J+L*(X+1),Ht=u+(J+1)+L*(X+1),Vt=u+(J+1)+L*X;l.push(rt,mt,Vt),l.push(mt,Ht,Vt),Z+=6}o.addGroup(f,Z,S),f+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yr=class s extends oe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=i+1,m=new U,p=new U;for(let M=0;M<=g;M++){let T=0,v=0,w=0,b=0;if(M<=n){let S=M/n,R=S*Math.PI/2;v=-h-t*Math.cos(R),w=t*Math.sin(R),b=-t*Math.cos(R),T=S*d}else if(M<=n+r){let S=(M-n)/r;v=-h+S*e,w=t,b=0,T=d+S*u}else{let S=(M-n-r)/n,R=S*Math.PI/2;v=h+t*Math.sin(R),w=t*Math.cos(R),b=t*Math.sin(R),T=d+u+S*d}let A=Math.max(0,Math.min(1,T/f)),x=0;M===0?x=.5/i:M===g&&(x=-.5/i);for(let S=0;S<=i;S++){let R=S/i,I=R*Math.PI*2,N=Math.sin(I),D=Math.cos(I);p.x=-w*D,p.y=v,p.z=w*N,o.push(p.x,p.y,p.z),m.set(-w*D,b,w*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+x,A)}if(M>0){let S=(M-1)*_;for(let R=0;R<i;R++){let I=S+R,N=S+R+1,D=M*_+R,P=M*_+R+1;a.push(I,N,D),a.push(N,P,D)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vr=class s extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new kt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wi=class s extends oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;M(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function M(){let v=new U,w=new U,b=0,A=(e-t)/n;for(let x=0;x<=r;x++){let S=[],R=x/r,I=R*(e-t)+t;for(let N=0;N<=i;N++){let D=N/i,P=D*l+o,L=Math.sin(P),k=Math.cos(P);w.x=I*L,w.y=-R*n+m,w.z=I*k,d.push(w.x,w.y,w.z),v.set(L,A,k).normalize(),u.push(v.x,v.y,v.z),f.push(D,1-R),S.push(g++)}_.push(S)}for(let x=0;x<i;x++)for(let S=0;S<r;S++){let R=_[S][x],I=_[S+1][x],N=_[S+1][x+1],D=_[S][x+1];(t>0||S!==0)&&(h.push(R,I,D),b+=3),(e>0||S!==r-1)&&(h.push(I,N,D),b+=3)}c.addGroup(p,b,0),p+=b}function T(v){let w=g,b=new kt,A=new U,x=0,S=v===!0?t:e,R=v===!0?1:-1;for(let N=1;N<=i;N++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let I=g;for(let N=0;N<=i;N++){let P=N/i*l+o,L=Math.cos(P),k=Math.sin(P);A.x=S*k,A.y=m*R,A.z=S*L,d.push(A.x,A.y,A.z),u.push(0,R,0),b.x=L*.5+.5,b.y=k*.5*R+.5,f.push(b.x,b.y),g++}for(let N=0;N<i;N++){let D=w+N,P=I+N;v===!0?h.push(P,P+1,D):h.push(P+1,P,D),x+=3}c.addGroup(p,x,v===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class s extends Wi{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qi=class s extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new U,v=new U,w=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],v),f(e[b+2],w),l(T,v,w,M)}function l(M,T,v,w){let b=w+1,A=[];for(let x=0;x<=b;x++){A[x]=[];let S=M.clone().lerp(v,x/b),R=T.clone().lerp(v,x/b),I=b-x;for(let N=0;N<=I;N++)N===0&&x===b?A[x][N]=S:A[x][N]=S.clone().lerp(R,N/I)}for(let x=0;x<b;x++)for(let S=0;S<2*(b-x)-1;S++){let R=Math.floor(S/2);S%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function c(M){let T=new U;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(M),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let M=new U;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let v=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(v,1-w)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let T=a[M+0],v=a[M+2],w=a[M+4],b=Math.max(T,v,w),A=Math.min(T,v,w);b>.9&&A<.1&&(T<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,T){let v=M*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function g(){let M=new U,T=new U,v=new U,w=new U,b=new kt,A=new kt,x=new kt;for(let S=0,R=0;S<r.length;S+=9,R+=6){M.set(r[S+0],r[S+1],r[S+2]),T.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),w.copy(M).add(T).add(v).divideScalar(3);let I=m(w);_(b,R+0,M,I),_(A,R+2,T,I),_(x,R+4,v,I)}}function _(M,T,v,w){w<0&&M.x===1&&(a[T]=M.x-1),v.x===0&&v.z===0&&(a[T]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Yi=class s extends qi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ks=class s extends qi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Mr=class s extends qi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ke=class s extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let T=0;T<c;T++){let v=T*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let T=M+c*p,v=M+c*(p+1),w=M+1+c*(p+1),b=M+1+c*p;f.push(T,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ai=class s extends oe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new U,g=new kt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,T=M,v=M+n+1,w=M+n+2,b=M+1;o.push(T,v,b),o.push(v,w,b)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var br=class s extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new U,u=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],T=p/n,v=a+T*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w),A=0;p===0&&a===0?A=.5/e:p===n&&l===Math.PI&&(A=-.5/e);for(let x=0;x<=e;x++){let S=x/e,R=i+S*r;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(S+A,1-T),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let T=h[p][M+1],v=h[p][M],w=h[p+1][M],b=h[p+1][M+1];(p!==0||a>0)&&f.push(T,v,b),(p!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Sr=class s extends qi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Zi=class s extends oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new U,f=new U,g=new U;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=i;p++){let M=p/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let p=(i+1)*_+m-1,M=(i+1)*(_-1)+m-1,T=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(p,M,v),l.push(M,T,v)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wr=class s extends oe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new U,u=new U,f=new U,g=new U,_=new U,m=new U,p=new U;for(let T=0;T<=n;++T){let v=T/n*r*Math.PI*2;M(v,r,a,t,f),M(v+.01,r,a,t,g),m.subVectors(g,f),p.addVectors(g,f),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let w=0;w<=i;++w){let b=w/i*Math.PI*2,A=-e*Math.cos(b),x=e*Math.sin(b);d.x=f.x+(A*p.x+x*_.x),d.y=f.y+(A*p.y+x*_.y),d.z=f.z+(A*p.z+x*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(T/n),h.push(w/i)}}for(let T=1;T<=n;T++)for(let v=1;v<=i;v++){let w=(i+1)*(T-1)+(v-1),b=(i+1)*T+(v-1),A=(i+1)*T+v,x=(i+1)*(T-1)+v;o.push(w,b,x),o.push(b,A,x)}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2));function M(T,v,w,b,A){let x=Math.cos(T),S=Math.sin(T),R=w/v*T,I=Math.cos(R);A.x=b*(2+I)*.5*x,A.y=b*(2+I)*S*.5,A.z=b*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function ji(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(gu(i))i.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(gu(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function qe(s){let t={};for(let e=0;e<s.length;e++){let n=ji(s[e]);for(let i in n)t[i]=n[i]}return t}function gu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function kp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var cd={clone:ji,merge:qe},Fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends si{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fp,this.fragmentShader=Op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ji(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(i.value);break;case"v2":this.uniforms[n].value=new kt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ha=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fs=class extends si{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Va=class extends si{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ga=class extends si{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function sc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var wi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Wa=class extends wi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oc,endingEnd:oc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case lc:r=t,o=2*e-n;break;case cc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case lc:a=t,l=2*n-e;break;case cc:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[c+w]+T*a[l+w]+v*a[d+w];return r}},Xa=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},qa=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ya=class extends wi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*u+g*2,M=d[p],T=d[p+1],v=t*u+g*2,w=h[v],b=h[v+1],A=Bp(n,e,M,w,i);r[g]=hd(A,_,T,b,m)}return r}};function hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function zp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Bp(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=hd(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=zp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var on=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),sc(t.settings)&&(n.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ya(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case or:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case ac:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Lt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return ac}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;sc(this.settings)&&(xu(this.settings.inTangents,t),xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&tp(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,sc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function xu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=ka;var Ti=class extends on{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=or;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Za.prototype.ValueTypeName="color";var $a=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};$a.prototype.ValueTypeName="number";var Ja=class extends wi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Tr=class extends on{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}};Tr.prototype.ValueTypeName="quaternion";Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends on{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=or;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Ka=class extends on{constructor(t,e,n,i){super(t,e,n,i)}};Ka.prototype.ValueTypeName="vector";var ja=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new ja,Qa=class{constructor(t){this.manager=t!==void 0?t:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Qa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ar=class extends Er{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},rc=new Ot,_u=new U,yu=new U,to=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_u.setFromMatrixPosition(t.matrixWorld),e.position.copy(_u),yu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){rc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(rc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===As||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wa=new U,Ta=new mn,Un=new U,Rr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wa,Ta,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,Un.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wa,Ta,Un),Un.x===1&&Un.y===1&&Un.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wa,Ta,Un.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},_i=new U,vu=new kt,Mu=new kt,en=class extends Rr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,vu,Mu),e.subVectors(Mu,vu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ai=class extends Rr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uc=class extends to{constructor(){super(new Ai(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cr=class extends Er{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new uc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var bs=-90,Ss=1,eo=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(bs,Ss,t,e);i.layers=this.layers,this.add(i);let r=new en(bs,Ss,t,e);r.layers=this.layers,this.add(r);let a=new en(bs,Ss,t,e);a.layers=this.layers,this.add(a);let o=new en(bs,Ss,t,e);o.layers=this.layers,this.add(o);let l=new en(bs,Ss,t,e);l.layers=this.layers,this.add(l);let c=new en(bs,Ss,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},no=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Bc="\\[\\]\\.:\\/",Hp=new RegExp("["+Bc+"]","g"),Hc="[^"+Bc+"]",Vp="[^"+Bc.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",Hc),Wp=/(WCOD+)?/.source.replace("WCOD",Vp),Xp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),qp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),Yp=new RegExp("^"+Gp+Wp+Xp+qp+"$"),Zp=["material","materials","bones","map"],dc=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hp,"")}static parseTrackName(t){let e=Yp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=dc;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var bu=new Ot,Ir=class{constructor(t,e,n=0,i=1/0){this.ray=new Ds(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Ps,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bu),this}intersectObject(t,e=!0,n=[]){return fc(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)fc(t[i],this,n,e);return n.sort(Su),n}};function Su(s,t){return s.distance-t.distance}function fc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)fc(r[a],t,e,!0)}}var Yc=class Yc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Yc.prototype.isMatrix2=!0;var pc=Yc;function Vc(s,t,e,n){let i=$p(n);switch(e){case Nc:return s*t;case ho:return s*t/i.components*i.byteLength;case uo:return s*t/i.components*i.byteLength;case Pi:return s*t*2/i.components*i.byteLength;case fo:return s*t*2/i.components*i.byteLength;case Uc:return s*t*3/i.components*i.byteLength;case Xe:return s*t*4/i.components*i.byteLength;case po:return s*t*4/i.components*i.byteLength;case Dr:case Nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ur:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:case _o:return Math.max(s,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(s,8)*Math.max(t,8)/2;case yo:case vo:case bo:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Fr:case wo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case To:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Io:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Po:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Lo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Do:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case Bo:case Ho:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Vo:case Go:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Or:case Wo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(s){switch(s){case sn:case Ic:return{byteLength:1,components:1};case Bs:case Pc:case Cn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Rn:case oo:case gn:return{byteLength:4,components:1};case Lc:case Dc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Dd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Kp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qp=`#ifdef USE_ALPHAHASH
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
#endif`,tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sm=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,am=`#ifdef USE_BATCHING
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
#endif`,om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,um=`#ifdef USE_IRIDESCENCE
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
#endif`,dm=`#ifdef USE_BUMPMAP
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mm=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Wm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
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
				#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ym=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$m=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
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
#endif`,Jm=`uniform sampler2D dfgLUT;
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
		float roughness = material.clearcoatRoughness;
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
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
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
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,Km=`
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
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
#endif`,Qm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t0=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l0=`#if defined( USE_POINTS_UV )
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
#endif`,c0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`#ifdef USE_MORPHTARGETS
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
#endif`,m0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,x0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,A0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,R0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,C0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,I0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,O0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z0=`#ifdef USE_SKINNING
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
#endif`,B0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,W0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q0=`uniform sampler2D t2D;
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
}`,tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sg=`#include <common>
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
}`,rg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,fg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,vg=`#define PHONG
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
}`,Mg=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define STANDARD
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
#include <cube_uv_reflection_fragment>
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
}`,wg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Eg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Ig=`uniform float rotation;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:jp,alphahash_pars_fragment:Qp,alphamap_fragment:tm,alphamap_pars_fragment:em,alphatest_fragment:nm,alphatest_pars_fragment:im,aomap_fragment:sm,aomap_pars_fragment:rm,batching_pars_vertex:am,batching_vertex:om,begin_vertex:lm,beginnormal_vertex:cm,bsdfs:hm,iridescence_fragment:um,bumpmap_pars_fragment:dm,clipping_planes_fragment:fm,clipping_planes_pars_fragment:pm,clipping_planes_pars_vertex:mm,clipping_planes_vertex:gm,color_fragment:xm,color_pars_fragment:_m,color_pars_vertex:ym,color_vertex:vm,common:Mm,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Em,emissivemap_pars_fragment:Am,colorspace_fragment:Rm,colorspace_pars_fragment:Cm,envmap_fragment:Im,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:Wm,envmap_vertex:Nm,fog_vertex:Um,fog_pars_vertex:km,fog_fragment:Fm,fog_pars_fragment:Om,gradientmap_pars_fragment:zm,lightmap_pars_fragment:Bm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Gm,lights_toon_fragment:Xm,lights_toon_pars_fragment:qm,lights_phong_fragment:Ym,lights_phong_pars_fragment:Zm,lights_physical_fragment:$m,lights_physical_pars_fragment:Jm,lights_fragment_begin:Km,lights_fragment_maps:jm,lights_fragment_end:Qm,lightprobes_pars_fragment:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:a0,map_particle_fragment:o0,map_particle_pars_fragment:l0,metalnessmap_fragment:c0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:d0,morphnormal_vertex:f0,morphtarget_pars_vertex:p0,morphtarget_vertex:m0,normal_fragment_begin:g0,normal_fragment_maps:x0,normal_pars_fragment:_0,normal_pars_vertex:y0,normal_vertex:v0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:E0,packing:A0,premultiplied_alpha_fragment:R0,project_vertex:C0,dithering_fragment:I0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:N0,shadowmap_pars_vertex:U0,shadowmap_vertex:k0,shadowmask_pars_fragment:F0,skinbase_vertex:O0,skinning_pars_vertex:z0,skinning_vertex:B0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:G0,tonemapping_fragment:W0,tonemapping_pars_fragment:X0,transmission_fragment:q0,transmission_pars_fragment:Y0,uv_pars_fragment:Z0,uv_pars_vertex:$0,uv_vertex:J0,worldpos_vertex:K0,background_vert:j0,background_frag:Q0,backgroundCube_vert:tg,backgroundCube_frag:eg,cube_vert:ng,cube_frag:ig,depth_vert:sg,depth_frag:rg,distance_vert:ag,distance_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:hg,linedashed_frag:ug,meshbasic_vert:dg,meshbasic_frag:fg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:yg,meshphong_vert:vg,meshphong_frag:Mg,meshphysical_vert:bg,meshphysical_frag:Sg,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Eg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Ig,sprite_frag:Pg},ft={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Wn={basic:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:qe([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:qe([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:qe([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new bt(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:qe([ft.points,ft.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:qe([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:qe([ft.common,ft.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:qe([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:qe([ft.sprite,ft.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:qe([ft.common,ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:qe([ft.lights,ft.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Wn.physical={uniforms:qe([Wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var $o={r:0,b:0,g:0},Lg=new Ot,Nd=new Nt;Nd.set(-1,0,0,0,1,0,0,0,1);function Dg(s,t,e,n,i,r){let a=new bt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let v=M.backgroundBlurriness>0;T=t.get(T,v)}return T}function g(M){let T=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),T=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,T){let v=f(T);v&&(v.isCubeTexture||v.mapping===Pr)?(c===void 0&&(c=new Jt(new Si(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:ji(Wn.backgroundCube.uniforms),vertexShader:Wn.backgroundCube.vertexShader,fragmentShader:Wn.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(T.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==se,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Jt(new Ke(2,2),new je({name:"BackgroundMaterial",uniforms:ji(Wn.background.uniforms),vertexShader:Wn.background.vertexShader,fragmentShader:Wn.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB($o,zc(s)),e.buffers.color.setClear($o.r,$o.g,$o.b,T,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function Ng(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(I,N,D,P,L){let k=!1,V=d(I,P,D,N);r!==V&&(r=V,c(r.object)),k=f(I,P,D,L),k&&g(I,P,D,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,v(I,N,D,P),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,N,D,P){let L=P.wireframe===!0,k=n[N.id];k===void 0&&(k={},n[N.id]=k);let V=I.isInstancedMesh===!0?I.id:0,Z=k[V];Z===void 0&&(Z={},k[V]=Z);let O=Z[D.id];O===void 0&&(O={},Z[D.id]=O);let X=O[L];return X===void 0&&(X=u(l()),O[L]=X),X}function u(I){let N=[],D=[],P=[];for(let L=0;L<e;L++)N[L]=0,D[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:D,attributeDivisors:P,object:I,attributes:{},index:null}}function f(I,N,D,P){let L=r.attributes,k=N.attributes,V=0,Z=D.getAttributes();for(let O in Z)if(Z[O].location>=0){let J=L[O],rt=k[O];if(rt===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(rt=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(rt=I.instanceColor)),J===void 0||J.attribute!==rt||rt&&J.data!==rt.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function g(I,N,D,P){let L={},k=N.attributes,V=0,Z=D.getAttributes();for(let O in Z)if(Z[O].location>=0){let J=k[O];J===void 0&&(O==="instanceMatrix"&&I.instanceMatrix&&(J=I.instanceMatrix),O==="instanceColor"&&I.instanceColor&&(J=I.instanceColor));let rt={};rt.attribute=J,J&&J.data&&(rt.data=J.data),L[O]=rt,V++}r.attributes=L,r.attributesNum=V,r.index=P}function _(){let I=r.newAttributes;for(let N=0,D=I.length;N<D;N++)I[N]=0}function m(I){p(I,0)}function p(I,N){let D=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;D[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),L[I]!==N&&(s.vertexAttribDivisor(I,N),L[I]=N)}function M(){let I=r.newAttributes,N=r.enabledAttributes;for(let D=0,P=N.length;D<P;D++)N[D]!==I[D]&&(s.disableVertexAttribArray(D),N[D]=0)}function T(I,N,D,P,L,k,V){V===!0?s.vertexAttribIPointer(I,N,D,L,k):s.vertexAttribPointer(I,N,D,P,L,k)}function v(I,N,D,P){_();let L=P.attributes,k=D.getAttributes(),V=N.defaultAttributeValues;for(let Z in k){let O=k[Z];if(O.location>=0){let X=L[Z];if(X===void 0&&(Z==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),Z==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let J=X.normalized,rt=X.itemSize,mt=t.get(X);if(mt===void 0)continue;let Ht=mt.buffer,Vt=mt.type,Kt=mt.bytesPerElement,K=Vt===s.INT||Vt===s.UNSIGNED_INT||X.gpuType===oo;if(X.isInterleavedBufferAttribute){let et=X.data,Mt=et.stride,Ut=X.offset;if(et.isInstancedInterleavedBuffer){for(let yt=0;yt<O.locationSize;yt++)p(O.location+yt,et.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<O.locationSize;yt++)m(O.location+yt);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let yt=0;yt<O.locationSize;yt++)T(O.location+yt,rt/O.locationSize,Vt,J,Mt*Kt,(Ut+rt/O.locationSize*yt)*Kt,K)}else{if(X.isInstancedBufferAttribute){for(let et=0;et<O.locationSize;et++)p(O.location+et,X.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let et=0;et<O.locationSize;et++)m(O.location+et);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let et=0;et<O.locationSize;et++)T(O.location+et,rt/O.locationSize,Vt,J,rt*Kt,rt/O.locationSize*et*Kt,K)}}else if(V!==void 0){let J=V[Z];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(O.location,J);break;case 3:s.vertexAttrib3fv(O.location,J);break;case 4:s.vertexAttrib4fv(O.location,J);break;default:s.vertexAttrib1fv(O.location,J)}}}}M()}function w(){S();for(let I in n){let N=n[I];for(let D in N){let P=N[D];for(let L in P){let k=P[L];for(let V in k)h(k[V].object),delete k[V];delete P[L]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let N=n[I.id];for(let D in N){let P=N[D];for(let L in P){let k=P[L];for(let V in k)h(k[V].object),delete k[V];delete P[L]}}delete n[I.id]}function A(I){for(let N in n){let D=n[N];for(let P in D){let L=D[P];if(L[I.id]===void 0)continue;let k=L[I.id];for(let V in k)h(k[V].object),delete k[V];delete L[I.id]}}}function x(I){for(let N in n){let D=n[N],P=I.isInstancedMesh===!0?I.id:0,L=D[P];if(L!==void 0){for(let k in L){let V=L[k];for(let Z in V)h(V[Z].object),delete V[Z];delete L[k]}delete D[P],Object.keys(D).length===0&&delete n[N]}}}function S(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:S,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Ug(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function kg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==Xe&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==sn&&A!==gn&&!x&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Fg(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Tn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,T=M*4,v=p.clippingState||null;l.value=v,v=h(g,u,T,f);for(let w=0;w!==T;++w)v[w]=e[w];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=f;T!==_;++T,v+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Ws=4,Og=6,zg=20,Bg=256,zr=new Ai,dd=new bt,Zc=null,$c=0,Jc=0,Kc=!1,Hg=new U,Qi=new U,Ko=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=Hg}=r;Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Zc,$c,Jc),this._renderer.xr.enabled=Kc,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Ki?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zc=this._renderer.getRenderTarget(),$c=this._renderer.getActiveCubeFace(),Jc=this._renderer.getActiveMipmapLevel(),Kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Cn,format:Xe,colorSpace:lr,depthBuffer:!1},i=fd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fd(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Vg(r)),this._blurMaterial=Wg(r,t,e),this._ggxMaterial=Gg(r,t,e)}return i}_compileMaterial(t){let e=new Jt(new oe,t);this._renderer.compile(e,zr)}_sceneToCubeUV(t,e,n,i,r){let l=new en(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(dd),d.toneMapping=An,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Jt(new Si,new Ee({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(dd),p=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let w=this._cubeSize;Gs(i,v*w,T>2?w:0,w,w),d.setRenderTarget(i),p&&d.render(_,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ri||t.mapping===Ki;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=md()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pd());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,zr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Ws?n-g+Ws:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Gs(r,m,p,3*_,2*_),i.setRenderTarget(r),i.render(o,zr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Gs(t,m,p,3*_,2*_),i.setRenderTarget(t),i.render(o,zr)}_blur(t,e,n,i){let r=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,i,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-Ws?i-this._lodMax+Ws:0),u=4*(this._cubeSize-h);Gs(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,zr)}};function Vg(s){let t=[],e=[],n=s,i=s-Ws+1+Og;for(let r=0;r<i;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,T=p>2?0:-1,v=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];g.set(v,f*u*p);for(let w=0;w<u;w++){let b=h[w*2]*2-1,A=h[w*2+1]*2-1;p===0?Qi.set(1,A,b):p===1?Qi.set(-b,1,-A):p===2?Qi.set(-b,A,1):p===3?Qi.set(-1,A,-b):p===4?Qi.set(-b,-1,A):Qi.set(b,A,-1),Qi.toArray(_,(p*u+w)*f)}}let m=new oe;m.setAttribute("position",new he(g,f)),m.setAttribute("outputDirection",new he(_,f)),e.push(new Jt(m,null)),n>Ws&&n--}return{lodMeshes:e,sizeLods:t}}function fd(s,t,e){let n=new nn(s,t,e);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gg(s,t,e){return new je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Bg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Wg(s,t,e){return new je({name:"SphericalGaussianBlur",defines:{SAMPLES:zg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:tl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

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

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function pd(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function md(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var jo=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Si(5,5,5),r=new je({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Vn});r.uniforms.tEquirect.value=e;let a=new Jt(i,r),o=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Pe),new eo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};function Xg(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===so||f===ro)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new jo(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===so||f===ro,_=f===Ri||f===Ki;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ko(s)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Ko(s)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===so?u.mapping=Ri:f===ro&&(u.mapping=Ki),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function qg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Gi("WebGLRenderer: "+n+" extension not supported."),i}}}function Yg(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let T=0,v=M.length;T<v;T+=3){let w=M[T+0],b=M[T+1],A=M[T+2];u.push(w,b,b,A,A,w)}}else{let M=g.array;_=g.version;for(let T=0,v=M.length/3-1;T<v;T+=3){let w=T+0,b=T+1,A=T+2;u.push(w,b,b,A,A,w)}}let m=new(g.count>=65535?pr:fr)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Zg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $g(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Jg(s,t,e){let n=new WeakMap,i=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*d),A=new ur(b,v,w,d);A.type=gn,A.needsUpdate=!0;let x=T*4;for(let R=0;R<d;R++){let I=m[R],N=p[R],D=M[R],P=v*w*4*R;for(let L=0;L<I.count;L++){let k=L*x;f===!0&&(i.fromBufferAttribute(I,L),b[P+k+0]=i.x,b[P+k+1]=i.y,b[P+k+2]=i.z,b[P+k+3]=0),g===!0&&(i.fromBufferAttribute(N,L),b[P+k+4]=i.x,b[P+k+5]=i.y,b[P+k+6]=i.z,b[P+k+7]=0),_===!0&&(i.fromBufferAttribute(D,L),b[P+k+8]=i.x,b[P+k+9]=i.y,b[P+k+10]=i.z,b[P+k+11]=D.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new kt(v,w)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Kg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jg={[bc]:"LINEAR_TONE_MAPPING",[Sc]:"REINHARD_TONE_MAPPING",[wc]:"CINEON_TONE_MAPPING",[Tc]:"ACES_FILMIC_TONE_MAPPING",[Ac]:"AGX_TONE_MAPPING",[Rc]:"NEUTRAL_TONE_MAPPING",[Ec]:"CUSTOM_TONE_MAPPING"};function Qg(s,t,e,n,i,r){let a=new nn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new oe;c.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new Ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Jt(c,h),u=new Ai(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],T=!1;this.setSize=function(v,w){a.setSize(v,w),o!==null&&o.setSize(v,w),l!==null&&l.setSize(v,w);for(let b=0;b<M.length;b++){let A=M[b];A.setSize&&A.setSize(v,w)}},this.setEffects=function(v){M=v,T=M.length>0&&M[0].isRenderPass===!0;let w=a.width,b=a.height;M.length>0&&o===null&&(o=new nn(w,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(w,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let x=M[A];x.setSize&&x.setSize(w,b)}},this.begin=function(v,w){if(_||v.toneMapping===An&&M.length===0)return!1;if(p=w,w!==null){let b=w.width,A=w.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return T===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=An,!0},this.hasRenderPass=function(){return T},this.end=function(v,w){v.toneMapping=m,_=!0;let b=a,A=o;for(let x=0;x<M.length;x++){let S=M[x];S.enabled!==!1&&(S.render(v,A,b,w),S.needsSwap!==!1&&(b=A,A=A===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},Zt.getTransfer(f)===se&&(h.defines.SRGB_TRANSFER="");let x=jg[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(p),v.render(d,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Ud=new Je,th=new bi(1,1),kd=new ur,Fd=new za,Od=new xr,gd=[],xd=[],_d=new Float32Array(16),yd=new Float32Array(9),vd=new Float32Array(4);function qs(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=gd[i];if(r===void 0&&(r=new Float32Array(i),gd[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function el(s,t){let e=xd[t];e===void 0&&(e=new Int32Array(t),xd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function tx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function nx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function ix(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function sx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;vd.set(n),s.uniformMatrix2fv(this.addr,!1,vd),Ne(e,n)}}function rx(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;yd.set(n),s.uniformMatrix3fv(this.addr,!1,yd),Ne(e,n)}}function ax(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;_d.set(n),s.uniformMatrix4fv(this.addr,!1,_d),Ne(e,n)}}function ox(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function cx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function ux(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function fx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function px(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function mx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=e.isReversedDepthBuffer()?Yo:qo,r=th):r=Ud,e.setTexture2D(t||r,i)}function gx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Fd,i)}function xx(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function _x(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||kd,i)}function yx(s){switch(s){case 5126:return tx;case 35664:return ex;case 35665:return nx;case 35666:return ix;case 35674:return sx;case 35675:return rx;case 35676:return ax;case 5124:case 35670:return ox;case 35667:case 35671:return lx;case 35668:case 35672:return cx;case 35669:case 35673:return hx;case 5125:return ux;case 36294:return dx;case 36295:return fx;case 36296:return px;case 35678:case 36198:case 36298:case 36306:case 35682:return mx;case 35679:case 36299:case 36307:return gx;case 35680:case 36300:case 36308:case 36293:return xx;case 36289:case 36303:case 36311:case 36292:return _x}}function vx(s,t){s.uniform1fv(this.addr,t)}function Mx(s,t){let e=qs(t,this.size,2);s.uniform2fv(this.addr,e)}function bx(s,t){let e=qs(t,this.size,3);s.uniform3fv(this.addr,e)}function Sx(s,t){let e=qs(t,this.size,4);s.uniform4fv(this.addr,e)}function wx(s,t){let e=qs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Tx(s,t){let e=qs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ex(s,t){let e=qs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Ax(s,t){s.uniform1iv(this.addr,t)}function Rx(s,t){s.uniform2iv(this.addr,t)}function Cx(s,t){s.uniform3iv(this.addr,t)}function Ix(s,t){s.uniform4iv(this.addr,t)}function Px(s,t){s.uniform1uiv(this.addr,t)}function Lx(s,t){s.uniform2uiv(this.addr,t)}function Dx(s,t){s.uniform3uiv(this.addr,t)}function Nx(s,t){s.uniform4uiv(this.addr,t)}function Ux(s,t,e){let n=this.cache,i=t.length,r=el(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=th:a=Ud;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function kx(s,t,e){let n=this.cache,i=t.length,r=el(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Fd,r[a])}function Fx(s,t,e){let n=this.cache,i=t.length,r=el(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Od,r[a])}function Ox(s,t,e){let n=this.cache,i=t.length,r=el(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||kd,r[a])}function zx(s){switch(s){case 5126:return vx;case 35664:return Mx;case 35665:return bx;case 35666:return Sx;case 35674:return wx;case 35675:return Tx;case 35676:return Ex;case 5124:case 35670:return Ax;case 35667:case 35671:return Rx;case 35668:case 35672:return Cx;case 35669:case 35673:return Ix;case 5125:return Px;case 36294:return Lx;case 36295:return Dx;case 36296:return Nx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}var eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=yx(e.type)}},nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zx(e.type)}},ih=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},jc=/(\w+)(\])?(\[|\.)?/g;function Md(s,t){s.seq.push(t),s.map[t.id]=t}function Bx(s,t,e){let n=s.name,i=n.length;for(jc.lastIndex=0;;){let r=jc.exec(n),a=jc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Md(e,c===void 0?new eh(o,s,t):new nh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new ih(o),Md(e,d)),e=d}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Bx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function bd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Hx=37297,Vx=0;function Gx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sd=new Nt;function Wx(s){Zt._getMatrix(Sd,Zt.workingColorSpace,s);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case cr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Gx(s.getShaderSource(t),o)}else return r}function Xx(s,t){let e=Wx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var qx={[bc]:"Linear",[Sc]:"Reinhard",[wc]:"Cineon",[Tc]:"ACESFilmic",[Ac]:"AgX",[Rc]:"Neutral",[Ec]:"Custom"};function Yx(s,t){let e=qx[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jo=new U;function Zx(){Zt.getLuminanceCoefficients(Jo);let s=Jo.x.toFixed(4),t=Jo.y.toFixed(4),e=Jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function Jx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Kx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Hr(s){return s!==""}function Td(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ed(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jx=/^[ \t]*#include +<([\w\d./]+)>/gm;function sh(s){return s.replace(jx,t_)}var Qx=new Map;function t_(s,t){let e=Bt[t];if(e===void 0){let n=Qx.get(t);if(n!==void 0)e=Bt[n],Lt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return sh(e)}var e_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(s){return s.replace(e_,n_)}function n_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Rd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var i_={[$i]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function s_(s){return i_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var r_={[Ri]:"ENVMAP_TYPE_CUBE",[Ki]:"ENVMAP_TYPE_CUBE",[Pr]:"ENVMAP_TYPE_CUBE_UV"};function a_(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":r_[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var o_={[Ki]:"ENVMAP_MODE_REFRACTION"};function l_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":o_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var c_={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[Xu]:"ENVMAP_BLENDING_MIX",[qu]:"ENVMAP_BLENDING_ADD"};function h_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":c_[s.combine]||"ENVMAP_BLENDING_NONE"}function u_(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function d_(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=s_(e),c=a_(e),h=l_(e),d=h_(e),u=u_(e),f=$x(e),g=Jx(r),_=i.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(m=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[Rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==An?"#define TONE_MAPPING":"",e.toneMapping!==An?Bt.tonemapping_pars_fragment:"",e.toneMapping!==An?Yx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,Xx("linearToOutputTexel",e.outputColorSpace),Zx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hr).join(`
`)),a=sh(a),a=Td(a,e),a=Ed(a,e),o=sh(o),o=Td(o,e),o=Ed(o,e),a=Ad(a),o=Ad(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===kc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+a,v=M+p+o,w=bd(i,i.VERTEX_SHADER,T),b=bd(i,i.FRAGMENT_SHADER,v);i.attachShader(_,w),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(I){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(_)||"",D=i.getShaderInfoLog(w)||"",P=i.getShaderInfoLog(b)||"",L=N.trim(),k=D.trim(),V=P.trim(),Z=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,w,b);else{let X=wd(i,w,"vertex"),J=wd(i,b,"fragment");Dt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+X+`
`+J)}else L!==""?Lt("WebGLProgram: Program Info Log:",L):(k===""||V==="")&&(O=!1);O&&(I.diagnostics={runnable:Z,programLog:L,vertexShader:{log:k,prefix:m},fragmentShader:{log:V,prefix:p}})}i.deleteShader(w),i.deleteShader(b),x=new Xs(i,_),S=Kx(i,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(_,Hx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=b,this}var f_=0,rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ah(t),e.set(t,n)),n}},ah=class{constructor(t){this.id=f_++,this.code=t,this.usedTimes=0}};function p_(s){return s===Pi||s===Fr||s===Or}function m_(s,t,e,n,i,r){let a=new Ps,o=new rh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,S,R,I,N,D){let P=I.fog,L=N.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Z=t.get(x.envMap||k,V),O=Z&&Z.mapping===Pr?Z.image.height:null,X=f[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Lt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let J=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=J!==void 0?J.length:0,mt=0;L.morphAttributes.position!==void 0&&(mt=1),L.morphAttributes.normal!==void 0&&(mt=2),L.morphAttributes.color!==void 0&&(mt=3);let Ht,Vt,Kt,K;if(X){let de=Wn[X];Ht=de.vertexShader,Vt=de.fragmentShader}else{Ht=x.vertexShader,Vt=x.fragmentShader;let de=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,de,ne),Kt=de.id,K=ne.id}let et=s.getRenderTarget(),Mt=s.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,yt=N.isBatchedMesh===!0,Gt=!!x.map,Ie=!!x.matcap,Xt=!!Z,ee=!!x.aoMap,ue=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ue=!!x.displacementMap,tn=!!x.emissiveMap,_e=!!x.metalnessMap,be=!!x.roughnessMap,B=x.anisotropy>0,Be=x.clearcoat>0,re=x.dispersion>0,C=x.retroreflectivity>0,y=x.iridescence>0,H=x.sheen>0,q=x.transmission>0,$=B&&!!x.anisotropyMap,st=Be&&!!x.clearcoatMap,ot=Be&&!!x.clearcoatNormalMap,j=Be&&!!x.clearcoatRoughnessMap,tt=y&&!!x.iridescenceMap,lt=y&&!!x.iridescenceThicknessMap,At=H&&!!x.sheenColorMap,dt=H&&!!x.sheenRoughnessMap,ct=!!x.specularMap,Rt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,Ft=q&&!!x.transmissionMap,z=q&&!!x.thicknessMap,ht=!!x.gradientMap,Q=!!x.alphaMap,ut=x.alphaTest>0,xt=!!x.alphaHash,nt=!!x.extensions,Ct=An;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ct=s.toneMapping);let Tt={shaderID:X,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:Vt,defines:x.defines,customVertexShaderID:Kt,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:yt,batchingColor:yt&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:Ie,envMap:Xt,envMapMode:Xt&&Z.mapping,envMapCubeUVHeight:O,aoMap:ee,lightMap:ue,bumpMap:Yt,normalMap:ge,displacementMap:Ue,emissiveMap:tn,normalMapObjectSpace:ge&&x.normalMapType===$u,normalMapTangentSpace:ge&&x.normalMapType===Xo,packedNormalMap:ge&&x.normalMapType===Xo&&p_(x.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:B,anisotropyMap:$,clearcoat:Be,clearcoatMap:st,clearcoatNormalMap:ot,clearcoatRoughnessMap:j,dispersion:re,retroreflection:C,iridescence:y,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:H,sheenColorMap:At,sheenRoughnessMap:dt,specularMap:ct,specularColorMap:Rt,specularIntensityMap:Pt,transmission:q,transmissionMap:Ft,thicknessMap:z,gradientMap:ht,opaque:x.transparent===!1&&x.blending===zs&&x.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:xt,combine:x.combine,mapUv:Gt&&g(x.map.channel),aoMapUv:ee&&g(x.aoMap.channel),lightMapUv:ue&&g(x.lightMap.channel),bumpMapUv:Yt&&g(x.bumpMap.channel),normalMapUv:ge&&g(x.normalMap.channel),displacementMapUv:Ue&&g(x.displacementMap.channel),emissiveMapUv:tn&&g(x.emissiveMap.channel),metalnessMapUv:_e&&g(x.metalnessMap.channel),roughnessMapUv:be&&g(x.roughnessMap.channel),anisotropyMapUv:$&&g(x.anisotropyMap.channel),clearcoatMapUv:st&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:dt&&g(x.sheenRoughnessMap.channel),specularMapUv:ct&&g(x.specularMap.channel),specularColorMapUv:Rt&&g(x.specularColorMap.channel),specularIntensityMapUv:Pt&&g(x.specularIntensityMap.channel),transmissionMapUv:Ft&&g(x.transmissionMap.channel),thicknessMapUv:z&&g(x.thicknessMap.channel),alphaMapUv:Q&&g(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||B),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Gt||Q),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:mt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:tn&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===Le,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),M(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapCubeUVHeight),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.morphAttributeCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function M(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function T(x){let S=f[x.type],R;if(S){let I=Wn[S];R=cd.clone(I.uniforms)}else R=x.uniforms;return R}function v(x,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new d_(s,S,x,i),c.push(R),h.set(S,R)),R}function w(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:T,acquireProgram:v,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:A}}function g_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function x_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Cd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Id(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},s[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let T=o(u,f,g,_,m,p);g.transmission>0?n.push(T):g.transparent===!0?i.push(T):e.push(T)}function c(u,f,g,_,m,p){let M=o(u,f,g,_,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||x_),n.length>1&&n.sort(f||Cd),i.length>1&&i.sort(f||Cd)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function __(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Id,s.set(n,[a])):i>=r.length?(a=new Id,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function y_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new bt};break;case"SpotLight":e={position:new U,direction:new U,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function v_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var M_=0;function b_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function S_(s){let t=new y_,e=v_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new Ot,a=new Ot;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,T=0,v=0,w=0,b=0,A=0,x=0,S=0,R=0;c.sort(b_);for(let N=0,D=c.length;N<D;N++){let P=c[N],L=P.color,k=P.intensity,V=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Pi?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*k,d+=L.g*k,u+=L.b*k;else if(P.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(P.sh.coefficients[O],k);R++}else if(P.isSunLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=Z;let rt=X.getViewportCount();for(let mt=0;mt<rt;mt++)n.sunShadowMatrix[_+mt]=X.getMatrix(mt),n.sunShadowCascade[_+mt]=X._cascadeData[mt];_+=rt,g++}n.sun[f]=O,f++}else if(P.isDirectionalLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=P.shadow.matrix,w++}n.directional[m]=O,m++}else if(P.isSpotLight){let O=t.get(P);O.position.setFromMatrixPosition(P.matrixWorld),O.color.copy(L).multiplyScalar(k),O.distance=V,O.coneCos=Math.cos(P.angle),O.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),O.decay=P.decay,n.spot[M]=O;let X=P.shadow;if(P.map&&(n.spotLightMap[x]=P.map,x++,X.updateMatrices(P),P.castShadow&&S++),n.spotLightMatrix[M]=X.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=Z,A++}M++}else if(P.isRectAreaLight){let O=t.get(P);O.color.copy(L).multiplyScalar(k),O.halfWidth.set(P.width*.5,0,0),O.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=O,T++}else if(P.isPointLight){let O=t.get(P);if(O.color.copy(P.color).multiplyScalar(P.intensity),O.distance=P.distance,O.decay=P.decay,P.castShadow){let X=P.shadow,J=e.get(P);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=Z,n.pointShadowMatrix[p]=P.shadow.matrix,b++}n.point[p]=O,p++}else if(P.isHemisphereLight){let O=t.get(P);O.skyColor.copy(P.color).multiplyScalar(k),O.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[v]=O,v++}}T>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==T||I.hemiLength!==v||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==A||I.numSpotMaps!==x||I.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=T,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-S,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=M,I.rectAreaLength=T,I.hemiLength=v,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=A,I.numSpotMaps=x,I.numLightProbes=R,n.version=M_++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let v=c[M];if(v.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),u++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Pd(s){let t=new S_(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function l(u){i.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function w_(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Pd(s),t.set(i,[o])):r>=a.length?(o=new Pd(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var T_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,A_=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],R_=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Ld=new Ot,Br=new U,Qc=new U;function C_(s,t,e){let n=new Ns,i=new kt,r=new kt,a=new xe,o=new Va,l=new Ga,c={},h=e.maxTextureSize,d={[Hn]:Le,[Le]:Hn,[ye]:ye},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:T_,fragmentShader:E_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Jt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$i;let p=this.type;this.render=function(b,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Eu&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$i);let S=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Vn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=p!==this.type;D&&A.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=b.length;P<L;P++){let k=b[P],V=k.shadow;if(V===void 0){Lt("WebGLShadowMap:",k,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let Z=V.getFrameExtents();i.multiply(Z),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,V.mapSize.y=r.y));let O=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=O,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Os){if(k.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new nn(i.x,i.y,{format:Pi,type:Cn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),V.map.texture.name=k.name+".shadowMap",V.map.depthTexture=new bi(i.x,i.y,gn),V.map.depthTexture.name=k.name+".shadowMapDepth",V.map.depthTexture.format=Fn,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te}else k.isPointLight?(V.map=new jo(i.x),V.map.depthTexture=new Ba(i.x,Rn)):(V.map=new nn(i.x,i.y),V.map.depthTexture=new bi(i.x,i.y,Rn)),V.map.depthTexture.name=k.name+".shadowMap",V.map.depthTexture.format=Fn,this.type===$i?(V.map.depthTexture.compareFunction=O?Yo:qo,V.map.depthTexture.minFilter=Pe,V.map.depthTexture.magFilter=Pe):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Te,V.map.depthTexture.magFilter=Te);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==i.x||V.map.height!==i.y)&&V.map.setSize(i.x,i.y);let X=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();k.isPointLight!==!0&&V.updateMatrices(k,x);for(let J=0;J<X;J++){let rt=V.getCamera(J);if(k.isPointLight){let mt=V.camera,Ht=V.matrix,Vt=k.distance||mt.far;Vt!==mt.far&&(mt.far=Vt,mt.updateProjectionMatrix()),Br.setFromMatrixPosition(k.matrixWorld),mt.position.copy(Br),Qc.copy(mt.position),Qc.add(A_[J]),mt.up.copy(R_[J]),mt.lookAt(Qc),mt.updateMatrixWorld(),Ht.makeTranslation(-Br.x,-Br.y,-Br.z),Ld.multiplyMatrices(mt.projectionMatrix,mt.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Ld,mt.coordinateSystem,mt.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,J),s.clear();else{J===0&&(s.setRenderTarget(V.map),s.clear());let mt=V.getViewport(J);a.set(r.x*mt.x,r.y*mt.y,r.x*mt.z,r.y*mt.w),N.viewport(a)}n=V.getFrustum(J),v(A,x,rt,k,this.type)}V.isPointLightShadow!==!0&&this.type===Os&&M(V,x),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,R,I)};function M(b,A){let x=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(i.x,i.y,{format:Pi,type:Cn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,x,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,x,f,_,null)}function T(b,A,x,S){let R=null,I=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)R=I;else if(R=x.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=R.uuid,D=A.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let L=P[D];L===void 0&&(L=R.clone(),P[D]=L,A.addEventListener("dispose",w)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,S===Os?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=x}return R}function v(b,A,x,S,R){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Os)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let D=t.update(b),P=b.material;if(Array.isArray(P)){let L=D.groups;for(let k=0,V=L.length;k<V;k++){let Z=L[k],O=P[Z.materialIndex];if(O&&O.visible){let X=T(b,O,S,R);b.onBeforeShadow(s,b,A,x,D,X,Z),s.renderBufferDirect(x,null,D,X,b,Z),b.onAfterShadow(s,b,A,x,D,X,Z)}}}else if(P.visible){let L=T(b,P,S,R);b.onBeforeShadow(s,b,A,x,D,L,null),s.renderBufferDirect(x,null,D,L,b,null),b.onAfterShadow(s,b,A,x,D,L,null)}}let N=b.children;for(let D=0,P=N.length;D<P;D++)v(N[D],A,x,S,R)}function w(b){b.target.removeEventListener("dispose",w);for(let x in c){let S=c[x],R=b.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function I_(s,t){function e(){let z=!1,ht=new xe,Q=null,ut=new xe(0,0,0,0);return{setMask:function(xt){Q!==xt&&!z&&(s.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){z=xt},setClear:function(xt,nt,Ct,Tt,de){de===!0&&(xt*=Tt,nt*=Tt,Ct*=Tt),ht.set(xt,nt,Ct,Tt),ut.equals(ht)===!1&&(s.clearColor(xt,nt,Ct,Tt),ut.copy(ht))},reset:function(){z=!1,Q=null,ut.set(-1,0,0,0)}}}function n(){let z=!1,ht=!1,Q=null,ut=null,xt=null;return{setReversed:function(nt){if(ht!==nt){let Ct=t.get("EXT_clip_control");nt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ht=nt;let Tt=xt;xt=null,this.setClear(Tt)}},getReversed:function(){return ht},setTest:function(nt){nt?et(s.DEPTH_TEST):Mt(s.DEPTH_TEST)},setMask:function(nt){Q!==nt&&!z&&(s.depthMask(nt),Q=nt)},setFunc:function(nt){if(ht&&(nt=od[nt]),ut!==nt){switch(nt){case Ra:s.depthFunc(s.NEVER);break;case Ca:s.depthFunc(s.ALWAYS);break;case Ia:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case La:s.depthFunc(s.GEQUAL);break;case Da:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=nt}},setLocked:function(nt){z=nt},setClear:function(nt){xt!==nt&&(xt=nt,ht&&(nt=1-nt),s.clearDepth(nt))},reset:function(){z=!1,Q=null,ut=null,xt=null,ht=!1}}}function i(){let z=!1,ht=null,Q=null,ut=null,xt=null,nt=null,Ct=null,Tt=null,de=null;return{setTest:function(ne){z||(ne?et(s.STENCIL_TEST):Mt(s.STENCIL_TEST))},setMask:function(ne){ht!==ne&&!z&&(s.stencilMask(ne),ht=ne)},setFunc:function(ne,Mn,Dn){(Q!==ne||ut!==Mn||xt!==Dn)&&(s.stencilFunc(ne,Mn,Dn),Q=ne,ut=Mn,xt=Dn)},setOp:function(ne,Mn,Dn){(nt!==ne||Ct!==Mn||Tt!==Dn)&&(s.stencilOp(ne,Mn,Dn),nt=ne,Ct=Mn,Tt=Dn)},setLocked:function(ne){z=ne},setClear:function(ne){de!==ne&&(s.clearStencil(ne),de=ne)},reset:function(){z=!1,ht=null,Q=null,ut=null,xt=null,nt=null,Ct=null,Tt=null,de=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,T=null,v=null,w=null,b=null,A=null,x=new bt(0,0,0),S=0,R=!1,I=null,N=null,D=null,P=null,L=null,k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(O)[1]),V=Z>=1):O.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),V=Z>=2);let X=null,J={},rt=s.getParameter(s.SCISSOR_BOX),mt=s.getParameter(s.VIEWPORT),Ht=new xe().fromArray(rt),Vt=new xe().fromArray(mt);function Kt(z,ht,Q,ut){let xt=new Uint8Array(4),nt=s.createTexture();s.bindTexture(z,nt),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<Q;Ct++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(ht+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return nt}let K={};K[s.TEXTURE_2D]=Kt(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(Es),Yt(!1),ge(mc),et(s.CULL_FACE),ee(Vn);function et(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Mt(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Ut(z,ht){return u[z]!==ht?(s.bindFramebuffer(z,ht),u[z]=ht,z===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ht),z===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function yt(z,ht){let Q=g,ut=!1;if(z){Q=f.get(ht),Q===void 0&&(Q=[],f.set(ht,Q));let xt=z.textures;if(Q.length!==xt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,Ct=xt.length;nt<Ct;nt++)Q[nt]=s.COLOR_ATTACHMENT0+nt;Q.length=xt.length,ut=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,ut=!0);ut&&s.drawBuffers(Q)}function Gt(z){return _!==z?(s.useProgram(z),_=z,!0):!1}let Ie={[Ji]:s.FUNC_ADD,[Ru]:s.FUNC_SUBTRACT,[Cu]:s.FUNC_REVERSE_SUBTRACT};Ie[Iu]=s.MIN,Ie[Pu]=s.MAX;let Xt={[Lu]:s.ZERO,[Du]:s.ONE,[Nu]:s.SRC_COLOR,[yc]:s.SRC_ALPHA,[Bu]:s.SRC_ALPHA_SATURATE,[Ou]:s.DST_COLOR,[ku]:s.DST_ALPHA,[Uu]:s.ONE_MINUS_SRC_COLOR,[vc]:s.ONE_MINUS_SRC_ALPHA,[zu]:s.ONE_MINUS_DST_COLOR,[Fu]:s.ONE_MINUS_DST_ALPHA,[Hu]:s.CONSTANT_COLOR,[Vu]:s.ONE_MINUS_CONSTANT_COLOR,[Gu]:s.CONSTANT_ALPHA,[Wu]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(z,ht,Q,ut,xt,nt,Ct,Tt,de,ne){if(z===Vn){m===!0&&(Mt(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),z!==Au){if(z!==p||ne!==R){if((M!==Ji||w!==Ji)&&(s.blendEquation(s.FUNC_ADD),M=Ji,w=Ji),ne)switch(z){case zs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFunc(s.ONE,s.ONE);break;case xc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _c:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",z);break}else switch(z){case zs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case xc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case _c:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",z);break}T=null,v=null,b=null,A=null,x.set(0,0,0),S=0,p=z,R=ne}return}xt=xt||ht,nt=nt||Q,Ct=Ct||ut,(ht!==M||xt!==w)&&(s.blendEquationSeparate(Ie[ht],Ie[xt]),M=ht,w=xt),(Q!==T||ut!==v||nt!==b||Ct!==A)&&(s.blendFuncSeparate(Xt[Q],Xt[ut],Xt[nt],Xt[Ct]),T=Q,v=ut,b=nt,A=Ct),(Tt.equals(x)===!1||de!==S)&&(s.blendColor(Tt.r,Tt.g,Tt.b,de),x.copy(Tt),S=de),p=z,R=!1}function ue(z,ht){z.side===ye?Mt(s.CULL_FACE):et(s.CULL_FACE);let Q=z.side===Le;ht&&(Q=!Q),Yt(Q),z.blending===zs&&z.transparent===!1?ee(Vn):ee(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let ut=z.stencilWrite;o.setTest(ut),ut&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),tn(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):Mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(z){I!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),I=z)}function ge(z){z!==wu?(et(s.CULL_FACE),z!==N&&(z===mc?s.cullFace(s.BACK):z===Tu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Mt(s.CULL_FACE),N=z}function Ue(z){z!==D&&(V&&s.lineWidth(z),D=z)}function tn(z,ht,Q){z?(et(s.POLYGON_OFFSET_FILL),(P!==ht||L!==Q)&&(P=ht,L=Q,a.getReversed()&&(ht=-ht),s.polygonOffset(ht,Q))):Mt(s.POLYGON_OFFSET_FILL)}function _e(z){z?et(s.SCISSOR_TEST):Mt(s.SCISSOR_TEST)}function be(z){z===void 0&&(z=s.TEXTURE0+k-1),X!==z&&(s.activeTexture(z),X=z)}function B(z,ht,Q){Q===void 0&&(X===null?Q=s.TEXTURE0+k-1:Q=X);let ut=J[Q];ut===void 0&&(ut={type:void 0,texture:void 0},J[Q]=ut),(ut.type!==z||ut.texture!==ht)&&(X!==Q&&(s.activeTexture(Q),X=Q),s.bindTexture(z,ht||K[z]),ut.type=z,ut.texture=ht)}function Be(){let z=J[X];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(z){Dt("WebGLState:",z)}}function C(){try{s.compressedTexImage3D(...arguments)}catch(z){Dt("WebGLState:",z)}}function y(){try{s.texSubImage2D(...arguments)}catch(z){Dt("WebGLState:",z)}}function H(){try{s.texSubImage3D(...arguments)}catch(z){Dt("WebGLState:",z)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(z){Dt("WebGLState:",z)}}function $(){try{s.compressedTexSubImage3D(...arguments)}catch(z){Dt("WebGLState:",z)}}function st(){try{s.texStorage2D(...arguments)}catch(z){Dt("WebGLState:",z)}}function ot(){try{s.texStorage3D(...arguments)}catch(z){Dt("WebGLState:",z)}}function j(){try{s.texImage2D(...arguments)}catch(z){Dt("WebGLState:",z)}}function tt(){try{s.texImage3D(...arguments)}catch(z){Dt("WebGLState:",z)}}function lt(z){return d[z]!==void 0?d[z]:s.getParameter(z)}function At(z,ht){d[z]!==ht&&(s.pixelStorei(z,ht),d[z]=ht)}function dt(z){Ht.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),Ht.copy(z))}function ct(z){Vt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),Vt.copy(z))}function Rt(z,ht){let Q=c.get(ht);Q===void 0&&(Q=new WeakMap,c.set(ht,Q));let ut=Q.get(z);ut===void 0&&(ut=s.getUniformBlockIndex(ht,z.name),Q.set(z,ut))}function Pt(z,ht){let ut=c.get(ht).get(z);l.get(ht)!==ut&&(s.uniformBlockBinding(ht,ut,z.__bindingPointIndex),l.set(ht,ut))}function Ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,J={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,T=null,v=null,w=null,b=null,A=null,x=new bt(0,0,0),S=0,R=!1,I=null,N=null,D=null,P=null,L=null,Ht.set(0,0,s.canvas.width,s.canvas.height),Vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:Mt,bindFramebuffer:Ut,drawBuffers:yt,useProgram:Gt,setBlending:ee,setMaterial:ue,setFlipSided:Yt,setCullFace:ge,setLineWidth:Ue,setPolygonOffset:tn,setScissorTest:_e,activeTexture:be,bindTexture:B,unbindTexture:Be,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:j,texImage3D:tt,pixelStorei:At,getParameter:lt,updateUBOMapping:Rt,uniformBlockBinding:Pt,texStorage2D:st,texStorage3D:ot,texSubImage2D:y,texSubImage3D:H,compressedTexSubImage2D:q,compressedTexSubImage3D:$,scissor:dt,viewport:ct,reset:Ft}}function P_(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new kt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return g?new OffscreenCanvas(C,y):hr("canvas")}function m(C,y,H){let q=1,$=re(C);if(($.width>H||$.height>H)&&(q=H/Math.max($.width,$.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(q*$.width),ot=Math.floor(q*$.height);u===void 0&&(u=_(st,ot));let j=y?_(st,ot):u;return j.width=st,j.height=ot,j.getContext("2d").drawImage(C,0,0,st,ot),Lt("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+st+"x"+ot+")."),j}else return"data"in C&&Lt("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),C;return C}function p(C){return C.generateMipmaps}function M(C){s.generateMipmap(C)}function T(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(C,y,H,q,$,st=!1){if(C!==null){if(s[C]!==void 0)return s[C];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot;q&&(ot=t.get("EXT_texture_norm16"),ot||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=y;if(y===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8),H===s.UNSIGNED_SHORT&&ot&&(j=ot.R16_EXT),H===s.SHORT&&ot&&(j=ot.R16_SNORM_EXT)),y===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),y===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8),H===s.UNSIGNED_SHORT&&ot&&(j=ot.RG16_EXT),H===s.SHORT&&ot&&(j=ot.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),y===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),y===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),y===s.RGB&&(H===s.UNSIGNED_SHORT&&ot&&(j=ot.RGB16_EXT),H===s.SHORT&&ot&&(j=ot.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),y===s.RGBA){let tt=st?cr:Zt.getTransfer($);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=tt===se?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&ot&&(j=ot.RGBA16_EXT),H===s.SHORT&&ot&&(j=ot.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function w(C,y){let H;return C?y===null||y===Rn||y===Hs?H=s.DEPTH24_STENCIL8:y===gn?H=s.DEPTH32F_STENCIL8:y===Bs&&(H=s.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Rn||y===Hs?H=s.DEPTH_COMPONENT24:y===gn?H=s.DEPTH_COMPONENT32F:y===Bs&&(H=s.DEPTH_COMPONENT16),H}function b(C,y){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==Pe?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function A(C){let y=C.target;y.removeEventListener("dispose",A),S(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function x(C){let y=C.target;y.removeEventListener("dispose",x),I(y)}function S(C){let y=n.get(C);if(y.__webglInit===void 0)return;let H=C.source,q=f.get(H);if(q){let $=q[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&R(C),Object.keys(q).length===0&&f.delete(H)}n.remove(C)}function R(C){let y=n.get(C);s.deleteTexture(y.__webglTexture);let H=C.source,q=f.get(H);delete q[y.__cacheKey],a.memory.textures--}function I(C){let y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let $=0;$<y.__webglFramebuffer[q].length;$++)s.deleteFramebuffer(y.__webglFramebuffer[q][$]);else s.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)s.deleteFramebuffer(y.__webglFramebuffer[q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let H=C.textures;for(let q=0,$=H.length;q<$;q++){let st=n.get(H[q]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),a.memory.textures--),n.remove(H[q])}n.remove(C)}let N=0;function D(){N=0}function P(){return N}function L(C){N=C}function k(){let C=N;return C>=i.maxTextures&&Lt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),N+=1,C}function V(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function Z(C,y){let H=n.get(C);if(C.isVideoTexture&&B(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let q=C.image;if(q===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(H,C,y);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+y)}function O(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Mt(H,C,y);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+y)}function X(C,y){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Mt(H,C,y);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+y)}function J(C,y){let H=n.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&H.__version!==C.version){Ut(H,C,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+y)}let rt={[ar]:s.REPEAT,[kn]:s.CLAMP_TO_EDGE,[Ua]:s.MIRRORED_REPEAT},mt={[Te]:s.NEAREST,[Yu]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[Pe]:s.LINEAR,[ao]:s.LINEAR_MIPMAP_NEAREST,[Ci]:s.LINEAR_MIPMAP_LINEAR},Ht={[Ku]:s.NEVER,[nd]:s.ALWAYS,[ju]:s.LESS,[qo]:s.LEQUAL,[Qu]:s.EQUAL,[Yo]:s.GEQUAL,[td]:s.GREATER,[ed]:s.NOTEQUAL};function Vt(C,y){if(y.type===gn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Pe||y.magFilter===ao||y.magFilter===Lr||y.magFilter===Ci||y.minFilter===Pe||y.minFilter===ao||y.minFilter===Lr||y.minFilter===Ci)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,rt[y.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,rt[y.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,rt[y.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,mt[y.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,mt[y.minFilter]),y.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Te||y.minFilter!==Lr&&y.minFilter!==Ci||y.type===gn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(C,y){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",A));let q=y.source,$=f.get(q);$===void 0&&($={},f.set(q,$));let st=V(y);if(st!==C.__cacheKey){$[st]===void 0&&($[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),$[st].usedTimes++;let ot=$[C.__cacheKey];ot!==void 0&&($[C.__cacheKey].usedTimes--,ot.usedTimes===0&&R(y)),C.__cacheKey=st,C.__webglTexture=$[st].texture}return H}function K(C,y,H){return Math.floor(Math.floor(C/H)/y)}function et(C,y,H,q){let st=C.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,H,q,y.data);else{st.sort((At,dt)=>At.start-dt.start);let ot=0;for(let At=1;At<st.length;At++){let dt=st[ot],ct=st[At],Rt=dt.start+dt.count,Pt=K(ct.start,y.width,4),Ft=K(dt.start,y.width,4);ct.start<=Rt+1&&Pt===Ft&&K(ct.start+ct.count-1,y.width,4)===Pt?dt.count=Math.max(dt.count,ct.start+ct.count-dt.start):(++ot,st[ot]=ct)}st.length=ot+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),lt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let At=0,dt=st.length;At<dt;At++){let ct=st[At],Rt=Math.floor(ct.start/4),Pt=Math.ceil(ct.count/4),Ft=Rt%y.width,z=Math.floor(Rt/y.width),ht=Pt,Q=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,z),e.texSubImage2D(s.TEXTURE_2D,0,Ft,z,ht,Q,H,q,y.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,lt)}}function Mt(C,y,H){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);let $=Kt(C,y),st=y.source;e.bindTexture(q,C.__webglTexture,s.TEXTURE0+H);let ot=n.get(st);if(st.version!==ot.__version||$===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Q=Zt.getPrimaries(Zt.workingColorSpace),ut=y.colorSpace===oi?null:Zt.getPrimaries(y.colorSpace),xt=y.colorSpace===oi||Q===ut?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let tt=m(y.image,!1,i.maxTextureSize);tt=Be(y,tt);let lt=r.convert(y.format,y.colorSpace),At=r.convert(y.type),dt=v(y.internalFormat,lt,At,y.normalized,y.colorSpace,y.isVideoTexture);Vt(q,y);let ct,Rt=y.mipmaps,Pt=y.isVideoTexture!==!0,Ft=ot.__version===void 0||$===!0,z=st.dataReady,ht=b(y,tt);if(y.isDepthTexture)dt=w(y.format===Ii,y.type),Ft&&(Pt?e.texStorage2D(s.TEXTURE_2D,1,dt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,dt,tt.width,tt.height,0,lt,At,null));else if(y.isDataTexture)if(Rt.length>0){Pt&&Ft&&e.texStorage2D(s.TEXTURE_2D,ht,dt,Rt[0].width,Rt[0].height);for(let Q=0,ut=Rt.length;Q<ut;Q++)ct=Rt[Q],Pt?z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,At,ct.data):e.texImage2D(s.TEXTURE_2D,Q,dt,ct.width,ct.height,0,lt,At,ct.data);y.generateMipmaps=!1}else Pt?(Ft&&e.texStorage2D(s.TEXTURE_2D,ht,dt,tt.width,tt.height),z&&et(y,tt,lt,At)):e.texImage2D(s.TEXTURE_2D,0,dt,tt.width,tt.height,0,lt,At,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Pt&&Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,dt,Rt[0].width,Rt[0].height,tt.depth);for(let Q=0,ut=Rt.length;Q<ut;Q++)if(ct=Rt[Q],y.format!==Xe)if(lt!==null)if(Pt){if(z)if(y.layerUpdates.size>0){let xt=Vc(ct.width,ct.height,y.format,y.type);for(let nt of y.layerUpdates){let Ct=ct.data.subarray(nt*xt/ct.data.BYTES_PER_ELEMENT,(nt+1)*xt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,nt,ct.width,ct.height,1,lt,Ct)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,tt.depth,lt,ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,dt,ct.width,ct.height,tt.depth,0,ct.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?z&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ct.width,ct.height,tt.depth,lt,At,ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,dt,ct.width,ct.height,tt.depth,0,lt,At,ct.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Pt&&Ft&&e.texStorage2D(s.TEXTURE_2D,ht,dt,Rt[0].width,Rt[0].height);for(let Q=0,ut=Rt.length;Q<ut;Q++)ct=Rt[Q],y.format!==Xe?lt!==null?Pt?z&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,ct.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,dt,ct.width,ct.height,0,ct.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ct.width,ct.height,lt,At,ct.data):e.texImage2D(s.TEXTURE_2D,Q,dt,ct.width,ct.height,0,lt,At,ct.data)}else if(y.isDataArrayTexture)if(Pt){if(Ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,dt,tt.width,tt.height,tt.depth),z)if(y.layerUpdates.size>0){let Q=Vc(tt.width,tt.height,y.format,y.type);for(let ut of y.layerUpdates){let xt=tt.data.subarray(ut*Q/tt.data.BYTES_PER_ELEMENT,(ut+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ut,tt.width,tt.height,1,lt,At,xt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,dt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(y.isData3DTexture)Pt?(Ft&&e.texStorage3D(s.TEXTURE_3D,ht,dt,tt.width,tt.height,tt.depth),z&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,lt,At,tt.data)):e.texImage3D(s.TEXTURE_3D,0,dt,tt.width,tt.height,tt.depth,0,lt,At,tt.data);else if(y.isFramebufferTexture){if(Ft)if(Pt)e.texStorage2D(s.TEXTURE_2D,ht,dt,tt.width,tt.height);else{let Q=tt.width,ut=tt.height;for(let xt=0;xt<ht;xt++)e.texImage2D(s.TEXTURE_2D,xt,dt,Q,ut,0,lt,At,null),Q>>=1,ut>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let Q=s.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),d.add(y),Q.onpaint=ut=>{let xt=ut.changedElements;for(let nt of d)xt.includes(nt.image)&&(nt.needsUpdate=!0)},Q.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let xt=s.RGBA,nt=s.RGBA,Ct=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,xt,nt,Ct,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Pt&&Ft){let Q=re(Rt[0]);e.texStorage2D(s.TEXTURE_2D,ht,dt,Q.width,Q.height)}for(let Q=0,ut=Rt.length;Q<ut;Q++)ct=Rt[Q],Pt?z&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,lt,At,ct):e.texImage2D(s.TEXTURE_2D,Q,dt,lt,At,ct);y.generateMipmaps=!1}else if(Pt){if(Ft){let Q=re(tt);e.texStorage2D(s.TEXTURE_2D,ht,dt,Q.width,Q.height)}z&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,lt,At,tt)}else e.texImage2D(s.TEXTURE_2D,0,dt,lt,At,tt);p(y)&&M(q),ot.__version=st.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ut(C,y,H){if(y.image.length!==6)return;let q=Kt(C,y),$=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let st=n.get($);if($.version!==st.__version||q===!0){e.activeTexture(s.TEXTURE0+H);let ot=Zt.getPrimaries(Zt.workingColorSpace),j=y.colorSpace===oi?null:Zt.getPrimaries(y.colorSpace),tt=y.colorSpace===oi||ot===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let lt=y.isCompressedTexture||y.image[0].isCompressedTexture,At=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let nt=0;nt<6;nt++)!lt&&!At?dt[nt]=m(y.image[nt],!0,i.maxCubemapSize):dt[nt]=At?y.image[nt].image:y.image[nt],dt[nt]=Be(y,dt[nt]);let ct=dt[0],Rt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type),Ft=v(y.internalFormat,Rt,Pt,y.normalized,y.colorSpace),z=y.isVideoTexture!==!0,ht=st.__version===void 0||q===!0,Q=$.dataReady,ut=b(y,ct);Vt(s.TEXTURE_CUBE_MAP,y);let xt;if(lt){z&&ht&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ft,ct.width,ct.height);for(let nt=0;nt<6;nt++){xt=dt[nt].mipmaps;for(let Ct=0;Ct<xt.length;Ct++){let Tt=xt[Ct];y.format!==Xe?Rt!==null?z?Q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Ft,Tt.width,Tt.height,0,Tt.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,Tt.width,Tt.height,Rt,Pt,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Ft,Tt.width,Tt.height,0,Rt,Pt,Tt.data)}}}else{if(xt=y.mipmaps,z&&ht){xt.length>0&&ut++;let nt=re(dt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,Ft,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(At){z?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,dt[nt].width,dt[nt].height,Rt,Pt,dt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ft,dt[nt].width,dt[nt].height,0,Rt,Pt,dt[nt].data);for(let Ct=0;Ct<xt.length;Ct++){let de=xt[Ct].image[nt].image;z?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,de.width,de.height,Rt,Pt,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Ft,de.width,de.height,0,Rt,Pt,de.data)}}else{z?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Rt,Pt,dt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ft,Rt,Pt,dt[nt]);for(let Ct=0;Ct<xt.length;Ct++){let Tt=xt[Ct];z?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Rt,Pt,Tt.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Ft,Rt,Pt,Tt.image[nt])}}}p(y)&&M(s.TEXTURE_CUBE_MAP),st.__version=$.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function yt(C,y,H,q,$,st){let ot=r.convert(H.format,H.colorSpace),j=r.convert(H.type),tt=v(H.internalFormat,ot,j,H.normalized,H.colorSpace),lt=n.get(y),At=n.get(H);if(At.__renderTarget=y,!lt.__hasExternalTextures){let dt=Math.max(1,y.width>>st),ct=Math.max(1,y.height>>st);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?e.texImage3D($,st,tt,dt,ct,y.depth,0,ot,j,null):e.texImage2D($,st,tt,dt,ct,0,ot,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,$,At.__webglTexture,0,_e(y)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,$,At.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(C,y,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),y.depthBuffer){let q=y.depthTexture,$=q&&q.isDepthTexture?q.type:null,st=w(y.stencilBuffer,$),ot=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(y),st,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(y),st,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,st,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,C)}else{let q=y.textures;for(let $=0;$<q.length;$++){let st=q[$],ot=r.convert(st.format,st.colorSpace),j=r.convert(st.type),tt=v(st.internalFormat,ot,j,st.normalized,st.colorSpace);be(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(y),tt,y.width,y.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(y),tt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,tt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(C,y,H){let q=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(y.depthTexture);if($.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q){if($.__webglInit===void 0&&($.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),$.__webglTexture===void 0){$.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,y.depthTexture);let lt=r.convert(y.depthTexture.format),At=r.convert(y.depthTexture.type),dt;y.depthTexture.format===Fn?dt=s.DEPTH_COMPONENT24:y.depthTexture.format===Ii&&(dt=s.DEPTH24_STENCIL8);for(let ct=0;ct<6;ct++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,dt,y.width,y.height,0,lt,At,null)}}else Z(y.depthTexture,0);let st=$.__webglTexture,ot=_e(y),j=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,tt=y.depthTexture.format===Ii?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Fn)be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,st,0);else if(y.depthTexture.format===Ii)be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,st,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(C){let y=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",$)};q.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=q}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)Ie(y.__webglFramebuffer[q],C,q);else{let q=C.texture.mipmaps;q&&q.length>0?Ie(y.__webglFramebuffer[0],C,0):Ie(y.__webglFramebuffer,C,0)}else if(H){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),Gt(y.__webglDepthbuffer[q],C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,st)}}else{let q=C.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Gt(y.__webglDepthbuffer,C,!1);else{let $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(C,y,H){let q=n.get(C);y!==void 0&&yt(q.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Xt(C)}function ue(C){let y=C.texture,H=n.get(C),q=n.get(y);C.addEventListener("dispose",x);let $=C.textures,st=C.isWebGLCubeRenderTarget===!0,ot=$.length>1;if(ot||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,a.memory.textures++),st){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<y.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=s.createFramebuffer()}else H.__webglFramebuffer[j]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<y.mipmaps.length;j++)H.__webglFramebuffer[j]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ot)for(let j=0,tt=$.length;j<tt;j++){let lt=n.get($[j]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<$.length;j++){let tt=$[j];H.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let lt=r.convert(tt.format,tt.colorSpace),At=r.convert(tt.type),dt=v(tt.internalFormat,lt,At,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),ct=_e(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,dt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,H.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,y);for(let j=0;j<6;j++)if(y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)yt(H.__webglFramebuffer[j][tt],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else yt(H.__webglFramebuffer[j],C,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(y)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ot){for(let j=0,tt=$.length;j<tt;j++){let lt=$[j],At=n.get(lt),dt=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(dt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(dt,At.__webglTexture),Vt(dt,lt),yt(H.__webglFramebuffer,C,lt,s.COLOR_ATTACHMENT0+j,dt,0),p(lt)&&M(dt)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Vt(j,y),y.mipmaps&&y.mipmaps.length>0)for(let tt=0;tt<y.mipmaps.length;tt++)yt(H.__webglFramebuffer[tt],C,y,s.COLOR_ATTACHMENT0,j,tt);else yt(H.__webglFramebuffer,C,y,s.COLOR_ATTACHMENT0,j,0);p(y)&&M(j),e.unbindTexture()}C.depthBuffer&&Xt(C)}function Yt(C){let y=C.textures;for(let H=0,q=y.length;H<q;H++){let $=y[H];if(p($)){let st=T(C),ot=n.get($).__webglTexture;e.bindTexture(st,ot),M(st),e.unbindTexture()}}}let ge=[],Ue=[];function tn(C){if(C.samples>0){if(be(C)===!1){let y=C.textures,H=C.width,q=C.height,$=s.COLOR_BUFFER_BIT,st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=n.get(C),j=y.length>1;if(j)for(let lt=0;lt<y.length;lt++)e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ot.__webglMultisampledFramebuffer);let tt=C.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let lt=0;lt<y.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let At=n.get(y[lt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,At,0)}s.blitFramebuffer(0,0,H,q,0,0,H,q,$,s.NEAREST),l===!0&&(ge.length=0,Ue.length=0,ge.push(s.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ge.push(st),Ue.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let lt=0;lt<y.length;lt++){e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,ot.__webglColorRenderbuffer[lt]);let At=n.get(y[lt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ot.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,At,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ot.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function _e(C){return Math.min(i.maxSamples,C.samples)}function be(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Be(C,y){let H=C.colorSpace,q=C.format,$=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==lr&&H!==oi&&(Zt.getTransfer(H)===se?(q!==Xe||$!==sn)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),y}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.getTextureUnits=P,this.setTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=O,this.setTexture3D=X,this.setTextureCube=J,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function L_(s,t){function e(n,i=oi){let r,a=Zt.getTransfer(i);if(n===sn)return s.UNSIGNED_BYTE;if(n===lo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===co)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Lc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Dc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ic)return s.BYTE;if(n===Pc)return s.SHORT;if(n===Bs)return s.UNSIGNED_SHORT;if(n===oo)return s.INT;if(n===Rn)return s.UNSIGNED_INT;if(n===gn)return s.FLOAT;if(n===Cn)return s.HALF_FLOAT;if(n===Nc)return s.ALPHA;if(n===Uc)return s.RGB;if(n===Xe)return s.RGBA;if(n===Fn)return s.DEPTH_COMPONENT;if(n===Ii)return s.DEPTH_STENCIL;if(n===ho)return s.RED;if(n===uo)return s.RED_INTEGER;if(n===Pi)return s.RG;if(n===fo)return s.RG_INTEGER;if(n===po)return s.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===kr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===xo||n===_o)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_o)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yo||n===vo||n===Mo||n===bo||n===So||n===Fr||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yo||n===vo)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===bo)return r.COMPRESSED_R11_EAC;if(n===So)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===wo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===To||n===Eo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===ko||n===Fo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===To)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Io)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ko)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===Bo||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vo||n===Go||n===Or||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var D_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new _r(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new je({vertexShader:D_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lh=class extends On{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new oh,p={},M=e.getContextAttributes(),T=null,v=null,w=[],b=[],A=new kt,x=null,S=null,R=new en;R.viewport=new xe;let I=new en;I.viewport=new xe;let N=[R,I],D=new no,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=w[K];return et===void 0&&(et=new Ls,w[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=w[K];return et===void 0&&(et=new Ls,w[K]=et),et.getGripSpace()},this.getHand=function(K){let et=w[K];return et===void 0&&(et=new Ls,w[K]=et),et.getHandSpace()};function k(K){let et=b.indexOf(K.inputSource);if(et===-1)return;let Mt=w[et];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",V),i.removeEventListener("inputsourceschange",Z);for(let K=0;K<w.length;K++){let et=b[K];et!==null&&(b[K]=null,w[K].disconnect(et))}P=null,L=null,m.reset();for(let K in p)delete p[K];if(t.setRenderTarget(T),f=null,u=null,d=null,i=null,v=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),S!==null){let K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(T=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",V),i.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ut=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?Ii:Fn,Ut=M.stencil?Hs:Rn);let Gt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new nn(u.textureWidth,u.textureHeight,{format:Xe,type:sn,depthTexture:new bi(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Mt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new nn(f.framebufferWidth,f.framebufferHeight,{format:Xe,type:sn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let et=0;et<K.removed.length;et++){let Mt=K.removed[et],Ut=b.indexOf(Mt);Ut>=0&&(b[Ut]=null,w[Ut].disconnect(Mt))}for(let et=0;et<K.added.length;et++){let Mt=K.added[et],Ut=b.indexOf(Mt);if(Ut===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=b.length){b.push(Mt),Ut=Gt;break}else if(b[Gt]===null){b[Gt]=Mt,Ut=Gt;break}if(Ut===-1)break}let yt=w[Ut];yt&&yt.connect(Mt)}}let O=new U,X=new U;function J(K,et,Mt){O.setFromMatrixPosition(et.matrixWorld),X.setFromMatrixPosition(Mt.matrixWorld);let Ut=O.distanceTo(X),yt=et.projectionMatrix.elements,Gt=Mt.projectionMatrix.elements,Ie=yt[14]/(yt[10]-1),Xt=yt[14]/(yt[10]+1),ee=(yt[9]+1)/yt[5],ue=(yt[9]-1)/yt[5],Yt=(yt[8]-1)/yt[0],ge=(Gt[8]+1)/Gt[0],Ue=Ie*Yt,tn=Ie*ge,_e=Ut/(-Yt+ge),be=_e*-Yt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(be),K.translateZ(_e),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let B=Ie+_e,Be=Xt+_e,re=Ue-be,C=tn+(Ut-be),y=ee*Xt/Be*B,H=ue*Xt/Be*B;K.projectionMatrix.makePerspective(re,C,y,H,B,Be),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let et=K.near,Mt=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),D.near=I.near=R.near=et,D.far=I.far=R.far=Mt,(P!==D.near||L!==D.far)&&(i.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,L=D.far),D.layers.mask=K.layers.mask|6,R.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let Ut=K.parent,yt=D.cameras;rt(D,Ut);for(let Gt=0;Gt<yt.length;Gt++)rt(yt[Gt],Ut);yt.length===2?J(D,R,I):D.projectionMatrix.copy(R.projectionMatrix),S===null&&K.isPerspectiveCamera&&(S={camera:K,fov:K.fov,zoom:K.zoom}),mt(K,D,Ut)};function mt(K,et,Mt){Mt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Cs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let Ht=null;function Vt(K,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ut=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Ut=!0);for(let Xt=0;Xt<Mt.length;Xt++){let ee=Mt[Xt],ue=null;if(f!==null)ue=f.getViewport(ee);else{let ge=d.getViewSubImage(u,ee);ue=ge.viewport,Xt===0&&(t.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(v))}let Yt=N[Xt];Yt===void 0&&(Yt=new en,Yt.layers.enable(Xt),Yt.viewport=new xe,N[Xt]=Yt),Yt.matrix.fromArray(ee.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ee.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Xt===0&&(D.matrix.copy(Yt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ut===!0&&D.cameras.push(Yt)}let yt=i.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Xt=d.getDepthInformation(Mt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,i.renderState)}if(yt&&yt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Xt=0;Xt<Mt.length;Xt++){let ee=Mt[Xt].camera;if(ee){let ue=p[ee];ue||(ue=new _r,p[ee]=ue);let Yt=d.getCameraImage(ee);ue.sourceTexture=Yt}}}}for(let Mt=0;Mt<w.length;Mt++){let Ut=b[Mt],yt=w[Mt];Ut!==null&&yt!==void 0&&yt.update(Ut,et,c||a)}Ht&&Ht(K,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Kt=new Dd;Kt.setAnimationLoop(Vt),this.setAnimationLoop=function(K){Ht=K},this.dispose=function(){}}},U_=new Ot,zd=new Nt;zd.set(-1,0,0,0,1,0,0,0,1);function k_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,zc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,T,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,v=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(U_.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function F_(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,w){let b=w.program;n.uniformBlockBinding(v,b)}function c(v,w){let b=i[v.id];b===void 0&&(m(v),b=h(v),i[v.id]=b,v.addEventListener("dispose",M));let A=w.program;n.updateUBOMapping(v,A);let x=t.render.frame;r[v.id]!==x&&(u(v),r[v.id]=x)}function h(v){let w=d();v.__bindingPointIndex=w;let b=s.createBuffer(),A=v.__size,x=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let w=i[v.id],b=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let x=0,S=b.length;x<S;x++){let R=b[x];if(Array.isArray(R))for(let I=0,N=R.length;I<N;I++)f(R[I],x,I,A);else f(R,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,w,b,A){if(_(v,w,b,A)===!0){let x=v.__offset,S=v.value;if(Array.isArray(S)){let R=0;for(let I=0;I<S.length;I++){let N=S[I],D=p(N);g(N,v.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,v.__data)}}function g(v,w,b){typeof v=="number"||typeof v=="boolean"?w[0]=v:v.isMatrix3?(w[0]=v.elements[0],w[1]=v.elements[1],w[2]=v.elements[2],w[3]=0,w[4]=v.elements[3],w[5]=v.elements[4],w[6]=v.elements[5],w[7]=0,w[8]=v.elements[6],w[9]=v.elements[7],w[10]=v.elements[8],w[11]=0):ArrayBuffer.isView(v)?w.set(new v.constructor(v.buffer,v.byteOffset,w.length)):v.toArray(w,b)}function _(v,w,b,A){let x=v.value,S=w+"_"+b;if(A[S]===void 0)return typeof x=="number"||typeof x=="boolean"?A[S]=x:ArrayBuffer.isView(x)?A[S]=x.slice():A[S]=x.clone(),!0;{let R=A[S];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[S]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(v){let w=v.uniforms,b=0,A=16;for(let S=0,R=w.length;S<R;S++){let I=Array.isArray(w[S])?w[S]:[w[S]];for(let N=0,D=I.length;N<D;N++){let P=I[N],L=Array.isArray(P.value)?P.value:[P.value];for(let k=0,V=L.length;k<V;k++){let Z=L[k],O=p(Z),X=b%A,J=X%O.boundary,rt=X+J;b+=J,rt!==0&&A-rt<O.storage&&(b+=A-rt),P.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=O.storage}}}let x=b%A;return x>0&&(b+=A-x),v.__size=b,v.__cache={},this}function p(v){let w={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(w.boundary=4,w.storage=4):v.isVector2?(w.boundary=8,w.storage=8):v.isVector3||v.isColor?(w.boundary=16,w.storage=12):v.isVector4?(w.boundary=16,w.storage=16):v.isMatrix3?(w.boundary=48,w.storage=48):v.isMatrix4?(w.boundary=64,w.storage=64):v.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(w.boundary=16,w.storage=v.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",v),w}function M(v){let w=v.target;w.removeEventListener("dispose",M);let b=a.indexOf(w.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[w.id]),delete i[w.id],delete r[w.id]}function T(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:T}}var O_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gn=null;function z_(){return Gn===null&&(Gn=new ri(O_,16,16,Pi,Cn),Gn.name="DFG_LUT",Gn.minFilter=Pe,Gn.magFilter=Pe,Gn.wrapS=kn,Gn.wrapT=kn,Gn.generateMipmaps=!1,Gn.needsUpdate=!0),Gn}var Qo=class{constructor(t={}){let{canvas:e=sd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=sn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([po,fo,uo]),p=new Set([sn,Rn,Bs,Hs,lo,co]),M=new Uint32Array(4),T=new Int32Array(4),v=new U,w=null,b=null,A=[],x=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=An,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,N=null,D=null,P=null,L=null;this._outputColorSpace=We;let k=0,V=0,Z=null,O=-1,X=null,J=new xe,rt=new xe,mt=null,Ht=new bt(0),Vt=0,Kt=e.width,K=e.height,et=1,Mt=null,Ut=null,yt=new xe(0,0,Kt,K),Gt=new xe(0,0,Kt,K),Ie=!1,Xt=new Ns,ee=!1,ue=!1,Yt=new Ot,ge=new U,Ue=new xe,tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function be(){return Z===null?et:1}let B=n;function Be(E,F){return e.getContext(E,F)}let re,C,y,H,q,$,st,ot,j,tt,lt,At,dt,ct,Rt,Pt,Ft,z,ht,Q,ut,xt,nt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Mn,!1),B===null){let F="webgl2";if(B=Be(F,E),B===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(E){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Mn,!1),Dt("WebGLRenderer: "+E.message),E}function Ct(){re=new qg(B),re.init(),ut=new L_(B,re),C=new kg(B,re,t,ut),y=new I_(B,re),C.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),D=B.createFramebuffer(),P=B.createFramebuffer(),L=B.createFramebuffer(),H=new $g(B),q=new g_,$=new P_(B,re,y,q,C,ut,H),st=new Xg(R),ot=new Kp(B),xt=new Ng(B,ot),j=new Yg(B,ot,H,xt),tt=new Kg(B,j,ot,xt,H),z=new Jg(B,C,$),Rt=new Fg(q),lt=new m_(R,st,re,C,xt,Rt),At=new k_(R,q),dt=new __,ct=new w_(re),Ft=new Dg(R,st,y,tt,g,l),Pt=new C_(R,tt,C),nt=new F_(B,H,C,y),ht=new Ug(B,re,H),Q=new Zg(B,re,H),H.programs=lt.programs,R.capabilities=C,R.extensions=re,R.properties=q,R.renderLists=dt,R.shadowMap=Pt,R.state=y,R.info=H}_!==sn&&(S=new Qg(_,e.width,e.height,o,i,r));let Tt=new lh(R,B);this.xr=Tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=re.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=re.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(Kt,K,!1))},this.getSize=function(E){return E.set(Kt,K)},this.setSize=function(E,F,Y=!0){if(Tt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=E,K=F,e.width=Math.floor(E*et),e.height=Math.floor(F*et),Y===!0&&(e.style.width=E+"px",e.style.height=F+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(Kt*et,K*et).floor()},this.setDrawingBufferSize=function(E,F,Y){Kt=E,K=F,et=Y,e.width=Math.floor(E*Y),e.height=Math.floor(F*Y),this.setViewport(0,0,E,F)},this.setEffects=function(E){if(_===sn){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let F=0;F<E.length;F++)if(E[F].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,F,Y,G){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,F,Y,G),y.viewport(J.copy(yt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(Gt)},this.setScissor=function(E,F,Y,G){E.isVector4?Gt.set(E.x,E.y,E.z,E.w):Gt.set(E,F,Y,G),y.scissor(rt.copy(Gt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(E){y.setScissorTest(Ie=E)},this.setOpaqueSort=function(E){Mt=E},this.setTransparentSort=function(E){Ut=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,F=!0,Y=!0){let G=0;if(E){let W=!1;if(Z!==null){let gt=Z.texture.format;W=m.has(gt)}if(W){let gt=Z.texture.type,vt=p.has(gt),pt=Ft.getClearColor(),St=Ft.getClearAlpha(),Et=pt.r,zt=pt.g,qt=pt.b;vt?(M[0]=Et,M[1]=zt,M[2]=qt,M[3]=St,B.clearBufferuiv(B.COLOR,0,M)):(T[0]=Et,T[1]=zt,T[2]=qt,T[3]=St,B.clearBufferiv(B.COLOR,0,T))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Mn,!1),Ft.dispose(),dt.dispose(),ct.dispose(),q.dispose(),st.dispose(),tt.dispose(),xt.dispose(),nt.dispose(),lt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Hh),Tt.removeEventListener("sessionend",Vh),Oi.stop()};function de(E){E.preventDefault(),Fc("WebGLRenderer: Context Lost."),I=!0}function ne(){Fc("WebGLRenderer: Context Restored."),I=!1;let E=H.autoReset,F=Pt.enabled,Y=Pt.autoUpdate,G=Pt.needsUpdate,W=Pt.type;Ct(),H.autoReset=E,Pt.enabled=F,Pt.autoUpdate=Y,Pt.needsUpdate=G,Pt.type=W}function Mn(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Dn(E){let F=E.target;F.removeEventListener("dispose",Dn),qf(F)}function qf(E){Yf(E),q.remove(E)}function Yf(E){let F=q.get(E).programs;F!==void 0&&(F.forEach(function(Y){lt.releaseProgram(Y)}),E.isShaderMaterial&&lt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,Y,G,W,gt){F===null&&(F=tn);let vt=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=Jf(E,F,Y,G,W);y.setMaterial(G,vt);let St=Y.index,Et=1;if(G.wireframe===!0){if(St=j.getWireframeAttribute(Y),St===void 0)return;Et=2}let zt=Y.drawRange,qt=Y.attributes.position,wt=zt.start*Et,ie=(zt.start+zt.count)*Et;gt!==null&&(wt=Math.max(wt,gt.start*Et),ie=Math.min(ie,(gt.start+gt.count)*Et)),St!==null?(wt=Math.max(wt,0),ie=Math.min(ie,St.count)):qt!=null&&(wt=Math.max(wt,0),ie=Math.min(ie,qt.count));let Se=ie-wt;if(Se<0||Se===1/0)return;xt.setup(W,G,pt,Y,St);let pe,ce=ht;if(St!==null&&(pe=ot.get(St),ce=Q,ce.setIndex(pe)),W.isMesh)G.wireframe===!0?(y.setLineWidth(G.wireframeLinewidth*be()),ce.setMode(B.LINES)):ce.setMode(B.TRIANGLES);else if(W.isLine){let He=G.linewidth;He===void 0&&(He=1),y.setLineWidth(He*be()),W.isLineSegments?ce.setMode(B.LINES):W.isLineLoop?ce.setMode(B.LINE_LOOP):ce.setMode(B.LINE_STRIP)}else W.isPoints?ce.setMode(B.POINTS):W.isSprite&&ce.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ce.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let He=W._multiDrawStarts,_t=W._multiDrawCounts,Ze=W._multiDrawCount,Qt=St?ot.get(St).bytesPerElement:1,fn=q.get(G).currentProgram.getUniforms();for(let Nn=0;Nn<Ze;Nn++)fn.setValue(B,"_gl_DrawID",Nn),ce.render(He[Nn]/Qt,_t[Nn])}else if(W.isInstancedMesh)ce.renderInstances(wt,Se,W.count);else if(Y.isInstancedBufferGeometry){let He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_t=Math.min(Y.instanceCount,He);ce.renderInstances(wt,Se,_t)}else ce.render(wt,Se)};function Bh(E,F,Y,G){N!==null&&E.isNodeMaterial&&N.setObject(G,E),ee===!0&&Rt.setState(E,Y,!1),E.transparent===!0&&E.side===ye&&E.forceSinglePass===!1?(E.side=Le,E.needsUpdate=!0,ia(E,F,G),E.side=Hn,E.needsUpdate=!0,ia(E,F,G),E.side=ye):ia(E,F,G)}this.compile=function(E,F,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,F,Y),b=ct.get(Y),b.init(F),x.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),E!==Y&&E.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,ee=Rt.init(this.clippingPlanes,ue),ee===!0&&Rt.setGlobalState(this.clippingPlanes,F),N!==null&&Pt.render(b.state.shadowsArray,Y,F);let G=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let gt=W.material;if(gt)if(Array.isArray(gt))for(let vt=0;vt<gt.length;vt++){let pt=gt[vt];Bh(pt,Y,F,W),G.add(pt)}else Bh(gt,Y,F,W),G.add(gt)}),b=x.pop(),N!==null&&N.renderEnd(),G},this.compileAsync=function(E,F,Y=null){let G=this.compile(E,F,Y);return new Promise(W=>{function gt(){if(G.forEach(function(vt){let St=q.get(vt).currentProgram;(St===void 0||St.isReady())&&G.delete(vt)}),G.size===0){W(E);return}setTimeout(gt,10)}re.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Fl=null;function Zf(E){Fl&&Fl(E)}function Hh(){Oi.stop()}function Vh(){Oi.start()}let Oi=new Dd;Oi.setAnimationLoop(Zf),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(E){Fl=E,Tt.setAnimationLoop(E),E===null?Oi.stop():Oi.start()},Tt.addEventListener("sessionstart",Hh),Tt.addEventListener("sessionend",Vh),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;N!==null&&N.renderStart(E,F);let Y=Tt.enabled===!0&&Tt.isPresenting===!0,G=S!==null&&(Z===null||Y)&&S.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(F),F=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,F,Z),b=ct.get(E,x.length),b.init(F),b.state.textureUnits=$.getTextureUnits(),x.push(b),Yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xt.setFromProjectionMatrix(Yt,En,F.reversedDepth),ue=this.localClippingEnabled,ee=Rt.init(this.clippingPlanes,ue),w=dt.get(E,A.length),w.init(),A.push(w),Tt.enabled===!0&&Tt.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&Ol(vt,F,-1/0,R.sortObjects)}Ol(E,F,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Mt,Ut),_e=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,_e&&Ft.addToRenderList(w,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&Rt.beginShadows();let W=b.state.shadowsArray;if(Pt.render(W,E,F),ee===!0&&Rt.endShadows(),(G&&S.hasRenderPass())===!1){let vt=w.opaque,pt=w.transmissive;if(b.setupLights(),F.isArrayCamera){let St=F.cameras;if(pt.length>0)for(let Et=0,zt=St.length;Et<zt;Et++){let qt=St[Et];Wh(vt,pt,E,qt)}_e&&Ft.render(E);for(let Et=0,zt=St.length;Et<zt;Et++){let qt=St[Et];Gh(w,E,qt,qt.viewport)}}else pt.length>0&&Wh(vt,pt,E,F),_e&&Ft.render(E),Gh(w,E,F)}Z!==null&&V===0&&($.updateMultisampleRenderTarget(Z),$.updateRenderTargetMipmap(Z)),G&&S.end(R),E.isScene===!0&&E.onAfterRender(R,E,F),xt.resetDefaultState(),O=-1,X=null,x.pop(),x.length>0?(b=x[x.length-1],$.setTextureUnits(b.state.textureUnits),ee===!0&&Rt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,N!==null&&N.renderEnd()};function Ol(E,F,Y,G){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLightProbeGrid)b.pushLightProbeGrid(E);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Xt)){G&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Yt);let vt=tt.update(E),pt=E.material;pt.visible&&w.push(E,vt,pt,Y,Ue.z,null,F)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Xt))){let vt=tt.update(E),pt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ue.copy(vt.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(Yt)),Array.isArray(pt)){let St=vt.groups;for(let Et=0,zt=St.length;Et<zt;Et++){let qt=St[Et],wt=pt[qt.materialIndex];wt&&wt.visible&&w.push(E,vt,wt,Y,Ue.z,qt,F)}}else pt.visible&&w.push(E,vt,pt,Y,Ue.z,null,F)}}let gt=E.children;for(let vt=0,pt=gt.length;vt<pt;vt++)Ol(gt[vt],F,Y,G)}function Gh(E,F,Y,G){let{opaque:W,transmissive:gt,transparent:vt}=E;b.setupLightsView(Y),ee===!0&&Rt.setGlobalState(R.clippingPlanes,Y),G&&y.viewport(J.copy(G)),W.length>0&&na(W,F,Y),gt.length>0&&na(gt,F,Y),vt.length>0&&na(vt,F,Y),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Wh(E,F,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let wt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new nn(1,1,{generateMipmaps:!0,type:wt?Cn:sn,minFilter:Ci,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let gt=b.state.transmissionRenderTarget[G.id],vt=G.viewport||J;gt.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let pt=R.getRenderTarget(),St=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Ht),Vt=R.getClearAlpha(),Vt<1&&R.setClearColor(16777215,.5),R.clear(),_e&&Ft.render(Y);let zt=R.toneMapping;R.toneMapping=An;let qt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ee===!0&&Rt.setGlobalState(R.clippingPlanes,G),na(E,Y,G),$.updateMultisampleRenderTarget(gt),$.updateRenderTargetMipmap(gt),re.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let ie=0,Se=F.length;ie<Se;ie++){let pe=F[ie],{object:ce,geometry:He,material:_t,group:Ze}=pe;if(_t.side===ye&&ce.layers.test(G.layers)){let Qt=_t.side;_t.side=Le,_t.needsUpdate=!0,Xh(ce,Y,G,He,_t,Ze),_t.side=Qt,_t.needsUpdate=!0,wt=!0}}wt===!0&&($.updateMultisampleRenderTarget(gt),$.updateRenderTargetMipmap(gt))}R.setRenderTarget(pt,St,Et),R.setClearColor(Ht,Vt),qt!==void 0&&(G.viewport=qt),R.toneMapping=zt}function na(E,F,Y){let G=F.isScene===!0?F.overrideMaterial:null;for(let W=0,gt=E.length;W<gt;W++){let vt=E[W],{object:pt,geometry:St,group:Et}=vt,zt=vt.material;zt.allowOverride===!0&&G!==null&&(zt=G),pt.layers.test(Y.layers)&&Xh(pt,F,Y,St,zt,Et)}}function Xh(E,F,Y,G,W,gt){N!==null&&W.isNodeMaterial&&N.setObject(E,W),E.onBeforeRender(R,F,Y,G,W,gt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(R,F,Y,G,E,gt),W.transparent===!0&&W.side===ye&&W.forceSinglePass===!1?(W.side=Le,W.needsUpdate=!0,R.renderBufferDirect(Y,F,G,W,E,gt),W.side=Hn,W.needsUpdate=!0,R.renderBufferDirect(Y,F,G,W,E,gt),W.side=ye):R.renderBufferDirect(Y,F,G,W,E,gt),E.onAfterRender(R,F,Y,G,W,gt)}function ia(E,F,Y){F.isScene!==!0&&(F=tn);let G=q.get(E),W=b.state.lights,gt=b.state.shadowsArray,vt=W.state.version,pt=lt.getParameters(E,W.state,gt,F,Y,b.state.lightProbeGridArray),St=lt.getProgramCacheKey(pt),Et=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=st.get(E.envMap||G.environment,zt),G.envMapRotation=G.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,Et===void 0&&(E.addEventListener("dispose",Dn),Et=new Map,G.programs=Et);let qt=Et.get(St);if(qt!==void 0){if(G.currentProgram===qt&&G.lightsStateVersion===vt)return Yh(E,pt),qt}else pt.uniforms=lt.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,pt),E.onBeforeCompile(pt,R),qt=lt.acquireProgram(pt,St),Et.set(St,qt),G.uniforms=pt.uniforms;let wt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=Rt.uniform),Yh(E,pt),G.needsLights=jf(E),G.lightsStateVersion=vt,G.needsLights&&(wt.ambientLightColor.value=W.state.ambient,wt.lightProbe.value=W.state.probe,wt.sunLights.value=W.state.sun,wt.sunLightShadows.value=W.state.sunShadow,wt.directionalLights.value=W.state.directional,wt.directionalLightShadows.value=W.state.directionalShadow,wt.spotLights.value=W.state.spot,wt.spotLightShadows.value=W.state.spotShadow,wt.rectAreaLights.value=W.state.rectArea,wt.ltc_1.value=W.state.rectAreaLTC1,wt.ltc_2.value=W.state.rectAreaLTC2,wt.pointLights.value=W.state.point,wt.pointLightShadows.value=W.state.pointShadow,wt.hemisphereLights.value=W.state.hemi,wt.sunShadowMatrix.value=W.state.sunShadowMatrix,wt.sunShadowCascade.value=W.state.sunShadowCascade,wt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,wt.spotLightMatrix.value=W.state.spotLightMatrix,wt.spotLightMap.value=W.state.spotLightMap,wt.pointShadowMatrix.value=W.state.pointShadowMatrix),G.lightProbeGrid=b.state.lightProbeGridArray.length>0,G.currentProgram=qt,G.uniformsList=null,qt}function qh(E){if(E.uniformsList===null){let F=E.currentProgram.getUniforms();E.uniformsList=Xs.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function Yh(E,F){let Y=q.get(E);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function $f(E,F){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;v.setFromMatrixPosition(F.matrixWorld);for(let Y=0,G=E.length;Y<G;Y++){let W=E[Y];if(W.texture!==null&&W.boundingBox.containsPoint(v))return W}return null}function Jf(E,F,Y,G,W){F.isScene!==!0&&(F=tn),$.resetTextureUnits();let gt=F.fog,vt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,pt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Zt.workingColorSpace,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Et=st.get(G.envMap||vt,St),zt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),wt=!!Y.morphAttributes.position,ie=!!Y.morphAttributes.normal,Se=!!Y.morphAttributes.color,pe=An;G.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pe=R.toneMapping);let ce=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,He=ce!==void 0?ce.length:0,_t=q.get(G),Ze=b.state.lights;if(ee===!0&&(ue===!0||E!==X)){let fe=E===X&&G.id===O;Rt.setState(G,E,fe)}let Qt=!1;G.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ze.state.version||_t.outputColorSpace!==pt||W.isBatchedMesh&&_t.batching===!1||!W.isBatchedMesh&&_t.batching===!0||W.isBatchedMesh&&_t.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&_t.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&_t.instancing===!1||!W.isInstancedMesh&&_t.instancing===!0||W.isSkinnedMesh&&_t.skinning===!1||!W.isSkinnedMesh&&_t.skinning===!0||W.isInstancedMesh&&_t.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&_t.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&_t.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&_t.instancingMorph===!1&&W.morphTexture!==null||_t.envMap!==Et||G.fog===!0&&_t.fog!==gt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Rt.numPlanes||_t.numIntersection!==Rt.numIntersection)||_t.vertexAlphas!==zt||_t.vertexTangents!==qt||_t.morphTargets!==wt||_t.morphNormals!==ie||_t.morphColors!==Se||_t.toneMapping!==pe||_t.morphTargetsCount!==He||!!_t.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,_t.__version=G.version);let fn=_t.currentProgram;Qt===!0&&(fn=ia(G,F,W),N&&G.isNodeMaterial&&N.onUpdateProgram(G,fn,_t));let Nn=!1,ui=!1,ls=!1,ae=fn.getUniforms(),ve=_t.uniforms;if(y.useProgram(fn.program)&&(Nn=!0,ui=!0,ls=!0),G.id!==O&&(O=G.id,ui=!0),_t.needsLights){let fe=$f(b.state.lightProbeGridArray,W);_t.lightProbeGrid!==fe&&(_t.lightProbeGrid=fe,ui=!0)}if(Nn||X!==E){y.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ae.setValue(B,"projectionMatrix",E.projectionMatrix),ae.setValue(B,"viewMatrix",E.matrixWorldInverse);let fi=ae.map.cameraPosition;fi!==void 0&&fi.setValue(B,ge.setFromMatrixPosition(E.matrixWorld)),C.logarithmicDepthBuffer&&ae.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&ae.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),X!==E&&(X=E,ui=!0,ls=!0)}if(_t.needsLights&&(Ze.state.sunShadowMap.length>0&&ae.setValue(B,"sunShadowMap",Ze.state.sunShadowMap,$),Ze.state.directionalShadowMap.length>0&&ae.setValue(B,"directionalShadowMap",Ze.state.directionalShadowMap,$),Ze.state.spotShadowMap.length>0&&ae.setValue(B,"spotShadowMap",Ze.state.spotShadowMap,$),Ze.state.pointShadowMap.length>0&&ae.setValue(B,"pointShadowMap",Ze.state.pointShadowMap,$)),W.isSkinnedMesh){ae.setOptional(B,W,"bindMatrix"),ae.setOptional(B,W,"bindMatrixInverse");let fe=W.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ae.setValue(B,"boneTexture",fe.boneTexture,$))}W.isBatchedMesh&&(ae.setOptional(B,W,"batchingTexture"),ae.setValue(B,"batchingTexture",W._matricesTexture,$),ae.setOptional(B,W,"batchingIdTexture"),ae.setValue(B,"batchingIdTexture",W._indirectTexture,$),ae.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&ae.setValue(B,"batchingColorTexture",W._colorsTexture,$));let di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&z.update(W,Y,fn),(ui||_t.receiveShadow!==W.receiveShadow)&&(_t.receiveShadow=W.receiveShadow,ae.setValue(B,"receiveShadow",W.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(ve.envMapIntensity.value=F.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=z_()),ui){if(ae.setValue(B,"toneMappingExposure",R.toneMappingExposure),_t.needsLights&&Kf(ve,ls),gt&&G.fog===!0&&At.refreshFogUniforms(ve,gt),At.refreshMaterialUniforms(ve,G,et,K,b.state.transmissionRenderTarget[E.id]),_t.needsLights&&_t.lightProbeGrid){let fe=_t.lightProbeGrid;ve.probesSH.value=fe.texture,ve.probesMin.value.copy(fe.boundingBox.min),ve.probesMax.value.copy(fe.boundingBox.max),ve.probesResolution.value.copy(fe.resolution)}Xs.upload(B,qh(_t),ve,$)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Xs.upload(B,qh(_t),ve,$),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&ae.setValue(B,"center",W.center),ae.setValue(B,"modelViewMatrix",W.modelViewMatrix),ae.setValue(B,"normalMatrix",W.normalMatrix),ae.setValue(B,"modelMatrix",W.matrixWorld),G.uniformsGroups!==void 0){let fe=G.uniformsGroups;for(let fi=0,cs=fe.length;fi<cs;fi++){let $h=fe[fi];nt.update($h,fn),nt.bind($h,fn)}}return fn}function Kf(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.sunLights.needsUpdate=F,E.sunLightShadows.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function jf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,F,Y){let G=q.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),q.get(E.texture).__webglTexture=F,q.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,F){let Y=q.get(E);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,Y=0){Z=E,k=F,V=Y;let G=null,W=!1,gt=!1;if(E){let pt=q.get(E);if(pt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(B.FRAMEBUFFER,pt.__webglFramebuffer),J.copy(E.viewport),rt.copy(E.scissor),mt=E.scissorTest,y.viewport(J),y.scissor(rt),y.setScissorTest(mt),O=-1;return}else if(pt.__webglFramebuffer===void 0)$.setupRenderTarget(E);else if(pt.__hasExternalTextures)$.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let zt=E.depthTexture;if(pt.__boundDepthTexture!==zt){if(zt!==null&&q.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Et=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?G=Et[F][Y]:G=Et[F],W=!0):E.samples>0&&$.useMultisampledRTT(E)===!1?G=q.get(E).__webglMultisampledFramebuffer:Array.isArray(Et)?G=Et[Y]:G=Et,J.copy(E.viewport),rt.copy(E.scissor),mt=E.scissorTest}else J.copy(yt).multiplyScalar(et).floor(),rt.copy(Gt).multiplyScalar(et).floor(),mt=Ie;if(Y!==0&&(G=D),y.bindFramebuffer(B.FRAMEBUFFER,G)&&y.drawBuffers(E,G),y.viewport(J),y.scissor(rt),y.setScissorTest(mt),W){let pt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,pt.__webglTexture,Y)}else if(gt){let pt=F;for(let St=0;St<E.textures.length;St++){let Et=q.get(E.textures[St]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+St,Et.__webglTexture,Y,pt)}}else if(E!==null&&Y!==0){let pt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pt.__webglTexture,Y)}O=-1};function Zh(E){let F=q.get(E);return(F.__readFormat!==E.format||F.__readType!==E.type)&&(F.__readFormat=E.format,F.__readType=E.type,F.__formatReadable=C.textureFormatReadable(E.format),F.__typeReadable=C.textureTypeReadable(E.type)),F}this.readRenderTargetPixels=function(E,F,Y,G,W,gt,vt,pt=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){y.bindFramebuffer(B.FRAMEBUFFER,St);try{let Et=E.textures[pt],zt=Et.format,qt=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let wt=Zh(Et);if(wt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-G&&Y>=0&&Y<=E.height-W&&B.readPixels(F,Y,G,W,ut.convert(zt),ut.convert(qt),gt)}finally{let Et=Z!==null?q.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,F,Y,G,W,gt,vt,pt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(F>=0&&F<=E.width-G&&Y>=0&&Y<=E.height-W){y.bindFramebuffer(B.FRAMEBUFFER,St);let Et=E.textures[pt],zt=Et.format,qt=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pt);let wt=Zh(Et);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ie),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(F,Y,G,W,ut.convert(zt),ut.convert(qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Se=Z!==null?q.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,Se);let pe=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ad(B,pe,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ie),B.deleteSync(pe),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,F=null,Y=0){let G=Math.pow(2,-Y),W=Math.floor(E.image.width*G),gt=Math.floor(E.image.height*G),vt=F!==null?F.x:0,pt=F!==null?F.y:0;$.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,vt,pt,W,gt),y.unbindTexture()},this.copyTextureToTexture=function(E,F,Y=null,G=null,W=0,gt=0){let vt,pt,St,Et,zt,qt,wt,ie,Se,pe=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Y!==null)vt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,Et=Y.min.x,zt=Y.min.y,qt=Y.isBox3?Y.min.z:0;else{let ve=Math.pow(2,-W);vt=Math.floor(pe.width*ve),pt=Math.floor(pe.height*ve),E.isDataArrayTexture?St=pe.depth:E.isData3DTexture?St=Math.floor(pe.depth*ve):St=1,Et=0,zt=0,qt=0}G!==null?(wt=G.x,ie=G.y,Se=G.z):(wt=0,ie=0,Se=0);let ce=ut.convert(F.format),He=ut.convert(F.type),_t;F.isData3DTexture?($.setTexture3D(F,0),_t=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?($.setTexture2DArray(F,0),_t=B.TEXTURE_2D_ARRAY):($.setTexture2D(F,0),_t=B.TEXTURE_2D),y.activeTexture(B.TEXTURE0),y.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),y.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),y.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=y.getParameter(B.UNPACK_ROW_LENGTH),Qt=y.getParameter(B.UNPACK_IMAGE_HEIGHT),fn=y.getParameter(B.UNPACK_SKIP_PIXELS),Nn=y.getParameter(B.UNPACK_SKIP_ROWS),ui=y.getParameter(B.UNPACK_SKIP_IMAGES);y.pixelStorei(B.UNPACK_ROW_LENGTH,pe.width),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,pe.height),y.pixelStorei(B.UNPACK_SKIP_PIXELS,Et),y.pixelStorei(B.UNPACK_SKIP_ROWS,zt),y.pixelStorei(B.UNPACK_SKIP_IMAGES,qt);let ls=E.isDataArrayTexture||E.isData3DTexture,ae=F.isDataArrayTexture||F.isData3DTexture;if(E.isDepthTexture){let ve=q.get(E),di=q.get(F),fe=q.get(ve.__renderTarget),fi=q.get(di.__renderTarget);y.bindFramebuffer(B.READ_FRAMEBUFFER,fe.__webglFramebuffer),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let cs=0;cs<St;cs++)ls&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(E).__webglTexture,W,qt+cs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(F).__webglTexture,gt,Se+cs)),B.blitFramebuffer(Et,zt,vt,pt,wt,ie,vt,pt,B.DEPTH_BUFFER_BIT,B.NEAREST);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||q.has(E)){let ve=q.get(E),di=q.get(F);y.bindFramebuffer(B.READ_FRAMEBUFFER,P),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let fe=0;fe<St;fe++)ls?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ve.__webglTexture,W,qt+fe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,W),ae?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,di.__webglTexture,gt,Se+fe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,di.__webglTexture,gt),W!==0?B.blitFramebuffer(Et,zt,vt,pt,wt,ie,vt,pt,B.COLOR_BUFFER_BIT,B.NEAREST):ae?B.copyTexSubImage3D(_t,gt,wt,ie,Se+fe,Et,zt,vt,pt):B.copyTexSubImage2D(_t,gt,wt,ie,Et,zt,vt,pt);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ae?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(_t,gt,wt,ie,Se,vt,pt,St,ce,He,pe.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(_t,gt,wt,ie,Se,vt,pt,St,ce,pe.data):B.texSubImage3D(_t,gt,wt,ie,Se,vt,pt,St,ce,He,pe):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,wt,ie,vt,pt,ce,He,pe.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,wt,ie,pe.width,pe.height,ce,pe.data):B.texSubImage2D(B.TEXTURE_2D,gt,wt,ie,vt,pt,ce,He,pe);y.pixelStorei(B.UNPACK_ROW_LENGTH,Ze),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qt),y.pixelStorei(B.UNPACK_SKIP_PIXELS,fn),y.pixelStorei(B.UNPACK_SKIP_ROWS,Nn),y.pixelStorei(B.UNPACK_SKIP_IMAGES,ui),gt===0&&F.generateMipmaps&&B.generateMipmap(_t),y.unbindTexture()},this.initRenderTarget=function(E){q.get(E).__webglFramebuffer===void 0&&$.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$.setTextureCube(E,0):E.isData3DTexture?$.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$.setTexture2DArray(E,0):$.setTexture2D(E,0),y.unbindTexture()},this.resetState=function(){k=0,V=0,Z=null,y.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var B_=2760984,Li;function Bd(){if(Li)return Li;let s=new Uint8Array([105,105,105,255,175,175,175,255,235,235,235,255,255,255,255,255]);return Li=new ri(s,4,1,Xe),Li.minFilter=Li.magFilter=Te,Li.generateMipmaps=!1,Li.needsUpdate=!0,Li}function It(s,t={}){return new Fs({color:s,gradientMap:Bd(),...t})}var ch=new Map;function H_(s=.03,t=B_){let e=s+":"+t;if(ch.has(e))return ch.get(e);let n=new Ee({color:t,side:Le});return n.onBeforeCompile=i=>{i.uniforms.uThick={value:s},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute vec3 oNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += oNormal * uThick;`)},n.customProgramCacheKey=()=>"outline"+e,ch.set(e,n),n}function V_(s){let t=s.attributes.position,e=s.attributes.normal,n=new Map,i=a=>`${Math.round(t.getX(a)*1e3)},${Math.round(t.getY(a)*1e3)},${Math.round(t.getZ(a)*1e3)}`;for(let a=0;a<t.count;a++){let o=i(a),l=n.get(o);l||n.set(o,l=[0,0,0]),l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=n.get(i(a)),l=Math.hypot(o[0],o[1],o[2])||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}return s.setAttribute("oNormal",new he(r,3)),s}function dh(s){return s&&s.isMeshToonMaterial&&!s.map&&!s.vertexColors&&!s.transparent&&(!s.emissive||s.emissive.getHex()===0)&&!s.userData.live}var hh=new Map;function Di(s=Hn){return hh.has(s)||hh.set(s,new Fs({color:16777215,vertexColors:!0,gradientMap:Bd(),side:s})),hh.get(s)}function Vr(s){let t=s.map(([a,o])=>[a,uh(o)]),e=Gr(t.map(a=>a[1])),n=e.attributes.position.count,i=new Float32Array(n*3),r=0;for(let[a,o]of t){let l=o.attributes.position.count;for(let c=0;c<l;c++)i[(r+c)*3]=a.color.r,i[(r+c)*3+1]=a.color.g,i[(r+c)*3+2]=a.color.b;r+=l,o.dispose()}return e.setAttribute("color",new he(i,3)),e}function Gr(s){let t=new oe,e=Object.keys(s[0].attributes).filter(n=>s.every(i=>i.attributes[n]));for(let n of e){let i=s[0].attributes[n].itemSize,r=0;for(let l of s)r+=l.attributes[n].count;let a=new Float32Array(r*i),o=0;for(let l of s)a.set(l.attributes[n].array,o),o+=l.attributes[n].array.length;t.setAttribute(n,new he(a,i))}return t.computeBoundingSphere(),t}function uh(s){let t=0,e=s.map(({geo:l,matrix:c})=>{let h=l.index?l.toNonIndexed():l.clone();return h.attributes.normal||h.computeVertexNormals(),c&&h.applyMatrix4(c),t+=h.attributes.position.count,h}),n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*2),a=0;for(let l of e)n.set(l.attributes.position.array,a*3),i.set(l.attributes.normal.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2),a+=l.attributes.position.count,l.dispose();let o=new oe;return o.setAttribute("position",new he(n,3)),o.setAttribute("normal",new he(i,3)),o.setAttribute("uv",new he(r,2)),o.computeBoundingSphere(),o}var ts=class{constructor(){this.byMat=new Map,this.all=[]}add(t,e,n=0,i=0,r=0,a=0,o=0,l=0,c=!0){let h=new Ot().compose(new U(n,i,r),new mn().setFromEuler(new zn(a,o,l,"YXZ")),new U(1,1,1));return this.addM(t,e,h,c)}addM(t,e,n,i=!0){return this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push({geo:t,matrix:n}),i&&this.all.push({geo:t,matrix:n}),this}build(t,{thickness:e=.022,shadows:n=!0}={}){let i=new Map,r=new Map;for(let[a,o]of this.byMat)if(dh(a)){let l=a.side;i.has(l)||i.set(l,[]),i.get(l).push([a,o])}else r.set(a,o);for(let[a,o]of i){let l=new Jt(Vr(o),Di(a));l.castShadow=n,l.receiveShadow=n,t.add(l)}for(let[a,o]of r){let l=new Jt(uh(o),a);l.castShadow=n,l.receiveShadow=n,t.add(l)}if(this.all.length&&e>0){let a=V_(uh(this.all)),o=new Jt(a,H_(e));o.renderOrder=-1,t.add(o)}return t}};var nl=null;function sl(){return nl||(nl={skin:It(15843738),cheek:It(16752266),hair:It(8014370),hat:It(16763904),hatBand:It(16740193),suit:It(16747069),suitDot:It(16774084),black:It(2760984),white:It(16513780),offwhite:It(15659250),orange:It(16747039),red:It(15289148),gullWing:It(12174284),gullBack:It(10990268),gullTip:It(3422268),beak:It(16761370),beakSpot:It(14832954),rockGrey:It(10725291),rockDark:It(8752017),rockTan:It(13218703),castle:It(14266995),castleDark:It(11831888),flag:It(15289148,{side:ye}),stick:It(15391668),wood:It(13209426),woodDark:It(9067056),rope:It(15258530),pole:It(16184302),umbA:It(16740193,{side:ye}),umbB:It(16774102,{side:ye}),umbC:It(6273264,{side:ye}),umbD:It(16761370,{side:ye}),bark:It(10119740),barkDark:It(8213040),leaf:It(7520332,{side:ye}),leafDark:It(5216821,{side:ye}),coco:It(7031338),fence:It(16183264),fenceDark:It(14208180),chair:It(15289148),chairWhite:It(16513780),shell:It(16767176),shellDark:It(15246990),star:It(16751178),weed:It(6199882),bucket:It(6273264),spade:It(16761370)},nl)}var Me=(s,t=1,e=1,n=1,i=14,r=10)=>new br(s,i,r).scale(t,e,n),le=(s,t,e)=>new Si(s,t,e),Oe=(s,t,e,n=12)=>new Wi(s,t,e,n),il=(s,t,e=12)=>new Xi(s,t,e),Ni=(s,t=1,e=1,n=1,i=22,r=16)=>{let a=s*Math.max(t,e,n);return Me(s,t,e,n,Math.max(i,Math.round(a*120+8)),Math.max(r,Math.round(a*90+6)))},G_=(s,t)=>Ae(s,t);function W_(s,t=.018){let e=new jt;return e.userData.part={fn:s,thick:t},e}function Ae(s,t=.018){let e=new ts;return s(e,sl()),e.build(new jt,{thickness:t})}var fh=null,ph=new Map;function Wr(s=.4,t=.28){if(!fh){let n=document.createElement("canvas");n.width=n.height=64;let i=n.getContext("2d"),r=i.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(60,40,20,1)"),r.addColorStop(.55,"rgba(60,40,20,0.6)"),r.addColorStop(1,"rgba(60,40,20,0)"),i.fillStyle=r,i.fillRect(0,0,64,64),fh=new Mi(n)}ph.has(s)||ph.set(s,new Ke(s*2,s*2).rotateX(-Math.PI/2));let e=new Jt(ph.get(s),new Ee({map:fh,transparent:!0,opacity:t,depthWrite:!1}));return e.renderOrder=1,e}function Gd(){let s=new jt,t=new jt;s.add(t),t.add(Ae((o,l)=>{o.add(Ni(1,.2,.22,.17),l.suit,0,.42,0),o.add(Me(.035),l.suitDot,-.07,.48,.15,0,0,0,!1),o.add(Me(.03),l.suitDot,.08,.38,.155,0,0,0,!1),o.add(Me(.028),l.suitDot,.02,.56,.12,0,0,0,!1)}));let e=new jt;e.position.set(0,.74,0),t.add(e),e.add(Ae((o,l)=>{o.add(Ni(.2,1,.95,1),l.skin,0,0,0),o.add(Me(.05,1.1,.8,.8),l.skin,0,-.02,.19,0,0,0,!1);for(let c of[-1,1])o.add(Me(.032,.9,1.2,.7),l.black,c*.075,.03,.175,0,0,0,!1),o.add(Me(.01),l.white,c*.075+.01,.045,.2,0,0,0,!1),o.add(Me(.04,1,.6,.4),l.cheek,c*.12,-.04,.15,0,0,0,!1),o.add(Me(.045,.6,1,.8),l.skin,c*.2,0,0,0,0,0,!1);o.add(new Zi(.045,.012,6,12,Math.PI).rotateZ(Math.PI),l.black,0,-.07,.17,0,0,0,!1),o.add(Ni(.18,1.08,.6,1.05),l.hair,0,.05,-.05,0,0,0,!1)}));let n=Ae((o,l)=>{o.add(Oe(.34,.34,.03,20),l.hat,0,0,0),o.add(Ni(.2,1,.75,1,16,8),l.hat,0,.06,0),o.add(Oe(.205,.205,.05,20),l.hatBand,0,.04,0,0,0,0,!1)});n.position.set(0,.12,-.01),n.rotation.x=-.12,e.add(n);let i=[],r=[];for(let o of[-1,1]){let l=new jt;l.position.set(o*.19,.55,0),t.add(l),l.add(Ae((h,d)=>{h.add(Oe(.045,.04,.22,8),d.skin,0,-.1,0),h.add(Me(.055),d.skin,0,-.22,.01)},.014)),l.rotation.z=o*.35,i.push(l);let c=new jt;c.position.set(o*.085,.28,0),s.add(c),c.add(Ae((h,d)=>{h.add(Oe(.055,.05,.22,8),d.skin,0,-.11,0),h.add(Ni(1,.065,.04,.09),d.skin,0,-.24,.03)},.014)),r.push(c)}let a=Wr(.32,.3);return a.position.y=.012,s.add(a),{root:s,body:t,head:e,hat:n,arms:i,legs:r,shadow:a}}function rl(s=!1){let t=s?W_:G_,e=new jt,n=new jt;e.add(n),n.add(t((h,d)=>{h.add(Ni(1,.17,.16,.36),d.white,0,0,0),h.add(Ni(1,.15,.08,.3),d.gullBack,0,.07,-.04),h.add(le(.2,.03,.18),d.gullWing,0,.02,-.38,-.12,0,0),h.add(le(.14,.032,.08),d.gullTip,0,.02,-.46,-.12,0,0,!1)}));let i=new jt;i.position.set(0,.13,.28),n.add(i),i.add(t((h,d)=>{h.add(Ni(.12,1,.95,1.05),d.white,0,0,0);for(let u of[-1,1])h.add(Me(.026),d.black,u*.075,.035,.06,0,0,0,!1),h.add(Me(.008),d.white,u*.08,.045,.08,0,0,0,!1),h.add(le(.05,.012,.012),d.black,u*.07,.07,.06,0,0,u*-.35,!1)}));let r=t((h,d)=>{h.add(il(.035,.17,8).rotateX(Math.PI/2).scale(1,.7,1),d.beak,0,0,.08)},.012),a=t((h,d)=>{h.add(il(.03,.14,8).rotateX(Math.PI/2).scale(1,.5,1),d.beak,0,0,.07),h.add(Me(.016),d.beakSpot,0,-.008,.11,0,0,0,!1)},.012);r.position.set(0,.005,.09),a.position.set(0,-.022,.09),i.add(r,a);let o=[];for(let h of[-1,1]){let d=new jt;d.position.set(h*.13,.05,.04),n.add(d),d.add(t((f,g)=>{f.add(le(.36,.03,.24),g.gullWing,h*.18,0,0)}));let u=new jt;u.position.set(h*.36,0,0),d.add(u),u.add(t((f,g)=>{f.add(le(.3,.026,.19),g.gullWing,h*.15,0,-.02),f.add(le(.13,.028,.15),g.gullTip,h*.32,0,-.04)})),o.push({inner:d,outer:u,s:h})}let l=t((h,d)=>{for(let u of[-1,1])h.add(Oe(.016,.016,.2,5),d.orange,u*.06,-.2,0,0,0,0,!1),h.add(le(.08,.014,.09),d.orange,u*.06,-.3,.03,0,0,0,!1)});n.add(l);let c=Wr(.42,.22);return{root:e,body:n,head:i,beakTop:r,beakBot:a,wings:o,legs:l,shadow:c}}var gh=[()=>new ks(.22,2),()=>new wr(.13,.05,96,12,2,3),()=>new Mr(.24,0).scale(1,1.35,1),()=>new Yi(.22,0),()=>new Zi(.15,.07,14,32),()=>new yr(.1,.18,6,12).rotateZ(.6),()=>{let s=new ks(.22,2),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e),a=1+.22*Math.sin(n*19+i*7)*Math.cos(r*15-i*5);t.setXYZ(e,n*a,i*a,r*a)}return s.computeVertexNormals(),s},()=>new Sr(.26,0)],xh=gh.length,mh=new Map;function Wd(s=0){let t=s%gh.length;if(!mh.has(t)){let a=new ts;a.add(gh[t](),It(16767322,{emissive:6965776}),0,0,0);let o=a.build(new jt,{thickness:.02,shadows:!1});mh.set(t,o.children.map(l=>[l.geometry,l.material.isMeshToonMaterial?null:l.material,l.renderOrder]))}let e=It(16767322,{emissive:6965776}),n=new jt,i=new jt;n.add(i);for(let[a,o,l]of mh.get(t)){let c=new Jt(a,o||e);c.renderOrder=l,i.add(c)}let r=Wr(.3,.3);return{root:n,spin:i,mat:e,shadow:r,dispose(){e.dispose(),r.material.dispose()}}}function Xd(s=.5,t=1){let e=t*9301+49297,n=()=>(e=(e*9301+49297)%233280)/233280;return Ae((i,r)=>{let a=new Yi(s,0).scale(1,.62,.9+n()*.2);i.add(a,n()<.5?r.rockGrey:r.rockTan,0,s*.32,0,0,n()*6,0),i.add(new Yi(s*.45,0).scale(1,.7,1),r.rockDark,s*.62,s*.18,s*.25,0,n()*6,0)},.022)}function qd(s=1){return Ae((t,e)=>{t.add(Oe(.42,.5,.38,14),e.castle,0,.19,0),t.add(Oe(.3,.34,.26,12),e.castle,0,.5,0);for(let n=0;n<6;n++){let i=n/6*Math.PI*2;t.add(le(.08,.08,.08),e.castle,Math.cos(i)*.27,.67,Math.sin(i)*.27,0,-i,0)}t.add(Oe(.01,.01,.42,4),e.stick,0,.82,0,0,0,0,!1),t.add(new Ke(.17,.11).translate(.085,0,0),e.flag,.01,.97,0,0,0,0,!1),t.add(le(.12,.16,.05),e.castleDark,0,.1,.47,0,0,0,!1)},.02*s)}function Yd(s=0){let t=new jt;t.add(Ae((_,m)=>{_.add(Oe(.035,.035,2.5,8),m.pole,0,1.25,0),_.add(Me(.05),m.pole,0,2.52,0)},.016));let e=new jt;e.position.y=2.35,t.add(e);let n=sl(),i=[[n.umbA,n.umbB],[n.umbC,n.umbB],[n.umbD,n.umbA],[n.umbC,n.umbD]][s%4],r=8,a=1.35,o=Math.PI/r,l=[],c=[];for(let _=0;_<r;_++){let m=new oe,p=[0,0,0,Math.sin(-o)*a,0,Math.cos(-o)*a,Math.sin(o)*a,0,Math.cos(o)*a];m.setAttribute("position",new Wt(p,3)),m.computeVertexNormals(),l.push(Vr([[i[_%2],[{geo:m,matrix:null}]]])),c.push(new Wi(.018,.018,2*Math.sin(o)*a,5).rotateZ(Math.PI/2).translate(0,0,Math.cos(o)*a).toNonIndexed())}let h=Vd(l,Di(ye));h.castShadow=!0,h.receiveShadow=!0;let d=Vd(c,X_());e.add(h,d);let u=[],f=new Ot,g=new Ot;for(let _=0;_<r;_++)u.push(new Ot);return{root:t,canopy:e,set(_){let m=te.lerp(1.45,.38,_);f.makeRotationX(m);for(let p=0;p<r;p++)u[p].multiplyMatrices(g.makeRotationY(p/r*Math.PI*2),f);h.pose(u),d.pose(u),e.position.y=te.lerp(2,2.35,_)}}}var Hd=null,X_=()=>Hd||(Hd=new Ee({color:2760984}));function Vd(s,t){let e=Gr(s),n=s.map(r=>({p:r.attributes.position.array.slice(),n:r.attributes.normal.array.slice()}));for(let r of s)r.dispose();let i=new Jt(e,t);return i.pose=r=>{let a=e.attributes.position.array,o=e.attributes.normal.array,l=0;for(let c=0;c<n.length;c++){let h=r[c].elements,d=n[c].p,u=n[c].n;for(let f=0;f<d.length;f+=3){let g=d[f],_=d[f+1],m=d[f+2];a[l+f]=h[0]*g+h[4]*_+h[8]*m+h[12],a[l+f+1]=h[1]*g+h[5]*_+h[9]*m+h[13],a[l+f+2]=h[2]*g+h[6]*_+h[10]*m+h[14];let p=u[f],M=u[f+1],T=u[f+2];o[l+f]=h[0]*p+h[4]*M+h[8]*T,o[l+f+1]=h[1]*p+h[5]*M+h[9]*T,o[l+f+2]=h[2]*p+h[6]*M+h[10]*T}l+=d.length}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()},i}function Zd(s=0){let t=new jt,e=.18+s%3*.06;return t.add(Ae((n,i)=>{for(let o=0;o<9;o++){let l=o/9;n.add(Oe(.13-l*.04,.15-l*.04,.36,9),o%2?i.bark:i.barkDark,Math.sin(l*1.2)*e*2.4,.18+o*.33,0,0,0,-l*e)}let r=Math.sin(1.2)*e*2.4,a=3.1;for(let o=0;o<3;o++)n.add(Me(.09),i.coco,r+Math.cos(o*2.1)*.1,a-.08,Math.sin(o*2.1)*.1);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+s,c=new Ke(.42,1.4,1,4),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)+.7;h.setX(d,h.getX(d)*(1-u/1.6)),h.setZ(d,-u*u*.28)}c.rotateX(-Math.PI/2+.25).translate(0,0,.7),n.add(c,o%2?i.leaf:i.leafDark,r,a,0,0,l,0,!1)}},.02)),t}function $d(s=2.6,t=1){let e=new jt;e.add(Ae((i,r)=>{for(let a of[-1,1])i.add(Oe(.06,.07,.9,8),r.woodDark,a*(t/2+.08),.3,0),i.add(Oe(.06,.07,.6,8),r.woodDark,a*(t/2+.08),.15,s);i.add(Oe(.025,.025,t+.2,6).rotateZ(Math.PI/2),r.rope,0,.7,0)}));let n=new jt;return e.add(n),n.add(Ae((i,r)=>{for(let o=0;o<7;o++)i.add(le(t,.07,s/7-.04),o%2?r.wood:r.woodDark,0,.12,(o+.5)*s/7,0,0,(o%3-1)*.015);for(let o of[-1,1])i.add(le(.07,.09,s),r.woodDark,o*(t/2-.05),.07,s/2)})),{root:e,deck:n,set(i){n.rotation.x=te.lerp(-1.25,0,i)}}}function Jd(s){return Ae((t,e)=>{let n=Math.max(2,Math.round(s/.32));for(let i=0;i<=n;i++){let r=-s/2+i/n*s;t.add(le(.1,.62,.06),e.fence,r,.31,0),t.add(il(.072,.1,4).rotateY(Math.PI/4),e.fence,r,.66,0,0,0,0,!1)}t.add(le(s,.07,.05),e.fenceDark,0,.22,-.05),t.add(le(s,.07,.05),e.fenceDark,0,.48,-.05)},.016)}function Kd(s){let t=new jt;t.add(Ae((n,i)=>{for(let r of[-1,1])n.add(le(.14,.8,.14),i.fenceDark,r*s/2,.4,0),n.add(Me(.09),i.red,r*s/2,.86,0)}));let e=new jt;return e.position.x=-s/2+.08,t.add(e),e.add(Ae((n,i)=>{let r=s-.16,a=4;for(let o=0;o<=a;o++)n.add(le(.09,.58,.05),i.fence,o/a*r,.33,0);n.add(le(r,.07,.05),i.fenceDark,r/2,.2,-.04),n.add(le(r,.07,.05),i.fenceDark,r/2,.5,-.04),n.add(le(Math.hypot(r,.3),.06,.04),i.fenceDark,r/2,.35,-.06,0,0,Math.atan2(.3,r)),n.add(Oe(.04,.04,.1,8).rotateX(Math.PI/2),i.red,r-.06,.4,.06,0,0,0,!1)})),{root:t,leaf:e,set(n){e.rotation.y=-n*1.7}}}function jd(){return Ae((s,t)=>{for(let e of[-1,1])for(let n of[-1,1])s.add(le(.1,2,.1),t.chairWhite,e*.45,1,n*.45,n*.08,0,-e*.08);s.add(le(1,.1,.9),t.chair,0,1.95,0),s.add(le(1,.7,.1),t.chair,0,2.35,-.42);for(let e=0;e<4;e++)s.add(le(.8,.06,.08),t.chairWhite,0,.35+e*.4,.5);s.add(Oe(.025,.025,1.2,6),t.chairWhite,.45,2.9,-.4),s.add(new Ke(.4,.26).translate(.2,0,0),t.flag,.47,3.35,-.4,0,0,0,!1)},.02)}function Qd(s,t=0){return Ae((e,n)=>{if(s==="shell"){e.add(Me(1,.12,.05,.1),n.shell,0,.02,0,0,t,0);for(let i=-2;i<=2;i++)e.add(le(.012,.055,.16),n.shellDark,i*.04,.03,0,0,t+i*.25,0,!1)}else if(s==="star"){for(let i=0;i<5;i++){let r=i/5*Math.PI*2+t;e.add(il(.05,.2,5).rotateZ(-Math.PI/2).translate(.1,0,0).scale(1,.5,1),n.star,0,.025,0,0,r,0)}e.add(Me(.06,1,.5,1),n.star,0,.025,0)}else if(s==="weed")for(let i=0;i<4;i++)e.add(le(.04,.02,.3),n.weed,0,.01,0,0,t+i*.9,0,!1);else s==="bucket"&&(e.add(Oe(.15,.11,.24,14),n.bucket,0,.12,0),e.add(new Zi(.15,.012,5,14,Math.PI),n.black,0,.24,0,0,t,0,!1),e.add(le(.06,.02,.45),n.spade,.25,.04,.05,0,.5,0),e.add(le(.14,.02,.16),n.spade,.35,.04,.24,0,.5,0))},.012)}function tf(s,t=.8){return Ae((e,n)=>{s.forEach((i,r)=>{if(e.add(le(t,.06,.2),r%2?n.wood:n.woodDark,i.x,i.y,i.z,0,i.a,(r%3-1)*.012),r%6===0||r===s.length-1)for(let a of[-1,1]){let o=Math.cos(i.a)*a*(t/2+.04),l=-Math.sin(i.a)*a*(t/2+.04);e.add(Oe(.045,.05,.22,7),n.woodDark,i.x+o,i.y+.02,i.z+l)}})},.014)}var q_=0,al=.26,es={wood:1.6,sand:1,soft:.62,water:.45,mud:.36},_h=-.09,ns=11,yh=-.62,cn=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function vh(s,t,e,n,i,r){let a=i-e,o=r-n,l=a*a+o*o,c=l?((s-e)*a+(t-n)*o)/l:0;c=Math.max(0,Math.min(1,c));let h=e+a*c,d=n+o*c;return{d:Math.hypot(s-h,t-d),t:c,x:h,z:d}}var hn=class s{constructor(t){this.scene=t,this.group=new jt,t.add(this.group),this.level=null,this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.sandMat=It(16777215,{vertexColors:!0}),this.water=this.makeWater(),t.add(this.water)}coast(t,e){if(this.flip){let r=t;t=e,e=r}let n=Math.pow(t**4+e**4,.25),i=Math.atan2(e,t);return 7.05+.32*Math.sin(3*i+1)+.18*Math.sin(5*i+2.3)-n}baseHeight(t,e){let n=this.coast(t,e);if(this.flip){let r=t;t=e,e=r}let i=.035*Math.sin(t*1.3+e*.4)*Math.cos(e*1.1-t*.3)+.02*Math.sin(t*3.1+1)*Math.sin(e*2.7);return-.9+1.06*cn(-1.6,.6,n)+i*cn(-.5,1,n)}heightAt(t,e){let n=this.baseHeight(t,e),i=this.level,r=n<=-.9+1e-9;if(i&&i.stream&&!r){let a=this.streamDist(t,e).d,o=i.stream.w;n=Math.min(n,-.38+(n+.38)*cn(o*.42,o*1.08,a))}if(i&&i.pools&&!r)for(let a of i.pools){let o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);n=Math.min(n,-.3+(n+.3)*cn(.55,1.15,o))}if(i&&i.soft&&(n+=.16*(1-cn(.25,1.15,this.patch(i.soft,t,e)))),i&&i.mud&&(n-=.025*(1-cn(.7,1.05,this.patch(i.mud,t,e)))),i&&i.shallows){let a=cn(.8,1.2,this.patch(i.shallows,t,e));n=_h+(n-_h)*a}return n}patch(t,e,n){let i=9;for(let r of t){let a=r.a||0,o=Math.cos(a),l=Math.sin(a),c=e-r.x,h=n-r.z,d=(c*o+h*l)/r.rx,u=(-c*l+h*o)/r.rz,f=Math.min(i,1.3)/.89;if(d*d+u*u>=f*f)continue;let g=Math.hypot(d,u)*(1+.07*Math.sin(3*Math.atan2(u,d)+r.x*2.1)+.04*Math.sin(5*Math.atan2(u,d)+r.z));g<i&&(i=g)}return i}onWalk(t,e,n=0){let i=this.level;if(!i||!i.walks)return!1;for(let r of i.walks)for(let a=0;a<r.pts.length-1;a++)if(vh(t,e,r.pts[a][0],r.pts[a][1],r.pts[a+1][0],r.pts[a+1][1]).d<(r.w||.8)/2+n)return!0;return!1}wading(t,e){let n=this.level;return!!(n&&n.shallows)&&this.patch(n.shallows,t,e)<1.12&&this.heightAt(t,e)>_h-.07}groundKind(t,e){for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return"wood";let n=this.level;return n?this.onWalk(t,e)?"wood":n.shallows&&this.patch(n.shallows,t,e)<1&&this.heightAt(t,e)<.02?"water":n.mud&&this.patch(n.mud,t,e)<1?"mud":n.soft&&this.patch(n.soft,t,e)<.95?"soft":"sand":"sand"}speedAt(t,e){for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return 1;return this.speedBase(t,e)}groundAt(t,e){let n=this.heightAt(t,e);for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return Math.max(n,i.y+.16);return this.level&&this.level.walks&&this.onWalk(t,e,.05)?Math.max(n,.02)+.07:n}streamDist(t,e){let n=this.level.stream.pts,i={d:1e9};for(let r=0;r<n.length-1;r++){let a=vh(t,e,n[r][0],n[r][1],n[r+1][0],n[r+1][1]);a.d<i.d&&(i=a,i.i=r)}return i}onDeck(t,e,n,i){let r=e-t.x,a=n-t.z,o=r*t.dir[0]+a*t.dir[1],l=r*-t.dir[1]+a*t.dir[0];return o>-.2-i&&o<t.len+.2+i&&Math.abs(l)<t.width/2+i}inside(t,e,n=0){return this.coast(t,e)>n}walkable(t,e){return this.onBridge(t,e)?!0:this.walkableBase(t,e)&&this.passFence(t,e)}onBridge(t,e,n=!1){for(let i of this.toggles)if(i.kind==="bridge"&&(n||i.v>.98)&&this.onDeck(i,t,e,-.12))return!0;return!1}walkableBase(t,e){if(this.coast(t,e)<.25)return!1;let n=al*.7,i=this.level,r=(a,o,l)=>this.heightAt(a,o)<l&&!(i.shallows&&this.wading(a,o));if(!(i.walks&&this.onWalk(t,e,-.1))&&(r(t,e,.045)||r(t+n,e,.03)||r(t-n,e,.03)||r(t,e+n,.03)||r(t,e-n,.03)))return!1;for(let a of this.kidBlocks)if((t-a.x)**2+(e-a.z)**2<(a.r+al)**2)return!1;return!0}passFence(t,e,n=!1){let i=this.fence;if(!i)return!0;let r=vh(t,e,i.a[0],i.a[1],i.b[0],i.b[1]);return r.d>=.1+al?!0:Math.abs(r.t-i.gate)*i.len<i.gw/2-.12-al*.4&&(n||this.gate.v>.9)}speedBase(t,e){let n=this.level;if(!n)return 1;if(n.walks&&this.onWalk(t,e))return es.wood;let i=1;return n.shallows&&(i=Math.min(i,es.water+(1-es.water)*cn(.85,1.12,this.patch(n.shallows,t,e)))),n.mud&&(i=Math.min(i,es.mud+(1-es.mud)*cn(.9,1.08,this.patch(n.mud,t,e)))),n.soft&&(i=Math.min(i,es.soft+(1-es.soft)*cn(.8,1.05,this.patch(n.soft,t,e)))),i}load(t){this.level=t,this.flip=!!t.mirrored;for(let e of[...this.group.children])this.group.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose()});this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.fence=null,this.gate=null,this.group.add(this.makeSand()),this.updateHeightTexture();for(let e of t.things)this.addThing(e);if(t.fence&&this.addFence(t.fence),t.walks)for(let e of t.walks)this.addWalk(e);this.addTufts(),this.batchStatics()}batchStatics(){let t=new Set;for(let l of this.toggles)(l.obj.root||l.obj).traverse(c=>t.add(c));this.group.updateMatrixWorld(!0);let e=new Ot().copy(this.group.matrixWorld).invert(),n=new Map,i=[],r=new Ot,a=new Nt,o=new U;this.group.traverse(l=>{if(!l.isMesh||t.has(l)||l.isInstancedMesh)return;let c=l.material,h,d,u;if(c===Di(c.side))u="color",d=c;else if(dh(c))u="plain",d=Di(c.side);else if(c.side===Le&&l.geometry.attributes.oNormal)u="outline",d=c;else return;h=(u==="outline"?"o":"c")+d.uuid,n.has(h)||n.set(h,{target:d,outline:u==="outline",geos:[],cast:!1,recv:!1});let f=n.get(h);r.multiplyMatrices(e,l.matrixWorld);let g=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();if(u==="plain"&&(g=Vr([[c,[{geo:g,matrix:null}]]])),g.applyMatrix4(r),u==="outline"){a.getNormalMatrix(r);let _=g.attributes.oNormal;for(let m=0;m<_.count;m++)o.fromBufferAttribute(_,m).applyMatrix3(a).normalize(),_.setXYZ(m,o.x,o.y,o.z)}for(let _ of Object.keys(g.attributes))["position","normal","color","oNormal"].includes(_)||g.deleteAttribute(_);f.geos.push(g),f.cast=f.cast||l.castShadow,f.recv=f.recv||l.receiveShadow||u!=="outline",i.push(l)});for(let l of i)l.parent.remove(l),l.geometry.dispose();for(let l of n.values()){let c=Gr(l.geos);for(let d of l.geos)d.dispose();let h=new Jt(c,l.target);h.castShadow=l.cast,h.receiveShadow=!l.outline&&l.recv,l.outline&&(h.renderOrder=-1),h.name="statics",this.group.add(h)}}static footprint(t){switch(t.t){case"rock":return t.r*.95;case"castle":return .48;case"palm":return .2;case"lifeguard":return .7;case"umbrella":return .08;case"deco":return t.k==="bucket"?.18:0;default:return 0}}bridgeAt(t){let e=this.streamDist(t.x,t.z),n=this.level.stream.pts,i=e.i,r=n[i+1][0]-n[i][0],a=n[i+1][1]-n[i][1],o=Math.hypot(r,a);r/=o,a/=o;let l=-a,c=r;l+c>0&&(l=-l,c=-c);let h=t.len||2.6,d=1,u=e.x-l*h/2,f=e.z-c*h/2,g=Math.max(this.heightAt(u,f),this.heightAt(u+l*h,f+c*h),.06)-.02;return{kind:"bridge",x:u,z:f,y:g,dir:[l,c],len:h,width:d,on:!!t.down,v:t.down?1:0,tapR:1.4,tapY:.3,tapX:e.x,tapZ:e.z}}fenceAt(t){let[e,n]=t.a,[i,r]=t.b,a=Math.hypot(i-e,r-n),o=(i-e)/a,l=(r-n)/a;this.fence={a:t.a,b:t.b,gate:t.gate,gw:t.gw,len:a};let c=e+o*t.gate*a,h=n+l*t.gate*a;return this.gate={kind:"gate",x:c,z:h,y:this.heightAt(c,h),on:!1,v:0,tapR:1.1,tapY:.4},this.toggles.push(this.gate),{len:a,dx:o,dz:l,ang:Math.atan2(-l,o)}}addThing(t){let e=this.heightAt(t.x,t.z),n=s.footprint(t);n&&this.kidBlocks.push({x:t.x,z:t.z,r:n});let i=null;switch(t.t){case"rock":i=Xd(t.r,Math.round(t.x*7+t.z*3));break;case"castle":i=qd(),i.rotation.y=Math.atan2(1,1);break;case"palm":{i=Zd(t.seed||0);let r=(t.seed||0)*1.7+.8;i.rotation.y=r;let a=.18+(t.seed||0)%3*.06,o=Math.sin(1.2)*a*2.4,l=t.x+Math.cos(r)*o,c=t.z-Math.sin(r)*o;this.gullBlocks.push({x:l,z:c,r:1.15,h:3.4,on:()=>!0});break}case"lifeguard":i=jd(),i.rotation.y=Math.PI/4,this.gullBlocks.push({x:t.x,z:t.z,r:.9,h:3.5,on:()=>!0});break;case"deco":i=Qd(t.k,t.x*3+t.z);break;case"umbrella":{let r=Yd(t.c||0);i=r.root;let a={kind:"umbrella",x:t.x,z:t.z,y:e,obj:r,on:!!t.open,v:t.open?1:0,tapR:1.1,tapY:1.6};r.set(a.v),this.toggles.push(a),this.gullBlocks.push({x:t.x,z:t.z,r:1.35,h:2.7,on:()=>a.v>.5,soft:()=>a.v});break}case"bridge":{let r=this.bridgeAt(t),a=$d(r.len,r.width);r.obj=a,i=a.root,i.position.set(r.x,r.y,r.z),i.rotation.y=Math.atan2(r.dir[0],r.dir[1]),a.set(r.v),this.toggles.push(r),this.group.add(i);return}}i&&(i.position.set(t.x,e,t.z),this.group.add(i))}addFence(t){let[e,n]=t.a,{len:i,dx:r,dz:a,ang:o}=this.fenceAt(t),l=t.gate*i-t.gw/2,c=t.gate*i+t.gw/2;for(let[u,f]of[[0,l],[c,i]]){if(f-u<.2)continue;let g=(u+f)/2,_=Jd(f-u),m=e+r*g,p=n+a*g;_.position.set(m,this.heightAt(m,p),p),_.rotation.y=o,this.group.add(_)}let h=this.gate,d=h.obj=Kd(t.gw);d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=o,this.group.add(d.root),d.set(0)}addWalk(t){let e=[];for(let i=0;i<t.pts.length-1;i++){let[r,a]=t.pts[i],[o,l]=t.pts[i+1],c=Math.hypot(o-r,l-a),h=Math.max(1,Math.round(c/.24)),d=Math.atan2(o-r,l-a);for(let u=i?1:0;u<=h;u++){let f=r+(o-r)*u/h,g=a+(l-a)*u/h;e.push({x:f,z:g,a:d,y:Math.max(this.heightAt(f,g),.02)+.04})}}let n=tf(e,t.w||.8);n.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.group.add(n)}addTufts(){let t=It(9225829,{side:ye}),e=It(6199882,{side:ye}),n=new Xi(.05,.4,3).translate(0,.2,0),i=11,r=()=>(i=i*16807%2147483647)/2147483647,a=[],o=[];for(let l=0;l<60;l++){let c=r()*Math.PI*2,h=Math.cos(c)*6.3,d=Math.sin(c)*6.3;if(h+d>1)continue;let u=0;for(;this.coast(h*(1+u),d*(1+u))>.9&&u<.4;)u+=.02;let f=h*(1+u),g=d*(1+u);if(!(this.heightAt(f,g)<.1))for(let _=0;_<4;_++){let m=n.clone().rotateZ((r()-.5)*.7).rotateY(r()*6).translate(f+(r()-.5)*.25,this.heightAt(f,g)-.02,g+(r()-.5)*.25);(_%2?a:o).push(m)}}for(let[l,c]of[[a,t],[o,e]]){if(!l.length)continue;let h=Y_(l),d=new Jt(h,c);d.castShadow=!0,this.group.add(d)}}makeSand(){let e=new Ke(ns*2,ns*2,176,176).rotateX(-Math.PI/2),n=e.attributes.position,i=new Float32Array(n.count*3),r=new bt(15323030),a=new bt(13808762),o=new bt(12162654),l=new bt(13217914),c=new bt,h=new bt,d=new bt(7228462),u=new bt(9924680),f=new bt(9139552),g=new bt(16180148),_=new bt(14862220);for(let T=0;T<n.count;T++){let v=n.getX(T),w=n.getZ(T),b=this.heightAt(v,w);n.setY(T,b),b>.16?c.copy(r):b>.05?c.copy(a).lerp(r,(b-.05)/.11):b>0?c.copy(o).lerp(a,b/.05):c.copy(l).lerp(o,Math.max(0,1+b/.25));let A=this.level;if(A.soft){let R=1-cn(.7,1.05,this.patch(A.soft,v,w));R>0&&(h.copy(g).lerp(_,Math.sin(v*7+w*5+Math.sin(w*3)*1.5)>.55?1:0),c.lerp(h,R))}if(A.mud){let R=this.patch(A.mud,v,w);if(R<1.06){h.copy(u).lerp(d,cn(.95,.55,R));let I=Math.sin(v*4.1+1.3)*Math.sin(w*3.7-.4);R<.8&&I>.72&&h.copy(f),c.lerp(h,1-cn(.97,1.06,R))}}let x=Math.sin(v*12.9898+w*78.233)*43758.5453,S=1-(x-Math.floor(x))*.05;i[T*3]=c.r*S,i[T*3+1]=c.g*S,i[T*3+2]=c.b*S}e.setAttribute("color",new he(i,3)),e.computeVertexNormals();let m=e.index.array,p=[];for(let T=0;T<m.length;T+=3){let v=m[T],w=m[T+1],b=m[T+2];(n.getY(v)>yh||n.getY(w)>yh||n.getY(b)>yh)&&p.push(v,w,b)}e.setIndex(p);let M=new Jt(e,this.sandMat);return M.receiveShadow=!0,M}makeWater(){this.hData=new Uint8Array(256*256*4),this.hTex=new ri(this.hData,256,256,Xe),this.hTex.magFilter=this.hTex.minFilter=Pe,this.hTex.needsUpdate=!0,this.waterUniforms={uTime:{value:0},uH:{value:this.hTex},uExt:{value:ns},uTint:{value:new bt(1,1,1)},uDeep:{value:new bt(4169680)},uShallow:{value:new bt(8378086)},uFoam:{value:new bt(16645366)}};let e=new je({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
        uniform float uTime, uExt; uniform sampler2D uH; uniform vec3 uTint, uDeep, uShallow, uFoam; varying vec3 vW;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        void main() {
          vec2 uv = (vW.xz + uExt) / (2.0 * uExt);
          float h = -1.0;
          if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) h = texture2D(uH, uv).r * 1.6 - 1.1;
          float depth = -h;                    // how far below the surface the sand is
          if (depth < -0.02) discard;
          float k = smoothstep(0.02, 0.55, depth);
          vec3 c = mix(uShallow, uDeep, k);
          // banded like the toon shading: snap the mix into three steps
          c = mix(uShallow, uDeep, floor(k * 3.0 + 0.5) / 3.0);
          // foam where it is shallow, breathing in and out like little waves
          float wob = sin(vW.x * 2.3 + uTime * 1.3) * 0.5 + sin(vW.z * 2.9 - uTime * 1.1) * 0.5;
          float edge = 0.07 + 0.035 * sin(uTime * 1.4 + wob * 1.5);
          float foam = 1.0 - smoothstep(edge - 0.02, edge, depth);
          float ring = smoothstep(0.012, 0.0, abs(depth - (0.13 + 0.05 * sin(uTime * 1.4 - 1.3 + wob)))) * 0.75 * (1.0 - k);
          c = mix(c, uFoam, max(foam, ring));
          // a few drifting sparkles on the open water
          vec2 g = floor(vW.xz * 3.0 + vec2(uTime * 0.15, uTime * 0.07));
          float s = step(0.985, hash(g)) * (0.5 + 0.5 * sin(uTime * 3.0 + hash(g + 1.0) * 6.28)) * k;
          c = mix(c, vec3(1.0), s * 0.8);
          float a = mix(0.62, 0.95, k);
          a = mix(a, 1.0, smoothstep(0.42, 0.58, depth));   // solid where it is deep: the sand under there is not drawn
          a = max(a, foam);
          gl_FragColor = vec4(c * uTint, a);
        }`}),n=new Jt(new Ke(400,400).rotateX(-Math.PI/2),e);return n.position.y=q_,n.renderOrder=2,n}updateHeightTexture(){let e=this.hData;for(let n=0;n<256;n++)for(let i=0;i<256;i++){let r=-ns+(i+.5)/256*2*ns,a=-ns+(n+.5)/256*2*ns,o=this.heightAt(r,a),l=Math.max(0,Math.min(255,Math.round((o+1.1)/1.6*255))),c=(n*256+i)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}this.hTex.needsUpdate=!0}update(t,e,n){this.waterUniforms.uTime.value=e,this.waterUniforms.uTint.value.copy(n);let i=!1;for(let r of this.toggles){let a=r.on?1:0;if(Math.abs(r.v-a)>.001){let o=r.kind==="umbrella"?r.on?3.2:2.2:r.kind==="bridge"?1.6:2.2;r.v+=Math.sign(a-r.v)*Math.min(Math.abs(a-r.v),t*o);let l=r.v;r.kind==="umbrella"&&r.on&&(l=Math.min(1.08,l*1.08-(l>.9?(l-.9)*.8:0))),r.obj.set(l),i=!0,Math.abs(r.v-a)<=.001&&(r.v=a,r.obj.set(a),r.settled=!0)}}return i}};function Y_(s){let t=0;for(let a of s)t+=(a.index?a.toNonIndexed():a).attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),i=0;for(let a of s)a.index&&(a=a.toNonIndexed()),a.computeVertexNormals(),e.set(a.attributes.position.array,i*3),n.set(a.attributes.normal.array,i*3),i+=a.attributes.position.count;let r=new oe;return r.setAttribute("position",new he(e,3)),r.setAttribute("normal",new he(n,3)),r}function ef(s){let t=Object.create(hn.prototype);t.level=s,t.flip=!!s.mirrored,t.toggles=[],t.kidBlocks=[],t.gullBlocks=[],t.fence=null,t.gate=null;for(let e of s.things){let n=hn.footprint(e);n&&t.kidBlocks.push({x:e.x,z:e.z,r:n}),e.t==="bridge"&&t.toggles.push(t.bridgeAt(e))}return s.fence&&t.fenceAt(s.fence),t}var it=Math.round(75),Ys=class{constructor(t){this.world=t,this.n=it,this.open=new Uint8Array(it*it),this.best=new Uint8Array(it*it),this.cost=new Float32Array(it*it).fill(1),this.minC=1,this.g=new Float32Array(it*it),this.from=new Int32Array(it*it),this.seen=new Uint32Array(it*it),this.done=new Uint32Array(it*it),this.gen=0,this.heap=new Mh}fresh(){return++this.gen>=4294967280&&(this.seen.fill(0),this.done.fill(0),this.gen=1),this.heap.clear(),this.gen}cx(t){return Math.floor((t- -7.5)/.2)}wx(t){return-7.5+(t+.5)*.2}rebuild(){let t=this.world;if(this.baseFor!==t.level){this.base=this.base||new Uint8Array(it*it),this.baseCost=this.baseCost||new Float32Array(it*it);for(let r=0;r<it;r++){let a=this.wx(r);for(let o=0;o<it;o++){let l=this.wx(o),c=r*it+o;this.base[c]=t.walkableBase(l,a)?1:0,this.baseCost[c]=1/t.speedBase(l,a)}}this.touch=[];let n=t.fence,i=t.toggles.filter(r=>r.kind==="bridge");for(let r=0;r<it*it;r++){let a=this.wx(r%it),o=this.wx(r/it|0);(i.some(l=>t.onDeck(l,a,o,.05))||n&&!t.passFence(a,o,!0)||n&&!t.passFence(a,o))&&this.touch.push(r)}this.baseFor=t.level}this.cost.set(this.baseCost),this.open.set(this.base),this.best.set(this.base);for(let n of this.touch){let i=this.wx(n%it),r=this.wx(n/it|0),a=t.onBridge(i,r),o=t.onBridge(i,r,!0);this.open[n]=a||this.base[n]&&t.passFence(i,r)?1:0,this.best[n]=o||this.base[n]&&t.passFence(i,r,!0)?1:0;for(let l of t.toggles)if(l.kind==="bridge"&&l.v>.98&&t.onDeck(l,i,r,0)){this.cost[n]=1;break}}let e=1;for(let n=0;n<this.cost.length;n++)this.cost[n]<e&&(e=this.cost[n]);this.minC=e}adopt(t){!t||t.baseFor!==this.world.level||(this.base=new Uint8Array(t.base),this.baseCost=new Float32Array(t.baseCost),this.touch=t.touch,this.baseFor=t.baseFor)}fill(t){let e=this.world;for(let n=0;n<it;n++)for(let i=0;i<it;i++)t[n*it+i]=e.walkable(this.wx(i),this.wx(n))?1:0}free(t,e,n=this.open){let i=this.cx(t),r=this.cx(e);return i<0||r<0||i>=it||r>=it?!1:n[r*it+i]===1}nearestFree(t,e,n=this.open,i=18){let r=this.cx(t),a=this.cx(e),o=null,l=1e9;for(let c=0;c<=i;c++){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){if(Math.max(Math.abs(d),Math.abs(h))!==c)continue;let u=r+d,f=a+h;if(u<0||f<0||u>=it||f>=it||n[f*it+u]!==1)continue;let g=d*d+h*h;g<l&&(l=g,o=[this.wx(u),this.wx(f)])}if(o)return o}return null}clear(t,e,n,i,r=this.open){let a=this.cx(t),o=this.cx(e),l=this.cx(n),c=this.cx(i),h=(v,w)=>v>=0&&w>=0&&v<it&&w<it&&r[w*it+v]===1;if(!h(a,o))return!1;let d=n-t,u=i-e,f=d>0?1:-1,g=u>0?1:-1,_=d?Math.abs(.2/d):1/0,m=u?Math.abs(.2/u):1/0,p=d?(d>0?-7.5+(a+1)*.2-t:t-(-7.5+a*.2))/Math.abs(d):1/0,M=u?(u>0?-7.5+(o+1)*.2-e:e-(-7.5+o*.2))/Math.abs(u):1/0,T=Math.abs(l-a)+Math.abs(c-o)+2;for(;(a!==l||o!==c)&&T-- >0;){if(Math.abs(p-M)<1e-9){if(!h(a+f,o)||!h(a,o+g))return!1;a+=f,o+=g,p+=_,M+=m}else p<M?(a+=f,p+=_):(o+=g,M+=m);if(!h(a,o))return!1}return!0}path(t,e,n,i,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[n,i];if(!this.free(n,i,r)&&(o=this.nearestFree(n,i,r),!o))return null;if(this.clear(a[0],a[1],o[0],o[1],r))return[o];let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*it+l,f=d*it+h,g=this.g,_=this.from,m=this.seen,p=this.done,M=this.fresh(),T=this.heap,v=I=>{let N=I%it,D=I/it|0,P=Math.abs(N-h),L=Math.abs(D-d);return Math.max(P,L)+.4142*Math.min(P,L)};g[u]=0,_[u]=-1,m[u]=M,T.push(u,v(u));let w=!1;for(;T.size;){let I=T.pop();if(p[I]===M)continue;if(I===f){w=!0;break}p[I]=M;let N=I%it,D=I/it|0;for(let P=-1;P<=1;P++)for(let L=-1;L<=1;L++){if(!L&&!P)continue;let k=N+L,V=D+P;if(k<0||V<0||k>=it||V>=it)continue;let Z=V*it+k;if(r[Z]!==1||p[Z]===M||L&&P&&(r[D*it+k]!==1||r[V*it+N]!==1))continue;let O=g[I]+(L&&P?1.4142:1);(m[Z]!==M||O<g[Z])&&(m[Z]=M,g[Z]=O,_[Z]=I,T.push(Z,O+v(Z)))}}if(!w)return null;let b=[];for(let I=f;I!==-1&&I!==u;I=_[I])b.push([this.wx(I%it),this.wx(I/it|0)]);b.reverse(),b[b.length-1]=o;let A=[],x=a[0],S=a[1],R=0;for(;R<b.length;){let I=R;for(let N=b.length-1;N>R;N--)if(this.clear(x,S,b[N][0],b[N][1],r)){I=N;break}A.push(b[I]),x=b[I][0],S=b[I][1],R=I+1}return A}costAt(t,e){let n=Math.min(it-1,Math.max(0,this.cx(t))),i=Math.min(it-1,Math.max(0,this.cx(e)));return this.cost[i*it+n]}segTime(t,e,n,i){let r=Math.hypot(n-t,i-e);if(r<1e-6)return 0;let a=Math.max(1,Math.ceil(r/(.2*.5))),o=0;for(let l=0;l<a;l++){let c=(l+.5)/a;o+=this.costAt(t+(n-t)*c,e+(i-e)*c)}return o*r/a}pathTime(t,e,n){if(!n)return 1/0;let i=0,r=t,a=e;for(let o of n)i+=this.segTime(r,a,o[0],o[1]),r=o[0],a=o[1];return i}fastPath(t,e,n,i,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[n,i];if(!this.free(n,i,r)&&(o=this.nearestFree(n,i,r),!o))return null;let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*it+l,f=d*it+h,g=this.cost,_=this.minC,m=this.g,p=this.from,M=this.seen,T=this.done,v=this.fresh(),w=this.heap,b=D=>{let P=D%it,L=D/it|0,k=Math.abs(P-h),V=Math.abs(L-d);return(Math.max(k,V)+.4142*Math.min(k,V))*_};m[u]=0,p[u]=-1,M[u]=v,w.push(u,b(u));let A=!1;for(;w.size;){let D=w.pop();if(T[D]===v)continue;if(D===f){A=!0;break}T[D]=v;let P=D%it,L=D/it|0;for(let k=-1;k<=1;k++)for(let V=-1;V<=1;V++){if(!V&&!k)continue;let Z=P+V,O=L+k;if(Z<0||O<0||Z>=it||O>=it)continue;let X=O*it+Z;if(r[X]!==1||T[X]===v||V&&k&&(r[L*it+Z]!==1||r[O*it+P]!==1))continue;let J=m[D]+(V&&k?1.4142:1)*(g[D]+g[X])*.5;(M[X]!==v||J<m[X])&&(M[X]=v,m[X]=J,p[X]=D,w.push(X,J+b(X)))}}if(!A)return null;let x=[a],S=[];for(let D=f;D!==-1&&D!==u;D=p[D])S.push([this.wx(D%it),this.wx(D/it|0)]);S.reverse(),S.length?S[S.length-1]=o:S.push(o),x.push(...S);let R=[0];for(let D=1;D<x.length;D++)R.push(R[D-1]+this.segTime(x[D-1][0],x[D-1][1],x[D][0],x[D][1]));let I=[],N=0;for(;N<x.length-1;){let D=x.length-1;for(;D>N+1&&!(this.clear(x[N][0],x[N][1],x[D][0],x[D][1],r)&&this.segTime(x[N][0],x[N][1],x[D][0],x[D][1])<=R[D]-R[N]+.02);D--);I.push(x[D]),N=D}return I}flood(t,e,n=this.open,i=!1){let r=[t,e];if(!this.free(t,e,n)&&(r=this.nearestFree(t,e,n,6),!r))return null;let a=this.cx(r[1])*it+this.cx(r[0]),o=this.cost,l=new Float32Array(it*it).fill(1e9),c=new Int32Array(it*it).fill(-1),h=new Uint8Array(it*it),d=this.heap;for(d.clear(),l[a]=0,d.push(a,0);d.size;){let u=d.pop();if(h[u])continue;h[u]=1;let f=u%it,g=u/it|0;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){if(!m&&!_)continue;let p=f+m,M=g+_;if(p<0||M<0||p>=it||M>=it)continue;let T=M*it+p;if(n[T]!==1||h[T]||m&&_&&(n[g*it+p]!==1||n[M*it+f]!==1))continue;let v=m&&_?1.4142:1;i&&(v*=(o[u]+o[T])*.5);let w=l[u]+v;w<l[T]&&(l[T]=w,c[T]=u,d.push(T,w))}}return{start:r,S:a,g:l,from:c,arr:n,weighted:i}}routeFrom(t,e,n){if(!t)return null;let i=t.arr,r=[e,n];if(!this.free(e,n,i)&&(r=this.nearestFree(e,n,i),!r))return null;let a=this.cx(r[1])*it+this.cx(r[0]);if(t.g[a]>=1e9)return null;if(!t.weighted&&this.clear(t.start[0],t.start[1],r[0],r[1],i))return[r];let o=[];for(let l=a;l!==-1&&l!==t.S;l=t.from[l])o.push([this.wx(l%it),this.wx(l/it|0)]);return o.reverse(),o.length?o[o.length-1]=r:o.push(r),t.weighted?this.pullFast([t.start,...o],i):this.pull(t.start,o,i)}routeTo(t,e,n){if(!t)return null;let i=t.arr,r=[e,n];if(!this.free(e,n,i)&&(r=this.nearestFree(e,n,i,6),!r))return null;let a=this.cx(r[1])*it+this.cx(r[0]);if(t.g[a]>=1e9)return null;let o=t.start;if(!t.weighted&&this.clear(r[0],r[1],o[0],o[1],i))return[o];let l=[];for(let c=t.from[a];c!==-1&&c!==t.S;c=t.from[c])l.push([this.wx(c%it),this.wx(c/it|0)]);return l.push(o),t.weighted?this.pullFast([r,...l],i):this.pull(r,l,i)}pull(t,e,n){let i=[],r=t[0],a=t[1],o=0;for(;o<e.length;){let l=o;for(let c=e.length-1;c>o;c--)if(this.clear(r,a,e[c][0],e[c][1],n)){l=c;break}i.push(e[l]),r=e[l][0],a=e[l][1],o=l+1}return i}pullFast(t,e){let n=[0];for(let a=1;a<t.length;a++)n.push(n[a-1]+this.segTime(t[a-1][0],t[a-1][1],t[a][0],t[a][1]));let i=[],r=0;for(;r<t.length-1;){let a=t.length-1;for(;a>r+1&&!(this.clear(t[r][0],t[r][1],t[a][0],t[a][1],e)&&this.segTime(t[r][0],t[r][1],t[a][0],t[a][1])<=n[a]-n[r]+.02);a--);i.push(t[a]),r=a}return i}length(t,e,n){if(!n)return 1/0;let i=0,r=t,a=e;for(let o of n)i+=Math.hypot(o[0]-r,o[1]-a),r=o[0],a=o[1];return i}},Mh=class{constructor(){this.k=[],this.p=[]}clear(){this.k.length=0,this.p.length=0}get size(){return this.k.length}push(t,e){let n=this.k,i=this.p,r=n.length;for(n.push(t),i.push(e);r>0;){let a=r-1>>1;if(i[a]<=e)break;n[r]=n[a],i[r]=i[a],r=a}n[r]=t,i[r]=e}pop(){let t=this.k,e=this.p,n=t[0],i=t.pop(),r=e.pop();if(t.length){let a=0;for(;;){let o=2*a+1,l=o+1,c=a,h=r;if(o<t.length&&e[o]<h&&(c=o,h=e[o]),l<t.length&&e[l]<h&&(c=l,h=e[l]),c===a)break;t[a]=t[c],e[a]=e[c],a=c}t[a]=i,e[a]=r}return n}};var xn=2.4,Z_=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},ol=class{constructor(t,e,n,i){this.world=e,this.grid=n,this.audio=i,this.m=Gd(),this.root=this.m.root,this.root.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(this.root),this.pos=new U,this.heading=Math.PI*1.25,this.speed=0,this.path=[],this.goal=null,this.phase=0,this.lastStep=0,this.mood=null,this.moodT=0,this.holding=null,this.slipT=0,this.avoid=[],this.ground="sand"}get busy(){return this.slipT>0||this.mood==="wipe"}slip(){if(this.slipT>0)return;this.slipT=.85;let t=Math.max(this.speed,1.2)*1.25;this.slideX=Math.sin(this.heading)*t,this.slideZ=Math.cos(this.heading)*t,this.mood=null}place(t,e){let n=this.grid.nearestFree(t,e)||[t,e];this.pos.set(n[0],this.world.groundAt(n[0],n[1]),n[1]),this.path=[],this.goal=null,this.speed=0,this.heading=Math.atan2(-1,-1),this.mood=null,this.sync()}walkTo(t,e){let n=this.grid.path(this.pos.x,this.pos.z,t,e);return!n||!n.length?!1:(this.path=n,this.goal=n[n.length-1],!0)}stop(){this.path=[],this.goal=null}get moving(){return this.path.length>0}remaining(){return this.path.length?this.grid.length(this.pos.x,this.pos.z,this.path):0}replan(){if(this.goal){let t=this.goal;this.walkTo(t[0],t[1])||this.stop()}}setMood(t,e=1.6){this.mood=t,this.moodT=e}update(t,e){if(this.slipT>0)return this.slipping(t,e);let n=0,i=0,r=0;if(this.path.length&&!this.mood){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);for(let m of this.avoid){let p=m.x-this.pos.x,M=m.z-this.pos.z,T=Math.hypot(p,M);if(T>.85||T<.001||(p*f+M*g)/Math.max(_,.001)<-.15)continue;let w=Math.sign(p*g-M*f)||1,b=(.85-T)/.85*1.6;i+=g/Math.max(_,.001)*w*b-p/T*b*.6,r+=-f/Math.max(_,.001)*w*b-M/T*b*.6}if(_<(i||r?.22:.06))this.path.shift(),this.path.length||(this.goal=null);else{n=xn*this.world.speedAt(this.pos.x,this.pos.z)*Math.min(1,.35+_*1.2+(this.path.length>1?1:0));let p=Math.atan2(f,g)-this.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.heading+=p*Math.min(1,t*12),n*=1-Math.min(.7,Math.abs(p)/Math.PI)}}if(this.speed+=(n-this.speed)*Math.min(1,t*10),this.speed>.01&&this.path.length){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);if(i||r){f=f/_+i,g=g/_+r;let v=Math.hypot(f,g)||1;f/=v,g/=v,_=Math.max(_,.3)}else f/=_,g/=_;let m=Math.min(_,this.speed*t),p=this.pos.x+f*m,M=this.pos.z+g*m;(i||r)&&(this.heading+=Z_(Math.atan2(f,g)-this.heading)*Math.min(1,t*8));let T=this.grid;T.free(p,M)||!T.free(this.pos.x,this.pos.z)?(this.pos.x=p,this.pos.z=M,this.blocked=0):T.free(p,this.pos.z)?this.pos.x=p:T.free(this.pos.x,M)?this.pos.z=M:++this.blocked>3?(this.blocked=0,this.stop()):this.replan()}else this.path.length||(this.speed*=.8);let a=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(a-this.pos.y)*Math.min(1,t*14);let o=Math.min(1,this.speed/xn),l=this.ground==="mud"||this.ground==="water";this.phase+=t*(4+7*o)*(o>.05?1:0);let c=Math.sin(this.phase*1.5)*.65*(l&&o>.05?Math.min(1,o*2.2):o),h=this.m;h.legs[0].rotation.x=c,h.legs[1].rotation.x=-c,h.arms[0].rotation.x=-c*.8,h.arms[1].rotation.x=c*.8,h.arms[0].rotation.z=-.35,h.arms[1].rotation.z=.35,h.body.position.y=Math.abs(Math.cos(this.phase*1.5))*.05*o,h.body.rotation.z=Math.sin(this.phase*1.5)*.05*o,h.head.rotation.y=0,h.head.rotation.x=0;let d=Math.floor(this.phase*1.5/Math.PI);if(o>.25&&d!==this.lastStep&&(this.lastStep=d,this.ground=this.world.groundKind(this.pos.x,this.pos.z),this.audio.step(this.ground)),o<.05&&!this.mood&&(h.body.position.y=Math.sin(e*2.2)*.008,h.head.rotation.y=Math.sin(e*.7)*.25),this.mood){this.moodT-=t;let u=e*9;if(this.mood==="cheer")h.body.position.y=Math.abs(Math.sin(u*.7))*.16,h.arms[0].rotation.z=-2.7,h.arms[1].rotation.z=2.7,h.arms[0].rotation.x=h.arms[1].rotation.x=0,h.legs[0].rotation.x=h.legs[1].rotation.x=0,this.holding&&this.holding.position.set(this.pos.x,this.pos.y+1.25+h.body.position.y,this.pos.z);else if(this.mood==="wave")h.arms[1].rotation.z=2.4+Math.sin(u)*.45,h.head.rotation.x=-.25;else if(this.mood==="shrug"){let f=Math.sin(Math.min(1,(1.6-this.moodT)*2)*Math.PI);h.arms[0].rotation.z=-.35-f*.9,h.arms[1].rotation.z=.35+f*.9,h.body.position.y=-f*.03,h.head.rotation.z=f*.15}else this.mood==="wipe"?(h.arms[0].rotation.x=h.arms[1].rotation.x=-2.2+Math.sin(u*1.3)*.25,h.arms[0].rotation.z=-.5,h.arms[1].rotation.z=.5,h.head.rotation.y=Math.sin(u*.9)*.35,h.legs[0].rotation.x=h.legs[1].rotation.x=0):this.mood==="dance"&&(h.body.rotation.z=Math.sin(u*.6)*.22,h.body.position.y=Math.abs(Math.sin(u*.6))*.12,h.arms[0].rotation.z=-1.6-Math.sin(u*.6)*.8,h.arms[1].rotation.z=1.6-Math.sin(u*.6)*.8,this.heading+=t*3);this.moodT<=0&&(this.mood=null,h.head.rotation.z=0,h.body.rotation.z=0)}return this.sync(),!0}slipping(t,e){this.slipT-=t;let n=Math.max(0,this.slipT/.85),i=this.pos.x+this.slideX*n*t,r=this.pos.z+this.slideZ*n*t;this.grid.free(i,r)&&(this.pos.x=i,this.pos.z=r),this.heading+=t*13*n+t*2,this.speed=0;let o=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,t*14);let l=this.m;return l.arms[0].rotation.z=-1.5,l.arms[1].rotation.z=1.5,l.arms[0].rotation.x=l.arms[1].rotation.x=0,l.legs[0].rotation.x=.4,l.legs[1].rotation.x=-.4,l.body.rotation.z=Math.sin(e*20)*.18*n,l.body.position.y=0,this.slipT<=0&&(this.slipT=0,l.body.rotation.z=0,this.replan()),this.sync(),!0}sync(){this.root.position.copy(this.pos),this.root.rotation.y=this.heading}};var ll=(s=0)=>(t,e)=>t+e<s,un=[{name:"First Beach",kid:{x:4.2,z:4.2},gulls:[{x:-9.5,z:-5},{x:-8.2,z:-8.2},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-1.4,z:-2.2,open:!1,c:0},{t:"rock",x:.2,z:1.6,r:.55},{t:"rock",x:-2.6,z:-.6,r:.45},{t:"rock",x:2.2,z:-3.1,r:.5},{t:"deco",k:"bucket",x:3.2,z:1.2},{t:"deco",k:"star",x:-1.2,z:3.6},{t:"deco",k:"shell",x:-4.2,z:1.8},{t:"deco",k:"shell",x:1.4,z:-1},{t:"deco",k:"weed",x:-3.6,z:-4}],spawn:{near:3.5,far:8}},{name:"Castles",kid:{x:4.4,z:4},gulls:[{x:-9.6,z:-5.6},{x:-8.5,z:-9},{x:-5.4,z:-9.8}],things:[{t:"castle",x:-5,z:3.6},{t:"castle",x:-4,z:2.7},{t:"castle",x:-3,z:1.8},{t:"castle",x:-.6,z:-.4},{t:"castle",x:.4,z:-1.3},{t:"castle",x:1.4,z:-2.2},{t:"castle",x:3.8,z:-4.4},{t:"castle",x:4.8,z:-5.3},{t:"palm",x:-2.2,z:-2.8},{t:"palm",x:2.6,z:2.4,seed:2},{t:"rock",x:-4.6,z:-1.4,r:.5},{t:"rock",x:.8,z:-5,r:.45},{t:"deco",k:"star",x:1.8,z:4.4},{t:"deco",k:"shell",x:-3.4,z:-4.6},{t:"deco",k:"bucket",x:-1,z:2}],mud:[{x:-1.75,z:.75,rx:1.5,rz:1,a:.83},{x:2,z:.5,rx:1.4,rz:.95,a:.4},{x:-3.6,z:-2.6,rx:1.2,rz:.85,a:-.5}],mudAlt:[{from:0,to:{x:2.6,z:-3.3}}],spawn:{near:4,far:9,prefer:ll(-.5),preferChance:.75}},{name:"The Stream",kid:{x:4,z:4.4},gulls:[{x:-9.5,z:-6.5},{x:-7.6,z:-9.2},{x:-4.6,z:-9.8}],stream:{pts:[[-9,8.5],[-4.5,4.6],[-1.6,1.4],[1.4,-1],[4.4,-4.6],[9,-8.5]],w:.95},things:[{t:"bridge",x:.1,z:.25,len:2.7},{t:"rock",x:2.6,z:1.6,r:.5},{t:"rock",x:-3.6,z:-2.4,r:.55},{t:"rock",x:-.8,z:-4.6,r:.45},{t:"palm",x:4.6,z:.6,seed:1},{t:"deco",k:"weed",x:-2,z:3},{t:"deco",k:"star",x:-4.6,z:-.6},{t:"deco",k:"shell",x:2,z:-4.4}],shallows:[{x:2.95,z:-2.8,rx:1.45,rz:.62,a:.69}],shallowsAlt:[{from:0,to:{x:-3.05,z:3}}],mud:[{x:-2.6,z:-1.2,rx:1.4,rz:.95,a:.7},{x:1.6,z:2.4,rx:1,rz:.75,a:-.8}],spawn:{near:4,far:9.5,prefer:ll(-1.6),preferChance:.8}},{name:"Umbrellas",kid:{x:4.4,z:4.4},gulls:[{x:-9.5,z:-5},{x:-7.6,z:-7.6},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-2,z:.4,open:!1,c:0},{t:"umbrella",x:.6,z:-2.4,open:!1,c:1},{t:"umbrella",x:-3.4,z:-3.6,open:!1,c:2},{t:"rock",x:1.6,z:1.8,r:.5},{t:"castle",x:-.6,z:3.2},{t:"castle",x:3,z:-.8},{t:"deco",k:"bucket",x:-.7,z:-2.9},{t:"deco",k:"star",x:2.6,z:-3.6},{t:"deco",k:"shell",x:-4.4,z:1.2}],walks:[{pts:[[3.7,2.3],[.6,-.2],[-3.2,-1.6]],w:.8}],soft:[{x:-2.8,z:2.2,rx:1.6,rz:1,a:-.6},{x:1.8,z:-3.9,rx:1.5,rz:.95,a:-.7}],spawn:{near:4,far:9}},{name:"Garden Gate",kid:{x:4.6,z:4.6},gulls:[{x:-9.5,z:-4.5},{x:-7.4,z:-7.4},{x:-4.5,z:-9.5}],stream:{pts:[[-9,12.2],[-3.4,6.4],[.6,2.6],[3.8,-.4],[6.4,-3],[12,-8.5]],w:.85},fence:{a:[-7.2,3.4],b:[3.4,-7.2],gate:.5,gw:1.5},things:[{t:"bridge",x:1.95,z:1.3,len:2.5},{t:"lifeguard",x:-4.2,z:-4.4},{t:"palm",x:-.4,z:4.6,seed:2},{t:"rock",x:.4,z:-.6,r:.45},{t:"rock",x:-1.6,z:-3.8,r:.5},{t:"deco",k:"shell",x:4.8,z:1.4},{t:"deco",k:"star",x:-2.6,z:-1.6},{t:"deco",k:"weed",x:1.6,z:-4.4}],walks:[{pts:[[.7,.2],[-1.4,-1.4]],w:.8}],mud:[{x:-1.9,z:1,rx:1.3,rz:.95,a:.8},{x:1,z:-1.9,rx:1.3,rz:.95,a:.8}],soft:[{x:-1.2,z:-5.6,rx:1.7,rz:1,a:.3},{x:-5.6,z:-1.4,rx:1,rz:1.6,a:.2}],spawn:{near:4,far:10,prefer:ll(-4.4),preferChance:.7}},{name:"Windy Day",kid:{x:4.2,z:4.4},gulls:[{x:-9.5,z:-7.5},{x:-7.5,z:-9.5},{x:-10,z:-2.5}],wind:{x:.9,z:-.9,strength:1.5,gust:.8},stream:{pts:[[-9,8.2],[-4.2,4],[-1.2,1.4],[1.6,-1.6],[4.6,-4.2],[9,-8.6]],w:.9},pools:[{x:-3.8,z:-1.8,rx:.9,rz:.7}],things:[{t:"bridge",x:.35,z:-.05,len:2.7},{t:"umbrella",x:-1.8,z:-2.6,open:!1,c:3},{t:"umbrella",x:-4.2,z:.6,open:!1,c:0},{t:"umbrella",x:.8,z:-4.6,open:!1,c:1},{t:"palm",x:3.6,z:.6},{t:"rock",x:1.6,z:3.2,r:.5},{t:"castle",x:-2.6,z:-5},{t:"deco",k:"star",x:3,z:-2},{t:"deco",k:"shell",x:-5,z:-3.8},{t:"deco",k:"bucket",x:2.6,z:2}],shallows:[{x:-2.7,z:2.7,rx:1.4,rz:.6,a:.86}],mud:[{x:-.3,z:-2.7,rx:1.3,rz:.9,a:.5},{x:2.6,z:-4.4,rx:1.2,rz:.8,a:-.6},{x:-5,z:.9,rx:1,rz:.75,a:.9}],soft:[{x:-4.8,z:-3.4,rx:1.3,rz:.9,a:.5}],spawn:{near:4,far:10,prefer:ll(-1.8),preferChance:.75}}],$_=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:3,speed:1.03,poop:4,aim:0,block:0,shoo:!1,dive:.25},{gulls:4,speed:1.06,poop:4,aim:0,block:0,shoo:!0,dive:.3},{gulls:4,speed:1.09,poop:5,aim:.45,block:0,shoo:!0,dive:.35},{gulls:5,speed:1.12,poop:5,aim:.5,block:.5,shoo:!0,dive:.4},{gulls:5,speed:1.15,poop:6,aim:.6,block:.6,shoo:!0,dive:.45}],J_=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:4,speed:1.07,poop:5,aim:0,block:0,shoo:!1,dive:.35},{gulls:4,speed:1.14,poop:6,aim:.3,block:0,shoo:!0,dive:.45},{gulls:5,speed:1.21,poop:7,aim:.55,block:.35,shoo:!0,dive:.5},{gulls:5,speed:1.28,poop:7,aim:.65,block:.6,shoo:!0,dive:.55},{gulls:6,speed:1.35,poop:8,aim:.75,block:.7,shoo:!0,dive:.6}];function bh(s,t=!1){if(s<un.length)return{...(t?J_:$_)[s],n:s};let e=s-un.length+1;return t?{gulls:6,speed:Math.min(1.6,1.35+.0125*e),poop:Math.min(11,8+Math.floor(e/4)),aim:Math.min(.9,.75+.0075*e),block:Math.min(.85,.7+.0075*e),shoo:!0,dive:Math.min(.75,.6+.0075*e),n:s}:{gulls:e>=6?6:5,speed:Math.min(1.3,1.15+.0075*e),poop:Math.min(9,6+Math.floor(e/5)),aim:Math.min(.8,.6+.01*e),block:Math.min(.8,.6+.01*e),shoo:!0,dive:Math.min(.6,.45+.0075*e),n:s}}var Sh=[{x:-7,z:-3},{x:-3,z:-7},{x:-6.6,z:-6.6}];var _n=(s,t)=>s+Math.random()*(t-s),nf=(s,t)=>t&&Math.random()<.5?s.map((e,n)=>({...e,...(t.find(i=>i.from===n)||{}).to})):s,K_=[1,2,2,3,3,4],j_=[0,1,1,1,1,1];function rf(s,t,e,n){let i=n[0]-e[0],r=n[1]-e[1],a=i*i+r*r||1,o=Math.max(0,Math.min(1,((s-e[0])*i+(t-e[1])*r)/a));return Math.hypot(s-e[0]-i*o,t-e[1]-r*o)}function sf(s,t,e){let n=1e9;for(let i=0;i<e.length-1;i++)n=Math.min(n,rf(s,t,e[i],e[i+1]));return n}function wh(s,t=!0,e=!1){let n=t?a=>({...a,x:a.z,z:a.x}):a=>({...a}),i=t?a=>[a[1],a[0]]:a=>[a[0],a[1]],r=a=>({...n(a),a:t?Math.PI/2-(a.a||0):a.a||0});return{...s,mirrored:t!==!!s.mirrored,kid:n(s.kid),gulls:s.gulls.map(n),things:s.things.map(n),stream:s.stream&&{...s.stream,pts:s.stream.pts.map(i)},pools:s.pools&&s.pools.map(n),fence:s.fence&&{...s.fence,a:i(s.fence.a),b:i(s.fence.b)},walks:s.walks&&s.walks.map(a=>({...a,pts:a.pts.map(i)})),shallows:s.shallows&&(e?nf(s.shallows,s.shallowsAlt):s.shallows).map(r),mud:s.mud&&(e?nf(s.mud,s.mudAlt):s.mud).map(r),soft:s.soft&&s.soft.map(r),wind:s.wind&&(t?{...s.wind,x:s.wind.z,z:s.wind.x}:{...s.wind}),spawn:s.spawn&&t&&s.spawn.prefer?{...s.spawn,prefer:(a=>(o,l)=>a(l,o))(s.spawn.prefer)}:s.spawn}}function af(s,{beach:t,lap:e=0,little:n=!1,teaching:i=!1,coast:r}){if(i)return{...s,mirrored:!1};let a=wh(s,Math.random()<.5,!0),o=a.kid,l=(_,m,p)=>a.stream&&sf(_,m,a.stream.pts)<a.stream.w+p||(a.pools||[]).some(M=>Math.hypot((_-M.x)/(M.rx+p),(m-M.z)/(M.rz+p))<1),c=(_,m,p)=>(a.walks||[]).some(M=>sf(_,m,M.pts)<M.w/2+p),h=(_,m,p)=>a.fence&&rf(_,m,a.fence.a,a.fence.b)<p,d=(_,m,p,M)=>a.things.some(T=>T!==M&&T.t!=="deco"&&Math.hypot(_-T.x,m-T.z)<p);for(let _ of a.things){let m={rock:.4,deco:.5,palm:.35,umbrella:.35}[_.t];if(m)for(let p=0;p<6;p++){let M=_.x+_n(-m,m),T=_.z+_n(-m,m);if(!(r(M,T)<1.2||Math.hypot(M-o.x,T-o.z)<1.4||l(M,T,.5)||h(M,T,.6)||c(M,T,.4)||d(M,T,_.t==="deco"?.3:1,_))){_.x=M,_.z=T;break}}}let u=n?[.85,1.1]:[.9,1.25];for(let _ of[...a.mud||[],...a.soft||[]]){let m=_.x+_n(-.45,.45),p=_.z+_n(-.45,.45);Math.hypot(m-o.x,p-o.z)>1.6&&(_.x=m,_.z=p),_.rx*=_n(u[0],u[1]),_.rz*=_n(u[0],u[1]),_.a+=_n(-.35,.35)}let f=(n?j_:K_)[t]+(n?0:Math.min(2,e));t===0&&!e&&(f=n?0:1);let g=[...a.mud||[],...a.soft||[]];for(let _=0,m=0;_<f&&m<200;m++){let p=_n(-5,5),M=_n(-3.2,2.6),T=(p+M)/Math.SQRT2*.95,v=(M-p)/Math.SQRT2*.95;if(r(T,v)<1.4||Math.hypot(T-o.x,v-o.z)<2.2||l(T,v,.9)||c(T,v,.8)||h(T,v,.9)||d(T,v,1)||g.some(A=>Math.hypot(T-A.x,v-A.z)<Math.max(A.rx,A.rz)+.9))continue;let w=Math.random()<(n?.6:.35),b={x:T,z:v,rx:_n(.8,1.35),rz:_n(.6,.95),a:_n(0,Math.PI)};w?(a.soft=a.soft||[]).push(b):(a.mud=a.mud||[]).push(b),g.push(b),_++}return a}var In=un.length;function cl(...s){let t=2166136261;for(let e of s)t^=(e>>>0)+2654435769+(t<<6)+(t>>>2),t=Math.imul(t,16777619)>>>0;return t>>>0}function Ah(s){let t=s>>>0,e=()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296};return e.range=(n,i)=>n+e()*(i-n),e.int=(n,i)=>Math.floor(n+e()*(i-n+1)),e.pick=n=>n[Math.floor(e()*n.length)],e}var of=(s=0)=>(t,e)=>t+e<s,Zs=new Map;function Q_(s){let t=ef(s),e=new Ys(t);return e.rebuild(),{w:t,g:e}}function ty(s,t,e,n,i=28){let r=s.spawn,a=s.kid,o=[];for(let l=0;l<600&&o.length<i;l++){let c=n.range(-6.4,6.4),h=n.range(-6.4,6.4);if(!e.free(c,h,e.best)||t.coast(c,h)<.9||r.prefer&&!r.prefer(c,h)&&l<450)continue;let d=Math.hypot(c-a.x,h-a.z);d<r.near||d>r.far||t.speedAt(c,h)<.95||t.toggles.some(u=>u.kind==="umbrella"&&Math.hypot(c-u.x,h-u.z)<1.6)||o.push([c,h])}return o}function ey(s,t=1){let{w:e,g:n}=Q_(s),i=Ah(t^1540483477),r=s.kid,a=n.n,o={startOpen:n.free(r.x,r.z,n.best)&&n.free(r.x,r.z,n.open)},l=0,c=0;for(let b=0;b<n.best.length;b++)l+=n.best[b],e.coast(n.wx(b%a),n.wx(b/a|0))>.25&&c++;o.open=l,o.room=l/Math.max(1,c);let h=n.flood(r.x,r.z,n.best),d=n.flood(r.x,r.z,n.best,!0),u=n.flood(r.x,r.z,n.open),f=0;if(h)for(let b=0;b<h.g.length;b++)h.g[b]<1e9&&f++;o.reach=f/Math.max(1,l);let g=o.startOpen?ty(s,e,n,i):[];o.spots=g.length;let _=0,m=0,p=0,M=0,T=0;for(let[b,A]of g){let x=n.routeFrom(h,b,A),S=n.routeFrom(d,b,A),R=n.pathTime(r.x,r.z,x)/xn,I=n.pathTime(r.x,r.z,S)/xn;if(!isFinite(R)||!isFinite(I)){p=1e9;continue}_+=Math.max(0,R-I),m+=I,p=Math.max(p,I),R-I>.4&&M++,(!u||u.g[n.cx(A)*a+n.cx(b)]>=1e9)&&T++}let v=Math.max(1,g.length);if(o.gap=_/v,o.gapShare=M/v,o.quick=m/v,o.maxQuick=p,o.shut=T/v,o.ways=0,g.length>=4){let b=new Uint8Array(n.best),A=0,x=0,S=g.slice().sort((I,N)=>I[0]+I[1]-(N[0]+N[1]))[Math.floor(g.length/2)],R=n.routeFrom(d,S[0],S[1]);if(R){let I=r.x,N=r.z;for(let P of R){let L=Math.ceil(Math.hypot(P[0]-I,P[1]-N)/.1);for(let k=0;k<=L;k++){let V=I+(P[0]-I)*k/L,Z=N+(P[1]-N)*k/L;if(!(Math.hypot(V-r.x,Z-r.z)<1.3))for(let O=-4;O<=4;O++)for(let X=-4;X<=4;X++){if(X*X+O*O>16)continue;let J=n.cx(V)+X,rt=n.cx(Z)+O;J>=0&&rt>=0&&J<a&&rt<a&&(b[rt*a+J]=0)}}I=P[0],N=P[1]}let D=n.flood(r.x,r.z,b);for(let[P,L]of g){let k=n.cx(L)*a+n.cx(P);b[k]&&(x++,D&&D.g[k]<1e9&&A++)}o.ways=x?A/x:0}}let w=s.things.filter(b=>hn.footprint(b)>.1);o.things=w.length,o.overlap=0;for(let b=0;b<w.length;b++)for(let A=b+1;A<w.length;A++){let x=w[b],S=w[A];x.t==="castle"&&S.t==="castle"||Math.hypot(x.x-S.x,x.z-S.z)<hn.footprint(x)+hn.footprint(S)+.12&&o.overlap++}return Object.defineProperty(o,"grid",{value:{base:n.base,baseCost:n.baseCost,touch:n.touch,baseFor:n.baseFor},enumerable:!1}),o.hard=o.gap+.06*o.quick+.5*o.shut+.4*(1-Math.min(1,o.room/.85)),o}var Eh={big:{from:1,step:.04,cap:1.8,width:.35,gap:[.35,.02,.75],share:.3},little:{from:.55,step:.03,cap:.9,width:.25,gap:[.15,.01,.3],share:.12}};function lf(s,t){let e=Eh[t?"little":"big"],n=s-In,i=Math.min(e.cap,e.from+e.step*n);return[i,i+e.width]}var cf={start:s=>s.startOpen,reach:s=>s.reach>=.97,room:s=>s.room>=.66,spots:s=>s.spots>=20,ways:s=>s.ways>=.5,route:(s,t,e)=>{let n=Eh[e?"little":"big"].gap;return s.gap>=Math.min(n[2],n[0]+n[1]*(t-In))&&s.gapShare>=Eh[e?"little":"big"].share},fair:s=>s.maxQuick<=6.8,clutter:s=>s.overlap===0&&s.things<=34,fresh:(s,t,e,n,i)=>n.theme!==i,harder:(s,t,e)=>{let[n,i]=lf(t,e);return s.hard>=n&&s.hard<i}},ny=Object.keys(cf),iy=["start","reach","room","spots","ways","clutter"];function sy(s,t,e,n,i){return ny.filter(r=>!cf[r](t,e,n,s,i))}var hl=Math.SQRT1_2,ze=(s,t)=>({x:(s+t)*hl,z:(s-t)*hl}),Ui=(s,t)=>hn.prototype.coast.call({flip:!1},s,t),Xr=Math.PI/4,hf={wall:"Castle Wall",stream:"Bridge and Ford",fence:"Long Fence",pools:"Rock Pools",boardwalk:"Boardwalk Dunes"},ry=Object.keys(hf);function uf(s,t){let e=t-In;if(e<0)return null;let n=a=>{let o=Ah(cl(s,77,a)),l=ry.slice();for(let c=l.length-1;c>0;c--){let h=Math.floor(o()*(c+1));[l[c],l[h]]=[l[h],l[c]]}return l},i=Math.floor(e/5),r=n(i);return i>0&&r[0]===n(i-1)[4]&&([r[0],r[1]]=[r[1],r[0]]),r[e%5]}function Th(s,t,e){let n=1e9;for(let i=0;i<s.length-1;i++){let[r,a]=s[i],[o,l]=s[i+1],c=o-r,h=l-a,d=c*c+h*h,u=Math.max(0,Math.min(1,((t-r)*c+(e-a)*h)/d));n=Math.min(n,Math.hypot(t-r-c*u,e-a-h*u))}return n}function ay(s,t,e,n,i){let r=Ah(cl(t,s,e)),a=uf(t,s),o=Math.min(1,(s-In)/20),l=r.range(6,6.35),c=r.range(-.35,.35),h={name:`${hf[a]} (level ${s+1})`,theme:a,made:{n:s,run:t,a:e},kid:ze(l,c),gulls:r.pick(un).gulls.map(A=>({...A})),things:[],mud:[],soft:[],shallows:[],pools:[],walks:[]},d=h.kid,u=[],f=(A,x,S)=>h.stream&&Th(h.stream.pts,A,x)<h.stream.w+S||h.pools.some(R=>Math.hypot((A-R.x)/(R.rx+S),(x-R.z)/(R.rz+S))<1)||h.fence&&Th([h.fence.a,h.fence.b],A,x)<S+.2||h.walks.some(R=>Th(R.pts,A,x)<R.w/2+S)?!1:!u.some(R=>Math.hypot(A-R.x,x-R.z)<R.r+S),g=(A,x)=>{h.things.push(A),u.push({x:A.x,z:A.z,r:x})},_=(A,x,S,R=40,I=[-5.5,4.2])=>{for(let N=0;N<R;N++){let D=ze(r.range(I[0],I[1]),r.range(-5.5,5.5));if(!(Ui(D.x,D.z)<1.2||Math.hypot(D.x-d.x,D.z-d.z)<1.8||!f(D.x,D.z,x+S)))return g(A(D),x),D}return null};u.push({x:d.x,z:d.z,r:1.2});let m=r.range(-1.2,1),p=o>.25&&r()<.35+.4*o;p&&(m=r.range(.6,1.4));let M=[a];p&&M.push(r.pick(["wall","pools","stream"].filter(A=>A!==a&&!(a==="stream"&&A==="stream")))),M.forEach((A,x)=>{let S=x===0?m:r.range(-3.9,-2.9),R=[],I=r.range(0,6),N=(D,P,L,k)=>{for(let V=0;V<60&&R.length<D;V++){let Z=r.range(P,L);R.every(O=>Math.abs(O-Z)>k)&&R.push(Z)}return R};if(A==="wall"){N(o>.55||x?2:r.int(2,3),-4.6,4.6,2.8);for(let L=-10;L<=10;L+=1.3){if(R.some(V=>Math.abs(L-V)<1.05))continue;let k=ze(S+.3*Math.sin(L*.6+I),L);Ui(k.x,k.z)<-.15||g({t:"castle",...k},.48)}let D=r.pick(R),P=ze(S+.3*Math.sin(D*.6+I),D);h.mud.push({...P,rx:r.range(1.3,1.6),rz:r.range(.85,1.05),a:Xr+r.range(-.2,.2)})}else if(A==="pools"){N(o>.55||x?2:3,-4.4,4.4,2.8);let D=-8;for(;D<8;){let P=r.range(1.6,2.4),L=D+P/2;if(!R.some(k=>Math.abs(L-k)<1.1+P/2)){let k=ze(S+r.range(-.3,.3),L);Ui(k.x,k.z)>.6?(h.pools.push({...k,rx:P*.42,rz:r.range(.6,.85),a:0}),u.push({x:k.x,z:k.z,r:P*.45})):Ui(k.x,k.z)>-.4&&g({t:"rock",...k,r:.55},.55)}D+=P*.82}for(let P of h.pools){let L=(P.rx+P.rz)/2;P.rx=P.rz=L}}else if(A==="stream"){let D=[];for(let k=-13;k<=13.01;k+=3.25){let V=ze(S+.55*Math.sin(k*.33+I),k);D.push([V.x,V.z])}h.stream={pts:D,w:r.range(.85,.95)};let P=r.range(-2.8,2.8),L=ze(S+.55*Math.sin(P*.33+I),P);h.things.push({t:"bridge",x:L.x,z:L.z,len:2.7}),u.push({x:L.x,z:L.z,r:1.6});for(let k=0;k<30;k++){let V=r.range(-5,5);if(Math.abs(V-P)<3.4)continue;let Z=ze(S+.55*Math.sin(V*.33+I),V);if(Ui(Z.x,Z.z)<1.6)continue;let O=.55*.33*Math.cos(V*.33+I);h.shallows.push({...Z,rx:r.range(1.4,1.55),rz:r.range(.58,.66),a:Xr-Math.atan(O)}),u.push({x:Z.x,z:Z.z,r:1.5});break}}else if(A==="fence"){let D=r.range(2.6,4.2),P=r()<.5?1:-1,L=ze(S,-12*P),k=ze(S,D*P),V=r.range(-3.2,D-2);h.fence={a:[L.x,L.z],b:[k.x,k.z],gate:(V+12)/(D+12),gw:1.5};let Z=ze(S,V*P);u.push({x:Z.x,z:Z.z,r:1.2});let O=r()<.5?ze(S+1,V*P):ze(S+.2,(D+1.1)*P);Ui(O.x,O.z)>.8&&h.mud.push({...O,rx:r.range(1.1,1.4),rz:r.range(.8,1),a:Xr+r.range(-.3,.3)})}else if(A==="boardwalk"){let D=r()<.5?1:-1,P=r.range(.75,.85),L=[[l-1.6,c],[l-4,2.2*D],[l-7,-1.6*D],[l-9.6,1.4*D]].map(([k,V])=>{let Z=ze(k,V);return[Z.x,Z.z]});h.walks.push({pts:L,w:P});for(let[k,V]of[[2.6,-.6*D],[-.6,.6*D],[-3.4,0]]){let Z=ze(k+r.range(-.3,.3),V);f(Z.x,Z.z,.4)&&(r()<.6?h.soft:h.mud).push({...Z,rx:r.range(1.2,1.6),rz:r.range(.8,1.05),a:-Xr+r.range(-.3,.3)})}}});let T=a==="boardwalk"?-1.5:m-.7;h.spawn={near:4,far:10,farK:T/hl,prefer:of(T/hl),preferChance:.75};let v=Math.max(0,Math.round((n?1+o:2+3.5*o)*i)),w=n?1:1+.25*o;for(let A=0,x=0;A<v&&x<120;x++){let S=ze(r.range(-5,3.6),r.range(-4.6,4.6));if(Ui(S.x,S.z)<1.4||Math.hypot(S.x-d.x,S.z-d.z)<2.2||!f(S.x,S.z,.9)||[...h.mud,...h.soft,...h.shallows].some(I=>Math.hypot(S.x-I.x,S.z-I.z)<Math.max(I.rx,I.rz)+1))continue;let R={...S,rx:r.range(.8,1.35)*w*Math.min(1.25,Math.max(.8,i)),rz:r.range(.6,.95)*w,a:r.range(0,Math.PI)};(r()<(n?.6:.35)?h.soft:h.mud).push(R),A++}for(let A=Math.round((i-1.1)*(n?1.5:3)),x=0;A>0&&x<60;x++){let S=ze(r.range(Math.min(m,0)-3.5,3.4),c+r.range(-1.6,1.6));Ui(S.x,S.z)<1.4||Math.hypot(S.x-d.x,S.z-d.z)<2||!f(S.x,S.z,.7)||[...h.mud,...h.soft,...h.shallows].some(R=>Math.hypot(S.x-R.x,S.z-R.z)<Math.max(R.rx,R.rz)+.4)||(h.mud.push({...S,rx:r.range(1,1.4),rz:r.range(.7,.95),a:-Xr+r.range(-.4,.4)}),A--)}let b=r.int(a==="boardwalk"?2:1,3);for(let A=0;A<b;A++)_(x=>({t:"umbrella",...x,open:!1,c:r.int(0,3)}),.4,.9,40,[-5,2]);for(let A=r.int(1,3);A>0;A--){let x=r.range(.4,.55);_(S=>({t:"rock",...S,r:x}),x,.35)}for(let A=r.int(0,2);A>0;A--)_(x=>({t:"palm",...x,seed:r.int(0,2)}),.25,.6);r()<.25&&_(A=>({t:"lifeguard",...A}),.75,.6,30,[-5,-1.5]);for(let A=r.int(4,7);A>0;A--)_(x=>({t:"deco",k:r.pick(["shell","star","weed","bucket","shell"]),...x}),.2,.15,20,[-6,5]);if(o>.15&&r()<.3){let A=r.range(0,Math.PI*2);h.wind={x:Math.cos(A),z:Math.sin(A),strength:r.range(1.1,1.6),gust:r.range(.5,.85)}}for(let A of["mud","soft","shallows","pools","walks"])h[A].length||delete h[A];return h.things.length||delete h.things,h.things=h.things||[],r()<.5?wh(h):{...h,mirrored:!1}}var oy=20,ly=500;function df(s,{run:t=1,visit:e=0,little:n=!1}={}){let i=`${t}/${s}/${e}/${n?"L":"B"}`;if(Zs.has(i))return Zs.get(i);let r=s-1>=In?uf(t,s-1):null,[a,o]=lf(s,n),l=1,c=null,h=typeof performance<"u"?performance.now():0,d=0;for(let f=0;f<oy;f++){d++;let g=ay(s,t,cl(e,f),n,l),_=ey(g,cl(t,s,f)),m=sy(g,_,s,n,r),p=m.length*10+(m.includes("harder")?Math.abs(_.hard-(a+o)/2):0)+(iy.some(M=>m.includes(M))?1e3:0);if((!c||p<c.score)&&(c={L:g,m:_,fails:m,score:p}),!m.length||h&&performance.now()-h>ly&&c.score<100)break;(_.hard<a||_.hard>=o)&&(l=Math.max(.3,Math.min(2.6,l*Math.max(.6,Math.min(1.8,((a+o)/2/Math.max(.2,_.hard))**2)))))}let u={...c,tries:d,ms:(typeof performance<"u"?performance.now():0)-h,band:[a,o]};return u.L.check={fails:u.fails,hard:+u.m.hard.toFixed(2),band:[+a.toFixed(2),+o.toFixed(2)],tries:d},u.grid=u.m.grid,Zs.size>6&&Zs.delete(Zs.keys().next().value),Zs.set(i,u),u}function ff(s){return s.spawn&&s.spawn.farK!=null&&(s.spawn.prefer=of(s.spawn.farK)),s}var pf=(s,t,e,n)=>`${t}/${s}/${e}/${n?"L":"B"}`,ul=class{constructor(){this.ready=new Map,this.asked=new Map,this.id=0,this.w=null;try{if(typeof Worker>"u")return;this.w=new Worker(new URL("./genworker.js",import.meta.url),{type:"module"}),this.w.onmessage=t=>this.got(t.data),this.w.onerror=()=>this.stop(),this.w.onmessageerror=()=>this.stop()}catch{this.w=null}}stop(){if(this.w)try{this.w.terminate()}catch{}this.w=null,this.asked.clear()}ask(t,e,n,i){if(!this.w)return;let r=pf(t,e,n,i);if(this.ready.has(r)||[...this.asked.values()].includes(r))return;let a=++this.id;this.asked.set(a,r);try{this.w.postMessage({id:a,n:t,run:e,visit:n,little:i})}catch{this.stop()}}got(t){if(!t||!this.asked.has(t.id))return;let e=this.asked.get(t.id);if(this.asked.delete(t.id),!!t.ok)for(this.ready.set(e,t);this.ready.size>4;)this.ready.delete(this.ready.keys().next().value)}take(t,e,n,i){let r=pf(t,e,n,i),a=this.ready.get(r);if(!a)return null;this.ready.delete(r);let o=ff(a.L);return{L:o,fails:a.fails,tries:a.tries,ms:a.ms,band:a.band,pre:!0,grid:a.grid&&{...a.grid,baseFor:o}}}};var mf=9,cy=16,hy=9,uy=14,dy=`
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;function fy(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");if(!t||!t.beginPath)return null;t.translate(64,64);let e=(n,i,r,a)=>{t.beginPath();for(let o=0;o<=i;o++){let l=o/i*Math.PI*2,c=n*(1+r*Math.sin(l*5+a)*Math.cos(l*3-a));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}t.closePath()};t.lineWidth=5,t.strokeStyle="#2a2118",t.fillStyle="#fbfaf4",e(40,60,.18,1.3),t.fill(),t.stroke();for(let[n,i,r]of[[44,-10,9],[-38,26,7],[12,46,8],[-30,-38,6]])t.beginPath(),t.arc(n,i,r,0,Math.PI*2),t.fill(),t.stroke();return t.fillStyle="#d8dccf",e(20,40,.25,4.1),t.fill(),t.fillStyle="#8a8f7a",t.beginPath(),t.arc(4,-2,6,0,Math.PI*2),t.fill(),new Mi(s)}var py=s=>{let t=[];for(let e=0;e<24;e++){let n=e/24*Math.PI*2,i=40*(1+.2*Math.sin(n*5+s)*Math.cos(n*3-s));t.push(`${(50+Math.cos(n)*i).toFixed(1)},${(50+Math.sin(n)*i).toFixed(1)}`)}return`<svg viewBox="0 0 100 100"><polygon points="${t.join(" ")}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44+s*3)%60+20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`},qr=class s{constructor(t,e,n,i){this.scene=t,this.world=e,this.audio=n,this.fx=i,this.drops=[],this.splats=[],this.tex=fy(),this.splatGeo=new Ke(.62,.62).rotateX(-Math.PI/2);let r=document.createElement("style");r.textContent=dy,document.head.appendChild(r),this.eyes=document.createElement("div"),this.eyes.id="eyes",document.body.appendChild(this.eyes),this.eyesT=0,this.onSplat=null}clear(){for(let t of this.drops)this.scene.remove(t.m),this.scene.remove(t.sh),t.sh.material.dispose();for(let t of this.splats)this.scene.remove(t.m),t.m.material.dispose();this.drops=[],this.splats=[]}static fallTime(t){return Math.sqrt(2*Math.max(.2,t)/mf)}drop(t,e,n,i,r,a=0){let o=Math.max(this.world.heightAt(t,n),0),l=s.fallTime(e-o),c=t+i*l,h=n+r*l;this.dropProto||(this.dropProto=Ae((f,g)=>{f.add(Me(.09,1,1.25,1),g.white,0,0,0),f.add(Me(.035),g.rockDark,.03,.04,.06,0,0,0,!1)},.012));let d=this.dropProto.clone();d.position.set(t,e,n),this.scene.add(d);let u=Wr(.26,0);u.position.set(c,Math.max(this.world.heightAt(c,h),0)+.02,h),this.scene.add(u),this.drops.push({m:d,sh:u,x:t,y:e,z:n,vx:i,vz:r,vy:0,t:0,T:l,lx:c,lz:h}),this.audio.poopWhistle(l,a)}splatAt(t,e,n){for(let i of this.splats)if(i.t>.15&&Math.hypot(i.x-t,i.z-e)<n)return i;return null}smear(t){t.gone=!0,t.life=Math.min(t.life,t.t+.35),this.fx.burst(t.x,t.y+.05,t.z,6,16513780)}eyesHit(){this.eyes.innerHTML="";let t=3+Math.floor(Math.random()*2);for(let e=0;e<t;e++){let n=22+Math.random()*14,i=12+Math.random()*64,r=10+Math.random()*56,a=document.createElement("div");a.innerHTML=py(e*2.3+Math.random()*3);let o=a.firstElementChild;o&&(o.style.cssText=`left:${i}vw;top:${r}vh;width:${n}vmin;height:${n}vmin;transform:rotate(${(Math.random()*60-30).toFixed(0)}deg)`,this.eyes.appendChild(o))}this.eyes.classList.remove("wipe"),this.eyes.classList.add("on"),this.eyesT=1.9}update(t,e){this.eyeCool=Math.max(0,(this.eyeCool||0)-t);let n=[],i=this.world;for(let r=this.drops.length-1;r>=0;r--){let a=this.drops[r];a.t+=t,a.vy-=mf*t,a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,a.m.position.set(a.x,a.y,a.z),a.m.rotation.x+=t*4;let o=Math.min(1,a.t/a.T);a.sh.material.opacity=.12+.3*o,a.sh.scale.setScalar(.5+.7*o);let l=null;for(let h of i.gullBlocks)if(h.on()&&Math.hypot(a.x-h.x,a.z-h.z)<h.r&&a.y<(h.h||2.2)+.1&&a.y>(h.h||2.2)-.5){l="shield";break}!l&&e&&a.y<e.pos.y+1.05&&a.y>e.pos.y+.4&&Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<.42&&(l=this.eyeCool>0?"shield":"kid",l==="kid"&&(this.eyeCool=uy));let c=i.heightAt(a.x,a.z);if(!l&&a.y<=Math.max(c,0)+.03&&(l=c>.02?"splat":"sea"),!!l){if(this.scene.remove(a.m),this.scene.remove(a.sh),a.sh.material.dispose(),this.drops.splice(r,1),l==="splat"){let h=c+.012+this.splats.length*5e-4,d=new Jt(this.splatGeo,new Ee({map:this.tex,transparent:!0,depthWrite:!1,opacity:1}));d.position.set(a.x,h,a.z),d.rotation.y=Math.random()*Math.PI*2,d.scale.setScalar(.2),d.renderOrder=2,this.scene.add(d),this.splats.push({m:d,x:a.x,y:h,z:a.z,t:0,life:cy}),this.splats.length>hy&&(this.splats[0].life=Math.min(this.splats[0].life,this.splats[0].t+.5)),this.audio.splat(0)}else l==="shield"?(this.fx.burst(a.x,a.y,a.z,5,16513780),this.audio.plip()):l==="sea"?this.fx.ring(a.x,.02,a.z):l==="kid"&&(this.eyesHit(),this.audio.splat(0,1.4));n.push({kind:l,x:a.x,z:a.z})}}for(let r=this.splats.length-1;r>=0;r--){let a=this.splats[r];a.t+=t;let o=Math.min(1,a.t/.12);a.m.scale.set(o*(a.gone?1.35:1),1,o*(a.gone?.8:1)),a.m.material.opacity=Math.max(0,Math.min(1,(a.life-a.t)/1.5)),a.t>=a.life&&(this.scene.remove(a.m),a.m.material.dispose(),this.splats.splice(r,1))}return this.eyesT>0&&(this.eyesT-=t,this.eyesT<.8&&!this.eyes.classList.contains("wipe")&&this.eyes.classList.add("wipe"),this.eyesT<=0&&(this.eyes.classList.remove("on","wipe"),this.eyes.innerHTML="")),n}};var my=new Ot().makeScale(0,0,0),Rh=new WeakMap;function dl(s){return Rh.has(s)||Rh.set(s,new Ch(s)),Rh.get(s)}var Ch=class{constructor(t,e=8){this.scene=t,this.cap=e,this.members=[],this.kinds=[],rl(!0).root.traverse(i=>{if(!i.userData.part)return;let{fn:r,thick:a}=i.userData.part,o=new ts;r(o,sl());let l=o.build(new jt,{thickness:a,shadows:!1}),c=[];for(let h of l.children){let d=new vi(h.geometry,h.material,e);d.instanceMatrix.setUsage(Zo),d.frustumCulled=!1,d.renderOrder=h.renderOrder,d.receiveShadow=h.material===Di(h.material.side),d.count=0,t.add(d),c.push(d)}this.kinds.push(c)})}add(t){let e=[];t.root.traverse(n=>{n.userData.part&&e.push(n)}),this.members.push({m:t,parts:e})}remove(t){this.members=this.members.filter(e=>e.m!==t)}sync(){let t=[];for(let e of this.members)gy(e.m.root,this.scene)&&t.push(e);t.length>this.cap&&this.grow(t.length);for(let e of t)e.m.root.updateMatrixWorld(!0);for(let e=0;e<this.kinds.length;e++){let n=this.kinds[e];for(let i=0;i<t.length;i++){let r=t[i].parts[e],a=xy(r,t[i].m.root)?r.matrixWorld:my;for(let o of n)o.setMatrixAt(i,a)}for(let i of n)i.count=t.length,i.instanceMatrix.needsUpdate=!0}}grow(t){this.cap=Math.max(t,this.cap*2);for(let e of this.kinds)for(let n=0;n<e.length;n++){let i=e[n],r=new vi(i.geometry,i.material,this.cap);r.instanceMatrix.setUsage(Zo),r.frustumCulled=!1,r.renderOrder=i.renderOrder,r.receiveShadow=i.receiveShadow,this.scene.remove(i),i.dispose(),this.scene.add(r),e[n]=r}}};function gy(s,t){for(;s;){if(!s.visible)return!1;if(s===t)return!0;s=s.parent}return!1}function xy(s,t){for(let e=s;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}var gf=2.2,is=3.1,_y=.85,xf=3.6,yy=[0,-.36,-.72],_f=[3.1,2.7,3.5,2.35,3.9,4.3],Ih=2.6,Ph=6.2,yf=.5,vy=`
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`,vf=!1,li=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},fl=class{constructor(t,e,n,i,r){if(this.i=e,this.audio=i,this.grid=r,this.m=rl(!0),this.root=this.m.root,this.flock=dl(t),this.flock.add(this.m),this.root.scale.setScalar(1.15),t.add(this.root),this.shadow=this.m.shadow,t.add(this.shadow),this.perch=n,this.voice=[1,1.12,.9][e%3],this.pos=new U(n.x,is,n.z),this.heading=Math.atan2(-n.x,-n.z),this.speed=1.6,this.vy=0,this.turn=0,this.state="roam",this.spinT=0,this.windT=0,this.vx=0,this.vz=0,this.bomb=!1,this.wp=null,this.roamWalkT=0,this.idleT=0,this.t=0,this.flapPhase=Math.random()*6,this.flapAmp=.3,this.squawkT=0,this.circleA=e*2.1,this.carrying=null,this.hoverT=0,this.plan=null,this.walking=!1,this.flyScale=1,this.walkScale=1,this.fold=0,this.waddle=0,this.landedNow=!1,this.landSeen=!1,!vf){vf=!0;let a=document.createElement("style");a.textContent=vy,document.head.appendChild(a)}this.bubble=document.createElement("div"),this.bubble.className="bubble",this.bubble.textContent="MINE!",document.body.appendChild(this.bubble),this.bubbleT=0}dispose(t){t.remove(this.root),t.remove(this.shadow),this.shadow.material.dispose(),this.flock.remove(this.m),this.bubble.remove()}spot(t){this.state="chase",this.t=0,this.stoop=null;let e=this.plan,n=!1;if(e&&e.walk&&e.fromGround&&this.walking&&t){let i=this.grid.path(this.pos.x,this.pos.z,t.pos.x,t.pos.z),r=i&&i[i.length-1];r&&Math.hypot(r[0]-t.pos.x,r[1]-t.pos.z)<.3&&(this.path=i,n=!0)}n||(e&&(e.fromGround=!1),this.takeOff(),e&&e.walk&&!e.land&&(e.walk=!1)),this.say("MINE!")}say(t){this.bubble.textContent=t,this.bubbleT=1.15,this.squawkT=.55,this.audio.mine(this.voice,this.pan||0,this.i)}goHome(){this.stoop=null,this.state="roam",this.t=0,this.wp=null,this.bomb=!1,this.circleT=0,this.paced=!1,this.takeOff()}pace(t,e,n){this.circleT=0,this.paced=!1,this.diving=!1;let i=this.plan;if(!i||t<=0)return;if(i.walk&&i.fromGround&&this.walking){let c=this.timeLeftNoSpin(e,n);if(t>c*2)i.fromGround=!1;else{this.walkScale=Math.max(.5,c/t);return}}let r=i.walk&&i.land?i.land[0]:e.pos.x,a=i.walk&&i.land?i.land[1]:e.pos.z,o=Math.hypot(r-this.pos.x,a-this.pos.z)/n+.5,l=t-this.timeLeftNoSpin(e,n);l<=0||(this.flyScale=Math.max(.62,o/(o+l)),this.circleT=Math.max(0,l-(o/this.flyScale-o)),this.circleDir=Math.random()<.5?-1:1,this.paced=!0)}spinOut(t,e,n="bump"){if(this.spinT>0||this.state==="away"||this.state==="cheer"||this.carrying)return!1;let i=Math.hypot(t,e)||1;return this.stoop=null,this.spinT=.8,this.spinDir=Math.random()<.5?-1:1,this.pvx=t/i*2.4,this.pvz=e/i*2.4,this.speed*=.3,this.turn=0,this.windT=0,this.spun=n,this.audio.gullCall(this.voice*1.25,this.pan||0,.55,this.i),!0}blockAt(t,e,n){this.state="block",this.t=0,this.blockT=0,this.blockSaid=!1,this.bomb=!1,this.home=[t,e],this.wp={x:t,z:e,y:n.groundAt(t,e)+.05,land:!0},this.takeOff()}takeOff(){this.stoop=null,this.landSeen=!1,this.walking&&(this.walking=!1,this.vy=1.6,this.speed=1.2,this.path=[])}pickRoam(t){let{world:e,kid:n,item:i}=t,r=this.grid,a=i&&(i.state==="ready"||i.state==="pop");if(this.bomb){let c=n.speed||0;return{x:n.pos.x+Math.sin(n.heading)*c*1.2,z:n.pos.z+Math.cos(n.heading)*c*1.2,y:is-.7,land:!1}}let o=(c,h)=>Math.hypot(c-n.pos.x,h-n.pos.z)>2.2&&(!a||Math.hypot(c-i.pos.x,h-i.pos.z)>Math.max(2.5,this.keepOff||0)),l=Math.random()<.6;for(let c=0;c<40;c++){let h=Math.random()*Math.PI*2,d=l?1+Math.random()*5.5:2+Math.random()*7.5,u=Math.cos(h)*d,f=Math.sin(h)*d;if(o(u,f)){if(l){if(!r||!r.free(u,f)||e.coast(u,f)<.7||e.gullBlocks.some(g=>g.on()&&Math.hypot(u-g.x,f-g.z)<g.r+.3))continue;return{x:u,z:f,y:e.groundAt(u,f)+.05,land:!0}}if(!(e.coast(u,f)<-1&&!(u+f<-6&&d<9.5)))return{x:u,z:f,y:is+(Math.random()-.5)*.6,land:!1}}}return{x:this.perch.x,z:this.perch.z,y:is,land:!1}}timeLeft(t,e){return this.timeLeftNoSpin(t,e)+this.spinT+(this.state==="chase"&&this.circleT||0)}timeLeftNoSpin(t,e){let n=this.plan;if(this.state==="chase"&&this.walking)return(this.grid.length(this.pos.x,this.pos.z,this.path)+.2)/n.walkSpeed;let i=this.walking?.5:0;if(n&&n.walk&&n.fromGround&&this.walking)return(Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)*(n.walkLen/Math.max(.5,n.straight))+.2)/n.walkSpeed;if(n&&n.walk&&n.land)return i+Math.hypot(n.land[0]-this.pos.x,n.land[1]-this.pos.z)/e+.5+n.walkLen/n.walkSpeed;let r=Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z);if(n&&n.dive&&!this.walking){let a=this.stoop;return a?Math.max(0,a.pause-a.t)+Math.hypot(r,this.pos.y-t.pos.y)/Ph:i+Math.max(0,r-Ih)/e+yf+Math.hypot(Ih,xf-t.pos.y)/Ph}return i+r/e}update(t,e,n){let{world:i,item:r,kid:a,gulls:o,wind:l,speedScale:c}=n;if(this.spinT>0)return this.spinning(t,n);this.t+=t;let h,d,u,f,g=2.6;if((this.state==="roam"||this.state==="block")&&this.walking){this.walk(t,n);return}else if(this.state==="roam"||this.state==="block"){this.state==="block"&&(this.blockT+=t,this.blockT>6?this.goHome():this.wp||(this.wp={x:this.home[0],z:this.home[1],y:i.groundAt(this.home[0],this.home[1])+.05,land:!0})),(!this.wp||this.t>9)&&(this.wp=this.pickRoam(n),this.t=0);let O=this.wp,X=Math.hypot(O.x-this.pos.x,O.z-this.pos.z);if(h=O.x,d=O.z,f=this.state==="block"?n.cruise*.9:this.bomb?2.8:1.9,g=this.bomb?3:2,O.land){if(u=X>2.4?is:O.y+.25+Math.max(0,X-.4)*.8,X<2.2?(g=9,this.landing=!0,f=Math.min(f,.5+X*1.2)):this.landing=!1,X<.3&&this.pos.y-O.y<.5){this.land(i),this.roamWalkT=this.state==="block"?99:7+Math.random()*10,this.idleT=.6;return}}else u=O.y+Math.sin(e*.7+this.i)*.15,this.landing=!1,X<1&&(this.wp=null);Math.random()<t*.04&&this.audio.gullCall(this.voice,this.pan||0,.35,this.i)}else if(this.state==="away"){if(!this.awayTo){let O=Math.atan2(this.pos.z,this.pos.x)+(Math.random()-.5);this.awayTo=[Math.cos(O)*8.5,Math.sin(O)*8.5]}h=this.awayTo[0],d=this.awayTo[1],u=is+.3,f=3.4,(this.t>2.2||Math.hypot(h-this.pos.x,d-this.pos.z)<1.2)&&(this.carrying&&(this.carrying.visible=!1,this.carrying=null),this.awayTo=null,this.goHome())}else if(this.state==="chase"&&this.walking){this.walk(t,n);return}else if(this.state==="chase"&&this.stoop){this.stooping(t,n);return}else if(this.state==="chase"){f=n.cruise*c*this.flyScale;let O=this.plan&&this.plan.walk,X=O?this.plan.land[0]:r.pos.x,J=O?this.plan.land[1]:r.pos.z,rt=O?i.groundAt(X,J)+.05:r.pos.y,mt=Math.hypot(X-this.pos.x,J-this.pos.z);if(this.circleT>0){let Ht=1.8+.55*(Math.floor(this.i/3)%2);if(Math.hypot(this.pos.x-X,this.pos.z-J)<Ht+1){this.circleT-=t;let Kt=Math.atan2(this.pos.z-J,this.pos.x-X)+this.circleDir*.8;h=X+Math.cos(Kt)*Ht,d=J+Math.sin(Kt)*Ht,u=_f[this.i%6],g=3.2,this.landing=!1}else h=X,d=J,u=_f[this.i%6],this.landing=!1}else{let Ht=this.detour(i,X,J);h=Ht[0],d=Ht[1],u=mt>2.4||Ht.detour?gf+yy[this.i%3]:rt+.25+Math.max(0,mt-.4)*.8;let Vt=Math.hypot(a.pos.x-X,a.pos.z-J);if(!O&&this.plan&&this.plan.dive){if(!Ht.detour&&!this.underCover(i,X,J)&&mt<Ih+.3&&Vt>.8&&this.pos.y>rt+1.6)return this.stoop={t:0,pause:yf,go:!1},this.speed*=.5,this.diveSeen=!0,this.bubble.textContent="!!",this.bubbleT=.9,this.audio.diveWarn(this.pan||0),this.stooping(t,n);Vt>.8&&(u=Math.max(u,xf))}if(!O&&Vt<.6&&mt<1.6&&this.hoverT<1.5&&(u=Math.max(u,rt+1.1),f*=.5,this.hoverT+=t),mt<2.2&&!Ht.detour?(g=9,this.landing=!0,f=Math.min(f,.6+mt*1.4)):(this.landing=!1,this.landTry=0),O){if(this.landing&&!this.landSeen&&(this.landSeen=!0,this.landedNow=!0),this.landing&&(this.landTry=(this.landTry||0)+t),this.landTry>2.2){this.plan.walk=!1,this.landTry=0;return}if(mt<.3&&this.pos.y-rt<.5){this.land(i);return}}else mt<.4&&this.pos.y-rt<.55&&n.grab(this)}}else this.state==="cheer"&&(this.circleA+=t*1.4,h=n.center.x+Math.cos(this.circleA+this.i*2)*3,d=n.center.z+Math.sin(this.circleA+this.i*2)*3,u=gf+.6,f=3.2);{let O=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z),X=i.groundAt(a.pos.x,a.pos.z);O<.85&&this.pos.y-X<1.4&&(u=Math.max(u,X+1.4),f*=.6)}let _=h-this.pos.x,m=d-this.pos.z,p=0,M=0;{let O=Math.hypot(_,m)||1;_/=O,m/=O}for(let O of o){if(O===this||O.carrying)continue;let X=this.pos.x-O.pos.x,J=this.pos.z-O.pos.z,rt=Math.hypot(X,J),mt=this.pos.y-O.pos.y;if(rt<1&&rt>.001&&Math.abs(mt)<.8&&!this.landing&&(_+=X/rt*(1-rt)*1.6,m+=J/rt*(1-rt)*1.6),rt<.75&&Math.abs(mt)<.6){let Ht=rt>.001?(.75-rt)/rt:0;p+=X*Ht,M+=J*Ht,(mt>.02||Math.abs(mt)<=.02&&this.i>O.i)&&(u=Math.max(u,O.pos.y+.75))}}let T=Math.atan2(_,m),v=li(T-this.heading),w=this.landing?7:3.2,b=te.clamp(v*g,-w,w);this.turn+=(b-this.turn)*Math.min(1,t*(this.landing?14:6)),this.heading=li(this.heading+this.turn*t);let A=f*(1-Math.min(.45,Math.abs(v)*.25));this.speed+=(A-this.speed)*Math.min(1,t*(this.landing?4:1.8));let x=Math.sin(this.heading)*this.speed,S=Math.cos(this.heading)*this.speed;if(l){let O=.6+l.gust*.4*Math.sin(e*.9+this.i*1.3)+.2*Math.sin(e*2.3),X=this.state==="chase"?l.strength*(this.landing?.35:1):l.strength*.4;x+=l.x*X*O,S+=l.z*X*O}if(this.pos.x+=(x+p*2.5)*t,this.pos.z+=(S+M*2.5)*t,this.vx=x,this.vz=S,this.landing){let O=this.state==="chase"&&this.plan&&this.plan.walk?this.plan.land:[r.pos.x,r.pos.z],X=O[0]-this.pos.x,J=O[1]-this.pos.z,rt=Math.hypot(X,J);if(rt>.001){let mt=Math.min(rt,t*.9);this.pos.x+=X/rt*mt,this.pos.z+=J/rt*mt}}let R=te.clamp((u-this.pos.y)*2.4,-2.6,1.8);this.vy+=(R-this.vy)*Math.min(1,t*4),this.pos.y+=this.vy*t;let I=i.heightAt(this.pos.x,this.pos.z);this.pos.y<Math.max(I,0)+.32&&(this.pos.y=Math.max(I,0)+.32,this.vy=Math.max(0,this.vy));let N=this.m;N.body.rotation.z=te.clamp(-this.turn*.3,-.75,.75),N.body.rotation.x=te.clamp(-this.vy*.18,-.5,.45);let D=te.clamp(.25+Math.max(0,this.vy)*.5+Math.abs(this.speed-A)*.4+(this.state==="chase"&&this.t<1?.6:0)+(this.carrying?.5:0),.15,1);this.flapAmp+=(D-this.flapAmp)*Math.min(1,t*3);let P=Math.sin(this.flapPhase);this.flapPhase+=t*(7+6*this.flapAmp);let L=Math.sin(this.flapPhase);P>0&&L<=0&&this.flapAmp>.45&&this.audio.flap(this.flapAmp*.6,this.pan||0);let k=.12;if(this.fold=Math.max(0,this.fold-t*4),this.wingPose(L,k),this.windT>0&&(this.windT-=t,N.body.rotation.x+=Math.sin(this.t*40)*.25,N.body.rotation.z+=Math.sin(this.t*31)*.2),N.legs.visible=this.pos.y-I<1,this.squawkT>0){this.squawkT-=t;let O=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);N.beakBot.rotation.x=.55*O,N.beakTop.rotation.x=-.18*O,N.head.rotation.x=-.3*O}else N.beakBot.rotation.x=0,N.beakTop.rotation.x=0,N.head.rotation.x=0;this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let V=Math.max(I,0)+.015,Z=this.pos.y-V;this.shadow.position.set(this.pos.x,V,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-Z*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-Z*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}stooping(t,e){let{world:n,item:i,kid:r,speedScale:a}=e,o=this.m,l=this.stoop;l.t+=t;let c=i.pos.x,h=i.pos.z,d=i.pos.y+.25,u=this.detour(n,c,h).detour||this.underCover(n,c,h),f=n.groundAt(r.pos.x,r.pos.z),g=Math.hypot(r.pos.x-c,r.pos.z-h)<.7||Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<.6&&this.pos.y-f<1.4,_=Math.atan2(c-this.pos.x,h-this.pos.z);if(this.heading=li(this.heading+te.clamp(li(_-this.heading),-6*t,6*t)),this.turn=0,l.t<l.pause){if(u||g){this.stoop=null,this.plan.dive=!1;return}this.speed*=Math.max(0,1-t*6),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.pos.y+=Math.sin(l.t*18)*.25*t+.35*t,this.vx=this.vz=0,this.vy=0,this.flapAmp=1,this.flapPhase+=t*20,this.fold=0,this.wingPose(Math.sin(this.flapPhase),.35),o.body.rotation.x=-.35,o.body.rotation.z=0,o.beakBot.rotation.x=.4,o.head.rotation.x=.35}else{if(l.go||(l.go=!0,this.audio.diveDrop(this.pan||0)),u){let S=this.pos.x-c,R=this.pos.z-h;this.plan.dive=!1,this.spinOut(S,R,"umbrella"),this.audio.bonk(this.pan||0);return}if(g){this.stoop=null,this.plan.dive=!1,this.vy=1.2;return}let T=c-this.pos.x,v=d-this.pos.y,w=h-this.pos.z,b=Math.hypot(T,v,w),A=Ph*Math.min(1,.35+(l.t-l.pause)*3)*(a||1),x=Math.min(b,A*t);this.pos.x+=T/b*x,this.pos.y+=v/b*x,this.pos.z+=w/b*x,this.vx=T/b*A,this.vz=w/b*A,this.vy=v/b*A,this.speed=Math.hypot(this.vx,this.vz),this.fold=Math.min(.8,this.fold+t*6),this.flapAmp=.1,this.wingPose(0,.05),o.body.rotation.x=.85,o.body.rotation.z=0,o.beakBot.rotation.x=0,o.head.rotation.x=-.2,b-x<.3&&(this.stoop=null,this.vy=0,this.speed=1,this.fold=0,o.body.rotation.x=0,this.pos.y=Math.max(this.pos.y,i.pos.y+.3),e.grab(this))}let m=Math.max(n.heightAt(this.pos.x,this.pos.z),0);this.pos.y<m+.32&&(this.pos.y=m+.32),o.legs.visible=this.pos.y-m<1,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let p=m+.015,M=this.pos.y-p;this.shadow.position.set(this.pos.x,p,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-M*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-M*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t),this.squawkT>0&&(this.squawkT-=t)}underCover(t,e,n){for(let i of t.gullBlocks)if(i.on()&&Math.hypot(e-i.x,n-i.z)<i.r+.1)return!0;return!1}detour(t,e,n){let i=this.pos.x,r=this.pos.z,a=e-i,o=n-r,l=Math.hypot(a,o);if(l<.5)return[e,n];let c=a/l,h=o/l,d=null,u=1e9;for(let w of t.gullBlocks){if(!w.on()||Math.hypot(e-w.x,n-w.z)<w.r+.1)continue;let b=w.r+.45,A=w.x-i,x=w.z-r,S=A*c+x*h;if(S<-b*.5||S>l+b*.3)continue;let R=A*-h+x*c;Math.abs(R)>b||S<u&&(u=S,d={b:w,side:R,r:b,cx:A,cz:x})}if(!d)return[e,n];let{b:f,side:g,r:_}=d,m=Math.abs(g)<.05?this.i%2?1:-1:-Math.sign(g),p=-h*m,M=c*m,T=[f.x+p*(_+.25),f.z+M*(_+.25)];return Math.hypot(i-f.x,r-f.z)<_+.6&&(T[0]+=c*_,T[1]+=h*_),T.detour=!0,T}wingPose(t,e=.12){let n=this.fold;for(let i of this.m.wings){let r=i.s;i.inner.rotation.set(0,r*1.75*n,r*((e+t*.75*this.flapAmp)*(1-n)+.1*n)),i.outer.rotation.set(0,r*2.4*n,r*(Math.sin(this.flapPhase-.7)*.6*this.flapAmp-.05)*(1-n))}}land(t){let e=this.plan;this.walking=!0,this.path=this.state==="chase"&&e&&e.path?e.path.slice():[],this.pos.y=t.groundAt(this.pos.x,this.pos.z)+.34,this.vy=0,this.speed=0,this.turn=0,this.audio.flap(.4,this.pan||0)}walk(t,e){let{world:n,item:i,speedScale:r,kid:a}=e,o=this.plan,l=this.m,c=this.state==="chase",h=this.state==="block",d=c?o.walkSpeed*r*this.walkScale:h?1.5:_y,u=!1;if(this.vx=0,this.vz=0,h){this.blockT+=t;let m=i.pos.x-a.pos.x,p=i.pos.z-a.pos.z,M=Math.hypot(m,p)||1,T=((a.pos.x-this.home[0])*m+(a.pos.z-this.home[1])*p)/M>.3,v=!(i.state==="ready"||i.state==="pop");if(T||v||this.blockT>12)this.state="roam",this.roamWalkT=1+Math.random()*2,this.path=[];else{let w=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z);w<1.7&&!this.blockSaid&&(this.blockSaid=!0,this.say("MINE!"));let b=a.pos.x+m/M*1,A=a.pos.z+p/M*1,x=b-this.home[0],S=A-this.home[1],R=Math.hypot(x,S);R>.7&&(b=this.home[0]+x/R*.7,A=this.home[1]+S/R*.7),w>3&&(b=this.home[0],A=this.home[1]),this.path=Math.hypot(b-this.pos.x,A-this.pos.z)>.12&&this.grid.free(b,A)?[[b,A]]:[],this.path.length||(this.heading=li(this.heading+li(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.heading)*Math.min(1,t*6)))}}if(!c&&!h){this.roamWalkT-=t;let m=this.pos.x-a.pos.x,p=this.pos.z-a.pos.z,M=Math.hypot(m,p);if(this.roamWalkT<=0||M<1.3){if(this.roamWalkT>0&&Math.random()<.6&&this.audio.gullCall(this.voice*1.1,this.pan||0,.45,this.i),this.takeOff(),this.wp=null,this.t=0,M<1.3){let T=M>.001?m/M:1,v=M>.001?p/M:0;this.heading=Math.atan2(T,v),this.wp={x:this.pos.x+T*3.5,z:this.pos.z+v*3.5,y:is}}return}if(!this.path.length&&(this.idleT-=t,this.idleT<=0)){this.idleT=.8+Math.random()*2.2;for(let T=0;T<12;T++){let v=Math.random()*Math.PI*2,w=.6+Math.random()*1.8,b=this.pos.x+Math.cos(v)*w,A=this.pos.z+Math.sin(v)*w;if(!this.grid.free(b,A)||n.coast(b,A)<.5||Math.hypot(b-a.pos.x,A-a.pos.z)<1.8||(i.state==="ready"||i.state==="pop")&&Math.hypot(b-i.pos.x,A-i.pos.z)<Math.max(2.5,this.keepOff||0))continue;let S=this.grid.path(this.pos.x,this.pos.z,b,A);if(S&&S.length){this.path=S;break}}}}if(this.path.length){let m=this.path[0],p=m[0]-this.pos.x,M=m[1]-this.pos.z,T=Math.hypot(p,M),v=0,w=0,b=h?[]:[{x:a.pos.x,z:a.pos.z,r:.8}];for(let A of e.gulls)A!==this&&A.walking&&b.push({x:A.pos.x,z:A.pos.z,r:.55});for(let A of b){let x=A.x-this.pos.x,S=A.z-this.pos.z,R=Math.hypot(x,S);if(R>A.r||R<.001||(x*p+S*M)/Math.max(T,.001)<-.1)continue;let I=Math.sign(x*M-S*p)||1,N=(A.r-R)/A.r*1.5;v+=M/Math.max(T,.001)*I*N-x/R*N*.5,w+=-p/Math.max(T,.001)*I*N-S/R*N*.5}if(T<(v||w?.2:.06))this.path.shift();else{if(v||w){let D=p/T+v,P=M/T+w,L=Math.hypot(D,P)||1;p=D/L,M=P/L,T=Math.max(T,.3)}else p/=T,M/=T;let A=Math.atan2(p,M),x=li(A-this.heading);this.heading=li(this.heading+x*Math.min(1,t*10));let S=d*(1-Math.min(.6,Math.abs(x)/Math.PI));this.speed+=(S-this.speed)*Math.min(1,t*8);let R=Math.min(T,this.speed*t),I=this.pos.x+p*R,N=this.pos.z+M*R;this.grid.free(I,N)||!this.grid.free(this.pos.x,this.pos.z)?(this.pos.x=I,this.pos.z=N):this.grid.free(I,this.pos.z)?this.pos.x=I:this.grid.free(this.pos.x,N)&&(this.pos.z=N),this.vx=p*this.speed,this.vz=M*this.speed,u=!0}}if(c&&!this.path.length){let m=i.pos.x-this.pos.x,p=i.pos.z-this.pos.z,M=Math.hypot(m,p);if(M>.05){let T=Math.min(M,d*t);this.pos.x+=m/M*T,this.pos.z+=p/M*T,this.heading=Math.atan2(m,p),u=!0}}c&&Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z)<.4&&e.grab(this);let f=n.groundAt(this.pos.x,this.pos.z),g=Math.sin(this.waddle);u&&(this.waddle+=t*(9+this.speed*3));let _=Math.sin(this.waddle);if(u&&g>0!=_>0&&this.audio.patter(this.pan||0),this.pos.y=f+.34+(u?Math.abs(_)*.05:0),l.body.rotation.z=u?_*.16:0,l.body.rotation.x=u?.12:0,l.legs.visible=!0,h?(this.fold=Math.max(.15,this.fold-t*5),this.flapAmp+=(.7-this.flapAmp)*Math.min(1,t*4),this.flapPhase+=t*11,this.wingPose(Math.sin(this.flapPhase)),l.body.rotation.x=-.15):(this.fold=Math.min(1,this.fold+t*5),this.flapAmp+=(.15-this.flapAmp)*Math.min(1,t*3),this.wingPose(0)),this.squawkT>0){this.squawkT-=t;let m=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);l.beakBot.rotation.x=.55*m,l.beakTop.rotation.x=-.18*m,l.head.rotation.x=-.3*m}else{l.beakBot.rotation.x=0,l.beakTop.rotation.x=0;let m=!u&&!c?Math.max(0,Math.sin(this.t*5+this.i))**6*.9:0;l.head.rotation.x=u?Math.sin(this.waddle*2)*.12:m}this.root.position.copy(this.pos),this.root.rotation.y=this.heading,this.shadow.position.set(this.pos.x,f+.015,this.pos.z),this.shadow.scale.setScalar(1.05),this.shadow.material.opacity=.3,this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}spinning(t,e){let{world:n,item:i}=e,r=this.m;this.t+=t,this.spinT-=t;let a=Math.max(0,this.spinT/.8),o=this.pos.x+this.pvx*a*t,l=this.pos.z+this.pvz*a*t;(!this.walking||this.grid.free(o,l))&&(this.pos.x=o,this.pos.z=l),this.heading=li(this.heading+t*16*this.spinDir*(.3+a));let c=Math.max(n.heightAt(this.pos.x,this.pos.z),0);this.walking?this.pos.y=n.groundAt(this.pos.x,this.pos.z)+.34:(this.vy=0,this.pos.y=Math.max(c+.32,this.pos.y-t*.4)),this.vx=this.pvx*a,this.vz=this.pvz*a,r.body.rotation.z=Math.sin(this.t*30)*.5*a,r.body.rotation.x=.3*a,this.flapAmp=1,this.flapPhase+=t*22,this.fold=this.walking?Math.max(.3,this.fold-t*4):0,this.wingPose(Math.sin(this.flapPhase),.12),r.beakBot.rotation.x=.45*a,r.head.rotation.x=-.2*a,r.legs.visible=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let h=c+.015,d=this.pos.y-h;this.shadow.position.set(this.pos.x,h,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-d*.12,.6,1.1)),this.bubbleT>0&&(this.bubbleT-=t),this.spinT<=0&&(this.spinT=0,r.body.rotation.z=0,r.beakBot.rotation.x=0,this.walking&&this.state==="chase"?this.path=this.grid.path(this.pos.x,this.pos.z,i.pos.x,i.pos.z)||[]:this.walking&&(this.path=[]))}placeBubble(t,e,n){let i=this.bubbleT>0;this.bubble.classList.toggle("on",i);let r=new U(this.pos.x,this.pos.y+.55,this.pos.z).project(t);if(this.pan=te.clamp(r.x*.7,-.8,.8),!i)return;let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*n,l=1.15-this.bubbleT,c=l<.18?.4+l/.18*.75:l<.3?1.15-(l-.18)/.12*.15:1,h=this.bubble.offsetWidth,d=this.bubble.offsetHeight,u=te.clamp(a,h/2+6,e-h/2-6),f=Math.max(d+8,o-14);this.bubble.style.transform=`translate(${(u-h/2).toFixed(1)}px, ${(f-d-12).toFixed(1)}px) scale(${c.toFixed(3)}) rotate(${this.i%2?4:-4}deg)`}};var My=`<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`,by=`
.coach{position:fixed;inset:0;z-index:6;pointer-events:none;opacity:0;transition:opacity .3s ease}
.coach.on{opacity:1}
.coach .dim{position:absolute;inset:0}
.coach .hand{position:absolute;left:0;top:0;width:clamp(54px,9vmin,84px);transform-origin:44% 6%}
.coach .hand svg{display:block;width:100%;height:auto;animation:coach-tap 1.1s ease-in-out infinite}
.coach .ping{position:absolute;left:0;top:0;width:clamp(50px,9vmin,80px);height:clamp(50px,9vmin,80px);border-radius:50%;border:4px solid #fff;
  margin:calc(clamp(50px,9vmin,80px) / -2) 0 0 calc(clamp(50px,9vmin,80px) / -2);animation:coach-ping 1.1s ease-out infinite}
.coach .say{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateX(-50%);max-width:min(86vw,720px);
  font:900 clamp(18px,3.6vmin,30px)/1.2 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;text-align:center;
  background:#fff8ec;border:3px solid #2a2118;border-radius:20px;box-shadow:0 4px 0 #2a2118;padding:.5em .9em}
@keyframes coach-tap{0%,100%{transform:translate(0,0)}45%{transform:translate(4px,10px) scale(.94)}60%{transform:translate(4px,10px) scale(.94)}}
@keyframes coach-ping{0%,40%{transform:scale(.4);opacity:0}50%{opacity:.9}100%{transform:scale(1.5);opacity:0}}
@media (prefers-reduced-motion: reduce){.coach .hand svg,.coach .ping{animation:none}}
`,Sy={walk:"Tap the sand to walk there",item:"Get the mystery thing before the gulls do!",mine:'The gulls shout "MINE!" when they want it. Hurry!',umbrella:"Tap the umbrella. Flying gulls have to go round it.",walker:"Watch this gull: it lands and walks. Walkers have to go round rocks.",poop:"Eww, gull poop! It is slippery, so walk round it.",shoo:"Tap a gull to shoo it away!",shield:"Gulls can poop on you! Open an umbrella and stand under it.",blocker:"A cheeky gull is in your way! Walk round it, or tap it to shoo it.",castle:"Sandcastles are in the way. Find a gap to get through!",palm:"Flying gulls have to go round palm trees.",bridge:"You cannot walk in the water. Tap the bridge to put it down!",gate:"The fence is in the way. Tap the gate to open it!",lifeguard:"Flying gulls have to go round the lifeguard chair.",pool:"Tide pools are too deep to walk through. Go round!",wind:"It is windy! The wind blows the gulls about.",mud:"Mud is sticky and slow! Tap the sand to go round it.",wade:"You can splash through shallow water, but it is slow.",boardwalk:"Wooden paths are fast! Walk along them.",dune:"Soft sand is a bit slow. Hard sand is quicker.",dive:"Look out, a gull is diving! When one stops in the air, hurry!",diveShield:"An open umbrella over the prize bounces a diving gull off!"},pl=class{constructor(){let t=document.createElement("style");t.textContent=by,document.head.appendChild(t),this.el=document.createElement("div"),this.el.className="coach",this.el.innerHTML=`<div class="dim"></div><div class="ping"></div><div class="hand">${My}</div><div class="say"></div>`,document.body.appendChild(this.el),this.dim=this.el.querySelector(".dim"),this.hand=this.el.querySelector(".hand"),this.ping=this.el.querySelector(".ping"),this.sayEl=this.el.querySelector(".say"),this.v=new U,this.target=null}show(t,e){this.sayEl.textContent=Sy[t]||"",this.target=e,this.el.classList.add("on")}hide(){this.el.classList.remove("on"),this.target=null}place(t,e,n){if(!this.target)return;let i=this.target();if(!i)return;this.v.copy(i).project(t);let r=(this.v.x*.5+.5)*e,a=(-this.v.y*.5+.5)*n,o=Math.max(60,Math.min(e,n)*.13);this.dim.style.background=`radial-gradient(circle at ${r.toFixed(0)}px ${a.toFixed(0)}px, rgba(30,20,10,0) ${o.toFixed(0)}px, rgba(30,20,10,.42) ${(o+40).toFixed(0)}px)`,this.ping.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;let l=this.hand.offsetWidth||64;this.hand.style.left=`${(r-l*.44).toFixed(1)}px`,this.hand.style.top=`${(a-l*.07-10).toFixed(1)}px`}};var wy=1.5,Ty=6,Ey=20,Ay=[1,.8,.65,.5,.4,.3],Ry=.2,Cy=.8,Iy=[1,.55,.35,.2,.1,.05],Py=.1,Mf={little:{reaction:1.6,margin:[1.9,1.05],minD:.8,cruise:[3.2,4],walk:[1.3,1.7],walkChance:.35,toggle:1.8,rubber:.85,win:.08,loss:.18,mercy:1.5,spot:[.6,.35]},big:{reaction:.7,margin:[1.6,.62],minD:.3,cruise:[4,5.6],walk:[1.7,2.2],walkChance:.5,toggle:1.1,rubber:0,win:.14,loss:.12,mercy:.35,spot:[.28,.18]}},ml=class{constructor({scene:t,world:e,grid:n,kid:i,audio:r,hud:a,fx:o}){this.scene=t,this.world=e,this.grid=n,this.kid=i,this.audio=r,this.hud=a,this.fx=o,this.mode="little",this.d=.3,this.beach=0,this.n=0,this.run=1,this.visit=0,this.onLevel=null,this.gulls=[],this.item={m:null,pos:new U,state:"none",t:0,shape:0},this.kidScore=0,this.streak=0,this.phase="idle",this.wait=0,this.lastSpot=null,this.hints=[],this.tapped=!1,this.running=!1,this.coach=new pl,this.tut={active:!1,done:new Set,step:null,round:0},this.poop=new qr(t,e,r,o),this.tier=bh(0),this.assist=0}get paused(){return!!this.tut.step}get waitsForToggle(){return!!this.wantToggle}get wantToggle(){let t=this.tut.step&&this.tut.step.id;return t==="umbrella"||t==="shield"||t==="diveShield"?"umbrella":t==="bridge"||t==="gate"?t:null}nextIntro(){let t=this.level,e=this.tut.done,n=this.world,i=(l,c,h=.8)=>{let d=new U(l,Math.max(n.heightAt(l,c),0)+h,c);return()=>d},r=l=>t.things.find(c=>c.t===l),a=l=>n.toggles.find(c=>c.kind===l&&!c.on),o=[];if(r("castle")){let l=r("castle");o.push(["castle",i(l.x,l.z)])}if(t.stream&&a("bridge")){let l=a("bridge");o.push(["bridge",i(l.tapX??l.x,l.tapZ??l.z,l.tapY||.3)])}if(t.fence&&a("gate")){let l=a("gate");o.push(["gate",i(l.x,l.z,l.tapY||.4)])}if(r("palm")){let l=r("palm");o.push(["palm",i(l.x,l.z,1.6)])}if(r("lifeguard")){let l=r("lifeguard");o.push(["lifeguard",i(l.x,l.z,1.4)])}if(t.pools){let l=t.pools[0];o.push(["pool",i(l.x,l.z,.1)])}if(t.mud){let l=t.mud[0];o.push(["mud",i(l.x,l.z,.1)])}if(t.shallows){let l=t.shallows[0];o.push(["wade",i(l.x,l.z,.05)])}if(t.walks){let l=t.walks[0].pts,c=l[0],h=l[1];o.push(["boardwalk",i((c[0]+h[0])/2,(c[1]+h[1])/2,.15)])}if(t.soft){let l=t.soft[0];o.push(["dune",i(l.x,l.z,.2)])}return t.wind&&o.push(["wind",()=>this.gulls[0]?this.gulls[0].pos:null]),o.find(([l])=>!e.has(l))}get waitsForGull(){return!!this.tut.step&&this.tut.step.id==="shoo"}get tipFresh(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)<wy}teach(t,e,n=!1){return!(this.tut.active||n)||this.tut.done.has(t)||this.tut.step||n&&!this.running||this.phase==="beachEnd"||this.endKind?!1:(this.tut.step={id:t,target:e},this.tut.shown=0,this.coach.show(t,e),this.audio.tap(),!0)}learned(...t){let e=this.tut.step;!e||!t.includes(e.id)||(this.tut.done.add(e.id),this.tut.step=null,this.coach.hide())}get tipStale(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)>=Ty}skipTip(){let t=this.tut.step;t&&this.learned(t.id)}recover(){this.tut.step=null,this.coach.hide()}onWalk(){this.learned("walk","item","mine","walker","poop","blocker","castle","palm","lifeguard","pool","wind","mud","wade","boardwalk","dune","dive","diveShield")}replayTips(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}resetHowTo(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}get M(){return Mf[this.mode]}get level(){return this.L||un[this.beach]}setMode(t){Mf[t]&&(this.mode=t)}newRun(t=Math.floor(Math.random()*2**31)){this.run=t>>>0||1,this.d=.3,this.assist=0,this.resetHowTo(),this.L=null}loadBeach(t){t=Math.max(0,Math.floor(t)),this.visit=t===this.n&&this.L?this.visit+1:0,this.n=t,this.beach=Math.min(t,un.length-1);let e=this.mode==="little",n=t===0&&["walk","item","mine","umbrella","walker"].some(l=>!this.tut.done.has(l)),i,r=null;t<In?i=af(un[t],{beach:t,lap:0,little:e,teaching:n,coast:(l,c,h)=>hn.prototype.coast.call({flip:h},l,c)}):(r=this.pre&&this.pre.take(t,this.run,this.visit,e)||df(t,{run:this.run,visit:this.visit,little:e}),i=r.L),this.L=i,this.made=r,this.tier=bh(t,!e),this.poop.clear(),this.world.load(i),r&&this.grid.adopt(r.grid),this.grid.rebuild(),this.kid.place(i.kid.x,i.kid.z);for(let l of this.gulls)l.dispose(this.scene);let a=i.mirrored?Sh.map(l=>({x:l.z,z:l.x})):Sh,o=i.gulls.concat(a).slice(0,Math.max(3,this.tier.gulls));this.gulls=o.map((l,c)=>new fl(this.scene,c,{x:l.x*.82,z:l.z*.82},this.audio,this.grid)),this.gulls.forEach(l=>this.nextPoop(l,!0)),this.tut.step=null,this.coach.hide(),this.tut.active=n,this.tut.round=0,this.clearItem(),this.kidScore=0,this.streak=0,this.hud.score(0,0),this.hud.level(t+1),this.audio.setWind(!!i.wind),this.makeHints(),this.phase="after",this.wait=1.2,this.onLevel&&this.onLevel(t),this.prefetch()}prefetch(){if(this.pre===void 0&&(this.pre=typeof Worker>"u"?null:new ul),!this.pre)return;let t=this.mode==="little";this.n+1>=In&&this.pre.ask(this.n+1,this.run,0,t),this.n>=In&&this.pre.ask(this.n,this.run,this.visit+1,t)}clearItem(){let t=this.item;t.m&&(this.scene.remove(t.m.root),this.scene.remove(t.m.shadow),t.m.dispose()),t.m=null,t.state="none"}pickSpot(){let t=this.level,e=t.spawn,n=this.kid.pos,i=this.grid,r=this.world,a=this.mode==="big"&&this.tier.n>=1,o=this.terrain&&!this.tut.active&&Math.random()<(a?.92:.8)?a?9:6:1,l=[],c=i.flood(n.x,n.z,i.best),h=null;for(let u=0;u<160&&l.length<o;u++){let f=(Math.random()*2-1)*6.4,g=(Math.random()*2-1)*6.4;if(!i.free(f,g,i.best)||r.coast(f,g)<.9||e.prefer&&Math.random()<(e.preferChance||0)&&!e.prefer(f,g)&&u<120)continue;let _=Math.hypot(f-n.x,g-n.z);if(_<e.near||_>e.far||this.lastSpot&&Math.hypot(f-this.lastSpot[0],g-this.lastSpot[1])<2||u<130&&this.gulls.some(T=>Math.hypot(f-T.pos.x,g-T.pos.z)<2.6)||r.toggles.some(T=>T.kind==="umbrella"&&Math.hypot(f-T.x,g-T.z)<1.6)||r.speedAt(f,g)<.95&&u<140)continue;let m=i.routeFrom(c,f,g);if(!m)continue;let p=m[m.length-1];if(Math.hypot(p[0]-f,p[1]-g)>.2)continue;let M=0;o>1&&(h=h||i.flood(n.x,n.z,i.best,!0),M=i.pathTime(n.x,n.z,m)-i.pathTime(n.x,n.z,i.routeFrom(h,f,g))),l.push({x:f,z:g,gap:M})}if(l.length){let u=l.reduce((f,g)=>g.gap>f.gap?g:f);return u.gap>(a?.4:.6)?[u.x,u.z]:[l[0].x,l[0].z]}return i.nearestFree(0,0,i.best)||[0,0]}luckSpot(){let t=this.mode,e=this.level.spawn,n=this.kid.pos,i=this.grid,r=this.world;if(t!=="big"||this.tut.active||this.tier.n<2||this.streak>=2||this.lastLuck||Math.random()>Py)return null;let a=this.gulls.filter(l=>l.state==="roam"&&l.walking&&l.spinT<=0&&r.coast(l.pos.x,l.pos.z)>.8);if(!a.length)return null;let o=a[Math.floor(Math.random()*a.length)];for(let l=0;l<40;l++){let c=Math.random()*Math.PI*2,h=.8+Math.random()*.7,d=o.pos.x+Math.cos(c)*h,u=o.pos.z+Math.sin(c)*h;if(!(!i.free(d,u,i.best)||r.coast(d,u)<.9||r.speedAt(d,u)<.95)&&!(Math.hypot(d-n.x,u-n.z)<e.near)&&!r.toggles.some(f=>f.kind==="umbrella"&&Math.hypot(d-f.x,u-f.z)<1.6))return{x:d,z:u,g:o}}return null}get slack(){if(this.tut.active)return 1;let t=this.mode==="big",e=this.n<In?(t?Iy:Ay)[this.n]:t?Math.max(0,.15-.0125*(this.n-In+1)):Ry;return t||(e=Math.max(e,Cy)),this.streak===2&&(e=Math.min(1,e+(t?.15:.3))),e}get terrain(){let t=this.level;return!!(t.mud||t.shallows||t.soft||t.walks)}spawn(){this.clearItem();let t=this.item,e=this.luckSpot();this.luck=e?e.g:null,this.lastLuck=!!e;let[n,i]=e?[e.x,e.z]:this.pickSpot();this.lastSpot=[n,i],t.shape=(t.shape+1+Math.floor(Math.random()*(xh-1)))%xh,t.m=Wd(t.shape),t.m.mat.color.setHSL(Math.random(),.85,.62),t.m.mat.emissive.copy(t.m.mat.color).multiplyScalar(.35),this.scene.add(t.m.root),this.scene.add(t.m.shadow),t.ground=this.world.groundAt(n,i),t.pos.set(n,t.ground+.35,i),t.state="pop",t.t=0,t.m.root.scale.setScalar(.01),t.m.root.position.copy(t.pos),t.m.shadow.position.set(n,t.ground+.014,i),this.audio.pop(),this.fx.ring(n,t.ground+.03,i);let r=this.M,a=this.d,o=this.grid,l=this.kid.pos,c=L=>L&&Math.hypot(L[L.length-1][0]-n,L[L.length-1][1]-i)<.3,h=this.world.toggles.filter(L=>(L.kind==="bridge"||L.kind==="gate")&&!L.on).length||1,d,u=0,f,g=o.path(l.x,l.z,n,i);if(c(g))d=o.length(l.x,l.z,g),f=o.pathTime(l.x,l.z,g)/xn;else{let L=o.path(l.x,l.z,n,i,o.best);d=o.length(l.x,l.z,L),u=h,f=o.pathTime(l.x,l.z,L)/xn+r.toggle*u}let _=f;if(this.terrain){let L=o.fastPath(l.x,l.z,n,i);if(c(L)&&(_=Math.min(_,o.pathTime(l.x,l.z,L)/xn)),this.world.toggles.some(k=>(k.kind==="bridge"||k.kind==="gate")&&!k.on)){let k=o.fastPath(l.x,l.z,n,i,o.best);c(k)&&(_=Math.min(_,o.pathTime(l.x,l.z,k)/xn+r.toggle*h))}}let m=this.slack,p=r.reaction+_+(f-_)*m,M=1+(this.tier.speed-1)*(this.mode==="little"?.5:1);this.cruise=te.lerp(r.cruise[0],r.cruise[1],a)*M;let T=te.lerp(r.walk[0],r.walk[1],a)*M,v=this.tut.active?++this.tut.round:0,w=v>=3&&!this.tut.done.has("walker");this.planGulls(n,i,T,v,w);let b=te.lerp(r.margin[0],r.margin[1],a)*(this.mode==="big"?1-Math.min(.18,.03*this.tier.n):1),A=p*b,x=v?null:this.pickBlocker(n,i,g||o.path(l.x,l.z,n,i,o.best));x&&(A+=.4),this.streak===2&&(A+=r.mercy),A+=this.assist,v===1?A+=6:v===2?A+=1.5:w&&(A+=2.5);let S=this.gulls.map(L=>L===x?99:L.timeLeft(t,this.cruise)+.6);this.spotAt=S.map((L,k)=>this.gulls[k]===this.luck?0:te.clamp(A-L,r.minD,9));for(let L of this.gulls)L.flyScale=1,L.walkScale=1,L.fixedSpot=!1;v>=2&&this.teachingGull(A,S,w,T);let R=this.spotAt.map((L,k)=>k).sort((L,k)=>this.spotAt[L]-this.spotAt[k]),I=this.mode==="big"?Math.max(.35,1-.12*this.tier.n):1;R.forEach((L,k)=>{k&&this.gulls[L]!==this.luck&&(this.spotAt[L]+=k*(.3+Math.random()*.5)*I)}),this.arriveAt=this.spotAt.map((L,k)=>L+S[k]);let N=this.gulls.map((L,k)=>k).sort((L,k)=>this.arriveAt[L]-this.arriveAt[k]);this.reactAt=[],N.forEach((L,k)=>{this.reactAt[L]=r.spot[0]+Math.random()*.15+k*(r.spot[1]+Math.random()*.2)}),this.luck&&(this.reactAt[this.gulls.indexOf(this.luck)]=.25),this.gulls.forEach(L=>{L.keepOff=Math.hypot(L.pos.x-n,L.pos.z-i),L.wp&&Math.hypot(L.wp.x-n,L.wp.z-i)<Math.max(2.5,L.keepOff)&&(L.wp=null)});let D=Math.min(...this.spotAt),P=Math.min(...S);this.roundT=0,this.phase="round";for(let L of this.gulls)L.hoverT=0;this.debug={kidETA:+p.toFixed(2),gullETA:+P.toFixed(2),D:+D.toFixed(2),d:+a.toFixed(2),toggles:u,naive:+f.toFixed(2),quick:+_.toFixed(2),slack:m,luck:!!this.luck,walkers:this.gulls.filter(L=>L.plan.walk).length,gulls:this.gulls.length,tier:this.tier.n,blocker:!!x}}pickBlocker(t,e,n){let i=this.tier.block*(this.mode==="little"?.6:1);if(!i||Math.random()>i||!n||n.length<3||this.gulls.length<4)return null;let r=this.kid.pos,a=this.grid.length(r.x,r.z,n);if(a<3.5)return null;let o=0,l=r.x,c=r.z,h=null,d=a*(.4+Math.random()*.15);for(let _ of n)if(o+=Math.hypot(_[0]-l,_[1]-c),l=_[0],c=_[1],o>=d){h=_;break}if(!h||!this.grid.free(h[0],h[1]))return null;let u=o/xn+this.M.reaction*.5,f=null,g=1e9;for(let _ of this.gulls){if(_.spinT>0||_.state!=="roam"||_===this.luck)continue;let m=Math.hypot(h[0]-_.pos.x,h[1]-_.pos.z)/(this.cruise*.9)+.8;m<u-.4&&m<g&&(g=m,f=_)}return f&&(f.plan={walk:!1},f.blockAt(h[0],h[1],this.world)),f}nextPoop(t,e=!1){let n=this.tier.poop*(this.mode==="little"?.55:1);t.poopT=n?60/n*(e?.3+Math.random():.6+Math.random()*.8):1e9,t.aimNext=Math.random()<this.tier.aim*(this.mode==="little"?.5:1),t.aimWait=0,t.bomb=!1,t.poopArmed=!1}poopTick(t,e){if(!this.tier.poop||this.tut.active)return;let n=!t.walking&&(t.state==="roam"||t.state==="chase")&&!t.carrying;if(t.spinT>0||!n){t.poopArmed&&this.nextPoop(t);return}if(t.poopArmed){if(t.windT>0)return;this.poop.drop(t.pos.x,t.pos.y-.15,t.pos.z,t.vx*.6,t.vz*.6,t.pan||0),this.nextPoop(t);return}if(t.poopT-=e,t.poopT>0)return;let i=t.pos.y-Math.max(this.world.heightAt(t.pos.x,t.pos.z),0);if(i<1)return;let r=qr.fallTime(i),a=.45,o=r+a,l=t.pos.x+t.vx*a+t.vx*.6*r,c=t.pos.z+t.vz*a+t.vz*.6*r,h=this.kid,d=h.moving?h.speed:0,u=h.pos.x+Math.sin(h.heading)*d*o,f=h.pos.z+Math.cos(h.heading)*d*o,g=this.item,_=!1;t.aimNext?Math.hypot(l-u,c-f)<.45?_=!0:(t.aimWait+=e,t.state==="roam"&&!t.bomb&&this.tier.n>=3&&t.aimWait>.5&&(t.bomb=!0,t.wp=null),t.aimWait>6&&this.nextPoop(t)):this.world.heightAt(l,c)>.05&&Math.hypot(l-u,c-f)>1&&Math.hypot(l-h.pos.x,c-h.pos.z)>1&&!(g.m&&Math.hypot(l-g.pos.x,c-g.pos.z)<.8)?_=!0:t.poopT=.3,_&&(t.poopArmed=!0,t.windT=a,this.audio.hmm(t.pan||0))}setback(t){if(this.phase!=="round"||!this.arriveAt)return;let e=this.mode==="little"?1:.5;this.gulls.forEach((n,i)=>{(n.state==="roam"||n.state==="chase"&&n.paced&&!n.diving)&&(this.arriveAt[i]+=t*e)})}get canShoo(){return this.tier.shoo||this.waitsForGull}gullAt(t,e,n,i,r,a){let o=null,l=a,c=new U;for(let h of this.gulls){if(h.state==="away"||h.state==="cheer")continue;c.set(h.pos.x,h.pos.y+.1,h.pos.z).project(n);let d=Math.hypot((c.x*.5+.5)*i-t,(-c.y*.5+.5)*r-e);d<l&&(l=d,o=h)}return o}shoo(t){if(!this.canShoo||t.shooAt&&this.clock-t.shooAt<2.5||this.paused&&!this.waitsForGull)return!1;t.shooAt=this.clock;let e=t.pos.x-this.kid.pos.x,n=t.pos.z-this.kid.pos.z;return Math.hypot(e,n)<.1&&(e=Math.random()-.5,n=Math.random()-.5),t.state==="block"&&(t.state="roam",t.roamWalkT=.5),t.spinOut(e,n,"shoo")?(this.audio.tap(),this.learned("shoo","blocker"),!0):!1}contacts(){let t=this.kid;for(let e of this.gulls){if(e.spinT>0||e.carrying||e.state==="away"||e.state==="cheer"||e.pos.y-this.world.groundAt(e.pos.x,e.pos.z)>1)continue;let n=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,r=Math.hypot(n,i);if(r<.4){let a=r>.001?n/r:1,o=r>.001?i/r:0,l=t.pos.x+a*.45,c=t.pos.z+o*.45;(!e.walking||this.grid.free(l,c))&&(e.pos.x=l,e.pos.z=c),e.state==="block"&&(e.state="roam",e.roamWalkT=.8),e.spinOut(a,o,"bump"),this.audio.bonk(e.pan||0)}}for(let e=0;e<this.gulls.length;e++)for(let n=e+1;n<this.gulls.length;n++){let i=this.gulls[e],r=this.gulls[n];if(i.carrying||r.carrying||Math.abs(i.pos.y-r.pos.y)>.35)continue;let a=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,l=Math.hypot(a,o);if(l>=.38)continue;let c=l>.001?a/l:1,h=l>.001?o/l:0,d=(.4-l)/2,u=(g,_)=>{let m=g.pos.x+c*d*_,p=g.pos.z+h*d*_;(!g.walking||this.grid.free(m,p))&&(g.pos.x=m,g.pos.z=p)};u(i,-1),u(r,1),(Math.hypot(i.vx-r.vx,i.vz-r.vz)>1||i.state==="chase"||r.state==="chase")&&i.spinOut(-c,-h,"bump")|r.spinOut(c,h,"bump")&&this.audio.bonk(((i.pan||0)+(r.pan||0))/2)}}teachingGull(t,e,n,i){let r=n?this.gulls.findIndex(c=>c.plan.walk):-1;if(r<0&&!this.tut.done.has("mine")&&(r=e.indexOf(Math.min(...e))),r<0)return;let a=this.gulls[r],o=a.plan,l=.3;if(this.spotAt[r]=l,a.fixedSpot=!0,o.walk&&o.fromGround)a.walkScale=te.clamp(o.walkLen/Math.max(.5,t-l)/i,.35,1);else if(o.walk){a.flyScale=1.5;let c=Math.hypot(o.land[0]-a.pos.x,o.land[1]-a.pos.z)/(this.cruise*1.5)+.6,h=Math.max(.5,t-l-c);a.walkScale=te.clamp(o.walkLen/h/i,.35,1)}else{let c=Math.hypot(this.item.pos.x-a.pos.x,this.item.pos.z-a.pos.z)/this.cruise;a.flyScale=te.clamp(c/Math.max(.5,t-l),.35,1)}}planGulls(t,e,n,i,r){let a=this.M;this.toItem=this.grid.flood(t,e);let o=this.gulls.map(h=>h.walking&&this.groundPlan(h,t,e,n)||this.walkPlan(h,t,e,n));this.toItem=null;for(let h of this.gulls)h.plan={walk:!1};if(i===1||i===2)return;let l=this.gulls.map((h,d)=>d).sort(()=>Math.random()-.5);if(r){let h=l.find(d=>o[d]);h!==void 0&&(this.gulls[h].plan=o[h]);return}for(let h of l)o[h]&&Math.random()<(o[h].fromGround?.75:a.walkChance)&&(this.gulls[h].plan=o[h]);let c=(this.tier.dive||0)*(this.mode==="little"?.6:1);for(let h of this.gulls)!h.plan.walk&&!h.walking&&Math.random()<c&&(h.plan.dive=!0)}groundPlan(t,e,n,i){let r=this.toItem?this.grid.routeTo(this.toItem,t.pos.x,t.pos.z):this.grid.path(t.pos.x,t.pos.z,e,n);if(!r||!r.length)return null;let a=r[r.length-1];if(Math.hypot(a[0]-e,a[1]-n)>.3)return null;let o=this.grid.length(t.pos.x,t.pos.z,r);return o>7?null:{walk:!0,fromGround:!0,path:r,walkLen:o,straight:Math.hypot(e-t.pos.x,n-t.pos.z),walkSpeed:i}}walkPlan(t,e,n,i){let r=this.grid,a=this.world,o=Math.hypot(t.pos.x-e,t.pos.z-n),l=(t.pos.x-e)/o,c=(t.pos.z-n)/o;for(let h of[4,3.5,4.5,3,5,2.5,5.5])for(let d of[0,.35,-.35]){let u=Math.cos(d),f=Math.sin(d),g=e+(l*u-c*f)*h,_=n+(c*u+l*f)*h;if(!r.free(g,_)||a.coast(g,_)<.5||a.gullBlocks.some(T=>T.on()&&Math.hypot(g-T.x,_-T.z)<T.r+.3))continue;let m=this.toItem?r.routeTo(this.toItem,g,_):r.path(g,_,e,n);if(!m||!m.length)continue;let p=m[m.length-1];if(Math.hypot(p[0]-e,p[1]-n)>.3)continue;let M=r.length(g,_,m);if(!(M>8))return{walk:!0,land:[g,_],path:m,walkLen:M,walkSpeed:i}}return null}grab(t){if(this.item.state!=="ready")return;let e=this.item;e.state="taken",t.carrying=e.m.root,e.m.shadow.visible=!1,t.takeOff(),t.state="away",t.say("MINE!"),setTimeout(()=>this.audio.laugh(t.voice,t.pan||0,t.i),450);for(let i of this.gulls)i!==t&&(i.state==="chase"||i.state==="roam"||i.state==="block")&&i.goHome();this.kid.stop();let n=!!this.luck;this.kid.setMood(n?"shrug":"wave",1.6),this.streak++,n||(this.d=Math.max(0,this.d-this.M.loss)),this.hud.score(this.kidScore,this.streak),this.phase="after",this.streak>=3?(this.wait=3.2,this.endKind="lost",setTimeout(()=>this.audio.beachLost(),900)):this.wait=2.4}caught(){let t=this.item;t.state="held",t.m.shadow.visible=!1,this.kid.stop(),this.kid.holding=t.m.root,this.kid.setMood("cheer",1.3),this.audio.catchIt(),this.fx.burst(t.pos.x,t.pos.y+.6,t.pos.z,26);for(let e of this.gulls)(e.state==="chase"||e.state==="roam"||e.state==="block")&&e.state==="chase"&&(e.goHome(),Math.random()<.5&&setTimeout(()=>this.audio.gullCall(e.voice*.9,e.pan||0,.5,e.i),300));if(this.kidScore++,this.streak=0,this.d=Math.min(1,this.d+this.M.win),this.hud.score(this.kidScore,0),this.phase="after",this.kidScore>=3){this.wait=3.6,this.endKind="won",setTimeout(()=>{this.audio.beachWon(),this.kid.setMood("dance",2.4),this.fx.burst(this.kid.pos.x,this.kid.pos.y+1,this.kid.pos.z,60)},1200);for(let e of this.gulls)setTimeout(()=>{e.takeOff(),e.state="cheer"},1400)}else this.wait=2}toggleAt(t){let e=null,n=1e9,i=new U;for(let r of this.world.toggles){let a=r.tapR;if((r.kind==="bridge"||r.kind==="gate")&&r.on)continue;r.kind==="umbrella"&&!r.on&&(a=.75),i.set(r.tapX??r.x,r.y+(r.kind==="umbrella"?r.on?2.3:1.4:r.tapY),r.tapZ??r.z);let o=t.distanceToPoint(i);o<a&&o<n&&(n=o,e=r)}return e}flip(t){this.tipFresh||t.kind==="gate"&&this.kid&&Math.hypot(this.kid.pos.x-t.x,this.kid.pos.z-t.z)<.6||this.waitsForGull||this.waitsForToggle&&t.kind!==this.wantToggle||(this.paused&&!this.waitsForToggle&&this.onWalk(),t.on=!t.on,t.settled=!1,this.audio.toggle(t.kind,t.on),this.tapped=!0,t.kind==="umbrella"&&this.learned("umbrella","shield","dive","diveShield"),(t.kind==="bridge"||t.kind==="gate")&&this.learned(t.kind),t.hint&&(t.hint.visible=!1),t.kind==="umbrella"&&this.fx.burst(t.x,t.y+2.2,t.z,8))}makeHints(){for(let e of this.hints)this.scene.remove(e),e.material.dispose();this.hints=[];let t=this.hintGeo||(this.hintGeo=new ai(.55,.68,40).rotateX(-Math.PI/2));for(let e of this.world.toggles){let n=new Jt(t,new Ee({color:16774864,transparent:!0,opacity:0,depthWrite:!1})),i=e.tapX??e.x,r=e.tapZ??e.z;n.position.set(i,Math.max(this.world.heightAt(i,r),0)+.04,r),e.kind==="umbrella"&&n.scale.setScalar(1.2),n.renderOrder=3,e.hint=n,this.scene.add(n),this.hints.push(n)}}update(t,e,{playing:n,ending:i}){let r=this.item;if(this.tut.active&&this.phase!=="beachEnd"&&!this.tut.round&&!this.kid.moving&&this.teach("walk",()=>new U(this.kid.pos.x-1.3,this.kid.pos.y,this.kid.pos.z-1.3)),this.tut.step&&(this.tut.shown=(this.tut.shown||0)+t,this.tut.shown>Ey&&this.tut.step.id!=="walk"&&this.skipTip()),this.paused)return;this.clock=(this.clock||0)+t,this.kid.avoid=this.gulls.filter(o=>o.spinT<=0&&!o.carrying&&(o.walking||o.pos.y-this.world.groundAt(o.pos.x,o.pos.z)<1)).map(o=>o.pos);let a={world:this.world,item:r,kid:this.kid,gulls:this.gulls,wind:this.level.wind,cruise:this.cruise||3.5,speedScale:1,center:this.kid.pos,grab:o=>this.grab(o)};for(let o of this.gulls){if(a.speedScale=1,o.state==="chase"&&this.M.rubber&&this.kid.moving&&r.state==="ready"){let l=this.kid.remaining()/xn+.2,c=o.timeLeft(r,a.cruise);c<l*this.M.rubber&&(a.speedScale=te.clamp(c/(l*this.M.rubber),.55,1))}if(o.update(t,e,a),this.running&&this.poopTick(o,t),o.spun&&(this.fx.burst(o.pos.x,o.pos.y+.1,o.pos.z,o.spun==="shoo"?8:12,16513780),o.spun=null),o.walking&&o.spinT<=0&&(o.vx||o.vz)){let l=this.poop.splatAt(o.pos.x,o.pos.z,.22);l&&(this.poop.smear(l),o.spinOut(o.vx,o.vz,"slip"),this.audio.slip())}o.state==="block"&&o.walking&&this.phase==="round"&&this.teach("blocker",()=>o.pos,!0)}this.contacts();for(let o of this.poop.update(t,this.kid))if(o.kind==="kid")(!this.kid.mood||this.kid.mood==="wipe")&&this.kid.setMood("wipe",1),setTimeout(()=>this.audio.yuck(),150),this.setback(1.2);else if(o.kind==="splat"){let l=this.poop.splats[this.poop.splats.length-1];l&&this.teach("poop",()=>new U(l.x,l.y,l.z),!0)}if(!this.kid.busy&&this.kid.moving&&this.kid.speed>.5){let o=this.poop.splatAt(this.kid.pos.x,this.kid.pos.z,.3);o&&(this.poop.smear(o),this.kid.slip(),this.audio.slip(),this.setback(1))}if(r.m){if(r.t+=t,r.state==="pop"){let o=Math.min(1,r.t/.45);r.m.root.scale.setScalar(o<.7?o/.7*1.25:1.25-(o-.7)/.3*.25),o>=1&&(r.state="ready")}if((r.state==="pop"||r.state==="ready")&&(r.pos.y=r.ground+.38+Math.sin(e*3)*.06,r.m.root.position.copy(r.pos),r.m.spin.rotation.y+=t*1.8,r.m.spin.rotation.x=Math.sin(e*1.3)*.3,r.m.mat.emissiveIntensity=.8+.4*Math.sin(e*5)),r.state==="held"&&(r.m.spin.rotation.y+=t*6,!this.kid.mood)){let o=r.m.root.scale.x-t*3;o<=.02?this.clearItem():r.m.root.scale.setScalar(o)}r.state==="taken"&&(r.m.spin.rotation.y+=t*3)}for(let o of this.world.toggles)if(o.hint&&o.hint.visible){let l=(Math.sin(e*3)+1)/2;o.hint.material.opacity=this.tapped?0:.15+.4*l,o.hint.scale.setScalar((o.kind==="umbrella"?1.2:1)*(.9+.15*l))}if(this.running){if(this.phase==="round")this.roundT+=t,r.state==="ready"&&this.tut.round===1&&this.teach("item",()=>r.pos),this.gulls.forEach((o,l)=>{let c=o.fixedSpot?this.spotAt[l]:Math.min(this.reactAt[l],Math.max(this.M.minD,this.arriveAt[l]-(o.timeLeft(r,this.cruise)+.6)));if(o.state==="roam"&&this.roundT>=c&&r.state==="ready"&&(o.fixedSpot||o.pace(this.arriveAt[l]-this.roundT-.6,r,this.cruise),o.spot(r),this.tut.round>=2&&this.teach("mine",()=>o.pos),this.tier.shoo&&this.teach("shoo",()=>o.pos,!0),o.plan.walk&&this.teach("walker",()=>o.pos)),o.state==="chase"&&o.paced&&!o.diving&&!o.walking&&r.state==="ready"){let h=this.arriveAt[l]-this.roundT-(o.timeLeftNoSpin(r,this.cruise*o.flyScale)+.55);h<=0?(o.circleT=0,o.diving=!0):o.circleT=h}if(o.landedNow&&(o.landedNow=!1,this.teach("walker",()=>o.pos)),o.diveSeen){o.diveSeen=!1;let h=this.world.toggles.find(d=>d.kind==="umbrella");this.tut.done.has("dive")?h&&this.teach("diveShield",()=>new U(h.x,h.y+1.4,h.z),!0):this.teach("dive",()=>o.pos,!0)}}),r.state==="ready"&&Math.hypot(this.kid.pos.x-r.pos.x,this.kid.pos.z-r.pos.z)<.55&&this.caught();else if(this.phase==="after"&&(this.wait-=t,this.wait<=0)){if(this.endKind){let o=this.endKind;this.endKind=null,this.assist=o==="lost"?Math.min(3,this.assist+.7):Math.max(0,this.assist-.7),this.phase="beachEnd",this.hud.fade(()=>this.loadBeach(o==="won"?this.n+1:this.n))}else if(!n||i)this.phase="over";else{for(let o of this.gulls)o.state==="block"&&o.goHome();if(this.afterT=(this.afterT||0)+t,this.afterT>5)for(let o of this.gulls)o.state!=="roam"&&!o.carrying&&o.spinT<=0&&o.goHome()}if(this.phase==="after"&&!this.endKind&&n&&!i&&this.wait<=0&&this.gulls.every(o=>o.state==="roam")){let o=this.tut.active&&this.tut.round===2&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on),l=null,c=this.tier.aim&&!this.tut.done.has("shield")&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on);o&&this.teach("umbrella",()=>new U(o.x,o.y+1.4,o.z))||c&&this.teach("shield",()=>new U(c.x,c.y+1.4,c.z),!0)||!this.tut.active&&(l=this.nextIntro())&&this.teach(l[0],l[1],!0)||(this.afterT=0,this.spawn())}}if(i&&this.phase==="round"&&r.state==="ready"){this.clearItem();for(let o of this.gulls)o.goHome();this.phase="over"}}}placeBubbles(t,e,n){for(let i of this.gulls)i.placeBubble(t,e,n);this.coach.place(t,e,n)}};var gl=64,bf=.3,Lh={sand:16774864,wood:16769899,soft:15980442,water:3114696,mud:5913118},xl=class{constructor(t,e){this.world=e;let n=new vr(.06,10).rotateX(-Math.PI/2);this.mat=new Ee({transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new vi(n,this.mat,gl),this.mesh.count=0,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1;for(let i=0;i<gl;i++)this.mesh.setColorAt(i,new bt(Lh.sand));t.add(this.mesh),this.dist=new Float32Array(gl),this.total=0,this.t=9,this.m4=new Ot,this.c=new bt}show(t,e,n){let i=this.world,r=0,a=0,o=t,l=e,c=bf*.8;for(let h of n){let d=h[0]-o,u=h[1]-l,f=Math.hypot(d,u);for(;c<=a+f&&r<gl;){let g=(c-a)/f,_=o+d*g,m=l+u*g,p=i.speedAt(_,m)<.9?1.35:1;this.m4.makeScale(p,1,p).setPosition(_,Math.max(i.groundAt(_,m),0)+.035,m),this.mesh.setMatrixAt(r,this.m4),this.mesh.setColorAt(r,this.c.setHex(Lh[i.groundKind(_,m)]||Lh.sand)),this.dist[r++]=c,c+=bf}a+=f,o=h[0],l=h[1]}this.mesh.count=r,this.total=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.t=0}hide(){this.mesh.count=0,this.t=9}update(t,e,n){if(!this.mesh.count)return;this.t+=t;let i=this.total-e,r=0;for(;r<this.mesh.count&&this.dist[r]<i+.15;)r++;if(r&&n){let o=this.mesh.count-r;for(let l=0;l<o;l++)this.mesh.getMatrixAt(l+r,this.m4),this.mesh.setMatrixAt(l,this.m4),this.mesh.getColorAt(l+r,this.c),this.mesh.setColorAt(l,this.c),this.dist[l]=this.dist[l+r];this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let a=this.t<.25?this.t/.25*.9:Math.max(.55,.9-(this.t-.25)*.3);this.mat.opacity=n?a:Math.max(0,this.mat.opacity-t*2.5),!n&&this.mat.opacity<=0&&this.hide()}};var Ly={squawk:7,"step-sand":5,"step-wood":5,waves:0,catch:0,"beach-won":0,"beach-lost":0,"item-pop":0,tap:0,"umbrella-open":0,"umbrella-fold":0,gate:0,"bridge-thump":0},Yr=[[0,1],[2,5],[3,4,6]],Dy={"item-pop":.25,tap:.09,catch:.5,"beach-won":2,"beach-lost":2,"umbrella-open":.15,"umbrella-fold":.15,gate:.2,"bridge-thump":.3,squawk:.25,"step-sand":.07,"step-wood":.07},Ny={squawk:3,"step-sand":3,"step-wood":2},_l=class{constructor(){this.ctx=null,this.volume=.55,this.buf={},this.turn=0,this.turns=[0,0,0],this.lastFlap=0,this.lastStep=-1,this.bags={},this.lastTake={},this.lastAt={},this.playing={},this.toneAt=new Map}gate(t,e,n=2,i=.3){let r=this.ctx.currentTime;if(r-(this.lastAt[t]??-9)<e)return!1;let a=(this.live||(this.live={}))[t]=(this.live[t]||[]).filter(o=>o>r);return a.length>=n?!1:(a.push(r+i),this.lastAt[t]=r,!0)}take(t,e){let n=this.bags[t];return(!n||!n.length)&&(n=this.bags[t]=[...Array(e).keys()].sort(()=>Math.random()-.5),e>1&&n[n.length-1]===this.lastTake[t]&&n.unshift(n.pop())),this.lastTake[t]=n.pop()}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.build(),this.load()}this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx}suspend(){try{this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}catch{}}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.2)}build(){let t=this.ctx;this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-16,this.limiter.knee.value=10,this.limiter.ratio.value=8,this.limiter.attack.value=.005,this.limiter.release.value=.25,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(this.limiter).connect(t.destination),this.master.gain.setTargetAtTime(this.volume*.8,t.currentTime,.3);let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let a=0;a<e;a++)i[a]=Math.random()*2-1;this.noise=n,this.seaG=t.createGain(),this.seaG.gain.value=0,this.seaG.connect(this.master);let r=t.createBufferSource();r.buffer=n,r.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=t.createGain(),this.windG.gain.value=0,r.connect(this.windF).connect(this.windG).connect(this.master),r.start()}load(){let t=new URL("sfx/",document.baseURI);for(let[e,n]of Object.entries(Ly)){let i=n?Array.from({length:n},(r,a)=>`${e}-${a+1}`):[e];for(let r of i)fetch(new URL(r+".mp3",t)).then(a=>a.ok?a.arrayBuffer():Promise.reject(a.status)).then(a=>new Promise((o,l)=>this.ctx.decodeAudioData(a,o,l))).then(a=>{(this.buf[e]=this.buf[e]||[]).push(a),e==="waves"&&this.startSea()}).catch(()=>{})}}startSea(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.buf.waves[0],e.loop=!0,e.connect(this.seaG),e.start(),this.seaG.gain.setTargetAtTime(.5,t.currentTime,2)}setWind(t){this.ctx&&this.windG.gain.setTargetAtTime(t?.05:0,this.ctx.currentTime,1.2)}windTick(t){this.ctx&&this.windG.gain.value>.001&&this.windF.frequency.setTargetAtTime(380+260*Math.sin(t*.37)+120*Math.sin(t*1.3),this.ctx.currentTime,.3)}play(t,{vol:e=1,rate:n=1,pan:i=0,pick:r=-1,lp:a=0,key:o=t}={}){if(!this.ctx||this.ctx.state!=="running")return!0;let l=this.buf[t];if(!l||!l.length)return!1;let c=this.ctx,h=c.currentTime;if(h-(this.lastAt[o]??-9)<(Dy[t]??.05))return!0;let d=this.playing[t]=(this.playing[t]||[]).filter(m=>m>h);if(d.length>=(Ny[t]??2))return!0;this.lastAt[o]=h;let u=r>=0?r%l.length:this.take(t,l.length);r>=0&&(this.lastTake[t]=u);let f=c.createBufferSource();f.buffer=l[u],f.playbackRate.value=n*(.97+Math.random()*.06);let g=c.createGain();g.gain.value=e*(.88+Math.random()*.12),d.push(h+(l[u].duration||1)/f.playbackRate.value);let _=f;if(a){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=a,_.connect(m),_=m}if(c.createStereoPanner){let m=c.createStereoPanner();m.pan.value=i,_.connect(m),_=m}return _.connect(g).connect(this.master),f.start(),!0}voiceOf(t){return Yr[(t%Yr.length+Yr.length)%Yr.length]}nextSquawk(t){let e=this.voiceOf(t),n=t%Yr.length;return e[this.turns[n]++%e.length]}mine(t=1,e=0,n=0){if(!this.ctx)return;let i=this.nextSquawk(n);this.play("squawk",{vol:.9,rate:t*(.97+Math.random()*.06),pan:e,pick:i,key:"squawk"+n})||this.synthMine(t,e)}gullCall(t=1,e=0,n=.35,i=0){if(!this.ctx)return;let r=this.voiceOf(i);this.play("squawk",{vol:n*.6,rate:t*(.92+Math.random()*.1),pan:e,lp:2600,pick:this.nextSquawk(i),key:"squawk"+i})}laugh(t=1,e=0,n=0){this.ctx&&(this.play("squawk",{vol:.75,rate:t*1.12,pan:e,pick:this.nextSquawk(n),key:"squawk"+n})||this.synthMine(t*1.2,e))}flap(t=.3,e=0){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,i=n.currentTime;if(i-this.lastFlap<.07)return;this.lastFlap=i;let r=n.createBufferSource();r.buffer=this.noise;let a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=420+Math.random()*180,a.Q.value=.9;let o=n.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.12*t+1e-4,i+.03),o.gain.exponentialRampToValueAtTime(1e-4,i+.14);let l=r.connect(a);if(n.createStereoPanner){let c=n.createStereoPanner();c.pan.value=e,l=l.connect(c)}l.connect(o).connect(this.master),r.start(i,Math.random()*1.5,.16)}synthMine(t=1,e=0){let n=this.ctx,i=n.currentTime+.01,r=.55,a=n.createOscillator();a.type="sawtooth";let o=[[0,620],[.15,820],[.35,760],[r,560]];a.frequency.setValueAtTime(o[0][1]*t,i);for(let[u,f]of o.slice(1))a.frequency.linearRampToValueAtTime(f*t,i+u);let l=n.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(.25,i+.05),l.gain.linearRampToValueAtTime(1,i+.12),l.gain.setValueAtTime(1,i+.34),l.gain.linearRampToValueAtTime(.4,i+.42),l.gain.linearRampToValueAtTime(1e-4,i+r);let c=n.createGain();c.gain.value=.22;let h=[{q:8,g:1,pts:[[0,280],[.07,280],[.16,850],[.28,850],[.38,380],[.5,300]]},{q:10,g:.6,pts:[[0,1100],[.16,1300],[.36,2300],[.5,1800]]},{q:12,g:.3,pts:[[0,2500],[.2,2700],[.45,3e3]]}];a.connect(l);for(let u of h){let f=n.createBiquadFilter();f.type="bandpass",f.Q.value=u.q,f.frequency.setValueAtTime(u.pts[0][1],i);for(let[_,m]of u.pts.slice(1))f.frequency.linearRampToValueAtTime(m,i+_);let g=n.createGain();g.gain.value=u.g,l.connect(f).connect(g).connect(c)}let d=c;if(n.createStereoPanner){let u=n.createStereoPanner();u.pan.value=e,d.connect(u),d=u}d.connect(this.master),a.start(i),a.stop(i+r+.05)}step(t="sand"){if(!this.ctx)return;t===!0&&(t="wood");let e=t==="wood",n=Math.random();if(t==="mud"){this.play("step-sand",{vol:.3,rate:.62+n*.08}),this.wet(380,.16,.22);return}if(t==="water"){this.wet(1600,.2,.16,"highpass"),this.tone(500+n*200,.08,.025,"sine",900);return}let i=e?.45:t==="soft"?.3:.4,r=(t==="soft"?.8:.95)+n*.12;this.play(e?"step-wood":"step-sand",{vol:i,rate:r})||this.tone(e?180:120,.05,.04,"triangle")}wet(t,e,n,i="lowpass"){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("wet"+i,.08,2,e))return;t*=.85+Math.random()*.3;let r=this.ctx,a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;let l=r.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(t,a),i==="lowpass"&&l.frequency.exponentialRampToValueAtTime(t*.4,a+e);let c=r.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()),o.stop(a+e+.02)}patter(t=0){this.ctx&&!this.play("step-sand",{vol:.16,rate:1.7+Math.random()*.2,pan:t})&&this.tone(240,.03,.02,"triangle")}pop(){this.ctx&&!this.play("item-pop",{vol:.7,rate:1.1})&&this.tone(660,.12,.12,"sine",990)}tap(){this.ctx&&!this.play("tap",{vol:.35})&&this.tone(520,.06,.06)}catchIt(){this.ctx&&!this.play("catch",{vol:.8})&&this.arp([523,659,784],.1)}beachWon(){this.ctx&&!this.play("beach-won",{vol:.85})&&this.arp([523,659,784,1046],.13)}beachLost(){this.ctx&&!this.play("beach-lost",{vol:.6})&&this.arp([523,440,392],.16)}toggle(t,e){if(!this.ctx)return;if(t==="bridge"){this.play("tap",{vol:.5,rate:.75})||this.tone(300,.1,.08);return}let n=t==="umbrella"?e?"umbrella-open":"umbrella-fold":t==="gate"?"gate":"bridge-thump";this.play(n,{vol:.6})||this.tone(e?440:330,.12,.1)}poopWhistle(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("whistle",.2,2,t))return;let n=this.ctx,i=n.currentTime,r=n.createOscillator(),a=n.createGain();r.type="sine",r.frequency.setValueAtTime(1500,i),r.frequency.exponentialRampToValueAtTime(420,i+t),a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.07,i+.05),a.gain.setValueAtTime(.07,i+t*.8),a.gain.exponentialRampToValueAtTime(1e-4,i+t);let o=r.connect(a);if(n.createStereoPanner){let l=n.createStereoPanner();l.pan.value=e,o=o.connect(l)}o.connect(this.master),r.start(i),r.stop(i+t+.05)}splat(t=0,e=1){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("splat",.1,2,.2))return;let n=this.ctx,i=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,i),a.frequency.exponentialRampToValueAtTime(300,i+.14);let o=n.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35*e,i+.01),o.gain.exponentialRampToValueAtTime(1e-4,i+.18);let l=r.connect(a).connect(o);if(n.createStereoPanner){let c=n.createStereoPanner();c.pan.value=t,l=l.connect(c)}l.connect(this.master),r.start(i,Math.random()),r.stop(i+.2),this.tone(240,.12,.12*e,"sine",90)}diveWarn(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("divewarn",.3,2,.5))return;let e=this.ctx,n=e.currentTime,i=e.createOscillator(),r=e.createGain();i.type="sine",i.frequency.setValueAtTime(700,n),i.frequency.exponentialRampToValueAtTime(1700,n+.45),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.06,n+.05),r.gain.exponentialRampToValueAtTime(1e-4,n+.5);let a=i.connect(r);if(e.createStereoPanner){let o=e.createStereoPanner();o.pan.value=t,a=a.connect(o)}a.connect(this.master),i.start(n),i.stop(n+.55)}diveDrop(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("divedrop",.3,2,.6))return;let e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.2,r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(500,n+.55);let a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.16,n+.12),a.gain.exponentialRampToValueAtTime(1e-4,n+.6);let o=i.connect(r).connect(a);if(e.createStereoPanner){let l=e.createStereoPanner();l.pan.value=t,o=o.connect(l)}o.connect(this.master),i.start(n,Math.random()),i.stop(n+.65)}plip(){this.tone(900,.08,.06,"sine",1400)}slip(){this.splat(0,.7),this.tone(330,.5,.08,"triangle",990)}yuck(){!this.ctx||!this.gate("yuck",1.2,1,.5)||(this.tone(520,.18,.07,"triangle",300),setTimeout(()=>this.tone(440,.28,.06,"triangle",220),180))}bonk(t=0){this.tone(300,.12,.1,"sine",160),this.flap(.5,t)}hmm(t=0){!this.ctx||!this.gate("hmm",.35,1,.2)||(this.tone(1200,.07,.035,"triangle",1500),setTimeout(()=>this.tone(1500,.07,.035,"triangle",1700),90))}tone(t,e,n=.1,i="sine",r=0){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx,o=a.currentTime,l=Math.round(t/20)+i+Math.round(r/40);if(o-(this.toneAt.get(l)??-9)<.06)return;this.toneAt.set(l,o),this.toneAt.size>200&&this.toneAt.clear(),t*=.98+Math.random()*.04,r&&(r*=.98+Math.random()*.04);let c=a.createOscillator(),h=a.createGain();c.type=i,c.frequency.setValueAtTime(t,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(n,o+.01),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(h).connect(this.master),c.start(o),c.stop(o+e+.02)}arp(t,e){t.forEach((n,i)=>setTimeout(()=>this.tone(n,.25,.12,"triangle"),i*e*1e3))}};var Uy='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>',ky='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',Sf='<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',Fy=`
#hud{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);z-index:5;display:flex;align-items:center;gap:14px;
  background:rgba(255,248,236,.85);border:3px solid #2a2118;border-radius:22px;box-shadow:0 4px 0 #2a2118;padding:6px 14px;pointer-events:none}
#hud .side{display:flex;align-items:center;gap:6px}
#hud .face{width:38px;height:38px}
#hud .slot{width:32px;height:32px;border-radius:50%;border:3px dashed #b9a688;box-sizing:border-box;display:flex;align-items:center;justify-content:center;transition:transform .25s}
#hud .slot svg{width:30px;height:30px;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.7,.5,1)}
#hud .slot.on{border-color:transparent}
#hud .slot.on svg{transform:scale(1)}
#hud .slot.gull.on{background:#ffe2d6;border:3px solid #e94b3c}
#hud .slot.gull svg{width:26px;height:26px}
#hud .mid{width:3px;height:34px;background:#2a2118;border-radius:2px;opacity:.25}
#hud .lvl{position:relative;width:40px;height:40px;border-radius:50%;background:#ffd23f;border:3px solid #2a2118;box-sizing:border-box;display:flex;
  align-items:center;justify-content:center;font:900 20px/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;
  margin-right:-4px}
#hud .lvl.wide{font-size:16px}#hud .lvl.wider{font-size:13px}
#hud .lvl.pop{animation:lv-pop .7s cubic-bezier(.3,1.7,.5,1)}
@keyframes lv-pop{0%{transform:scale(.4) rotate(-20deg)}60%{transform:scale(1.35) rotate(6deg)}100%{transform:scale(1)}}
#fade{position:fixed;inset:0;z-index:8;background:#fff3d6;opacity:0;pointer-events:none;transition:opacity .55s ease}
#fade.on{opacity:1}
@media (max-height:500px){#hud{padding:4px 10px;gap:9px;border-radius:18px}#hud .face{width:30px;height:30px}#hud .slot{width:26px;height:26px}
  #hud .slot svg{width:24px;height:24px}#hud .slot.gull svg{width:20px;height:20px}#hud .mid{height:26px}#hud .lvl{width:32px;height:32px;font-size:16px}}
`,yl=class{constructor(){let t=document.createElement("style");t.textContent=Fy,document.head.appendChild(t);let e=document.createElement("div");e.id="hud",e.innerHTML=`<div class="lvl" aria-label="Level 1">1</div><div class="side"><div class="face">${ky}</div>${('<div class="slot kid">'+Uy+"</div>").repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">'+Sf+"</div>").repeat(3)}<div class="face">${Sf}</div></div>`,document.body.appendChild(e),this.kidSlots=[...e.querySelectorAll(".slot.kid")],this.gullSlots=[...e.querySelectorAll(".slot.gull")],this.lvl=e.querySelector(".lvl"),this.lvlN=1,this.fadeEl=document.createElement("div"),this.fadeEl.id="fade",document.body.appendChild(this.fadeEl)}score(t,e){this.kidSlots.forEach((n,i)=>n.classList.toggle("on",i<t)),this.gullSlots.forEach((n,i)=>n.classList.toggle("on",i<e))}level(t){let e=t>this.lvlN;this.lvlN=t,this.lvl&&(this.lvl.textContent=String(t),this.lvl.setAttribute("aria-label","Level "+t),this.lvl.classList.toggle("wide",t>=10&&t<100),this.lvl.classList.toggle("wider",t>=100),e&&(this.lvl.classList.remove("pop"),this.lvl.offsetWidth,this.lvl.classList.add("pop")))}fade(t){this.fadeEl.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>this.fadeEl.classList.remove("on"),120)},600)}},vl=class{constructor(t){this.scene=t,this.rings=[],this.parts=[];let e=300;this.N=e,this.geo=new oe,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.geo.setAttribute("position",new he(this.p,3)),this.geo.setAttribute("color",new he(this.c,3)),this.points=new gr(this.geo,new Us({size:9,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.next=0;for(let n=0;n<e;n++)this.p[n*3+1]=-99;this.colors=[16765503,16740193,6273264,8376719,11967728,16747069].map(n=>new bt(n))}setSize(t){this.points.material.size=t}ring(t,e,n){this.ringGeo||(this.ringGeo=new ai(.3,.42,40).rotateX(-Math.PI/2));let i=new Jt(this.ringGeo,new Ee({color:16776168,transparent:!0,opacity:.9,depthWrite:!1}));i.position.set(t,e,n),i.renderOrder=3,this.scene.add(i),this.rings.push({m:i,t:0})}burst(t,e,n,i,r=null){for(let a=0;a<i;a++){let o=this.next++%this.N,l=Math.random()*Math.PI*2,c=1.2+Math.random()*2.2;this.p[o*3]=t,this.p[o*3+1]=e,this.p[o*3+2]=n,this.v[o*3]=Math.cos(l)*c*.6,this.v[o*3+1]=2.5+Math.random()*2.5,this.v[o*3+2]=Math.sin(l)*c*.6;let h=r!==null?(this._c||(this._c=new bt)).set(r):this.colors[a%this.colors.length];this.c[o*3]=h.r,this.c[o*3+1]=h.g,this.c[o*3+2]=h.b,this.life[o]=1.1+Math.random()*.6}}update(t){for(let n=this.rings.length-1;n>=0;n--){let i=this.rings[n];i.t+=t;let r=1+i.t*5;i.m.scale.set(r,1,r),i.m.material.opacity=Math.max(0,.9-i.t*1.3),i.t>.7&&(this.scene.remove(i.m),i.m.material.dispose(),this.rings.splice(n,1))}let e=!1;for(let n=0;n<this.N;n++)this.life[n]<=0||(e=!0,this.life[n]-=t,this.v[n*3+1]-=7*t,this.p[n*3]+=this.v[n*3]*t,this.p[n*3+1]+=this.v[n*3+1]*t,this.p[n*3+2]+=this.v[n*3+2]*t,this.life[n]<=0&&(this.p[n*3+1]=-99));(e||this.wasAny)&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0),this.wasAny=e}};var Xn={day:{sun:"#fff3df",sunI:2.2,elev:55,sky:"#dfeeff",ground:"#c9b48a",hemiI:1.4,bg:"#bfe3f5",tint:"#ffffff"},golden:{sun:"#ffc46b",sunI:2,elev:25,sky:"#ffd9a8",ground:"#b08060",hemiI:1.1,bg:"#f6c98f",tint:"#fff0d8"},dusk:{sun:"#ff7a4a",sunI:.6,elev:6,sky:"#5a5f9a",ground:"#3a2f3a",hemiI:.9,bg:"#4a4f7e",tint:"#b9b2d8"}};for(let s of Object.values(Xn))for(let t of["sun","sky","ground","bg","tint"])s[t]=new bt(s[t]);var Dh=120,Zr=25,Ml=class{constructor(t,e){this.scene=t,this.size=e,this.hemi=new Ar(14675711,13218954,1.4),t.add(this.hemi),this.sun=new Cr(16774111,2.2),this.sun.castShadow=!0;let n=this.sun.shadow;n.mapSize.set(2048,2048),n.bias=-6e-4,n.normalBias=.02;let i=n.camera;i.left=-10,i.right=10,i.top=10,i.bottom=-10,i.near=.5,i.far=60,t.add(this.sun),t.add(this.sun.target),this.bg=new bt,this.tint=new bt(1,1,1),this.focus=new U,this.sessionLength=600,this.reset()}reset(){this.elapsed=0,this.running=!1,this.over=!1,this.sunrise=1,this.mix=0}start(){this.running=!0}setFocus(t,e){this.focus.set(t,0,e)}update(t){this.running&&!this.over&&!this.paused&&(this.elapsed+=t),this.sunrise<1&&(this.sunrise=Math.min(1,this.sunrise+t/4));let e=this.sessionLength-this.elapsed,n,i,r;e>Dh?(n=Xn.day,i=Xn.day,r=0):e>Zr?(n=Xn.day,i=Xn.golden,r=1-(e-Zr)/(Dh-Zr),r=r*r*(3-2*r)):(n=Xn.golden,i=Xn.dusk,r=1-Math.max(0,e)/Zr,r=r*r*(3-2*r)),e<=0&&!this.over&&(this.over=!0,this.justEnded=!0),this.mix=e>Dh?0:e>Zr?.5*r:.5+.5*r;let a=_=>n[_].clone().lerp(i[_],r),o=_=>n[_]+(i[_]-n[_])*r,l=this.sunrise,c=(_,m)=>l<1?Xn.dusk[m].clone().lerp(_,l):_,h=(_,m)=>l<1?Xn.dusk[m]+(_-Xn.dusk[m])*l:_;this.sun.color.copy(c(a("sun"),"sun")),this.sun.intensity=h(o("sunI"),"sunI"),this.hemi.color.copy(c(a("sky"),"sky")),this.hemi.groundColor.copy(c(a("ground"),"ground")),this.hemi.intensity=h(o("hemiI"),"hemiI"),this.bg.copy(c(a("bg"),"bg")),this.tint.copy(c(a("tint"),"tint"));let d=te.degToRad(h(o("elev"),"elev")),u=te.degToRad(-35+40*this.mix),f=25,g=this.focus;return this.sun.position.set(g.x+Math.cos(d)*Math.sin(u)*f,Math.sin(d)*f,g.z+Math.cos(d)*Math.cos(u)*f),this.sun.target.position.copy(g),this.sun.target.updateMatrixWorld(),this.mix>0&&!this.over||l<1}};var Oy=`
.goodnight { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 11;
  pointer-events: none; opacity: 0; transition: opacity 2.4s ease; }
.goodnight.on { opacity: 1; }
.goodnight[hidden] { display: none; }
.goodnight .glow { position: absolute; width: min(70vmin, 520px); height: min(70vmin, 520px); border-radius: 50%;
  background: radial-gradient(circle, rgba(255,236,170,.38) 0%, rgba(255,214,140,.16) 45%, rgba(255,214,140,0) 70%); }
.goodnight svg { position: relative; width: min(52vmin, 380px); height: auto; overflow: visible;
  filter: drop-shadow(0 6px 10px rgba(20,20,60,.35)); }
.goodnight .bob { animation: gn-bob 5s ease-in-out infinite; transform-origin: 50% 50%; }
.goodnight .star { animation: gn-twinkle 3.2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.goodnight .star.b { animation-delay: -1.1s; } .goodnight .star.c { animation-delay: -2.2s; }
.goodnight .z { opacity: 0; animation: gn-z 4.5s ease-in-out infinite; }
.goodnight .z.b { animation-delay: -1.5s; } .goodnight .z.c { animation-delay: -3s; }
@keyframes gn-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
@keyframes gn-twinkle { 0%, 100% { opacity: .55; transform: scale(.85); } 50% { opacity: 1; transform: scale(1.05); } }
@keyframes gn-z { 0% { opacity: 0; transform: translate(0, 0); } 20% { opacity: .95; } 100% { opacity: 0; transform: translate(14px, -46px); } }
@media (prefers-reduced-motion: reduce) { .goodnight .bob, .goodnight .star, .goodnight .z { animation: none; opacity: 1; } }
`,zy=`<svg viewBox="0 0 300 300" aria-hidden="true">
  <g class="stars">
    <path class="star" d="M48 58 l5 11 12 2 -9 8 2 12 -10 -6 -10 6 2 -12 -9 -8 12 -2z" fill="#fff3b0"/>
    <path class="star b" d="M250 40 l4 8 9 1.5 -6.5 6 1.5 9 -8 -4.5 -8 4.5 1.5 -9 -6.5 -6 9 -1.5z" fill="#fff3b0"/>
    <path class="star c" d="M262 150 l3.5 7 8 1.2 -5.8 5.3 1.4 8 -7.1 -4 -7.1 4 1.4 -8 -5.8 -5.3 8 -1.2z" fill="#fff3b0"/>
  </g>
  <defs><mask id="gn-crescent"><rect width="300" height="300" fill="#fff"/><circle cx="168" cy="92" r="66" fill="#000"/></mask></defs>
  <g class="bob">
    <!-- a smiling crescent moon, eyes closed, rosy cheek -->
    <g mask="url(#gn-crescent)">
      <circle cx="128" cy="120" r="80" fill="#e8a92e"/>
      <circle cx="128" cy="120" r="75" fill="#ffd95a"/>
    </g>
    <path d="M66 118 q9 8 18 1" fill="none" stroke="#7a4a12" stroke-width="5" stroke-linecap="round"/>
    <path d="M78 160 q14 12 30 4" fill="none" stroke="#7a4a12" stroke-width="5.5" stroke-linecap="round"/>
    <ellipse cx="72" cy="140" rx="9" ry="6" fill="#ff9e8a" opacity=".8"/>
  </g>
  <!-- a little gull fast asleep on the sand, head tucked in -->
  <g transform="translate(118 222)">
    <ellipse cx="40" cy="58" rx="64" ry="8" fill="#2a2440" opacity=".35"/>
    <path d="M-14 30 q-6 -16 8 -22 q26 -14 60 -4 q22 8 24 26 q-2 22 -40 26 q-40 2 -52 -26z" fill="#fbfaf4" stroke="#2a2118" stroke-width="4"/>
    <path d="M6 22 q24 -14 56 -6 q14 6 16 18 q-24 6 -50 2 q-18 -4 -22 -14z" fill="#b9c3cc" stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M64 30 l18 4 -14 6z" fill="#34383c"/>
    <circle cx="2" cy="16" r="20" fill="#fbfaf4" stroke="#2a2118" stroke-width="4"/>
    <path d="M-8 14 q5 5 10 0" fill="none" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M-16 22 l-20 2 18 6z" fill="#ffc21a" stroke="#2a2118" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 56 v6 M30 56 v6" stroke="#ff8a1f" stroke-width="4" stroke-linecap="round"/>
  </g>
  <text class="z" x="190" y="206" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="800" font-size="24" fill="#fff">z</text>
  <text class="z b" x="200" y="200" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="800" font-size="30" fill="#fff">z</text>
  <text class="z c" x="212" y="194" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="800" font-size="36" fill="#fff">z</text>
</svg>`,bl=class{constructor(){let t=document.createElement("style");t.textContent=Oy,document.head.appendChild(t);let e=this.el=document.createElement("div");e.className="goodnight",e.hidden=!0,e.setAttribute("role","img"),e.setAttribute("aria-label","All done for today. Time to stop."),e.innerHTML='<div class="glow"></div>'+zy,document.body.appendChild(e),this.timer=null}show(t=1500){clearTimeout(this.timer),this.el.hidden=!1,this.timer=setTimeout(()=>this.el.classList.add("on"),t)}hide(){clearTimeout(this.timer),this.el.classList.remove("on"),this.timer=setTimeout(()=>{this.el.hidden=!0},2500)}};var wf="mine.v1",Sl=class{constructor(){this.data={minutes:10,volume:.55,mode:"little"};try{let t=localStorage.getItem(wf);t&&Object.assign(this.data,JSON.parse(t))}catch{}}save(){try{localStorage.setItem(wf,JSON.stringify(this.data))}catch{}}},By=`
#parent{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(30,24,18,.45);z-index:14;
  font:16px/1.35 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;color:#2a2118;touch-action:manipulation}
#parent.open{display:flex}
#parent .card{background:#fff8ec;border-radius:22px;padding:22px 24px 18px;width:min(460px,92vw);max-height:90vh;overflow:auto;
  box-shadow:0 10px 40px rgba(0,0,0,.25);border:3px solid #2a2118}
#parent h2{margin:0 0 4px;font-size:22px}
#parent .sub{margin:0 0 10px;color:#6b5a46;font-size:14px}
#parent .row{margin:14px 0}
#parent .lbl{font-weight:600;margin-bottom:6px}
#parent .seg{display:flex;gap:8px;flex-wrap:wrap}
#parent button{font:inherit;border:2px solid #2a2118;background:#fff;border-radius:12px;padding:10px 14px;min-width:64px;cursor:pointer;color:#2a2118}
#parent button.on{background:#f5b335}
#parent button.wide{width:100%;margin-top:8px}
#parent button.done{background:#2a2118;color:#fff8ec}
#parent .note{font-size:13px;color:#6b5a46;margin-top:14px}
#parent .dbg{font:12px ui-monospace,Menlo,monospace;color:#6b5a46;margin-top:8px;white-space:pre-wrap}
`,wl=class{constructor(t,e){this.store=t,this.actions=e;let n=document.createElement("style");n.textContent=By,document.head.appendChild(n);let i=this.el=document.createElement("div");i.id="parent",i.innerHTML=`<div class="card" role="dialog" aria-label="Grown-up settings">
      <h2>Grown-ups</h2>
      <p class="sub">Tap the sand to walk there, or drag to lead the way. Tap umbrellas, bridges and gates to change them. Get the mystery thing before the gulls: 3 catches clears a beach. The gulls need 3 in a row to win one. Some gulls land and walk: umbrellas only stop the flyers, rocks and water only stop the walkers. First Beach teaches all of this and waits at each step. After the six beaches, every level is a new beach made up by the game, a little harder each time. Progress saves on this device, one save for Little and one for Big.</p>
      <div class="row"><div class="lbl">Who is playing</div><div class="seg" data-k="mode">
        <button data-v="little">Little (2 to 3)</button><button data-v="big">Big (5 and up)</button></div>
        <div class="sub" style="margin-top:6px">Each has its own saved game; switching opens the main screen.</div></div>
      <div class="row"><div class="lbl">Play time before sunset</div><div class="seg" data-k="minutes">
        <button data-v="5">5 min</button><button data-v="10">10 min</button><button data-v="15">15 min</button></div></div>
      <div class="row"><div class="lbl">Sound</div><div class="seg" data-k="volume">
        <button data-v="0">Off</button><button data-v="0.3">Quiet</button><button data-v="0.55">Normal</button></div></div>
      <div class="row">
        <button class="wide" data-a="mainScreen">Main screen (New / Load)</button>
        <button class="wide" data-a="nextBeach">Skip to the next level</button>
        <button class="wide" data-a="replayBeach">Start this level again</button>
        <button class="wide" data-a="replayTips">Show the tips again (starts this level over)</button>
        <button class="wide" data-a="newSession">Start a new play session (sunrise; the saved game is kept)</button>
        <button class="wide done" data-a="close">Back to the beach</button>
      </div>
      <p class="note">No ads, no accounts, nothing sent anywhere. Gull voices are Eddie's own recordings; other sounds are CC0 (see CREDITS.md). Uses three.js (MIT licence).</p>
      <div class="dbg"></div>
    </div>`,document.body.appendChild(i);for(let r of["pointerdown","touchstart","wheel"])i.addEventListener(r,a=>a.stopPropagation(),{passive:!0});i.addEventListener("pointerdown",r=>{r.target===i&&this.close()}),i.querySelectorAll(".seg").forEach(r=>r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=r.dataset.k,c=o.dataset.v;l!=="mode"&&(c=Number(c)),this.store.data[l]=c,this.store.save(),this.actions.setting(l,c),this.refresh()})),i.querySelectorAll("[data-a]").forEach(r=>r.addEventListener("click",()=>{let a=r.dataset.a;a!=="close"&&this.actions[a](),this.close()}))}refresh(){this.el.querySelectorAll(".seg").forEach(e=>{let n=String(this.store.data[e.dataset.k]);e.querySelectorAll("button").forEach(i=>i.classList.toggle("on",i.dataset.v===n))});let t=this.actions.info?this.actions.info():"";this.el.querySelector(".dbg").textContent=t}get isOpen(){return this.el.classList.contains("open")}open(){this.refresh(),this.el.classList.add("open")}close(){this.el.classList.remove("open")}};var Tf="mine.save.v1",Tl=class{constructor(){this.data={};try{let t=localStorage.getItem(Tf);t&&(this.data=JSON.parse(t)||{})}catch{this.data={}}for(let t of Object.keys(this.data))Hy(this.data[t])||delete this.data[t]}get(t){return this.data[t]||null}put(t,e){this.data[t]={n:e.n|0,run:e.run>>>0,d:+(+e.d).toFixed(3),assist:+(+e.assist||0).toFixed(2),tips:[...e.tips||[]],at:Date.now()},this.write()}clear(t){delete this.data[t],this.write()}write(){try{localStorage.setItem(Tf,JSON.stringify(this.data))}catch{}}};function Hy(s){return s&&Number.isInteger(s.n)&&s.n>=0&&s.n<1e4&&Number.isFinite(s.run)&&Number.isFinite(s.d)&&Array.isArray(s.tips)}var Vy=`
#menu{position:fixed;inset:0;z-index:12;display:none;flex-direction:column;align-items:center;justify-content:center;gap:min(4vh,26px);
  background:radial-gradient(circle at 50% 40%,rgba(255,243,214,.86) 0%,rgba(243,220,168,.8) 60%,rgba(227,194,134,.82) 100%);
  font:700 18px/1.2 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;color:#2a2118;touch-action:manipulation;
  padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);box-sizing:border-box}
#menu.open{display:flex}
#menu .logo{display:flex;gap:.03em;font:900 min(13vw,19vh,120px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif}
#menu .logo span{color:var(--c);-webkit-text-stroke:.055em #2a2118;paint-order:stroke fill;text-shadow:0 .075em 0 #2a2118;transform:rotate(var(--r))}
#menu .row{display:flex;gap:min(5vw,40px);align-items:flex-end}
#menu button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#menu .big{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;border:0;background:none;padding:0}
#menu .big .disc{width:min(24vw,30vh,170px);height:min(24vw,30vh,170px);border-radius:50%;border:5px solid #2a2118;box-shadow:0 7px 0 #2a2118;
  display:flex;align-items:center;justify-content:center;transition:transform .12s}
#menu .big:active .disc{transform:translateY(5px);box-shadow:0 2px 0 #2a2118}
#menu .big svg{width:52%;height:52%}
#menu .new .disc{background:radial-gradient(circle at 40% 35%,#a6ec9a,#5cc56b 65%,#3e9e4c)}
#menu .load .disc{background:radial-gradient(circle at 40% 35%,#9fd8ff,#4fa8e8 65%,#2f7fc0)}
#menu .big .word{font-size:min(5vw,6vh,30px)}
#menu .load .badge{position:absolute;right:-6%;top:-4%;min-width:min(9vw,11vh,62px);height:min(9vw,11vh,62px);padding:0 6px;box-sizing:border-box;border-radius:999px;
  background:#ffd23f;border:4px solid #2a2118;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:min(4.6vw,5.6vh,32px);line-height:1}
#menu .load[hidden]{display:none}
#menu .who{display:flex;gap:8px;font-size:15px}
#menu .who button{border:3px solid #2a2118;background:#fff8ec;border-radius:14px;padding:7px 14px}
#menu .who button.on{background:#f5b335}
#menu .ask{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:22px;background:rgba(255,243,214,.94)}
#menu.asking .ask{display:flex}
#menu .ask p{margin:0;font-size:min(4.4vw,5.4vh,26px);text-align:center;padding:0 20px}
#menu .ask .yn{display:flex;gap:40px}
#menu .ask .yn button{width:min(20vw,24vh,130px);height:min(20vw,24vh,130px);border-radius:50%;border:5px solid #2a2118;box-shadow:0 6px 0 #2a2118}
#menu .ask .yn svg{width:55%;height:55%}
#menu .ask .yes{background:#5cc56b}
#menu .ask .no{background:#ff8a7a}
@media (max-height:430px){#menu{gap:10px}#menu .big .word{font-size:20px}}
`,Gy='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" fill="#fff8ec"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z" fill="#fff8ec"/><path d="M7 21h10"/></svg>',Wy='<svg viewBox="0 0 24 24"><path d="M8 4.8v14.4c0 .9 1 1.4 1.7.9l10.6-7.2c.6-.4.6-1.4 0-1.8L9.7 3.9C9 3.4 8 3.9 8 4.8z" fill="#fff8ec" stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round"/></svg>',Xy='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',qy='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',El=class{constructor(t){this.acts=t;let e=document.createElement("style");e.textContent=Vy,document.head.appendChild(e);let n=this.el=document.createElement("div");n.id="menu",n.innerHTML=`<div class="logo" aria-label="MINE!"><span style="--c:#ffc21a;--r:-3deg">M</span><span style="--c:#ff6f61;--r:2deg">I</span><span style="--c:#5fb8f0;--r:-2deg">N</span><span style="--c:#7fd18f;--r:3deg">E</span><span style="--c:#ff8a3d;--r:4deg">!</span></div>
      <div class="row">
        <button class="big new" aria-label="New game"><span class="disc">${Gy}</span><span class="word">New</span></button>
        <button class="big load" aria-label="Load saved game"><span class="disc">${Wy}</span><span class="badge">1</span><span class="word">Load</span></button>
      </div>
      <div class="who" role="group" aria-label="Who is playing"><button data-m="little">Little</button><button data-m="big">Big</button></div>
      <div class="ask" role="dialog" aria-label="Start over?"><p>Start over from level 1?<br><span class="was"></span></p>
        <div class="yn"><button class="yes" aria-label="Yes, start over">${Xy}</button><button class="no" aria-label="No, keep my game">${qy}</button></div></div>`,document.body.appendChild(n);for(let i of["pointerdown","touchstart","wheel"])n.addEventListener(i,r=>r.stopPropagation(),{passive:!0});this.loadBtn=n.querySelector(".load"),this.badge=n.querySelector(".badge"),n.querySelector(".new").addEventListener("click",()=>{let i=this.acts.saved(this.acts.mode());if(i&&i.n>0){n.querySelector(".was").textContent=`(the saved game is on level ${i.n+1})`,n.classList.add("asking");return}this.go("newGame")}),n.querySelector(".yes").addEventListener("click",()=>{n.classList.remove("asking"),this.go("newGame")}),n.querySelector(".no").addEventListener("click",()=>n.classList.remove("asking")),this.loadBtn.addEventListener("click",()=>this.go("load")),n.querySelectorAll(".who button").forEach(i=>i.addEventListener("click",()=>{this.acts.setMode(i.dataset.m),this.refresh()}))}get isOpen(){return this.el.classList.contains("open")}go(t){this.close(),this.acts[t]()}open(){this.refresh(),this.el.classList.remove("asking"),this.el.classList.add("open")}close(){this.el.classList.remove("open","asking")}refresh(){let t=this.acts.mode(),e=this.acts.saved(t);this.loadBtn.hidden=!e,e&&(this.badge.textContent=String(e.n+1),this.loadBtn.setAttribute("aria-label",`Load saved game, level ${e.n+1}`)),this.el.querySelectorAll(".who button").forEach(n=>n.classList.toggle("on",n.dataset.m===t))}};var Yy=`
.turnme { position: fixed; inset: 0; z-index: 50; display: none; flex-direction: column; align-items: center; justify-content: center;
  background: radial-gradient(circle at 50% 40%, #fff3d6 0%, #f3dca8 60%, #e9cf96 100%); touch-action: none;
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); box-sizing: border-box; }
.turnme.on { display: flex; }
.turnme svg { width: min(72vw, 330px); height: auto; overflow: visible; }
.turnme .phone { transform-box: view-box; transform-origin: 160px 150px; animation: tm-tip 3.6s cubic-bezier(.6,0,.3,1) infinite; }
.turnme .arrow { opacity: 0; animation: tm-arrow 3.6s ease-in-out infinite; }
.turnme .beacon-b { transform-box: fill-box; transform-origin: 60% 100%; animation: tm-say 1.8s ease-in-out infinite; }
.turnme p { margin: 18px 0 0; font: 700 16px ui-rounded, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  color: #6b5a46; opacity: .8; text-align: center; }
@keyframes tm-tip { 0%, 18% { transform: rotate(0deg); } 48%, 82% { transform: rotate(-90deg); } 100% { transform: rotate(0deg); } }
@keyframes tm-arrow { 0%, 8% { opacity: 0; } 18%, 44% { opacity: 1; } 56%, 100% { opacity: 0; } }
@keyframes tm-say { 0%, 100% { transform: scale(1); } 12% { transform: scale(1.15); } 24% { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .turnme .phone { animation: none; transform: rotate(-90deg); } .turnme .arrow { animation: none; opacity: 1; } .turnme .beacon-b { animation: none; } }
`,Zy=`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <path class="arrow" d="M238 70 A 105 105 0 0 0 112 44" fill="none" stroke="#2a2118" stroke-width="9" stroke-linecap="round"/>
  <path class="arrow" d="M120 26 L100 46 L126 58 Z" fill="#2a2118" stroke="#2a2118" stroke-width="5" stroke-linejoin="round"/>
  <g class="phone">
    <rect x="98" y="40" width="124" height="220" rx="24" fill="#2a2118"/>
    <rect x="108" y="58" width="104" height="184" rx="12" fill="#bfe3f5"/>
    <path d="M108 170 Q 135 158 160 166 T 212 160 V 230 a12 12 0 0 1 -12 12 H 120 a12 12 0 0 1 -12 -12 Z" fill="#e3c286"/>
    <path d="M118 196 q12 -6 24 0" stroke="#c99d5a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M176 214 q10 -5 20 0" stroke="#c99d5a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
      <path d="M150 196 v14 M166 196 v14" stroke="#f08a24" stroke-width="4"/>
      <path d="M144 211 h12 M160 211 h12" stroke="#f08a24" stroke-width="4"/>
      <path d="M128 184 L112 176 L118 188 Z" fill="#a7b2bc"/>
      <ellipse cx="156" cy="180" rx="30" ry="19" fill="#fff"/>
      <path d="M130 176 Q150 160 172 172 Q160 186 134 186 Z" fill="#b9c3cc"/>
      <path d="M130 176 L122 174 L130 182 Z" fill="#34383c"/>
      <circle cx="178" cy="156" r="15" fill="#fff"/>
      <path d="M189 150 L208 157 L189 164 Z" fill="#ffc21a" stroke-width="2.5"/>
      <circle cx="199" cy="159.5" r="2.4" fill="#e2553a" stroke="none"/>
      <circle cx="182" cy="152" r="3.2" fill="#2a2118" stroke="none"/>
      <path d="M177 145 L187 147" stroke-width="3"/>
    </g>
    <g class="beacon-b"><rect x="114" y="104" width="62" height="28" rx="9" fill="#fff" stroke="#2a2118" stroke-width="3"/>
      <path d="M150 131 L160 142 L162 131 Z" fill="#fff" stroke="#2a2118" stroke-width="3" stroke-linejoin="round"/>
      <rect x="148" y="128" width="16" height="5" fill="#fff"/>
      <text x="145" y="124" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="900" font-size="17" fill="#2a2118">MINE!</text></g>
    <circle cx="160" cy="49" r="3.5" fill="#5a4c40"/>
  </g>
</svg>`,Al=class s{constructor(t){let e=document.createElement("style");e.textContent=Yy,document.head.appendChild(e);let n=document.querySelector?document.querySelector(".turnme"):null;n||(n=document.createElement("div"),n.className="turnme",n.innerHTML=Zy+"<p>Turn sideways to play</p>",document.body.appendChild(n)),n.classList.remove("early"),this.el=n;for(let r of["pointerdown","touchstart","wheel"])n.addEventListener(r,a=>a.stopPropagation(),{passive:!0});this.on=!1;let i=()=>this.check();window.addEventListener("resize",i),window.addEventListener("orientationchange",()=>setTimeout(i,250)),this.check(),this.onChange=t}static wants(t,e){return(typeof matchMedia!="function"||matchMedia("(pointer: coarse)").matches)&&e>t*1.1&&Math.min(t,e)<600}check(){let t=s.wants(window.innerWidth,window.innerHeight);t!==this.on&&(this.on=t,this.el.classList.toggle("on",t),this.onChange&&this.onChange(t))}};var $y=`
#fsBtn{all:unset;position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);right:calc(env(safe-area-inset-right,0px) + 12px);z-index:6;
  width:56px;height:56px;border-radius:18px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;cursor:pointer;
  background:rgba(255,248,236,.82);border:3px solid #2a2118;box-shadow:0 4px 0 #2a2118;touch-action:manipulation;
  transition:transform .12s ease, box-shadow .12s ease, opacity .3s}
#fsBtn:active{transform:translateY(4px);box-shadow:0 0 0 #2a2118}
#fsBtn.in{opacity:.5}
#fsBtn svg{width:34px;height:34px}
#fsBtn.hide{display:none}
#fsPop{position:fixed;top:calc(env(safe-area-inset-top,0px) + 80px);right:calc(env(safe-area-inset-right,0px) + 12px);z-index:9;
  background:#2a2118;color:#fff8ec;border-radius:18px;padding:12px 16px 14px;max-width:min(300px,70vw);text-align:center;
  font:700 16px/1.3 ui-rounded,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;box-shadow:0 8px 20px rgba(0,0,0,.25);
  opacity:0;transform:translateY(-6px);transition:opacity .2s, transform .2s;pointer-events:none}
#fsPop.on{opacity:1;transform:none}
#fsPop::before{content:"";position:absolute;top:-9px;right:22px;border:10px solid transparent;border-top:0;border-bottom-color:#2a2118}
#fsPop .dots{display:flex;gap:8px;justify-content:center;margin-top:9px}
#fsPop .dots i{width:16px;height:16px;border-radius:50%;border:2.5px solid #fff8ec;box-sizing:border-box}
#fsPop .dots i.on{background:#ffc21a;border-color:#ffc21a}
@media (max-height:540px), (max-width:560px){
  #fsBtn{width:46px;height:46px;border-radius:15px;top:calc(env(safe-area-inset-top,0px) + 8px);right:calc(env(safe-area-inset-right,0px) + 8px)}
  #fsBtn svg{width:28px;height:28px}
  #fsPop{top:calc(env(safe-area-inset-top,0px) + 64px);right:calc(env(safe-area-inset-right,0px) + 8px);font-size:14px}
  #fsPop::before{right:14px}
}
`,Jy=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12V5h7M27 12V5h-7M5 20v7h7M27 20v7h-7"/></svg>`,Ky=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v7H5M20 5v7h7M12 27v-7H5M20 27v-7h7"/></svg>`,Re=document,jy=()=>Re.fullscreenElement||Re.webkitFullscreenElement||null,Af=()=>{let s=Re.documentElement;return!!(s&&(s.requestFullscreen||s.webkitRequestFullscreen))},Ef=()=>Af()&&Re.fullscreenEnabled!==!1&&Re.webkitFullscreenEnabled!==!1,Qy=()=>{try{return window.top!==window.self}catch{return!0}},Rl=class{constructor(){let t=Re.createElement("style");t.textContent=$y,Re.head.appendChild(t);let e=this.btn=Re.createElement("button");e.id="fsBtn",e.setAttribute("aria-label","Full screen");let n=this.pop=Re.createElement("div");n.id="fsPop",n.setAttribute("role","status"),Re.body.appendChild(e),Re.body.appendChild(n),this.count=0,this.timer=null,this.popTimer=null,this.away=!Ef()&&Af()&&Qy(),!Ef()&&!this.away&&e.classList.add("hide");for(let i of["pointerdown","touchstart","wheel"])e.addEventListener(i,r=>r.stopPropagation(),{passive:!0});e.addEventListener("click",i=>{i.preventDefault(),this.tap()});for(let i of["fullscreenchange","webkitfullscreenchange"])Re.addEventListener(i,()=>this.refresh());this.refresh()}get isFull(){return!!jy()}refresh(){let t=this.isFull;t&&!this.wasFull&&this.say("Full screen. Grown-ups: tap this button 5 times to leave.",0,!1),this.wasFull=t,this.btn.innerHTML=t?Ky:Jy,this.btn.classList.toggle("in",t),this.btn.setAttribute("aria-label",t?"Leave full screen (tap 5 times)":"Full screen"),t||(this.count=0,clearTimeout(this.timer))}tap(){if(!this.isFull){this.enter();return}if(this.count++,clearTimeout(this.timer),this.count>=5){this.count=0,this.say("Leaving full screen",0,!1),this.exit();return}let t=5-this.count;this.say(`Grown-ups: tap ${t} more ${t===1?"time":"times"} to leave full screen`,this.count,!0),this.timer=setTimeout(()=>{this.count=0},2500)}enter(){let t=Re.documentElement;if(this.away){let e=null;try{e=window.open(location.href,"_blank")}catch{e=null}this.say(e?"Opened the game on its own page. Tap this button there for full screen.":"Full screen works when the game is on its own page. Open its own link, then tap here.",0,!1);return}try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen();e&&e.then&&e.then(()=>{try{let n=screen.orientation;n&&n.lock&&n.lock("landscape").catch(()=>{})}catch{}}),e&&e.catch&&e.catch(()=>this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1))}catch{this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1)}}exit(){try{let t=Re.exitFullscreen?Re.exitFullscreen():Re.webkitExitFullscreen&&Re.webkitExitFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}say(t,e,n){this.pop.innerHTML="";let i=Re.createElement("div");if(i.textContent=t,this.pop.appendChild(i),n){let r=Re.createElement("div");r.className="dots";for(let a=0;a<5;a++){let o=Re.createElement("i");a<e&&(o.className="on"),r.appendChild(o)}this.pop.appendChild(r)}this.pop.classList.add("on"),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>this.pop.classList.remove("on"),n?2500:3500)}};var Ul=s=>{window.__loadStep&&window.__loadStep(s)};Ul(.78);var Zn=Math.PI/4,$s=te.degToRad(40),Ln=new Sl,$n=document.getElementById("game"),yn=new Qo({canvas:$n,antialias:!0,powerPreference:"high-performance"});yn.shadowMap.enabled=!0;yn.shadowMap.type=$i;yn.shadowMap.autoUpdate=!1;yn.shadowMap.needsUpdate=!0;yn.outputColorSpace=We;var tv=42e5,Uf=()=>Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(tv/(window.innerWidth*window.innerHeight)))),kf="mine-quality-v1",hi=0;try{hi=Math.min(1,Math.max(0,+localStorage.getItem(kf)||0))}catch{}var jr=Math.max(1,Uf()-hi);yn.setPixelRatio(jr);var Jn=new dr,dn=new Ai(-1,1,1,-1,.1,260),Ce=new Ml(Jn,16);Ce.sessionLength=Ln.data.minutes*60;var Qe=new _l;Qe.setVolume(Ln.data.volume);var vn=new hn(Jn),kl=new Ys(vn),Ye=new ol(Jn,vn,kl,Qe),rs=new yl,Fh=new vl(Jn),at=new ml({scene:Jn,world:vn,grid:kl,kid:Ye,audio:Qe,hud:rs,fx:Fh}),Ff=new xl(Jn,vn);at.setMode(Ln.data.mode);Ul(.85);var Js=new Tl;function Oh(s){return s?(at.run=s.run,at.d=s.d,at.assist=s.assist||0,at.tut.done=new Set(s.tips),at.tut.step=null,s.n):(at.newRun(),0)}function zh(){at.running&&Js.put(at.mode,{n:at.n,run:at.run,d:at.d,assist:at.assist,tips:at.tut.done})}at.onLevel=zh;at.loadBeach(Oh(Js.get(Ln.data.mode)));Ul(.95);var ev=new U(Math.cos(Zn),0,-Math.sin(Zn)),nv=new U(-Math.sin($s)*Math.sin(Zn),Math.cos($s),-Math.sin($s)*Math.cos(Zn)),ci={x0:0,x1:0,y0:0,y1:0};(function(){let t=[];for(let a=0;a<Math.PI*2;a+=.05){let o=4;for(;vn.coast(Math.cos(a)*o,Math.sin(a)*o)>-.2&&o<12;)o+=.05;t.push(new U(Math.cos(a)*o,0,Math.sin(a)*o))}for(let a of un)for(let o of a.gulls)t.push(new U(o.x*.82,3.2,o.z*.82));t.push(new U(5.5,1.1,5.5));let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let a of t){let o=a.dot(ev),l=a.dot(nv);e=Math.min(e,o),n=Math.max(n,o),i=Math.min(i,l),r=Math.max(r,l)}Object.assign(ci,{x0:e-.4,x1:n+.4,y0:i-.3,y1:r+.9})})();var qn=1,Yn=1,Jr=40;function Fi(){qn=window.innerWidth,Yn=window.innerHeight;let s=Math.max(1,Uf()-hi);Math.abs(s-jr)>.001&&(jr=s,yn.setPixelRatio(jr)),yn.setSize(qn,Yn,!1),$n.style.width=qn+"px",$n.style.height=Yn+"px";let t=ci.x1-ci.x0,e=ci.y1-ci.y0;Jr=Math.min(qn/t,Yn/(e*(qn/Yn>1.9?.86:1)));let n=(ci.x0+ci.x1)/2,i=(ci.y0+ci.y1)/2-(qn/Yn>1.9?e*.05:0),r=qn/2/Jr,a=Yn/2/Jr;dn.left=n-r,dn.right=n+r,dn.top=i+a,dn.bottom=i-a,dn.updateProjectionMatrix();let o=60;dn.position.set(Math.sin(Zn)*Math.cos($s)*o,Math.sin($s)*o,Math.cos(Zn)*Math.cos($s)*o),dn.lookAt(0,0,0),dn.updateMatrixWorld();let l=Ce.sun.shadow.camera;l.left=-13,l.right=13,l.top=13,l.bottom=-13,l.far=80,l.updateProjectionMatrix(),Ce.setFocus(0,0),yn.shadowMap.needsUpdate=!0,Fh.setSize(Math.max(6,Math.min(12,Jr*.2)))}Fi();window.addEventListener("resize",Fi);window.addEventListener("orientationchange",()=>setTimeout(Fi,200));for(let s of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(s,()=>{Fi(),setTimeout(Fi,250)});window.visualViewport&&window.visualViewport.addEventListener("resize",Fi);var Of=new bl,Dl=new Al(s=>{Ce.paused=s});Ce.paused=Dl.on;new Rl;var ta=!1;function Qr(){Qe.unlock(),ta||(ta=!0,Ce.start()),at.running=!0}function zf(s){if(s===at.mode&&Ln.data.mode===s)return;zh(),Ln.data.mode=s,Ln.save(),ki.refresh(),at.setMode(s);let t=Oh(Js.get(s));rs.fade(()=>at.loadBeach(t))}var as=new El({mode:()=>at.mode,saved:s=>Js.get(s),setMode:zf,newGame(){Qe.unlock(),rs.fade(()=>{at.newRun(),Qr(),at.loadBeach(0)})},load(){Qe.unlock();let s=Js.get(at.mode);if(s){if(s.n===at.n&&s.run===at.run){Qr();return}rs.fade(()=>{let t=Oh(s);Qr(),at.loadBeach(t)})}}});as.open();var ki=new wl(Ln,{setting(s,t){if(s==="minutes"&&(Ce.sessionLength=t*60),s==="volume"&&Qe.setVolume(t),s==="mode"){let e=at.mode;Ln.data.mode=e,t!==e&&(zf(t),as.open())}},mainScreen(){as.open()},nextBeach(){rs.fade(()=>at.loadBeach(at.n+1))},replayBeach(){rs.fade(()=>at.loadBeach(at.n))},replayTips(){at.replayTips(),rs.fade(()=>at.loadBeach(at.n))},newSession(){Ce.reset(),Ce.sunrise=0,Ce.sessionLength=Ln.data.minutes*60,Of.hide(),ta=!1,at.running=!1,as.open()},info(){let s=at.debug,t=at.level.check;return`Level ${at.n+1}: ${at.level.name}${at.n<un.length?` (hand-made beach ${at.n+1} of ${un.length})`:""}. ${at.gulls.length} gulls. Difficulty ${at.d.toFixed(2)}.`+(t?`
Made up by the game: ${t.fails.length?"missed "+t.fails.join(", "):"passed all 10 design checks"} (hardness ${t.hard}, wanted ${t.band[0]} to ${t.band[1]}; ${t.tries} ${t.tries===1?"try":"tries"}).`:"")+(s?`
Last item: kid about ${s.kidETA}s, gulls about ${s.gullETA}s, gull head start ${s.D}s.`:"")}}),Rf=new Ir,Cf=new kt;function Bf(s){return Cf.set(s.clientX/qn*2-1,-(s.clientY/Yn)*2+1),Rf.setFromCamera(Cf,dn),Rf}function Hf(s){let t=s.ray.origin,e=s.ray.direction,n=(.1-t.y)/e.y;for(let i=0;i<6;i++){let r=t.x+e.x*n,a=t.z+e.z*n;n=(Math.max(vn.heightAt(r,a),-.1)-t.y)/e.y}return[t.x+e.x*n,t.z+e.z*n]}var os=new Map,Ks=null,Nh=0,Uh=null,ea=new Jt(new ai(.16,.26,28).rotateX(-Math.PI/2),new Ee({color:2760984,transparent:!0,opacity:0,depthWrite:!1}));ea.renderOrder=3;Jn.add(ea);var Kr=9;function Vf(s,t){if(at.paused&&!at.waitsForToggle&&!at.waitsForGull&&at.onWalk(),!(Ye.mood==="cheer"||Ye.mood==="dance"||at.waitsForToggle||at.waitsForGull)){if(!Ye.walkTo(s,t)){at.paused&&at.onWalk();return}{at.onWalk(),Ff.show(Ye.pos.x,Ye.pos.z,Ye.path);let e=Ye.goal;ea.position.set(e[0],vn.groundAt(e[0],e[1])+.03,e[1]),Kr=0}}}$n.addEventListener("pointerdown",s=>{if(s.preventDefault(),Qr(),os.set(s.pointerId,{x:s.clientX,y:s.clientY}),[...os.values()].filter(a=>a.x<120&&a.y<120).length>=2){clearTimeout(Uh),Uh=setTimeout(()=>ki.open(),2e3);return}if(os.size>1||ki.isOpen||Dl.on)return;if(at.tipFresh){Ks=null;return}at.tipStale&&at.skipTip();let e=Bf(s);if(at.canShoo){let a=at.gullAt(s.clientX,s.clientY,dn,qn,Yn,Math.max(36,Jr*.6));if(a&&at.shoo(a))return}if(at.waitsForGull)return;let n=at.toggleAt(e.ray);if(n){at.flip(n);return}if(at.waitsForToggle)return;let[i,r]=Hf(e);Qe.tap(),Vf(i,r),Ks=s.pointerId,Nh=0,$n.setPointerCapture&&$n.setPointerCapture(s.pointerId)});$n.addEventListener("pointermove",s=>{if(os.has(s.pointerId)&&os.set(s.pointerId,{x:s.clientX,y:s.clientY}),s.pointerId!==Ks)return;if(at.paused){Ks=null;return}let t=performance.now();if(t-Nh<120)return;Nh=t;let[e,n]=Hf(Bf(s));Vf(e,n)});var Gf=s=>{os.delete(s.pointerId),s.pointerId===Ks&&(Ks=null),os.size<2&&clearTimeout(Uh)};$n.addEventListener("pointerup",Gf);$n.addEventListener("pointercancel",Gf);$n.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerup",()=>{ta&&Qe.unlock()});window.addEventListener("click",()=>{ta&&Qe.unlock()});var Pn=new Set;window.addEventListener("keydown",s=>{let t=s.key.toLowerCase();if(t==="p"){ki.isOpen?ki.close():ki.open();return}as.isOpen||ki.isOpen||["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(t)&&(Pn.add(t),Qr(),s.preventDefault())});window.addEventListener("keyup",s=>Pn.delete(s.key.toLowerCase()));function iv(){if(!Pn.size)return;let s=0,t=0;if((Pn.has("arrowup")||Pn.has("w"))&&(t+=1),(Pn.has("arrowdown")||Pn.has("s"))&&(t-=1),(Pn.has("arrowleft")||Pn.has("a"))&&(s-=1),(Pn.has("arrowright")||Pn.has("d"))&&(s+=1),!s&&!t||at.tipFresh)return;at.tipStale&&at.skipTip();let e=s*Math.cos(Zn)-t*Math.sin(Zn),n=-s*Math.sin(Zn)-t*Math.cos(Zn),i=Math.hypot(e,n);!at.waitsForToggle&&!at.waitsForGull&&Ye.walkTo(Ye.pos.x+e/i*.8,Ye.pos.z+n/i*.8)&&at.onWalk()}var Nl=performance.now(),ss=0,$r=16,Cl=0,Il=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(Qe.suspend(),zh()):(Qe.resume(),Nl=performance.now())});var Wf=0,Pl=1;function Xf(s){requestAnimationFrame(Xf);let t=Math.min(.05,(s-Nl)/1e3);Nl=s;try{sv(t)}catch(e){Wf++<5&&console.error("MINE! frame error",e);try{at.recover(),kh()}catch{}}}function sv(s){if(ki.isOpen||Dl.on||as.isOpen){Pl+=s,Pl>.25&&(Pl=0,kh());return}Pl=1,ss+=s,iv(),Ce.paused=Dl.on||at.paused,Ce.update(s);let t=Ce.over;Ce.justEnded&&(Ce.justEnded=!1),t&&!Il&&at.phase!=="round"?(Il=!0,Of.show()):!t&&Il&&(Il=!1);let e=!1;vn.update(s,ss,Ce.tint)&&(yn.shadowMap.needsUpdate=!0);for(let n of vn.toggles)n.settled&&(n.settled=!1,(n.kind==="bridge"||n.kind==="gate")&&(e=!0,n.kind==="bridge"&&Qe.toggle("bridge-land",!0)));e&&(kl.rebuild(),Ye.replan()),at.paused||Ye.update(s,ss),at.update(s,ss,{playing:at.running,ending:t}),Fh.update(s),Ff.update(s,Ye.remaining(),Ye.moving),Qe.windTick(ss),Kr+=s,ea.material.opacity=Kr<.6?.5*(1-Kr/.6):0,ea.scale.setScalar(1+Kr*.8),Jn.background=Ce.bg,kh(),at.placeBubbles(dn,qn,Yn),rv(s)}var If=new U,Pf={v:null};function kh(){(If.distanceToSquared(Ce.sun.position)>.01||Pf.v!==vn.level)&&(If.copy(Ce.sun.position),Pf.v=vn.level,yn.shadowMap.needsUpdate=!0),dl(Jn).sync(),yn.render(Jn,dn)}var Ll=0,Lf=!1,Df=-1e9;function rv(s){document.hidden||!at.running||($r+=(s*1e3-$r)*.05,$r>22&&jr>1?(Ll=0,++Cl>120&&(ss-Df<20&&(Lf=!0),hi=Math.min(1,hi+.25),Fi(),Cl=0,$r=16,Nf())):$r<17.5&&hi>0&&!Lf?(Cl=0,++Ll>480&&(hi=Math.max(0,hi-.25),Df=ss,Fi(),Ll=0,Nf())):(Cl=0,Ll=0))}function Nf(){try{localStorage.setItem(kf,String(hi))}catch{}}requestAnimationFrame(s=>{Nl=s,Xf(s)});Ul(1);document.body.classList.add("ready");try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}window.mine={game:at,world:vn,grid:kl,kid:Ye,audio:Qe,daylight:Ce,camera:dn,store:Ln,saves:Js,menu:as,frameErrors:()=>Wf};
/*! For license information please see mine.js.LEGAL.txt */
