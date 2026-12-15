var Cu=0,_c=1,Iu=2;var Zn=1,Pu=2,Os=3,Vi=0,De=1,Me=2,Gi=0,Bs=1,yc=2,vc=3,Mc=4,Lu=5;var $n=100,Du=101,ku=102,Nu=103,Uu=104,Fu=200,zu=201,Ou=202,Bu=203,bc=204,Sc=205,Hu=206,Vu=207,Gu=208,Wu=209,Xu=210,qu=211,Yu=212,Zu=213,$u=214,Io=0,Po=1,Lo=2,As=3,Do=4,ko=5,No=6,Uo=7,wc=0,Ju=1,Ku=2,Ei=0,Tc=1,Ec=2,Ac=3,Rc=4,Cc=5,Ic=6,Pc=7;var Lc=300,Cn=301,Jn=302,oa=303,aa=304,Lr=306,ar=1e3,Ui=1001,Fo=1002,Ae=1003,ju=1004;var Dr=1005;var Le=1006,la=1007;var In=1008;var ni=1009,Dc=1010,kc=1011,Hs=1012,ca=1013,Ai=1014,mi=1015,Ri=1016,ha=1017,ua=1018,Vs=1020,Nc=35902,Uc=35899,Fc=1021,zc=1022,Xe=1023,Fi=1026,Pn=1027,da=1028,fa=1029,Ln=1030,pa=1031;var ma=1033,kr=33776,Nr=33777,Ur=33778,Fr=33779,ga=35840,xa=35841,_a=35842,ya=35843,va=36196,Ma=37492,ba=37496,Sa=37488,wa=37489,zr=37490,Ta=37491,Ea=37808,Aa=37809,Ra=37810,Ca=37811,Ia=37812,Pa=37813,La=37814,Da=37815,ka=37816,Na=37817,Ua=37818,Fa=37819,za=37820,Oa=37821,Ba=36492,Ha=36494,Va=36495,Ga=36283,Wa=36284,Or=36285,Xa=36286;var lr=2300,zo=2301,Ro=2302,cc=2303,hc=2400,uc=2401,dc=2402;var Qu=3200;var qa=0,td=1,cn="",We="srgb",cr="srgb-linear",hr="linear",oe="srgb";var Co=7680;var ed=519,id=512,nd=513,sd=514,Ya=515,rd=516,od=517,Za=518,ad=519,ld=35044,$a=35048;var Oc="300 es",Ti=2e3,Rs=2001;function np(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function sp(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function ur(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function cd(){let r=ur("canvas");return r.style.display="block",r}var eu={},Cs=null;function Bc(...r){let t="THREE."+r.shift();Cs?Cs("log",t,...r):console.log(t,...r)}function hd(r){let t=r[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=r[1];e&&e.isStackTrace?r[0]+=" "+e.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Lt(...r){r=hd(r);let t="THREE."+r.shift();if(Cs)Cs("warn",t,...r);else{let e=r[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...r)}}function Dt(...r){r=hd(r);let t="THREE."+r.shift();if(Cs)Cs("error",t,...r);else{let e=r[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...r)}}function Gn(...r){let t=r.join(" ");t in eu||(eu[t]=!0,Lt(...r))}function ud(r,t,e){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(t,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var dd={[Io]:Po,[Lo]:No,[Do]:Uo,[As]:ko,[Po]:Io,[No]:Lo,[Uo]:Do,[ko]:As},zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let s=n.indexOf(e);s!==-1&&n.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,rr=Math.PI/180,Is=180/Math.PI;function Gs(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ve[r&255]+Ve[r>>8&255]+Ve[r>>16&255]+Ve[r>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]).toLowerCase()}function Jt(r,t,e){return Math.max(t,Math.min(e,r))}function Hc(r,t){return(r%t+t)%t}function rp(r,t,e,i,n){return i+(r-t)*(n-i)/(e-t)}function op(r,t,e){return r!==t?(e-r)/(t-r):0}function or(r,t,e){return(1-e)*r+e*t}function ap(r,t,e,i){return or(r,t,1-Math.exp(-e*i))}function lp(r,t=1){return t-Math.abs(Hc(r,t*2)-t)}function cp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function hp(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function up(r,t){return r+Math.floor(Math.random()*(t-r+1))}function dp(r,t){return r+Math.random()*(t-r)}function fp(r){return r*(.5-Math.random())}function pp(r){r!==void 0&&(iu=r);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mp(r){return r*rr}function gp(r){return r*Is}function xp(r){return r>0&&Number.isInteger(r)&&2**Math.round(Math.log2(r))===r}function _p(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function yp(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vp(r,t,e,i,n){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+i)/2),h=o((t+i)/2),d=s((t-i)/2),u=o((t-i)/2),f=s((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":r.set(a*h,l*d,l*u,a*c);break;case"YZY":r.set(l*u,a*h,l*d,a*c);break;case"ZXZ":r.set(l*d,l*u,a*h,a*c);break;case"XZX":r.set(a*h,l*g,l*f,a*c);break;case"YXY":r.set(l*f,a*h,l*g,a*c);break;case"ZYZ":r.set(l*g,l*f,a*h,a*c);break;default:Lt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ts(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function $e(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var te={DEG2RAD:rr,RAD2DEG:Is,generateUUID:Gs,clamp:Jt,euclideanModulo:Hc,mapLinear:rp,inverseLerp:op,lerp:or,damp:ap,pingpong:lp,smoothstep:cp,smootherstep:hp,randInt:up,randFloat:dp,randFloatSpread:fp,seededRandom:pp,degToRad:mp,radToDeg:gp,isPowerOfTwo:xp,ceilPowerOfTwo:_p,floorPowerOfTwo:yp,setQuaternionFromProperEuler:vp,normalize:$e,denormalize:Ts},qc=class qc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*n+t.x,this.y=s*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};qc.prototype.isVector2=!0;var Ut=qc,pi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=s[o+0],f=s[o+1],g=s[o+2],x=s[o+3];if(d!==x||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*x;m<0&&(u=-u,f=-f,g=-g,x=-x,m=-m);let p=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);p=Math.sin(p*M)/T,a=Math.sin(a*M)/T,l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+x*a}else{l=l*p+u*a,c=c*p+f*a,h=h*p+g*a,d=d*p+x*a;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],u=s[o+1],f=s[o+2],g=s[o+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),u=l(i/2),f=l(n/2),g=l(s/2);switch(o){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(o-n)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(n+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-n)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+s*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yc=class Yc{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*n,this.y=s[1]*e+s[4]*i+s[7]*n,this.z=s[2]*e+s[5]*i+s[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=t.elements,o=1/(s[3]*e+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*e+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*e+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-s*n),d=2*(s*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*n,this.y=s[1]*e+s[5]*i+s[9]*n,this.z=s[2]*e+s[6]*i+s[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vl.copy(this).projectOnVector(t),this.sub(Vl)}reflect(t){return this.sub(Vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yc.prototype.isVector3=!0;var N=Yc,Vl=new N,nu=new pi,Zc=class Zc{constructor(t,e,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c)}set(t,e,i,n,s,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],x=n[0],m=n[3],p=n[6],M=n[1],T=n[4],y=n[7],w=n[2],b=n[5],A=n[8];return s[0]=o*x+a*M+l*w,s[3]=o*m+a*T+l*b,s[6]=o*p+a*y+l*A,s[1]=c*x+h*M+d*w,s[4]=c*m+h*T+d*b,s[7]=c*p+h*y+d*A,s[2]=u*x+f*M+g*w,s[5]=u*m+f*T+g*b,s[8]=u*p+f*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,u=a*l-h*s,f=c*s-o*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*s-a*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(o*e-i*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gl.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gl.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Zc.prototype.isMatrix3=!0;var kt=Zc,Gl=new kt,su=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mp(){let r={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===oe&&(n.r=sn(n.r),n.g=sn(n.g),n.b=sn(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===cn?hr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,s){return Gn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,s)},toWorkingColorSpace:function(n,s){return Gn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[cr]:{primaries:t,whitePoint:i,transfer:hr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),r}var $t=Mp();function sn(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Es(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var us,Oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=ur("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ur("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=sn(s[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(sn(e[i]/255)*255):e[i]=sn(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bp=0,Ps=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Wl(n[o].image)):s.push(Wl(n[o]))}else s=Wl(n);i.url=s}return e||(t.images[this.uuid]=i),i}};function Wl(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Oo.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Sp=0,Xl=new N,Je=class r extends zi{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,i=Ui,n=Ui,s=Le,o=In,a=Xe,l=ni,c=r.DEFAULT_ANISOTROPY,h=cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Gs(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ut(0,0),this.repeat=new Ut(1,1),this.center=new Ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xl).x}get height(){return this.source.getSize(Xl).y}get depth(){return this.source.getSize(Xl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ar:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ar:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Lc;Je.DEFAULT_ANISOTROPY=1;var $c=class $c{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,s,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,y=(f+1)/2,w=(p+1)/2,b=(h+u)/4,A=(d+x)/4,_=(g+m)/4;return T>y&&T>w?T<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(T),n=b/i,s=A/i):y>w?y<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(y),i=b/n,s=_/n):w<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(w),i=A/s,n=_/s),this.set(i,n,s,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-x)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$c.prototype.isVector4=!0;var ye=$c,Bo=class extends zi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},s=new Je(n),o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Ps(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends Bo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},dr=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ho=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ra=class ra{constructor(t,e,i,n,s,o,a,l,c,h,d,u,f,g,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,s,o,a,l,c,h,d,u,f,g,x,m)}set(t,e,i,n,s,o,a,l,c,h,d,u,f,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ra().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ds.setFromMatrixColumn(t,0).length(),s=1/ds.setFromMatrixColumn(t,1).length(),o=1/ds.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-x*c,e[9]=-a*l,e[2]=x-u*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,x=c*d;e[0]=u-x*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,f=o*d,g=a*h,x=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Tp)}lookAt(t,e,i){let n=this.elements;return ri.subVectors(t,e),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),mn.crossVectors(i,ri),mn.lengthSq()===0&&(Math.abs(i.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),mn.crossVectors(i,ri)),mn.normalize(),ro.crossVectors(ri,mn),n[0]=mn.x,n[4]=ro.x,n[8]=ri.x,n[1]=mn.y,n[5]=ro.y,n[9]=ri.y,n[2]=mn.z,n[6]=ro.z,n[10]=ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],M=i[3],T=i[7],y=i[11],w=i[15],b=n[0],A=n[4],_=n[8],S=n[12],R=n[1],C=n[5],k=n[9],D=n[13],P=n[2],L=n[6],U=n[10],V=n[14],Z=n[3],F=n[7],G=n[11],$=n[15];return s[0]=o*b+a*R+l*P+c*Z,s[4]=o*A+a*C+l*L+c*F,s[8]=o*_+a*k+l*U+c*G,s[12]=o*S+a*D+l*V+c*$,s[1]=h*b+d*R+u*P+f*Z,s[5]=h*A+d*C+u*L+f*F,s[9]=h*_+d*k+u*U+f*G,s[13]=h*S+d*D+u*V+f*$,s[2]=g*b+x*R+m*P+p*Z,s[6]=g*A+x*C+m*L+p*F,s[10]=g*_+x*k+m*U+p*G,s[14]=g*S+x*D+m*V+p*$,s[3]=M*b+T*R+y*P+w*Z,s[7]=M*A+T*C+y*L+w*F,s[11]=M*_+T*k+y*U+w*G,s[15]=M*S+T*D+y*V+w*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],x=t[7],m=t[11],p=t[15],M=l*f-c*u,T=a*f-c*d,y=a*u-l*d,w=o*f-c*h,b=o*u-l*h,A=o*d-a*h;return e*(x*M-m*T+p*y)-i*(g*M-m*w+p*b)+n*(g*T-x*w+p*A)-s*(g*y-x*b+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],s=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],x=t[13],m=t[14],p=t[15],M=e*a-i*o,T=e*l-n*o,y=e*c-s*o,w=i*l-n*a,b=i*c-s*a,A=n*c-s*l,_=h*x-d*g,S=h*m-u*g,R=h*p-f*g,C=d*m-u*x,k=d*p-f*x,D=u*p-f*m,P=M*D-T*k+y*C+w*R-b*S+A*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(a*D-l*k+c*C)*L,t[1]=(n*k-i*D-s*C)*L,t[2]=(x*A-m*b+p*w)*L,t[3]=(u*b-d*A-f*w)*L,t[4]=(l*R-o*D-c*S)*L,t[5]=(e*D-n*R+s*S)*L,t[6]=(m*y-g*A-p*T)*L,t[7]=(h*A-u*y+f*T)*L,t[8]=(o*k-a*R+c*_)*L,t[9]=(i*R-e*k-s*_)*L,t[10]=(g*b-x*y+p*M)*L,t[11]=(d*y-h*b-f*M)*L,t[12]=(a*S-o*C-l*_)*L,t[13]=(e*C-i*S+n*_)*L,t[14]=(x*T-g*w-m*M)*L,t[15]=(h*w-d*T+u*M)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,s=t.z;return e[0]*=i,e[4]*=n,e[8]*=s,e[1]*=i,e[5]*=n,e[9]*=s,e[2]*=i,e[6]*=n,e[10]*=s,e[3]*=i,e[7]*=n,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,s,o){return this.set(1,i,s,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,h=o+o,d=a+a,u=s*c,f=s*h,g=s*d,x=o*h,m=o*d,p=a*d,M=l*c,T=l*h,y=l*d,w=i.x,b=i.y,A=i.z;return n[0]=(1-(x+p))*w,n[1]=(f+y)*w,n[2]=(g-T)*w,n[3]=0,n[4]=(f-y)*b,n[5]=(1-(u+p))*b,n[6]=(m+M)*b,n[7]=0,n[8]=(g+T)*A,n[9]=(m-M)*A,n[10]=(1-(u+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let o=ds.set(n[0],n[1],n[2]).length(),a=ds.set(n[4],n[5],n[6]).length(),l=ds.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,d=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=d,Mi.elements[9]*=d,Mi.elements[10]*=d,e.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,s,o,a=Ti,l=!1){let c=this.elements,h=2*s/(e-t),d=2*s/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===Ti)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Rs)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,s,o,a=Ti,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===Ti)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Rs)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ra.prototype.isMatrix4=!0;var Ot=ra,ds=new N,Mi=new Ot,wp=new N(0,0,0),Tp=new N(1,1,1),mn=new N,ro=new N,ri=new N,ou=new Ot,au=new pi,Oi=class r{constructor(t=0,e=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ep=0,lu=new N,fs=new pi,ji=new Ot,oo=new N,Qs=new N,Ap=new N,Rp=new pi,cu=new N(1,0,0),hu=new N(0,1,0),uu=new N(0,0,1),du={type:"added"},Cp={type:"removed"},ps={type:"childadded",child:null},ql={type:"childremoved",child:null},ze=class r extends zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new N,e=new Oi,i=new pi,n=new N(1,1,1);function s(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ot},normalMatrix:{value:new kt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ji.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ji.lookAt(Qs,oo,this.up):ji.lookAt(oo,Qs,this.up),this.quaternion.setFromRotationMatrix(ji),n&&(ji.extractRotation(n.matrixWorld),fs.setFromRotationMatrix(ji),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),ps.child=t,this.dispatchEvent(ps),ps.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),ql.child=t,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*n,s[13]+=i-s[1]*e-s[5]*i-s[9]*n,s[14]+=n-s[2]*e-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));n.material=a}else n.material=s(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new N(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ip={type:"move"},Ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ip)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gn={h:0,s:0,l:0},ao={h:0,s:0,l:0};function Yl(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=$t.workingColorSpace){return this.r=t,this.g=e,this.b=i,$t.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=$t.workingColorSpace){if(t=Hc(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,o=2*i-s;this.r=Yl(o,s,t+1/3),this.g=Yl(o,s,t),this.b=Yl(o,s,t-1/3)}return $t.colorSpaceToWorking(this,n),this}setStyle(t,e=We){function i(s){s!==void 0&&parseFloat(s)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let i=fd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sn(t.r),this.g=sn(t.g),this.b=sn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return $t.workingToColorSpace(Ge.copy(this),t),Math.round(Jt(Ge.r*255,0,255))*65536+Math.round(Jt(Ge.g*255,0,255))*256+Math.round(Jt(Ge.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Ge.copy(this),e);let i=Ge.r,n=Ge.g,s=Ge.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=We){$t.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,i=Ge.g,n=Ge.b;return t!==We?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(gn),this.setHSL(gn.h+t,gn.s+e,gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(gn),t.getHSL(ao);let i=or(gn.h,ao.h,e),n=or(gn.s,ao.s,e),s=or(gn.l,ao.l,e);return this.setHSL(i,n,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*n,this.g=s[1]*e+s[4]*i+s[7]*n,this.b=s[2]*e+s[5]*i+s[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new bt;bt.NAMES=fd;var fr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new N,Qi=new N,Zl=new N,tn=new N,ms=new N,gs=new N,fu=new N,$l=new N,Jl=new N,Kl=new N,jl=new ye,Ql=new ye,tc=new ye,vn=class r{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),bi.subVectors(t,e),n.cross(bi);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(t,e,i,n,s){bi.subVectors(n,e),Qi.subVectors(i,e),Zl.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(Qi),l=bi.dot(Zl),c=Qi.dot(Qi),h=Qi.dot(Zl),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let u=1/d,f=(c*l-a*h)*u,g=(o*h-a*l)*u;return s.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,tn)===null?!1:tn.x>=0&&tn.y>=0&&tn.x+tn.y<=1}static getInterpolation(t,e,i,n,s,o,a,l){return this.getBarycoord(t,e,i,n,tn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,tn.x),l.addScaledVector(o,tn.y),l.addScaledVector(a,tn.z),l)}static getInterpolatedAttribute(t,e,i,n,s,o){return jl.setScalar(0),Ql.setScalar(0),tc.setScalar(0),jl.fromBufferAttribute(t,e),Ql.fromBufferAttribute(t,i),tc.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(jl,s.x),o.addScaledVector(Ql,s.y),o.addScaledVector(tc,s.z),o}static isFrontFacing(t,e,i,n){return bi.subVectors(i,e),Qi.subVectors(t,e),bi.cross(Qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),bi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,s){return r.getInterpolation(t,this.a,this.b,this.c,e,i,n,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,s=this.c,o,a;ms.subVectors(n,i),gs.subVectors(s,i),$l.subVectors(t,i);let l=ms.dot($l),c=gs.dot($l);if(l<=0&&c<=0)return e.copy(i);Jl.subVectors(t,n);let h=ms.dot(Jl),d=gs.dot(Jl);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(ms,o);Kl.subVectors(t,s);let f=ms.dot(Kl),g=gs.dot(Kl);if(g>=0&&f<=g)return e.copy(s);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(gs,a);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return fu.subVectors(s,n),a=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(fu,a);let p=1/(m+x+u);return o=x*p,a=u*p,e.copy(i).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lo.copy(i.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}let n=t.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),co.subVectors(this.max,tr),xs.subVectors(t.a,tr),_s.subVectors(t.b,tr),ys.subVectors(t.c,tr),xn.subVectors(_s,xs),_n.subVectors(ys,_s),On.subVectors(xs,ys);let e=[0,-xn.z,xn.y,0,-_n.z,_n.y,0,-On.z,On.y,xn.z,0,-xn.x,_n.z,0,-_n.x,On.z,0,-On.x,-xn.y,xn.x,0,-_n.y,_n.x,0,-On.y,On.x,0];return!ec(e,xs,_s,ys,co)||(e=[1,0,0,0,1,0,0,0,1],!ec(e,xs,_s,ys,co))?!1:(ho.crossVectors(xn,_n),e=[ho.x,ho.y,ho.z],ec(e,xs,_s,ys,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(en),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},en=[new N,new N,new N,new N,new N,new N,new N,new N],Si=new N,lo=new Bi,xs=new N,_s=new N,ys=new N,xn=new N,_n=new N,On=new N,tr=new N,co=new N,ho=new N,Bn=new N;function ec(r,t,e,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Bn.fromArray(r,s);let a=n.x*Math.abs(Bn.x)+n.y*Math.abs(Bn.y)+n.z*Math.abs(Bn.z),l=t.dot(Bn),c=e.dot(Bn),h=i.dot(Bn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ee=new N,uo=new Ut,Pp=0,ue=class extends zi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ld,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)uo.fromBufferAttribute(this,e),uo.applyMatrix3(t),this.setXY(e,uo.x,uo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ts(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ts(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ts(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ts(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var pr=class extends ue{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var mr=class extends ue{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends ue{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lp=new Bi,er=new N,ic=new N,rn=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Lp.setFromPoints(t).getCenter(i);let n=0;for(let s=0,o=t.length;s<o;s++)n=Math.max(n,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);let e=er.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(er,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ic.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(ic)),this.expandByPoint(er.copy(t.center).sub(ic))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dp=0,fi=new Ot,nc=new ze,vs=new N,oi=new Bi,ir=new Bi,Fe=new N,ae=class r extends zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(np(t)?mr:pr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new kt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return nc.lookAt(t),nc.updateMatrix(),this.applyMatrix4(nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,s=t.length;n<s;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let s=t[n];e.setXYZ(n,s.x,s.y,s.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let s=e[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(oi.min,ir.min),oi.expandByPoint(Fe),Fe.addVectors(oi.max,ir.max),oi.expandByPoint(Fe)):(oi.expandByPoint(ir.min),oi.expandByPoint(ir.max))}oi.getCenter(i);let n=0;for(let s=0,o=t.count;s<o;s++)Fe.fromBufferAttribute(t,s),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Fe.fromBufferAttribute(a,c),l&&(vs.fromBufferAttribute(t,c),Fe.add(vs)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ue(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[];for(let _=0;_<i.count;_++)a[_]=new N,l[_]=new N;let c=new N,h=new N,d=new N,u=new Ut,f=new Ut,g=new Ut,x=new N,m=new N;function p(_,S,R){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,S),d.fromBufferAttribute(i,R),u.fromBufferAttribute(s,_),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[_].add(x),a[S].add(x),a[R].add(x),l[_].add(m),l[S].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let _=0,S=M.length;_<S;++_){let R=M[_],C=R.start,k=R.count;for(let D=C,P=C+k;D<P;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new N,y=new N,w=new N,b=new N;function A(_){w.fromBufferAttribute(n,_),b.copy(w);let S=a[_];T.copy(S),T.sub(w.multiplyScalar(w.dot(S))).normalize(),y.crossVectors(b,S);let C=y.dot(l[_])<0?-1:1;o.setXYZW(_,T.x,T.y,T.z,C)}for(let _=0,S=M.length;_<S;++_){let R=M[_],C=R.start,k=R.count;for(let D=C,P=C+k;D<P;D+=3)A(t.getX(D+0)),A(t.getX(D+1)),A(t.getX(D+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ue(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new N,s=new N,o=new N,a=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new ue(u,h,d)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,s=!0)}s&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let s=t.morphAttributes;for(let c in s){let h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sc=new N,kp=new N,Np=new kt,wi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=sc.subVectors(i,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(sc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Np.getNormalMatrix(t),n=this.coplanarPoint(sc).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Up=0,on=class extends zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=Bs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=Sc,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Co,this.stencilZFail=Co,this.stencilZPass=Co,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=n(t.textures),o=n(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ut().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var nn=new N,rc=new N,fo=new N,po=new N,ks=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=nn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(nn.copy(this.origin).addScaledVector(this.direction,e),nn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){rc.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),po.copy(this.origin).sub(rc);let s=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=po.dot(this.direction),l=-po.dot(fo),c=po.lengthSq(),h=Math.abs(1-o*o),d,u,f,g;if(h>0)if(d=o*l-a,u=o*a-l,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,f=d*(d+o*u+2*a)+u*(o*d+u+2*l)+c}else u=s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-o*s+a)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(o*s+a)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=o>0?-s:s,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(rc).addScaledVector(fo,u),f}intersectSphere(t,e){if(t.radius<0)return null;nn.subVectors(t.center,this.origin);let i=nn.dot(this.direction),n=nn.dot(nn)-i*i,s=t.radius*t.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,nn)!==null}intersectTriangle(t,e,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,u=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,m=e.z-o.z,p=i.x-o.x,M=i.y-o.y,T=i.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),A,_,S,R,C,k,D,P,L,U,V,Z;if(y>=w&&y>=b?(S=l,k=d,L=g,Z=p,l>=0?(A=c,_=h,R=u,C=f,D=x,P=m,U=M,V=T):(A=h,_=c,R=f,C=u,D=m,P=x,U=T,V=M)):w>=b?(S=c,k=u,L=x,Z=M,c>=0?(A=h,_=l,R=f,C=d,D=m,P=g,U=T,V=p):(A=l,_=h,R=d,C=f,D=g,P=m,U=p,V=T)):(S=h,k=f,L=m,Z=T,h>=0?(A=l,_=c,R=d,C=u,D=g,P=x,U=p,V=M):(A=c,_=l,R=u,C=d,D=x,P=g,U=M,V=p)),S===0)return null;let F=A/S,G=_/S,$=1/S,rt=R-F*k,at=C-G*k,Gt=D-F*L,Wt=P-G*L,jt=U-F*Z,K=V-G*Z,et=jt*Wt-K*Gt,Mt=rt*K-at*jt,Nt=Gt*at-Wt*rt;if(n){if(et<0||Mt<0||Nt<0)return null}else if((et<0||Mt<0||Nt<0)&&(et>0||Mt>0||Nt>0))return null;let yt=et+Mt+Nt;if(yt===0)return null;let Xt=$*(et*k+Mt*L+Nt*Z);return(yt>0?Xt<0:Xt>0)?null:this.at(Xt/yt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=wc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new Ot,Hn=new ks,mo=new rn,mu=new N,go=new N,xo=new N,_o=new N,oc=new N,yo=new N,gu=new N,vo=new N,Kt=class extends ze{constructor(t=new ae,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(s&&a){yo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(oc.fromBufferAttribute(d,t),o?yo.addScaledVector(oc,h):yo.addScaledVector(oc.sub(e),h))}e.add(yo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(s),Hn.copy(t.ray).recast(t.near),!(mo.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(mo,mu)===null||Hn.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(s).invert(),Hn.copy(t.ray).applyMatrix4(pu),!(i.boundingBox!==null&&Hn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Hn)))}_computeIntersections(t,e,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=T;y<w;y+=3){let b=a.getX(y),A=a.getX(y+1),_=a.getX(y+2);n=Mo(this,p,t,i,c,h,d,b,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),T=a.getX(m+1),y=a.getX(m+2);n=Mo(this,o,t,i,c,h,d,M,T,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=u.length;g<x;g++){let m=u[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),T=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=T;y<w;y+=3){let b=y,A=y+1,_=y+2;n=Mo(this,p,t,i,c,h,d,b,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,T=m+1,y=m+2;n=Mo(this,o,t,i,c,h,d,M,T,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Fp(r,t,e,i,n,s,o,a){let l;if(t.side===De?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,t.side===Vi,a),l===null)return null;vo.copy(a),vo.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(vo);return c<e.near||c>e.far?null:{distance:c,point:vo.clone(),object:r}}function Mo(r,t,e,i,n,s,o,a,l,c){r.getVertexPosition(a,go),r.getVertexPosition(l,xo),r.getVertexPosition(c,_o);let h=Fp(r,t,e,i,go,xo,_o,gu);if(h){let d=new N;vn.getBarycoord(gu,go,xo,_o,d),n&&(h.uv=vn.getInterpolatedAttribute(n,a,l,c,d,new Ut)),s&&(h.uv1=vn.getInterpolatedAttribute(s,a,l,c,d,new Ut)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new N,materialIndex:0};vn.getNormal(go,xo,_o,u.normal),h.face=u,h.barycoord=d}return h}var an=class extends Je{constructor(t=null,e=1,i=1,n,s,o,a,l,c=Ae,h=Ae,d,u){super(null,o,a,l,c,h,n,s,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gr=class extends ue{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ms=new Ot,xu=new Ot,bo=[],_u=new Bi,zp=new Ot,nr=new Kt,sr=new rn,Mn=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new gr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,zp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),_u.copy(t.boundingBox).applyMatrix4(Ms),this.boundingBox.union(_u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ms),sr.copy(t.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=t*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(nr.geometry=this.geometry,nr.material=this.material,nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(i),t.ray.intersectsSphere(sr)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,Ms),xu.multiplyMatrices(i,Ms),nr.matrixWorld=xu,nr.raycast(t,bo);for(let o=0,a=bo.length;o<a;o++){let l=bo[o];l.instanceId=s,l.object=this,e.push(l)}bo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(n*this.count),n,this.count,da,mi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vn=new rn,Op=new Ut(.5,.5),So=new N,Ns=class{constructor(t=new wi,e=new wi,i=new wi,n=new wi,s=new wi,o=new wi){this.planes=[t,e,i,n,s,o]}set(t,e,i,n,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti,i=!1){let n=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],x=s[9],m=s[10],p=s[11],M=s[12],T=s[13],y=s[14],w=s[15];if(n[0].setComponents(c-o,f-h,p-g,w-M).normalize(),n[1].setComponents(c+o,f+h,p+g,w+M).normalize(),n[2].setComponents(c+a,f+d,p+x,w+T).normalize(),n[3].setComponents(c-a,f-d,p-x,w-T).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,f-u,p-m,w-y).normalize();else if(n[4].setComponents(c-l,f-u,p-m,w-y).normalize(),e===Ti)n[5].setComponents(c+l,f+u,p+m,w+y).normalize();else if(e===Rs)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(t){Vn.center.set(0,0,0);let e=Op.distanceTo(t.center);return Vn.radius=.7071067811865476+e,Vn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(So.x=n.normal.x>0?t.max.x:t.min.x,So.y=n.normal.y>0?t.max.y:t.min.y,So.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Us=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new Ot,fc=new ks,wo=new rn,To=new N,xr=class extends ze{constructor(t=new ae,e=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wo.copy(i.boundingSphere),wo.applyMatrix4(n),wo.radius+=s,t.ray.intersectsSphere(wo)===!1)return;yu.copy(n).invert(),fc.copy(t.ray).applyMatrix4(yu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,x=f;g<x;g++){let m=c.getX(g);To.fromBufferAttribute(d,m),vu(To,m,l,n,t,e,this)}}else{let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,x=f;g<x;g++)To.fromBufferAttribute(d,g),vu(To,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function vu(r,t,e,i,n,s,o){let a=fc.distanceSqToPoint(r);if(a<e){let l=new N;fc.closestPointToPoint(r,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var _r=class extends Je{constructor(t=[],e=Cn,i,n,s,o,a,l,c,h){super(t,e,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},bn=class extends Je{constructor(t,e,i,n,s,o,a,l,c){super(t,e,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Sn=class extends Je{constructor(t,e,i=Ai,n,s,o,a=Ae,l=Ae,c,h=Fi,d=1){if(h!==Fi&&h!==Pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ps(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends Sn{constructor(t,e=Ai,i=Cn,n,s,o=Ae,a=Ae,l,c=Fi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class r extends ae{constructor(t=1,e=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,s,0),g("z","y","x",1,-1,i,e,-t,o,s,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,s,4),g("x","y","z",-1,-1,t,e,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function g(x,m,p,M,T,y,w,b,A,_,S){let R=y/A,C=w/_,k=y/2,D=w/2,P=b/2,L=A+1,U=_+1,V=0,Z=0,F=new N;for(let G=0;G<U;G++){let $=G*C-D;for(let rt=0;rt<L;rt++){let at=rt*R-k;F[x]=at*M,F[m]=$*T,F[p]=P,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[p]=b>0?1:-1,h.push(F.x,F.y,F.z),d.push(rt/A),d.push(1-G/_),V+=1}}for(let G=0;G<_;G++)for(let $=0;$<A;$++){let rt=u+$+L*G,at=u+$+L*(G+1),Gt=u+($+1)+L*(G+1),Wt=u+($+1)+L*G;l.push(rt,at,Wt),l.push(at,Gt,Wt),Z+=6}a.addGroup(f,Z,S),f+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},vr=class r extends ae{constructor(t=1,e=1,i=4,n=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:s},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+s,x=n+1,m=new N,p=new N;for(let M=0;M<=g;M++){let T=0,y=0,w=0,b=0;if(M<=i){let S=M/i,R=S*Math.PI/2;y=-h-t*Math.cos(R),w=t*Math.sin(R),b=-t*Math.cos(R),T=S*d}else if(M<=i+s){let S=(M-i)/s;y=-h+S*e,w=t,b=0,T=d+S*u}else{let S=(M-i-s)/i,R=S*Math.PI/2;y=h+t*Math.sin(R),w=t*Math.cos(R),b=t*Math.sin(R),T=d+u+S*d}let A=Math.max(0,Math.min(1,T/f)),_=0;M===0?_=.5/n:M===g&&(_=-.5/n);for(let S=0;S<=n;S++){let R=S/n,C=R*Math.PI*2,k=Math.sin(C),D=Math.cos(C);p.x=-w*D,p.y=y,p.z=w*k,a.push(p.x,p.y,p.z),m.set(-w*D,b,w*k),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+_,A)}if(M>0){let S=(M-1)*x;for(let R=0;R<n;R++){let C=S+R,k=S+R+1,D=M*x+R,P=M*x+R+1;o.push(C,k,D),o.push(k,P,D)}}}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Mr=class r extends ae{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let s=[],o=[],a=[],l=[],c=new N,h=new Ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wn=class r extends ae{constructor(t=1,e=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],u=[],f=[],g=0,x=[],m=i/2,p=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(f,2));function M(){let y=new N,w=new N,b=0,A=(e-t)/i;for(let _=0;_<=s;_++){let S=[],R=_/s,C=R*(e-t)+t;for(let k=0;k<=n;k++){let D=k/n,P=D*l+a,L=Math.sin(P),U=Math.cos(P);w.x=C*L,w.y=-R*i+m,w.z=C*U,d.push(w.x,w.y,w.z),y.set(L,A,U).normalize(),u.push(y.x,y.y,y.z),f.push(D,1-R),S.push(g++)}x.push(S)}for(let _=0;_<n;_++)for(let S=0;S<s;S++){let R=x[S][_],C=x[S+1][_],k=x[S+1][_+1],D=x[S][_+1];(t>0||S!==0)&&(h.push(R,C,D),b+=3),(e>0||S!==s-1)&&(h.push(C,k,D),b+=3)}c.addGroup(p,b,0),p+=b}function T(y){let w=g,b=new Ut,A=new N,_=0,S=y===!0?t:e,R=y===!0?1:-1;for(let k=1;k<=n;k++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let C=g;for(let k=0;k<=n;k++){let P=k/n*l+a,L=Math.cos(P),U=Math.sin(P);A.x=S*U,A.y=m*R,A.z=S*L,d.push(A.x,A.y,A.z),u.push(0,R,0),b.x=L*.5+.5,b.y=U*.5*R+.5,f.push(b.x,b.y),g++}for(let k=0;k<n;k++){let D=w+k,P=C+k;y===!0?h.push(P,P+1,D):h.push(P+1,P,D),_+=3}c.addGroup(p,_,y===!0?1:2),p+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xn=class r extends Wn{constructor(t=1,e=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(t){return new r(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qn=class r extends ae{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let s=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(s.slice(),3)),this.setAttribute("uv",new Ht(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new N,y=new N,w=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],T),f(e[b+1],y),f(e[b+2],w),l(T,y,w,M)}function l(M,T,y,w){let b=w+1,A=[];for(let _=0;_<=b;_++){A[_]=[];let S=M.clone().lerp(y,_/b),R=T.clone().lerp(y,_/b),C=b-_;for(let k=0;k<=C;k++)k===0&&_===b?A[_][k]=S:A[_][k]=S.clone().lerp(R,k/C)}for(let _=0;_<b;_++)for(let S=0;S<2*(b-_)-1;S++){let R=Math.floor(S/2);S%2===0?(u(A[_][R+1]),u(A[_+1][R]),u(A[_][R])):(u(A[_][R+1]),u(A[_+1][R+1]),u(A[_+1][R]))}}function c(M){let T=new N;for(let y=0;y<s.length;y+=3)T.x=s[y+0],T.y=s[y+1],T.z=s[y+2],T.normalize().multiplyScalar(M),s[y+0]=T.x,s[y+1]=T.y,s[y+2]=T.z}function h(){let M=new N;for(let T=0;T<s.length;T+=3){M.x=s[T+0],M.y=s[T+1],M.z=s[T+2];let y=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;o.push(y,1-w)}g(),d()}function d(){for(let M=0;M<o.length;M+=6){let T=o[M+0],y=o[M+2],w=o[M+4],b=Math.max(T,y,w),A=Math.min(T,y,w);b>.9&&A<.1&&(T<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function u(M){s.push(M.x,M.y,M.z)}function f(M,T){let y=M*3;T.x=t[y+0],T.y=t[y+1],T.z=t[y+2]}function g(){let M=new N,T=new N,y=new N,w=new N,b=new Ut,A=new Ut,_=new Ut;for(let S=0,R=0;S<s.length;S+=9,R+=6){M.set(s[S+0],s[S+1],s[S+2]),T.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[R+0],o[R+1]),A.set(o[R+2],o[R+3]),_.set(o[R+4],o[R+5]),w.copy(M).add(T).add(y).divideScalar(3);let C=m(w);x(b,R+0,M,C),x(A,R+2,T,C),x(_,R+4,y,C)}}function x(M,T,y,w){w<0&&M.x===1&&(o[T]=M.x-1),y.x===0&&y.z===0&&(o[T]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.vertices,t.indices,t.radius,t.detail)}},Yn=class r extends qn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var Fs=class r extends qn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}};var br=class r extends qn{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Ke=class r extends ae{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let s=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let M=p*u-o;for(let T=0;T<c;T++){let y=T*d-s;g.push(y,-M,0),x.push(0,0,1),m.push(T/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){let T=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),b=M+1+c*p;f.push(T,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},ln=class r extends ae{constructor(t=.5,e=1,i=32,n=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:s,thetaLength:o},i=Math.max(3,i),n=Math.max(1,n);let a=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new N,g=new Ut;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let x=0;x<n;x++){let m=x*(i+1);for(let p=0;p<i;p++){let M=p+m,T=M,y=M+i+1,w=M+i+2,b=M+1;a.push(T,y,b),a.push(y,w,b)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Sr=class r extends ae{constructor(t=1,e=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new N,u=new N,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let M=[],T=p/i,y=o+T*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),A=0;p===0&&o===0?A=.5/e:p===i&&l===Math.PI&&(A=-.5/e);for(let _=0;_<=e;_++){let S=_/e,R=n+S*s;d.x=-b*Math.cos(R),d.y=w,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(S+A,1-T),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let T=h[p][M+1],y=h[p][M],w=h[p+1][M],b=h[p+1][M+1];(p!==0||o>0)&&f.push(T,y,b),(p!==i-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(x,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wr=class r extends qn{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new r(t.radius,t.detail)}},Hi=class r extends ae{constructor(t=1,e=.4,i=12,n=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new N,f=new N,g=new N;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let p=0;p<=n;p++){let M=p/n*s;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let p=(n+1)*x+m-1,M=(n+1)*(x-1)+m-1,T=(n+1)*(x-1)+m,y=(n+1)*x+m;l.push(p,M,y),l.push(M,T,y)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Tr=class r extends ae{constructor(t=1,e=.4,i=64,n=8,s=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:s,q:o},i=Math.floor(i),n=Math.floor(n);let a=[],l=[],c=[],h=[],d=new N,u=new N,f=new N,g=new N,x=new N,m=new N,p=new N;for(let T=0;T<=i;++T){let y=T/i*s*Math.PI*2;M(y,s,o,t,f),M(y+.01,s,o,t,g),m.subVectors(g,f),p.addVectors(g,f),x.crossVectors(m,p),p.crossVectors(x,m),x.normalize(),p.normalize();for(let w=0;w<=n;++w){let b=w/n*Math.PI*2,A=-e*Math.cos(b),_=e*Math.sin(b);d.x=f.x+(A*p.x+_*x.x),d.y=f.y+(A*p.y+_*x.y),d.z=f.z+(A*p.z+_*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(T/i),h.push(w/n)}}for(let T=1;T<=i;T++)for(let y=1;y<=n;y++){let w=(n+1)*(T-1)+(y-1),b=(n+1)*T+(y-1),A=(n+1)*T+y,_=(n+1)*(T-1)+y;a.push(w,b,_),a.push(b,A,_)}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2));function M(T,y,w,b,A){let _=Math.cos(T),S=Math.sin(T),R=w/y*T,C=Math.cos(R);A.x=b*(2+C)*.5*_,A.y=b*(2+C)*S*.5,A.z=b*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function Kn(r){let t={};for(let e in r){t[e]={};for(let i in r[e]){let n=r[e][i];if(Mu(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Mu(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();t[e][i]=s}else t[e][i]=n.slice();else t[e][i]=n}}return t}function qe(r){let t={};for(let e=0;e<r.length;e++){let i=Kn(r[e]);for(let n in i)t[n]=i[n]}return t}function Mu(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Bp(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function Vc(r){let t=r.getRenderTarget();return t===null?r.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var pd={clone:Kn,merge:qe},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,je=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ye().fromArray(n.value);break;case"m3":this.uniforms[i].value=new kt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Go=class extends je{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var zs=class extends on{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new bt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new Ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Wo=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xo=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function bs(r,t){return!r||r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function ac(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}var Tn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],s=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=e[--i-1],t>=s)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=t*n;for(let o=0;o!==n;++o)e[o]=i[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hc,endingEnd:hc}}intervalChanged_(t,e,i){let n=this.parameterPositions,s=t-2,o=t+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case uc:s=t,a=2*e-i;break;case dc:s=n.length-2,a=e+n[s]-n[s+1];break;default:s=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case uc:o=t,l=2*i-e;break;case dc:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-u*m+2*u*x-u*g,M=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*g+1,T=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let w=0;w!==a;++w)s[w]=p*o[h+w]+M*o[c+w]+T*o[l+w]+y*o[d+w];return s}},Yo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==a;++u)s[u]=o[c+u]*d+o[l+u]*h;return s}},Zo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},$o=class extends Tn{interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),x=1-g;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*g;return s}let u=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],m=o[l+g],p=f*u+g*2,M=d[p],T=d[p+1],y=t*u+g*2,w=h[y],b=h[y+1],A=Wp(i,e,M,w,n);s[g]=md(A,x,T,b,m)}return s}};function md(r,t,e,i,n){let s=1-r;return s*s*s*t+3*s*s*r*e+3*s*r*r*i+r*r*r*n}function Gp(r,t,e,i,n){let s=1-r;return 3*s*s*(e-t)+6*s*r*(i-e)+3*r*r*(n-i)}function Wp(r,t,e,i,n){let s=(r-t)/(n-t);for(let o=0;o<8;o++){let a=md(s,t,e,i,n)-r;if(Math.abs(a)<1e-10)break;let l=Gp(s,t,e,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ai=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bs(e,this.TimeBufferType),this.values=bs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:bs(t.times,Array),values:bs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),ac(t.settings)&&(i.settings={inTangents:bs(t.settings.inTangents,Array),outTangents:bs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new $o(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lr:e=this.InterpolantFactoryMethodDiscrete;break;case zo:e=this.InterpolantFactoryMethodLinear;break;case Ro:e=this.InterpolantFactoryMethodSmooth;break;case cc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lr;case this.InterpolantFactoryMethodLinear:return zo;case this.InterpolantFactoryMethodSmooth:return Ro;case this.InterpolantFactoryMethodBezier:return cc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;ac(this.settings)&&(bu(this.settings.inTangents,t),bu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<t;)++s;for(;o!==-1&&i[o]>e;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Dt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&sp(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ro,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let d=a*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,u=o*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++o}}if(s>0){t[o]=t[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,ac(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function bu(r,t){for(let e=0,i=r.length;e!==i;e+=2)r[e]*=t}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=zo;var En=class extends ai{constructor(t,e,i){super(t,e,i)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=lr;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;var Jo=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Jo.prototype.ValueTypeName="color";var Ko=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Ko.prototype.ValueTypeName="number";var jo=class extends Tn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)pi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Er=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var An=class extends ai{constructor(t,e,i){super(t,e,i)}};An.prototype.ValueTypeName="string";An.prototype.ValueBufferType=Array;An.prototype.DefaultInterpolation=lr;An.prototype.InterpolantFactoryMethodLinear=void 0;An.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends ai{constructor(t,e,i,n){super(t,e,i,n)}};Qo.prototype.ValueTypeName="vector";var ta=class{constructor(t,e,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gd=new ta,ea=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,s){i.load(t,n,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};ea.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ar=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Rr=class extends Ar{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},lc=new Ot,Su=new N,wu=new N,ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ut(512,512),this.mapType=ni,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new Ut(1,1),this._viewportCount=1,this._viewports=[new ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Su.setFromMatrixPosition(t.matrixWorld),e.position.copy(Su),wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(lc,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;t.coordinateSystem===Rs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new N,Ao=new pi,Ni=new N,Cr=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,Ao,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ao,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Eo,Ao,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Ao,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},yn=new N,Tu=new Ut,Eu=new Ut,ei=class extends Cr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yn.x,yn.y).multiplyScalar(-t/yn.z),yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yn.x,yn.y).multiplyScalar(-t/yn.z)}getViewSize(t,e){return this.getViewBounds(t,Tu,Eu),e.subVectors(Eu,Tu)}setViewOffset(t,e,i,n,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Rn=class extends Cr{constructor(t=-1,e=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},pc=class extends ia{constructor(){super(new Rn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ir=class extends Ar{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new pc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ss=-90,ws=1,na=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ei(Ss,ws,t,e);n.layers=this.layers,this.add(n);let s=new ei(Ss,ws,t,e);s.layers=this.layers,this.add(s);let o=new ei(Ss,ws,t,e);o.layers=this.layers,this.add(o);let a=new ei(Ss,ws,t,e);a.layers=this.layers,this.add(a);let l=new ei(Ss,ws,t,e);l.layers=this.layers,this.add(l);let c=new ei(Ss,ws,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},sa=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Gc="\\[\\]\\.:\\/",Xp=new RegExp("["+Gc+"]","g"),Wc="[^"+Gc+"]",qp="[^"+Gc.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",Wc),Zp=/(WCOD+)?/.source.replace("WCOD",qp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wc),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wc),Kp=new RegExp("^"+Yp+Zp+$p+Jp+"$"),jp=["material","materials","bones","map"],mc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class r{constructor(t,e,i){this.path=e,this.parsedPath=i||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,i):new r(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);jp.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=mc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mv=new Float32Array(1);var Au=new Ot,Pr=class{constructor(t,e,i=0,n=1/0){this.ray=new ks(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ls,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Au.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Au),this}intersectObject(t,e=!0,i=[]){return gc(t,this,i,e),i.sort(Ru),i}intersectObjects(t,e=!0,i=[]){for(let n=0,s=t.length;n<s;n++)gc(t[n],this,i,e);return i.sort(Ru),i}};function Ru(r,t){return r.distance-t.distance}function gc(r,t,e,i){let n=!0;if(r.layers.test(t.layers)&&r.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let s=r.children;for(let o=0,a=s.length;o<a;o++)gc(s[o],t,e,!0)}}var Jc=class Jc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=n,this}};Jc.prototype.isMatrix2=!0;var xc=Jc;function Xc(r,t,e,i){let n=Qp(i);switch(e){case Fc:return r*t;case da:return r*t/n.components*n.byteLength;case fa:return r*t/n.components*n.byteLength;case Ln:return r*t*2/n.components*n.byteLength;case pa:return r*t*2/n.components*n.byteLength;case zc:return r*t*3/n.components*n.byteLength;case Xe:return r*t*4/n.components*n.byteLength;case ma:return r*t*4/n.components*n.byteLength;case kr:case Nr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case xa:case ya:return Math.max(r,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(r,8)*Math.max(t,8)/2;case va:case Ma:case Sa:case wa:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*8;case ba:case zr:case Ta:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Ea:return Math.floor((r+3)/4)*Math.floor((t+3)/4)*16;case Aa:return Math.floor((r+4)/5)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((r+4)/5)*Math.floor((t+4)/5)*16;case Ca:return Math.floor((r+5)/6)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((r+5)/6)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((r+7)/8)*Math.floor((t+4)/5)*16;case La:return Math.floor((r+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((r+7)/8)*Math.floor((t+7)/8)*16;case ka:return Math.floor((r+9)/10)*Math.floor((t+4)/5)*16;case Na:return Math.floor((r+9)/10)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((r+9)/10)*Math.floor((t+7)/8)*16;case Fa:return Math.floor((r+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((r+11)/12)*Math.floor((t+9)/10)*16;case Oa:return Math.floor((r+11)/12)*Math.floor((t+11)/12)*16;case Ba:case Ha:case Va:return Math.ceil(r/4)*Math.ceil(t/4)*16;case Ga:case Wa:return Math.ceil(r/4)*Math.ceil(t/4)*8;case Or:case Xa:return Math.ceil(r/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(r){switch(r){case ni:case Dc:return{byteLength:1,components:1};case Hs:case kc:case Ri:return{byteLength:2,components:1};case ha:case ua:return{byteLength:2,components:4};case Ai:case ca:case mi:return{byteLength:4,components:1};case Nc:case Uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function zd(){let r=null,t=!1,e=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),e(s,o)}return{start:function(){t!==!0&&e!==null&&r!==null&&(i=r.requestAnimationFrame(n),t=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function em(r){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,d=c.byteLength,u=r.createBuffer();r.bindBuffer(l,u),r.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],x=d[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let x=d[f];r.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(r.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qm=`PhysicalMaterial material;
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
#endif`,t0=`uniform sampler2D dfgLUT;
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
}`,e0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d0=`#if defined( USE_POINTS_UV )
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
#endif`,f0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T0=`#ifdef USE_NORMALMAP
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
#endif`,E0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,V0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X0=`#ifdef USE_SKINNING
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
#endif`,q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define MATCAP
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Tg=`#define PHONG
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
}`,Eg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:im,alphahash_pars_fragment:nm,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:ym,clipping_planes_vertex:vm,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:wm,common:Tm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Im,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:km,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Zm,envmap_vertex:zm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:Hm,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:$m,lights_toon_pars_fragment:Jm,lights_phong_fragment:Km,lights_phong_pars_fragment:jm,lights_physical_fragment:Qm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:i0,lights_fragment_end:n0,lightprobes_pars_fragment:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:o0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:l0,map_fragment:c0,map_pars_fragment:h0,map_particle_fragment:u0,map_particle_pars_fragment:d0,metalnessmap_fragment:f0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:g0,morphnormal_vertex:x0,morphtarget_pars_vertex:_0,morphtarget_vertex:y0,normal_fragment_begin:v0,normal_fragment_maps:M0,normal_pars_fragment:b0,normal_pars_vertex:S0,normal_vertex:w0,normalmap_pars_fragment:T0,clearcoat_normal_fragment_begin:E0,clearcoat_normal_fragment_maps:A0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:P0,premultiplied_alpha_fragment:L0,project_vertex:D0,dithering_fragment:k0,dithering_pars_fragment:N0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:z0,shadowmap_pars_vertex:O0,shadowmap_vertex:B0,shadowmask_pars_fragment:H0,skinbase_vertex:V0,skinning_pars_vertex:G0,skinning_vertex:W0,skinnormal_vertex:X0,specularmap_fragment:q0,specularmap_pars_fragment:Y0,tonemapping_fragment:Z0,tonemapping_pars_fragment:$0,transmission_fragment:J0,transmission_pars_fragment:K0,uv_pars_fragment:j0,uv_pars_vertex:Q0,uv_vertex:tg,worldpos_vertex:eg,background_vert:ig,background_frag:ng,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:_g,meshlambert_frag:yg,meshmatcap_vert:vg,meshmatcap_frag:Mg,meshnormal_vert:bg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Tg,meshphysical_vert:Eg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:kg,sprite_frag:Ng},pt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new Ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new Ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Xi={basic:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:qe([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:qe([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:qe([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new bt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:qe([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:qe([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:qe([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:qe([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:qe([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:qe([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:qe([pt.lights,pt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Xi.physical={uniforms:qe([Xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new Ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new Ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new Ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Ja={r:0,b:0,g:0},Ug=new Ot,Od=new kt;Od.set(-1,0,0,0,1,0,0,0,1);function Fg(r,t,e,i,n,s){let o=new bt(0),a=n===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let y=M.backgroundBlurriness>0;T=t.get(T,y)}return T}function g(M){let T=!1,y=f(M);y===null?m(o,a):y&&y.isColor&&(m(y,1),T=!0);let w=r.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(r.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function x(M,T){let y=f(T);y&&(y.isCubeTexture||y.mapping===Lr)?(c===void 0&&(c=new Kt(new wn(1,1,1),new je({name:"BackgroundCubeMaterial",uniforms:Kn(Xi.backgroundCube.uniforms),vertexShader:Xi.backgroundCube.vertexShader,fragmentShader:Xi.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ug.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Od),c.material.toneMapped=$t.getTransfer(y.colorSpace)!==oe,(h!==y||d!==y.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new Ke(2,2),new je({name:"BackgroundMaterial",uniforms:Kn(Xi.background.uniforms),vertexShader:Xi.background.vertexShader,fragmentShader:Xi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=$t.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,T){M.getRGB(Ja,Vc(r)),e.buffers.color.setClear(Ja.r,Ja.g,Ja.b,T,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,T=1){o.set(M),a=T,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,m(o,a)},render:g,addToRenderList:x,dispose:p}}function zg(r,t){let e=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null),s=n,o=!1;function a(C,k,D,P,L){let U=!1,V=d(C,P,D,k);s!==V&&(s=V,c(s.object)),U=f(C,P,D,L),U&&g(C,P,D,L),L!==null&&t.update(L,r.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,y(C,k,D,P),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return r.createVertexArray()}function c(C){return r.bindVertexArray(C)}function h(C){return r.deleteVertexArray(C)}function d(C,k,D,P){let L=P.wireframe===!0,U=i[k.id];U===void 0&&(U={},i[k.id]=U);let V=C.isInstancedMesh===!0?C.id:0,Z=U[V];Z===void 0&&(Z={},U[V]=Z);let F=Z[D.id];F===void 0&&(F={},Z[D.id]=F);let G=F[L];return G===void 0&&(G=u(l()),F[L]=G),G}function u(C){let k=[],D=[],P=[];for(let L=0;L<e;L++)k[L]=0,D[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:D,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,k,D,P){let L=s.attributes,U=k.attributes,V=0,Z=D.getAttributes();for(let F in Z)if(Z[F].location>=0){let $=L[F],rt=U[F];if(rt===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(rt=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(rt=C.instanceColor)),$===void 0||$.attribute!==rt||rt&&$.data!==rt.data)return!0;V++}return s.attributesNum!==V||s.index!==P}function g(C,k,D,P){let L={},U=k.attributes,V=0,Z=D.getAttributes();for(let F in Z)if(Z[F].location>=0){let $=U[F];$===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let rt={};rt.attribute=$,$&&$.data&&(rt.data=$.data),L[F]=rt,V++}s.attributes=L,s.attributesNum=V,s.index=P}function x(){let C=s.newAttributes;for(let k=0,D=C.length;k<D;k++)C[k]=0}function m(C){p(C,0)}function p(C,k){let D=s.newAttributes,P=s.enabledAttributes,L=s.attributeDivisors;D[C]=1,P[C]===0&&(r.enableVertexAttribArray(C),P[C]=1),L[C]!==k&&(r.vertexAttribDivisor(C,k),L[C]=k)}function M(){let C=s.newAttributes,k=s.enabledAttributes;for(let D=0,P=k.length;D<P;D++)k[D]!==C[D]&&(r.disableVertexAttribArray(D),k[D]=0)}function T(C,k,D,P,L,U,V){V===!0?r.vertexAttribIPointer(C,k,D,L,U):r.vertexAttribPointer(C,k,D,P,L,U)}function y(C,k,D,P){x();let L=P.attributes,U=D.getAttributes(),V=k.defaultAttributeValues;for(let Z in U){let F=U[Z];if(F.location>=0){let G=L[Z];if(G===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let $=G.normalized,rt=G.itemSize,at=t.get(G);if(at===void 0)continue;let Gt=at.buffer,Wt=at.type,jt=at.bytesPerElement,K=Wt===r.INT||Wt===r.UNSIGNED_INT||G.gpuType===ca;if(G.isInterleavedBufferAttribute){let et=G.data,Mt=et.stride,Nt=G.offset;if(et.isInstancedInterleavedBuffer){for(let yt=0;yt<F.locationSize;yt++)p(F.location+yt,et.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let yt=0;yt<F.locationSize;yt++)m(F.location+yt);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let yt=0;yt<F.locationSize;yt++)T(F.location+yt,rt/F.locationSize,Wt,$,Mt*jt,(Nt+rt/F.locationSize*yt)*jt,K)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)p(F.location+et,G.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<F.locationSize;et++)m(F.location+et);r.bindBuffer(r.ARRAY_BUFFER,Gt);for(let et=0;et<F.locationSize;et++)T(F.location+et,rt/F.locationSize,Wt,$,rt*jt,rt/F.locationSize*et*jt,K)}}else if(V!==void 0){let $=V[Z];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(F.location,$);break;case 3:r.vertexAttrib3fv(F.location,$);break;case 4:r.vertexAttrib4fv(F.location,$);break;default:r.vertexAttrib1fv(F.location,$)}}}}M()}function w(){S();for(let C in i){let k=i[C];for(let D in k){let P=k[D];for(let L in P){let U=P[L];for(let V in U)h(U[V].object),delete U[V];delete P[L]}}delete i[C]}}function b(C){if(i[C.id]===void 0)return;let k=i[C.id];for(let D in k){let P=k[D];for(let L in P){let U=P[L];for(let V in U)h(U[V].object),delete U[V];delete P[L]}}delete i[C.id]}function A(C){for(let k in i){let D=i[k];for(let P in D){let L=D[P];if(L[C.id]===void 0)continue;let U=L[C.id];for(let V in U)h(U[V].object),delete U[V];delete L[C.id]}}}function _(C){for(let k in i){let D=i[k],P=C.isInstancedMesh===!0?C.id:0,L=D[P];if(L!==void 0){for(let U in L){let V=L[U];for(let Z in V)h(V[Z].object),delete V[Z];delete L[U]}delete D[P],Object.keys(D).length===0&&delete i[k]}}}function S(){R(),o=!0,s!==n&&(s=n,c(s.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:S,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Og(r,t,e){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Bg(r,t,e,i){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(A){return!(A!==Xe&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let _=A===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ni&&A!==mi&&!_&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Lt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),p=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),w=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,maxSamples:w,samples:b}}function Hg(r){let t=this,e=null,i=0,n=!1,s=!1,o=new wi,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=r.get(d);if(!n||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:i,T=M*4,y=p.clippingState||null;l.value=y,y=h(g,u,T,f);for(let w=0;w!==T;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,y=f;T!==x;++T,y+=4)o.copy(d[T]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Xs=4,Vg=6,Gg=20,Wg=256,Br=new Rn,xd=new bt,Kc=null,jc=0,Qc=0,th=!1,Xg=new N,jn=new N,ja=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,s={}){let{size:o=256,position:a=Xg}=s;Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Kc,jc,Qc),this._renderer.xr.enabled=th,t.scissorTest=!1,Ws(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cn||t.mapping===Jn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Kc=this._renderer.getRenderTarget(),jc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),th=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Le,minFilter:Le,generateMipmaps:!1,type:Ri,format:Xe,colorSpace:cr,depthBuffer:!1},n=_d(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_d(t,e,i);let{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=qg(s)),this._blurMaterial=Zg(s,t,e),this._ggxMaterial=Yg(s,t,e)}return n}_compileMaterial(t){let e=new Kt(new ae,t);this._renderer.compile(e,Br)}_sceneToCubeUV(t,e,i,n,s){let l=new ei(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(xd),d.toneMapping=Ei,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Kt(new wn,new Re({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(xd),p=!0);for(let T=0;T<6;T++){let y=T%3;y===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[T],s.y,s.z)):y===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[T]));let w=this._cubeSize;Ws(n,y*w,T>2?w:0,w,w),d.setRenderTarget(n),p&&d.render(x,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Cn||t.mapping===Jn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=vd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yd());let s=n?this._cubemapMaterial:this._equirectMaterial,o=this._lodMeshes[0];o.material=s;let a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;Ws(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Br)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let s=1;s<n;s++)this._applyGGXFilter(t,s-1,s);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,s=this._pingPongRenderTarget,o=this._ggxMaterial,a=this._lodMeshes[i];a.material=o;let l=o.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,x=this._sizeLods[i],m=3*x*(i>g-Xs?i-g+Xs:0),p=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Ws(s,m,p,3*x,2*x),n.setRenderTarget(s),n.render(a,Br),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=g-i,Ws(t,m,p,3*x,2*x),n.setRenderTarget(t),n.render(a,Br)}_blur(t,e,i,n){let s=this._pingPongRenderTarget,o=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,s,e,i,o),this._blurPass(s,t,i,i,o)}_blurPass(t,e,i,n,s){let o=this._renderer,a=this._blurMaterial,l=this._lodMeshes[n];l.material=a;let c=a.uniforms;c.envMap.value=t.texture,c.sigma.value=s,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-Xs?n-this._lodMax+Xs:0),u=4*(this._cubeSize-h);Ws(e,d,u,3*h,2*h),o.setRenderTarget(e),o.render(l,Br)}};function qg(r){let t=[],e=[],i=r,n=r-Xs+1+Vg;for(let s=0;s<n;s++){let o=Math.pow(2,i);t.push(o);let a=1/(o-2),l=-a,c=1+a,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,T=p>2?0:-1,y=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];g.set(y,f*u*p);for(let w=0;w<u;w++){let b=h[w*2]*2-1,A=h[w*2+1]*2-1;p===0?jn.set(1,A,b):p===1?jn.set(-b,1,-A):p===2?jn.set(-b,A,1):p===3?jn.set(-1,A,-b):p===4?jn.set(-b,-1,A):jn.set(b,A,-1),jn.toArray(x,(p*u+w)*f)}}let m=new ae;m.setAttribute("position",new ue(g,f)),m.setAttribute("outputDirection",new ue(x,f)),e.push(new Kt(m,null)),i>Xs&&i--}return{lodMeshes:e,sizeLods:t}}function _d(r,t,e){let i=new ii(r,t,e);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ws(r,t,e,i,n){r.viewport.set(t,e,i,n),r.scissor.set(t,e,i,n)}function Yg(r,t,e){return new je({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Wg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:el(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Zg(r,t,e){return new je({name:"SphericalGaussianBlur",defines:{SAMPLES:Gg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:el(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function yd(){return new je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function vd(){return new je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function el(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Qa=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new _r(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new wn(5,5,5),s=new je({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:Gi});s.uniforms.tEquirect.value=e;let o=new Kt(n,s),a=e.minFilter;return e.minFilter===In&&(e.minFilter=Le),new na(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(s)}};function $g(r){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?o(u):s(u)}function s(u){if(u&&u.isTexture){let f=u.mapping;if(f===oa||f===aa)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let x=new Qa(g.height);return x.fromEquirectangularTexture(r,u),t.set(u,x),u.addEventListener("dispose",c),a(x.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture){let f=u.mapping,g=f===oa||f===aa,x=f===Cn||f===Jn;if(g||x){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new ja(r)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||x&&M&&l(M)?(i===null&&(i=new ja(r)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,f){return f===oa?u.mapping=Cn:f===aa&&(u.mapping=Jn),u}function l(u){let f=0,g=6;for(let x=0;x<g;x++)u[x]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Jg(r){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=r.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Gn("WebGLRenderer: "+i+" extension not supported."),n}}}function Kg(r,t,e,i){let n={},s=new WeakMap;function o(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete n[u.id];let f=s.get(u);f&&(t.remove(f),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return n[u.id]===!0||(u.addEventListener("dispose",o),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],r.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,x=0;if(g===void 0)return;if(f!==null){let M=f.array;x=f.version;for(let T=0,y=M.length;T<y;T+=3){let w=M[T+0],b=M[T+1],A=M[T+2];u.push(w,b,b,A,A,w)}}else{let M=g.array;x=g.version;for(let T=0,y=M.length/3-1;T<y;T+=3){let w=T+0,b=T+1,A=T+2;u.push(w,b,b,A,A,w)}}let m=new(g.count>=65535?mr:pr)(u,1);m.version=x;let p=s.get(d);p&&t.remove(p),s.set(d,m)}function h(d){let u=s.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function jg(r,t,e){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){r.drawElements(i,u,s,d*o),e.update(u,i,1)}function c(d,u,f){f!==0&&(r.drawElementsInstanced(i,u,s,d*o,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Qg(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(e.calls++,o){case r.TRIANGLES:e.triangles+=a*(s/3);break;case r.LINES:e.lines+=a*(s/2);break;case r.LINE_STRIP:e.lines+=a*(s-1);break;case r.LINE_LOOP:e.lines+=a*s;break;case r.POINTS:e.points+=a*s;break;default:Dt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function tx(r,t,e){let i=new WeakMap,n=new ye;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==d){let S=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let y=a.attributes.position.count*T,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*d),A=new dr(b,y,w,d);A.type=mi,A.needsUpdate=!0;let _=T*4;for(let R=0;R<d;R++){let C=m[R],k=p[R],D=M[R],P=y*w*4*R;for(let L=0;L<C.count;L++){let U=L*_;f===!0&&(n.fromBufferAttribute(C,L),b[P+U+0]=n.x,b[P+U+1]=n.y,b[P+U+2]=n.z,b[P+U+3]=0),g===!0&&(n.fromBufferAttribute(k,L),b[P+U+4]=n.x,b[P+U+5]=n.y,b[P+U+6]=n.z,b[P+U+7]=0),x===!0&&(n.fromBufferAttribute(D,L),b[P+U+8]=n.x,b[P+U+9]=n.y,b[P+U+10]=n.z,b[P+U+11]=D.itemSize===4?n.w:1)}}u={count:d,texture:A,size:new Ut(y,w)},i.set(a,u),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",g),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:s}}function ex(r,t,e,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var ix={[Tc]:"LINEAR_TONE_MAPPING",[Ec]:"REINHARD_TONE_MAPPING",[Ac]:"CINEON_TONE_MAPPING",[Rc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Cc]:"CUSTOM_TONE_MAPPING"};function nx(r,t,e,i,n,s){let o=new ii(t,e,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=new ae;c.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let h=new Go({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Kt(c,h),u=new Rn(-1,1,1,-1,0,1),f=null,g=null,x=!1,m,p=null,M=[],T=!1;this.setSize=function(y,w){o.setSize(y,w),a!==null&&a.setSize(y,w),l!==null&&l.setSize(y,w);for(let b=0;b<M.length;b++){let A=M[b];A.setSize&&A.setSize(y,w)}},this.setEffects=function(y){M=y,T=M.length>0&&M[0].isRenderPass===!0;let w=o.width,b=o.height;M.length>0&&a===null&&(a=new ii(w,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}),l=new ii(w,b,{type:Ri,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let _=M[A];_.setSize&&_.setSize(w,b)}},this.begin=function(y,w){if(x||y.toneMapping===Ei&&M.length===0)return!1;if(p=w,w!==null){let b=w.width,A=w.height;(o.width!==b||o.height!==A)&&this.setSize(b,A)}return T===!1&&y.setRenderTarget(o),m=y.toneMapping,y.toneMapping=Ei,!0},this.hasRenderPass=function(){return T},this.end=function(y,w){y.toneMapping=m,x=!0;let b=o,A=a;for(let _=0;_<M.length;_++){let S=M[_];S.enabled!==!1&&(S.render(y,A,b,w),S.needsSwap!==!1&&(b=A,A=A===a?l:a))}if(f!==y.outputColorSpace||g!==y.toneMapping){f=y.outputColorSpace,g=y.toneMapping,h.defines={},$t.getTransfer(f)===oe&&(h.defines.SRGB_TRANSFER="");let _=ix[g];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(p),y.render(d,u),p=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Bd=new Je,nh=new Sn(1,1),Hd=new dr,Vd=new Ho,Gd=new _r,Md=[],bd=[],Sd=new Float32Array(16),wd=new Float32Array(9),Td=new Float32Array(4);function Ys(r,t,e){let i=r[0];if(i<=0||i>0)return r;let n=t*e,s=Md[n];if(s===void 0&&(s=new Float32Array(n),Md[n]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,r[o].toArray(s,a)}return s}function ke(r,t){if(r.length!==t.length)return!1;for(let e=0,i=r.length;e<i;e++)if(r[e]!==t[e])return!1;return!0}function Ne(r,t){for(let e=0,i=t.length;e<i;e++)r[e]=t[e]}function il(r,t){let e=bd[t];e===void 0&&(e=new Int32Array(t),bd[t]=e);for(let i=0;i!==t;++i)e[i]=r.allocateTextureUnit();return e}function sx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function rx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2fv(this.addr,t),Ne(e,t)}}function ox(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;r.uniform3fv(this.addr,t),Ne(e,t)}}function ax(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4fv(this.addr,t),Ne(e,t)}}function lx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,i))return;Td.set(i),r.uniformMatrix2fv(this.addr,!1,Td),Ne(e,i)}}function cx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,i))return;wd.set(i),r.uniformMatrix3fv(this.addr,!1,wd),Ne(e,i)}}function hx(r,t){let e=this.cache,i=t.elements;if(i===void 0){if(ke(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(ke(e,i))return;Sd.set(i),r.uniformMatrix4fv(this.addr,!1,Sd),Ne(e,i)}}function ux(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function dx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2iv(this.addr,t),Ne(e,t)}}function fx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3iv(this.addr,t),Ne(e,t)}}function px(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4iv(this.addr,t),Ne(e,t)}}function mx(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function gx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;r.uniform2uiv(this.addr,t),Ne(e,t)}}function xx(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;r.uniform3uiv(this.addr,t),Ne(e,t)}}function _x(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;r.uniform4uiv(this.addr,t),Ne(e,t)}}function yx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?(nh.compareFunction=e.isReversedDepthBuffer()?Za:Ya,s=nh):s=Bd,e.setTexture2D(t||s,n)}function vx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vd,n)}function Mx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Gd,n)}function bx(r,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Hd,n)}function Sx(r){switch(r){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return xx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return vx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function wx(r,t){r.uniform1fv(this.addr,t)}function Tx(r,t){let e=Ys(t,this.size,2);r.uniform2fv(this.addr,e)}function Ex(r,t){let e=Ys(t,this.size,3);r.uniform3fv(this.addr,e)}function Ax(r,t){let e=Ys(t,this.size,4);r.uniform4fv(this.addr,e)}function Rx(r,t){let e=Ys(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function Cx(r,t){let e=Ys(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function Ix(r,t){let e=Ys(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function Px(r,t){r.uniform1iv(this.addr,t)}function Lx(r,t){r.uniform2iv(this.addr,t)}function Dx(r,t){r.uniform3iv(this.addr,t)}function kx(r,t){r.uniform4iv(this.addr,t)}function Nx(r,t){r.uniform1uiv(this.addr,t)}function Ux(r,t){r.uniform2uiv(this.addr,t)}function Fx(r,t){r.uniform3uiv(this.addr,t)}function zx(r,t){r.uniform4uiv(this.addr,t)}function Ox(r,t,e){let i=this.cache,n=t.length,s=il(e,n);ke(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=nh:o=Bd;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,s[a])}function Bx(r,t,e){let i=this.cache,n=t.length,s=il(e,n);ke(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Vd,s[o])}function Hx(r,t,e){let i=this.cache,n=t.length,s=il(e,n);ke(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Gd,s[o])}function Vx(r,t,e){let i=this.cache,n=t.length,s=il(e,n);ke(i,s)||(r.uniform1iv(this.addr,s),Ne(i,s));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Hd,s[o])}function Gx(r){switch(r){case 5126:return wx;case 35664:return Tx;case 35665:return Ex;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Ix;case 5124:case 35670:return Px;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return kx;case 5125:return Nx;case 36294:return Ux;case 36295:return Fx;case 36296:return zx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}var sh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},rh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},oh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(t,e[a.id],i)}}},eh=/(\w+)(\])?(\[|\.)?/g;function Ed(r,t){r.seq.push(t),r.map[t.id]=t}function Wx(r,t,e){let i=r.name,n=i.length;for(eh.lastIndex=0;;){let s=eh.exec(i),o=eh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){Ed(e,c===void 0?new sh(a,r,t):new rh(a,r,t));break}else{let d=e.map[a];d===void 0&&(d=new oh(a),Ed(e,d)),e=d}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Wx(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(t,e,i,n){let s=this.map[e];s!==void 0&&s.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,s=t.length;n!==s;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Ad(r,t,e){let i=r.createShader(t);return r.shaderSource(i,e),r.compileShader(i),i}var Xx=37297,qx=0;function Yx(r,t){let e=r.split(`
`),i=[],n=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Rd=new kt;function Zx(r){$t._getMatrix(Rd,$t.workingColorSpace,r);let t=`mat3( ${Rd.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(r)){case hr:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",r),[t,"LinearTransferOETF"]}}function Cd(r,t,e){let i=r.getShaderParameter(t,r.COMPILE_STATUS),s=(r.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Yx(r.getShaderSource(t),a)}else return s}function $x(r,t){let e=Zx(t);return[`vec4 ${r}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Jx={[Tc]:"Linear",[Ec]:"Reinhard",[Ac]:"Cineon",[Rc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Cc]:"Custom"};function Kx(r,t){let e=Jx[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ka=new N;function jx(){$t.getLuminanceCoefficients(Ka);let r=Ka.x.toFixed(4),t=Ka.y.toFixed(4),e=Ka.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qx(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function t_(r){let t=[];for(let e in r){let i=r[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function e_(r,t){let e={},i=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(t,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:r.getAttribLocation(t,o),locationSize:a}}return e}function Vr(r){return r!==""}function Id(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pd(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(r){return r.replace(i_,s_)}var n_=new Map;function s_(r,t){let e=Vt[t];if(e===void 0){let i=n_.get(t);if(i!==void 0)e=Vt[i],Lt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return ah(e)}var r_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ld(r){return r.replace(r_,o_)}function o_(r,t,e,i){let n="";for(let s=parseInt(t);s<parseInt(e);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Dd(r){let t=`precision ${r.precision} float;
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
#define LOW_PRECISION`),t}var a_={[Zn]:"SHADOWMAP_TYPE_PCF",[Os]:"SHADOWMAP_TYPE_VSM"};function l_(r){return a_[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var c_={[Cn]:"ENVMAP_TYPE_CUBE",[Jn]:"ENVMAP_TYPE_CUBE",[Lr]:"ENVMAP_TYPE_CUBE_UV"};function h_(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":c_[r.envMapMode]||"ENVMAP_TYPE_CUBE"}var u_={[Jn]:"ENVMAP_MODE_REFRACTION"};function d_(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[wc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function p_(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":f_[r.combine]||"ENVMAP_BLENDING_NONE"}function m_(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function g_(r,t,e,i){let n=r.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=l_(e),c=h_(e),h=d_(e),d=p_(e),u=m_(e),f=Qx(e),g=t_(s),x=n.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Dd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,$x("linearToOutputTexel",e.outputColorSpace),jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=ah(o),o=Id(o,e),o=Pd(o,e),a=ah(a),a=Id(a,e),a=Pd(a,e),o=Ld(o),a=Ld(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Oc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Oc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let T=M+m+o,y=M+p+a,w=Ad(n,n.VERTEX_SHADER,T),b=Ad(n,n.FRAGMENT_SHADER,y);n.attachShader(x,w),n.attachShader(x,b),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(r.debug.checkShaderErrors){let k=n.getProgramInfoLog(x)||"",D=n.getShaderInfoLog(w)||"",P=n.getShaderInfoLog(b)||"",L=k.trim(),U=D.trim(),V=P.trim(),Z=!0,F=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,x,w,b);else{let G=Cd(n,w,"vertex"),$=Cd(n,b,"fragment");Dt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+$)}else L!==""?Lt("WebGLProgram: Program Info Log:",L):(U===""||V==="")&&(F=!1);F&&(C.diagnostics={runnable:Z,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:p}})}n.deleteShader(w),n.deleteShader(b),_=new qs(n,x),S=e_(n,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(x,Xx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=b,this}var x_=0,lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new ch(t),e.set(t,i)),i}},ch=class{constructor(t){this.id=x_++,this.code=t,this.usedTimes=0}};function __(r){return r===Ln||r===zr||r===Or}function y_(r,t,e,i,n,s){let o=new Ls,a=new lh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,S,R,C,k,D){let P=C.fog,L=k.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=t.get(_.envMap||U,V),F=Z&&Z.mapping===Lr?Z.image.height:null,G=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&Lt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,rt=$!==void 0?$.length:0,at=0;L.morphAttributes.position!==void 0&&(at=1),L.morphAttributes.normal!==void 0&&(at=2),L.morphAttributes.color!==void 0&&(at=3);let Gt,Wt,jt,K;if(G){let pe=Xi[G];Gt=pe.vertexShader,Wt=pe.fragmentShader}else{Gt=_.vertexShader,Wt=_.fragmentShader;let pe=a.getVertexShaderStage(_),se=a.getFragmentShaderStage(_);a.update(_,pe,se),jt=pe.id,K=se.id}let et=r.getRenderTarget(),Mt=r.state.buffers.depth.getReversed(),Nt=k.isInstancedMesh===!0,yt=k.isBatchedMesh===!0,Xt=!!_.map,Pe=!!_.matcap,qt=!!Z,ee=!!_.aoMap,fe=!!_.lightMap,Zt=!!_.bumpMap&&_.wireframe===!1,_e=!!_.normalMap,Ue=!!_.displacementMap,ti=!!_.emissiveMap,ve=!!_.metalnessMap,we=!!_.roughnessMap,B=_.anisotropy>0,Be=_.clearcoat>0,le=_.dispersion>0,I=_.retroreflectivity>0,v=_.iridescence>0,H=_.sheen>0,q=_.transmission>0,J=B&&!!_.anisotropyMap,st=Be&&!!_.clearcoatMap,lt=Be&&!!_.clearcoatNormalMap,j=Be&&!!_.clearcoatRoughnessMap,tt=v&&!!_.iridescenceMap,ct=v&&!!_.iridescenceThicknessMap,At=H&&!!_.sheenColorMap,ft=H&&!!_.sheenRoughnessMap,ht=!!_.specularMap,Rt=!!_.specularColorMap,Pt=!!_.specularIntensityMap,Ft=q&&!!_.transmissionMap,O=q&&!!_.thicknessMap,ut=!!_.gradientMap,Q=!!_.alphaMap,dt=_.alphaTest>0,xt=!!_.alphaHash,it=!!_.extensions,Ct=Ei;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Ct=r.toneMapping);let Tt={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:Wt,defines:_.defines,customVertexShaderID:jt,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:yt,batchingColor:yt&&k._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&k.instanceColor!==null,instancingMorph:Nt&&k.morphTexture!==null,outputColorSpace:et===null?r.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Pe,envMap:qt,envMapMode:qt&&Z.mapping,envMapCubeUVHeight:F,aoMap:ee,lightMap:fe,bumpMap:Zt,normalMap:_e,displacementMap:Ue,emissiveMap:ti,normalMapObjectSpace:_e&&_.normalMapType===td,normalMapTangentSpace:_e&&_.normalMapType===qa,packedNormalMap:_e&&_.normalMapType===qa&&__(_.normalMap.format),metalnessMap:ve,roughnessMap:we,anisotropy:B,anisotropyMap:J,clearcoat:Be,clearcoatMap:st,clearcoatNormalMap:lt,clearcoatRoughnessMap:j,dispersion:le,retroreflection:I,iridescence:v,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:H,sheenColorMap:At,sheenRoughnessMap:ft,specularMap:ht,specularColorMap:Rt,specularIntensityMap:Pt,transmission:q,transmissionMap:Ft,thicknessMap:O,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Bs&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:xt,combine:_.combine,mapUv:Xt&&g(_.map.channel),aoMapUv:ee&&g(_.aoMap.channel),lightMapUv:fe&&g(_.lightMap.channel),bumpMapUv:Zt&&g(_.bumpMap.channel),normalMapUv:_e&&g(_.normalMap.channel),displacementMapUv:Ue&&g(_.displacementMap.channel),emissiveMapUv:ti&&g(_.emissiveMap.channel),metalnessMapUv:ve&&g(_.metalnessMap.channel),roughnessMapUv:we&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:st&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:At&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&g(_.sheenRoughnessMap.channel),specularMapUv:ht&&g(_.specularMap.channel),specularColorMapUv:Rt&&g(_.specularColorMap.channel),specularIntensityMapUv:Pt&&g(_.specularIntensityMap.channel),transmissionMapUv:Ft&&g(_.transmissionMap.channel),thicknessMapUv:O&&g(_.thicknessMap.channel),alphaMapUv:Q&&g(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(_e||B),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Xt||Q),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&_e===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:Ct,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&$t.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:ti&&_.emissiveMap.isVideoTexture===!0&&$t.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Me,flipSided:_.side===De,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||yt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function m(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)S.push(R),S.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(p(S,_),M(S,_),S.push(r.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function M(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function T(_){let S=f[_.type],R;if(S){let C=Xi[S];R=pd.clone(C.uniforms)}else R=_.uniforms;return R}function y(_,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new g_(r,S,_,n),c.push(R),h.set(S,R)),R}function w(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function A(){a.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:T,acquireProgram:y,releaseProgram:w,releaseShaderCache:b,programs:c,dispose:A}}function v_(){let r=new WeakMap;function t(o){return r.has(o)}function e(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:s}}function M_(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.materialVariant!==t.materialVariant?r.materialVariant-t.materialVariant:r.z!==t.z?r.z-t.z:r.id-t.id}function kd(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Nd(){let r=[],t=0,e=[],i=[],n=[];function s(){t=0,e.length=0,i.length=0,n.length=0}function o(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function a(u,f,g,x,m,p){let M=r[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:o(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:p},r[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=o(u),M.groupOrder=x,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,g,x,m,p,M){M.reversedDepth===!0&&(m=-m);let T=a(u,f,g,x,m,p);g.transmission>0?i.push(T):g.transparent===!0?n.push(T):e.push(T)}function c(u,f,g,x,m,p){let M=a(u,f,g,x,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||M_),i.length>1&&i.sort(f||kd),n.length>1&&n.sort(f||kd)}function d(){for(let u=t,f=r.length;u<f;u++){let g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function b_(){let r=new WeakMap;function t(i,n){let s=r.get(i),o;return s===void 0?(o=new Nd,r.set(i,[o])):n>=s.length?(o=new Nd,s.push(o)):o=s[n],o}function e(){r=new WeakMap}return{get:t,dispose:e}}function S_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new bt};break;case"SpotLight":e={position:new N,direction:new N,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new N,halfWidth:new N,halfHeight:new N};break}return r[t.id]=e,e}}}function w_(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var T_=0;function E_(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function A_(r){let t=new S_,e=w_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,s=new Ot,o=new Ot;function a(c){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,T=0,y=0,w=0,b=0,A=0,_=0,S=0,R=0;c.sort(E_);for(let k=0,D=c.length;k<D;k++){let P=c[k],L=P.color,U=P.intensity,V=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ln?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*U,d+=L.g*U,u+=L.b*U;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],U);R++}else if(P.isSunLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=Z;let rt=G.getViewportCount();for(let at=0;at<rt;at++)i.sunShadowMatrix[x+at]=G.getMatrix(at),i.sunShadowCascade[x+at]=G._cascadeData[at];x+=rt,g++}i.sun[f]=F,f++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=F,m++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(L).multiplyScalar(U),F.distance=V,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[M]=F;let G=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,G.updateMatrices(P),P.castShadow&&S++),i.spotLightMatrix[M]=G.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.spotShadow[M]=$,i.spotShadowMap[M]=Z,A++}M++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(L).multiplyScalar(U),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=F,T++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=Z,i.pointShadowMatrix[p]=P.shadow.matrix,b++}i.point[p]=F,p++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(U),F.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[y]=F,y++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==p||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=T,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-S,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=R,C.sunLength=f,C.directionalLength=m,C.pointLength=p,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=R,i.version=T_++)}function l(c,h){let d=0,u=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let y=c[M];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),o.identity(),s.copy(y.matrixWorld),s.premultiply(p),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function Ud(r){let t=new A_(r),e=[],i=[],n=[];function s(u){d.camera=u,e.length=0,i.length=0,n.length=0}function o(u){e.push(u)}function a(u){i.push(u)}function l(u){n.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:o,pushShadow:a,pushLightProbeGrid:l}}function R_(r){let t=new WeakMap;function e(n,s=0){let o=t.get(n),a;return o===void 0?(a=new Ud(r),t.set(n,[a])):s>=o.length?(a=new Ud(r),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var C_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`,P_=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],L_=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Fd=new Ot,Hr=new N,ih=new N;function D_(r,t,e){let i=new Ns,n=new Ut,s=new Ut,o=new ye,a=new Wo,l=new Xo,c={},h=e.maxTextureSize,d={[Vi]:De,[De]:Vi,[Me]:Me},u=new je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ut},radius:{value:4}},vertexShader:C_,fragmentShader:I_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new ae;g.setAttribute("position",new ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zn;let p=this.type;this.render=function(b,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Pu&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zn);let S=r.getRenderTarget(),R=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),k=r.state;k.setBlending(Gi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let D=p!==this.type;D&&A.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=b.length;P<L;P++){let U=b[P],V=U.shadow;if(V===void 0){Lt("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Z=V.getFrameExtents();n.multiply(Z),s.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Z.x),n.x=s.x*Z.x,V.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Z.y),n.y=s.y*Z.y,V.mapSize.y=s.y));let F=r.state.buffers.depth.getReversed();if(V.camera._reversedDepth=F,V.map===null||D===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Os){if(U.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ii(n.x,n.y,{format:Ln,type:Ri,minFilter:Le,magFilter:Le,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new Sn(n.x,n.y,mi),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Fi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae}else U.isPointLight?(V.map=new Qa(n.x),V.map.depthTexture=new Vo(n.x,Ai)):(V.map=new ii(n.x,n.y),V.map.depthTexture=new Sn(n.x,n.y,Ai)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Fi,this.type===Zn?(V.map.depthTexture.compareFunction=F?Za:Ya,V.map.depthTexture.minFilter=Le,V.map.depthTexture.magFilter=Le):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ae,V.map.depthTexture.magFilter=Ae);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let G=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();U.isPointLight!==!0&&V.updateMatrices(U,_);for(let $=0;$<G;$++){let rt=V.getCamera($);if(U.isPointLight){let at=V.camera,Gt=V.matrix,Wt=U.distance||at.far;Wt!==at.far&&(at.far=Wt,at.updateProjectionMatrix()),Hr.setFromMatrixPosition(U.matrixWorld),at.position.copy(Hr),ih.copy(at.position),ih.add(P_[$]),at.up.copy(L_[$]),at.lookAt(ih),at.updateMatrixWorld(),Gt.makeTranslation(-Hr.x,-Hr.y,-Hr.z),Fd.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Fd,at.coordinateSystem,at.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)r.setRenderTarget(V.map,$),r.clear();else{$===0&&(r.setRenderTarget(V.map),r.clear());let at=V.getViewport($);o.set(s.x*at.x,s.y*at.y,s.x*at.z,s.y*at.w),k.viewport(o)}i=V.getFrustum($),y(A,_,rt,U,this.type)}V.isPointLightShadow!==!0&&this.type===Os&&M(V,_),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,r.setRenderTarget(S,R,C)};function M(b,A){let _=t.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ii(n.x,n.y,{format:Ln,type:Ri}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(A,null,_,u,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(A,null,_,f,x,null)}function T(b,A,_,S){let R=null,C=_.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?l:a,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let k=R.uuid,D=A.uuid,P=c[k];P===void 0&&(P={},c[k]=P);let L=P[D];L===void 0&&(L=R.clone(),P[D]=L,A.addEventListener("dispose",w)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,S===Os?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=r.properties.get(R);k.light=_}return R}function y(b,A,_,S,R){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Os)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,b.matrixWorld);let D=t.update(b),P=b.material;if(Array.isArray(P)){let L=D.groups;for(let U=0,V=L.length;U<V;U++){let Z=L[U],F=P[Z.materialIndex];if(F&&F.visible){let G=T(b,F,S,R);b.onBeforeShadow(r,b,A,_,D,G,Z),r.renderBufferDirect(_,null,D,G,b,Z),b.onAfterShadow(r,b,A,_,D,G,Z)}}}else if(P.visible){let L=T(b,P,S,R);b.onBeforeShadow(r,b,A,_,D,L,null),r.renderBufferDirect(_,null,D,L,b,null),b.onAfterShadow(r,b,A,_,D,L,null)}}let k=b.children;for(let D=0,P=k.length;D<P;D++)y(k[D],A,_,S,R)}function w(b){b.target.removeEventListener("dispose",w);for(let _ in c){let S=c[_],R=b.target.uuid;R in S&&(S[R].dispose(),delete S[R])}}}function k_(r,t){function e(){let O=!1,ut=new ye,Q=null,dt=new ye(0,0,0,0);return{setMask:function(xt){Q!==xt&&!O&&(r.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){O=xt},setClear:function(xt,it,Ct,Tt,pe){pe===!0&&(xt*=Tt,it*=Tt,Ct*=Tt),ut.set(xt,it,Ct,Tt),dt.equals(ut)===!1&&(r.clearColor(xt,it,Ct,Tt),dt.copy(ut))},reset:function(){O=!1,Q=null,dt.set(-1,0,0,0)}}}function i(){let O=!1,ut=!1,Q=null,dt=null,xt=null;return{setReversed:function(it){if(ut!==it){let Ct=t.get("EXT_clip_control");it?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ut=it;let Tt=xt;xt=null,this.setClear(Tt)}},getReversed:function(){return ut},setTest:function(it){it?et(r.DEPTH_TEST):Mt(r.DEPTH_TEST)},setMask:function(it){Q!==it&&!O&&(r.depthMask(it),Q=it)},setFunc:function(it){if(ut&&(it=dd[it]),dt!==it){switch(it){case Io:r.depthFunc(r.NEVER);break;case Po:r.depthFunc(r.ALWAYS);break;case Lo:r.depthFunc(r.LESS);break;case As:r.depthFunc(r.LEQUAL);break;case Do:r.depthFunc(r.EQUAL);break;case ko:r.depthFunc(r.GEQUAL);break;case No:r.depthFunc(r.GREATER);break;case Uo:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}dt=it}},setLocked:function(it){O=it},setClear:function(it){xt!==it&&(xt=it,ut&&(it=1-it),r.clearDepth(it))},reset:function(){O=!1,Q=null,dt=null,xt=null,ut=!1}}}function n(){let O=!1,ut=null,Q=null,dt=null,xt=null,it=null,Ct=null,Tt=null,pe=null;return{setTest:function(se){O||(se?et(r.STENCIL_TEST):Mt(r.STENCIL_TEST))},setMask:function(se){ut!==se&&!O&&(r.stencilMask(se),ut=se)},setFunc:function(se,vi,Di){(Q!==se||dt!==vi||xt!==Di)&&(r.stencilFunc(se,vi,Di),Q=se,dt=vi,xt=Di)},setOp:function(se,vi,Di){(it!==se||Ct!==vi||Tt!==Di)&&(r.stencilOp(se,vi,Di),it=se,Ct=vi,Tt=Di)},setLocked:function(se){O=se},setClear:function(se){pe!==se&&(r.clearStencil(se),pe=se)},reset:function(){O=!1,ut=null,Q=null,dt=null,xt=null,it=null,Ct=null,Tt=null,pe=null}}}let s=new e,o=new i,a=new n,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,T=null,y=null,w=null,b=null,A=null,_=new bt(0,0,0),S=0,R=!1,C=null,k=null,D=null,P=null,L=null,U=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,F=r.getParameter(r.VERSION);F.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=Z>=1):F.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=Z>=2);let G=null,$={},rt=r.getParameter(r.SCISSOR_BOX),at=r.getParameter(r.VIEWPORT),Gt=new ye().fromArray(rt),Wt=new ye().fromArray(at);function jt(O,ut,Q,dt){let xt=new Uint8Array(4),it=r.createTexture();r.bindTexture(O,it),r.texParameteri(O,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(O,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Ct=0;Ct<Q;Ct++)O===r.TEXTURE_3D||O===r.TEXTURE_2D_ARRAY?r.texImage3D(ut,0,r.RGBA,1,1,dt,0,r.RGBA,r.UNSIGNED_BYTE,xt):r.texImage2D(ut+Ct,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xt);return it}let K={};K[r.TEXTURE_2D]=jt(r.TEXTURE_2D,r.TEXTURE_2D,1),K[r.TEXTURE_CUBE_MAP]=jt(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[r.TEXTURE_2D_ARRAY]=jt(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),K[r.TEXTURE_3D]=jt(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(r.DEPTH_TEST),o.setFunc(As),Zt(!1),_e(_c),et(r.CULL_FACE),ee(Gi);function et(O){h[O]!==!0&&(r.enable(O),h[O]=!0)}function Mt(O){h[O]!==!1&&(r.disable(O),h[O]=!1)}function Nt(O,ut){return u[O]!==ut?(r.bindFramebuffer(O,ut),u[O]=ut,O===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ut),O===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ut),!0):!1}function yt(O,ut){let Q=g,dt=!1;if(O){Q=f.get(ut),Q===void 0&&(Q=[],f.set(ut,Q));let xt=O.textures;if(Q.length!==xt.length||Q[0]!==r.COLOR_ATTACHMENT0){for(let it=0,Ct=xt.length;it<Ct;it++)Q[it]=r.COLOR_ATTACHMENT0+it;Q.length=xt.length,dt=!0}}else Q[0]!==r.BACK&&(Q[0]=r.BACK,dt=!0);dt&&r.drawBuffers(Q)}function Xt(O){return x!==O?(r.useProgram(O),x=O,!0):!1}let Pe={[$n]:r.FUNC_ADD,[Du]:r.FUNC_SUBTRACT,[ku]:r.FUNC_REVERSE_SUBTRACT};Pe[Nu]=r.MIN,Pe[Uu]=r.MAX;let qt={[Fu]:r.ZERO,[zu]:r.ONE,[Ou]:r.SRC_COLOR,[bc]:r.SRC_ALPHA,[Xu]:r.SRC_ALPHA_SATURATE,[Gu]:r.DST_COLOR,[Hu]:r.DST_ALPHA,[Bu]:r.ONE_MINUS_SRC_COLOR,[Sc]:r.ONE_MINUS_SRC_ALPHA,[Wu]:r.ONE_MINUS_DST_COLOR,[Vu]:r.ONE_MINUS_DST_ALPHA,[qu]:r.CONSTANT_COLOR,[Yu]:r.ONE_MINUS_CONSTANT_COLOR,[Zu]:r.CONSTANT_ALPHA,[$u]:r.ONE_MINUS_CONSTANT_ALPHA};function ee(O,ut,Q,dt,xt,it,Ct,Tt,pe,se){if(O===Gi){m===!0&&(Mt(r.BLEND),m=!1);return}if(m===!1&&(et(r.BLEND),m=!0),O!==Lu){if(O!==p||se!==R){if((M!==$n||w!==$n)&&(r.blendEquation(r.FUNC_ADD),M=$n,w=$n),se)switch(O){case Bs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yc:r.blendFunc(r.ONE,r.ONE);break;case vc:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mc:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Bs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case yc:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case vc:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",O);break}T=null,y=null,b=null,A=null,_.set(0,0,0),S=0,p=O,R=se}return}xt=xt||ut,it=it||Q,Ct=Ct||dt,(ut!==M||xt!==w)&&(r.blendEquationSeparate(Pe[ut],Pe[xt]),M=ut,w=xt),(Q!==T||dt!==y||it!==b||Ct!==A)&&(r.blendFuncSeparate(qt[Q],qt[dt],qt[it],qt[Ct]),T=Q,y=dt,b=it,A=Ct),(Tt.equals(_)===!1||pe!==S)&&(r.blendColor(Tt.r,Tt.g,Tt.b,pe),_.copy(Tt),S=pe),p=O,R=!1}function fe(O,ut){O.side===Me?Mt(r.CULL_FACE):et(r.CULL_FACE);let Q=O.side===De;ut&&(Q=!Q),Zt(Q),O.blending===Bs&&O.transparent===!1?ee(Gi):ee(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let dt=O.stencilWrite;a.setTest(dt),dt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ti(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(r.SAMPLE_ALPHA_TO_COVERAGE):Mt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(O){C!==O&&(O?r.frontFace(r.CW):r.frontFace(r.CCW),C=O)}function _e(O){O!==Cu?(et(r.CULL_FACE),O!==k&&(O===_c?r.cullFace(r.BACK):O===Iu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Mt(r.CULL_FACE),k=O}function Ue(O){O!==D&&(V&&r.lineWidth(O),D=O)}function ti(O,ut,Q){O?(et(r.POLYGON_OFFSET_FILL),(P!==ut||L!==Q)&&(P=ut,L=Q,o.getReversed()&&(ut=-ut),r.polygonOffset(ut,Q))):Mt(r.POLYGON_OFFSET_FILL)}function ve(O){O?et(r.SCISSOR_TEST):Mt(r.SCISSOR_TEST)}function we(O){O===void 0&&(O=r.TEXTURE0+U-1),G!==O&&(r.activeTexture(O),G=O)}function B(O,ut,Q){Q===void 0&&(G===null?Q=r.TEXTURE0+U-1:Q=G);let dt=$[Q];dt===void 0&&(dt={type:void 0,texture:void 0},$[Q]=dt),(dt.type!==O||dt.texture!==ut)&&(G!==Q&&(r.activeTexture(Q),G=Q),r.bindTexture(O,ut||K[O]),dt.type=O,dt.texture=ut)}function Be(){let O=$[G];O!==void 0&&O.type!==void 0&&(r.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{r.compressedTexImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function I(){try{r.compressedTexImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function v(){try{r.texSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function H(){try{r.texSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function st(){try{r.texStorage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function lt(){try{r.texStorage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function j(){try{r.texImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function tt(){try{r.texImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function ct(O){return d[O]!==void 0?d[O]:r.getParameter(O)}function At(O,ut){d[O]!==ut&&(r.pixelStorei(O,ut),d[O]=ut)}function ft(O){Gt.equals(O)===!1&&(r.scissor(O.x,O.y,O.z,O.w),Gt.copy(O))}function ht(O){Wt.equals(O)===!1&&(r.viewport(O.x,O.y,O.z,O.w),Wt.copy(O))}function Rt(O,ut){let Q=c.get(ut);Q===void 0&&(Q=new WeakMap,c.set(ut,Q));let dt=Q.get(O);dt===void 0&&(dt=r.getUniformBlockIndex(ut,O.name),Q.set(O,dt))}function Pt(O,ut){let dt=c.get(ut).get(O);l.get(ut)!==dt&&(r.uniformBlockBinding(ut,dt,O.__bindingPointIndex),l.set(ut,dt))}function Ft(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,$={},u={},f=new WeakMap,g=[],x=null,m=!1,p=null,M=null,T=null,y=null,w=null,b=null,A=null,_=new bt(0,0,0),S=0,R=!1,C=null,k=null,D=null,P=null,L=null,Gt.set(0,0,r.canvas.width,r.canvas.height),Wt.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:et,disable:Mt,bindFramebuffer:Nt,drawBuffers:yt,useProgram:Xt,setBlending:ee,setMaterial:fe,setFlipSided:Zt,setCullFace:_e,setLineWidth:Ue,setPolygonOffset:ti,setScissorTest:ve,activeTexture:we,bindTexture:B,unbindTexture:Be,compressedTexImage2D:le,compressedTexImage3D:I,texImage2D:j,texImage3D:tt,pixelStorei:At,getParameter:ct,updateUBOMapping:Rt,uniformBlockBinding:Pt,texStorage2D:st,texStorage3D:lt,texSubImage2D:v,texSubImage3D:H,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:ft,viewport:ht,reset:Ft}}function N_(r,t,e,i,n,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ut,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,v){return g?new OffscreenCanvas(I,v):ur("canvas")}function m(I,v,H){let q=1,J=le(I);if((J.width>H||J.height>H)&&(q=H/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(q*J.width),lt=Math.floor(q*J.height);u===void 0&&(u=x(st,lt));let j=v?x(st,lt):u;return j.width=st,j.height=lt,j.getContext("2d").drawImage(I,0,0,st,lt),Lt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+lt+")."),j}else return"data"in I&&Lt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function p(I){return I.generateMipmaps}function M(I){r.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?r.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function y(I,v,H,q,J,st=!1){if(I!==null){if(r[I]!==void 0)return r[I];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt;q&&(lt=t.get("EXT_texture_norm16"),lt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===r.RED&&(H===r.FLOAT&&(j=r.R32F),H===r.HALF_FLOAT&&(j=r.R16F),H===r.UNSIGNED_BYTE&&(j=r.R8),H===r.UNSIGNED_SHORT&&lt&&(j=lt.R16_EXT),H===r.SHORT&&lt&&(j=lt.R16_SNORM_EXT)),v===r.RED_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.R8UI),H===r.UNSIGNED_SHORT&&(j=r.R16UI),H===r.UNSIGNED_INT&&(j=r.R32UI),H===r.BYTE&&(j=r.R8I),H===r.SHORT&&(j=r.R16I),H===r.INT&&(j=r.R32I)),v===r.RG&&(H===r.FLOAT&&(j=r.RG32F),H===r.HALF_FLOAT&&(j=r.RG16F),H===r.UNSIGNED_BYTE&&(j=r.RG8),H===r.UNSIGNED_SHORT&&lt&&(j=lt.RG16_EXT),H===r.SHORT&&lt&&(j=lt.RG16_SNORM_EXT)),v===r.RG_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RG8UI),H===r.UNSIGNED_SHORT&&(j=r.RG16UI),H===r.UNSIGNED_INT&&(j=r.RG32UI),H===r.BYTE&&(j=r.RG8I),H===r.SHORT&&(j=r.RG16I),H===r.INT&&(j=r.RG32I)),v===r.RGB_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGB8UI),H===r.UNSIGNED_SHORT&&(j=r.RGB16UI),H===r.UNSIGNED_INT&&(j=r.RGB32UI),H===r.BYTE&&(j=r.RGB8I),H===r.SHORT&&(j=r.RGB16I),H===r.INT&&(j=r.RGB32I)),v===r.RGBA_INTEGER&&(H===r.UNSIGNED_BYTE&&(j=r.RGBA8UI),H===r.UNSIGNED_SHORT&&(j=r.RGBA16UI),H===r.UNSIGNED_INT&&(j=r.RGBA32UI),H===r.BYTE&&(j=r.RGBA8I),H===r.SHORT&&(j=r.RGBA16I),H===r.INT&&(j=r.RGBA32I)),v===r.RGB&&(H===r.UNSIGNED_SHORT&&lt&&(j=lt.RGB16_EXT),H===r.SHORT&&lt&&(j=lt.RGB16_SNORM_EXT),H===r.UNSIGNED_INT_5_9_9_9_REV&&(j=r.RGB9_E5),H===r.UNSIGNED_INT_10F_11F_11F_REV&&(j=r.R11F_G11F_B10F)),v===r.RGBA){let tt=st?hr:$t.getTransfer(J);H===r.FLOAT&&(j=r.RGBA32F),H===r.HALF_FLOAT&&(j=r.RGBA16F),H===r.UNSIGNED_BYTE&&(j=tt===oe?r.SRGB8_ALPHA8:r.RGBA8),H===r.UNSIGNED_SHORT&&lt&&(j=lt.RGBA16_EXT),H===r.SHORT&&lt&&(j=lt.RGBA16_SNORM_EXT),H===r.UNSIGNED_SHORT_4_4_4_4&&(j=r.RGBA4),H===r.UNSIGNED_SHORT_5_5_5_1&&(j=r.RGB5_A1)}return(j===r.R16F||j===r.R32F||j===r.RG16F||j===r.RG32F||j===r.RGBA16F||j===r.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function w(I,v){let H;return I?v===null||v===Ai||v===Vs?H=r.DEPTH24_STENCIL8:v===mi?H=r.DEPTH32F_STENCIL8:v===Hs&&(H=r.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ai||v===Vs?H=r.DEPTH_COMPONENT24:v===mi?H=r.DEPTH_COMPONENT32F:v===Hs&&(H=r.DEPTH_COMPONENT16),H}function b(I,v){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ae&&I.minFilter!==Le?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function A(I){let v=I.target;v.removeEventListener("dispose",A),S(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function _(I){let v=I.target;v.removeEventListener("dispose",_),C(v)}function S(I){let v=i.get(I);if(v.__webglInit===void 0)return;let H=I.source,q=f.get(H);if(q){let J=q[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(I),Object.keys(q).length===0&&f.delete(H)}i.remove(I)}function R(I){let v=i.get(I);r.deleteTexture(v.__webglTexture);let H=I.source,q=f.get(H);delete q[v.__cacheKey],o.memory.textures--}function C(I){let v=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(v.__webglFramebuffer[q]))for(let J=0;J<v.__webglFramebuffer[q].length;J++)r.deleteFramebuffer(v.__webglFramebuffer[q][J]);else r.deleteFramebuffer(v.__webglFramebuffer[q]);v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer[q])}else{if(Array.isArray(v.__webglFramebuffer))for(let q=0;q<v.__webglFramebuffer.length;q++)r.deleteFramebuffer(v.__webglFramebuffer[q]);else r.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&r.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&r.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let q=0;q<v.__webglColorRenderbuffer.length;q++)v.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(v.__webglColorRenderbuffer[q]);v.__webglDepthRenderbuffer&&r.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let H=I.textures;for(let q=0,J=H.length;q<J;q++){let st=i.get(H[q]);st.__webglTexture&&(r.deleteTexture(st.__webglTexture),o.memory.textures--),i.remove(H[q])}i.remove(I)}let k=0;function D(){k=0}function P(){return k}function L(I){k=I}function U(){let I=k;return I>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),k+=1,I}function V(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function Z(I,v){let H=i.get(I);if(I.isVideoTexture&&B(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let q=I.image;if(q===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(H,I,v);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D,H.__webglTexture,r.TEXTURE0+v)}function F(I,v){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Mt(H,I,v);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(r.TEXTURE_2D_ARRAY,H.__webglTexture,r.TEXTURE0+v)}function G(I,v){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){Mt(H,I,v);return}e.bindTexture(r.TEXTURE_3D,H.__webglTexture,r.TEXTURE0+v)}function $(I,v){let H=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&H.__version!==I.version){Nt(H,I,v);return}e.bindTexture(r.TEXTURE_CUBE_MAP,H.__webglTexture,r.TEXTURE0+v)}let rt={[ar]:r.REPEAT,[Ui]:r.CLAMP_TO_EDGE,[Fo]:r.MIRRORED_REPEAT},at={[Ae]:r.NEAREST,[ju]:r.NEAREST_MIPMAP_NEAREST,[Dr]:r.NEAREST_MIPMAP_LINEAR,[Le]:r.LINEAR,[la]:r.LINEAR_MIPMAP_NEAREST,[In]:r.LINEAR_MIPMAP_LINEAR},Gt={[id]:r.NEVER,[ad]:r.ALWAYS,[nd]:r.LESS,[Ya]:r.LEQUAL,[sd]:r.EQUAL,[Za]:r.GEQUAL,[rd]:r.GREATER,[od]:r.NOTEQUAL};function Wt(I,v){if(v.type===mi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Le||v.magFilter===la||v.magFilter===Dr||v.magFilter===In||v.minFilter===Le||v.minFilter===la||v.minFilter===Dr||v.minFilter===In)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(I,r.TEXTURE_WRAP_S,rt[v.wrapS]),r.texParameteri(I,r.TEXTURE_WRAP_T,rt[v.wrapT]),(I===r.TEXTURE_3D||I===r.TEXTURE_2D_ARRAY)&&r.texParameteri(I,r.TEXTURE_WRAP_R,rt[v.wrapR]),r.texParameteri(I,r.TEXTURE_MAG_FILTER,at[v.magFilter]),r.texParameteri(I,r.TEXTURE_MIN_FILTER,at[v.minFilter]),v.compareFunction&&(r.texParameteri(I,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(I,r.TEXTURE_COMPARE_FUNC,Gt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ae||v.minFilter!==Dr&&v.minFilter!==In||v.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");r.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function jt(I,v){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",A));let q=v.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let st=V(v);if(st!==I.__cacheKey){J[st]===void 0&&(J[st]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,H=!0),J[st].usedTimes++;let lt=J[I.__cacheKey];lt!==void 0&&(J[I.__cacheKey].usedTimes--,lt.usedTimes===0&&R(v)),I.__cacheKey=st,I.__webglTexture=J[st].texture}return H}function K(I,v,H){return Math.floor(Math.floor(I/H)/v)}function et(I,v,H,q){let st=I.updateRanges;if(st.length===0)e.texSubImage2D(r.TEXTURE_2D,0,0,0,v.width,v.height,H,q,v.data);else{st.sort((At,ft)=>At.start-ft.start);let lt=0;for(let At=1;At<st.length;At++){let ft=st[lt],ht=st[At],Rt=ft.start+ft.count,Pt=K(ht.start,v.width,4),Ft=K(ft.start,v.width,4);ht.start<=Rt+1&&Pt===Ft&&K(ht.start+ht.count-1,v.width,4)===Pt?ft.count=Math.max(ft.count,ht.start+ht.count-ft.start):(++lt,st[lt]=ht)}st.length=lt+1;let j=e.getParameter(r.UNPACK_ROW_LENGTH),tt=e.getParameter(r.UNPACK_SKIP_PIXELS),ct=e.getParameter(r.UNPACK_SKIP_ROWS);e.pixelStorei(r.UNPACK_ROW_LENGTH,v.width);for(let At=0,ft=st.length;At<ft;At++){let ht=st[At],Rt=Math.floor(ht.start/4),Pt=Math.ceil(ht.count/4),Ft=Rt%v.width,O=Math.floor(Rt/v.width),ut=Pt,Q=1;e.pixelStorei(r.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(r.UNPACK_SKIP_ROWS,O),e.texSubImage2D(r.TEXTURE_2D,0,Ft,O,ut,Q,H,q,v.data)}I.clearUpdateRanges(),e.pixelStorei(r.UNPACK_ROW_LENGTH,j),e.pixelStorei(r.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(r.UNPACK_SKIP_ROWS,ct)}}function Mt(I,v,H){let q=r.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),v.isData3DTexture&&(q=r.TEXTURE_3D);let J=jt(I,v),st=v.source;e.bindTexture(q,I.__webglTexture,r.TEXTURE0+H);let lt=i.get(st);if(st.version!==lt.__version||J===!0){if(e.activeTexture(r.TEXTURE0+H),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Q=$t.getPrimaries($t.workingColorSpace),dt=v.colorSpace===cn?null:$t.getPrimaries(v.colorSpace),xt=v.colorSpace===cn||Q===dt?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=m(v.image,!1,n.maxTextureSize);tt=Be(v,tt);let ct=s.convert(v.format,v.colorSpace),At=s.convert(v.type),ft=y(v.internalFormat,ct,At,v.normalized,v.colorSpace,v.isVideoTexture);Wt(q,v);let ht,Rt=v.mipmaps,Pt=v.isVideoTexture!==!0,Ft=lt.__version===void 0||J===!0,O=st.dataReady,ut=b(v,tt);if(v.isDepthTexture)ft=w(v.format===Pn,v.type),Ft&&(Pt?e.texStorage2D(r.TEXTURE_2D,1,ft,tt.width,tt.height):e.texImage2D(r.TEXTURE_2D,0,ft,tt.width,tt.height,0,ct,At,null));else if(v.isDataTexture)if(Rt.length>0){Pt&&Ft&&e.texStorage2D(r.TEXTURE_2D,ut,ft,Rt[0].width,Rt[0].height);for(let Q=0,dt=Rt.length;Q<dt;Q++)ht=Rt[Q],Pt?O&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,At,ht.data):e.texImage2D(r.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ct,At,ht.data);v.generateMipmaps=!1}else Pt?(Ft&&e.texStorage2D(r.TEXTURE_2D,ut,ft,tt.width,tt.height),O&&et(v,tt,ct,At)):e.texImage2D(r.TEXTURE_2D,0,ft,tt.width,tt.height,0,ct,At,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Pt&&Ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,ft,Rt[0].width,Rt[0].height,tt.depth);for(let Q=0,dt=Rt.length;Q<dt;Q++)if(ht=Rt[Q],v.format!==Xe)if(ct!==null)if(Pt){if(O)if(v.layerUpdates.size>0){let xt=Xc(ht.width,ht.height,v.format,v.type);for(let it of v.layerUpdates){let Ct=ht.data.subarray(it*xt/ht.data.BYTES_PER_ELEMENT,(it+1)*xt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,it,ht.width,ht.height,1,ct,Ct)}}else e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,tt.depth,ct,ht.data)}else e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,Q,ft,ht.width,ht.height,tt.depth,0,ht.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pt?O&&e.texSubImage3D(r.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,tt.depth,ct,At,ht.data):e.texImage3D(r.TEXTURE_2D_ARRAY,Q,ft,ht.width,ht.height,tt.depth,0,ct,At,ht.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Pt&&Ft&&e.texStorage2D(r.TEXTURE_2D,ut,ft,Rt[0].width,Rt[0].height);for(let Q=0,dt=Rt.length;Q<dt;Q++)ht=Rt[Q],v.format!==Xe?ct!==null?Pt?O&&e.compressedTexSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,ht.data):e.compressedTexImage2D(r.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ht.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pt?O&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,At,ht.data):e.texImage2D(r.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ct,At,ht.data)}else if(v.isDataArrayTexture)if(Pt){if(Ft&&e.texStorage3D(r.TEXTURE_2D_ARRAY,ut,ft,tt.width,tt.height,tt.depth),O)if(v.layerUpdates.size>0){let Q=Xc(tt.width,tt.height,v.format,v.type);for(let dt of v.layerUpdates){let xt=tt.data.subarray(dt*Q/tt.data.BYTES_PER_ELEMENT,(dt+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,dt,tt.width,tt.height,1,ct,At,xt)}v.clearLayerUpdates()}else e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ct,At,tt.data)}else e.texImage3D(r.TEXTURE_2D_ARRAY,0,ft,tt.width,tt.height,tt.depth,0,ct,At,tt.data);else if(v.isData3DTexture)Pt?(Ft&&e.texStorage3D(r.TEXTURE_3D,ut,ft,tt.width,tt.height,tt.depth),O&&e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ct,At,tt.data)):e.texImage3D(r.TEXTURE_3D,0,ft,tt.width,tt.height,tt.depth,0,ct,At,tt.data);else if(v.isFramebufferTexture){if(Ft)if(Pt)e.texStorage2D(r.TEXTURE_2D,ut,ft,tt.width,tt.height);else{let Q=tt.width,dt=tt.height;for(let xt=0;xt<ut;xt++)e.texImage2D(r.TEXTURE_2D,xt,ft,Q,dt,0,ct,At,null),Q>>=1,dt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in r){let Q=r.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),d.add(v),Q.onpaint=dt=>{let xt=dt.changedElements;for(let it of d)xt.includes(it.image)&&(it.needsUpdate=!0)},Q.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,tt);else{let xt=r.RGBA,it=r.RGBA,Ct=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,xt,it,Ct,tt)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(Pt&&Ft){let Q=le(Rt[0]);e.texStorage2D(r.TEXTURE_2D,ut,ft,Q.width,Q.height)}for(let Q=0,dt=Rt.length;Q<dt;Q++)ht=Rt[Q],Pt?O&&e.texSubImage2D(r.TEXTURE_2D,Q,0,0,ct,At,ht):e.texImage2D(r.TEXTURE_2D,Q,ft,ct,At,ht);v.generateMipmaps=!1}else if(Pt){if(Ft){let Q=le(tt);e.texStorage2D(r.TEXTURE_2D,ut,ft,Q.width,Q.height)}O&&e.texSubImage2D(r.TEXTURE_2D,0,0,0,ct,At,tt)}else e.texImage2D(r.TEXTURE_2D,0,ft,ct,At,tt);p(v)&&M(q),lt.__version=st.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Nt(I,v,H){if(v.image.length!==6)return;let q=jt(I,v),J=v.source;e.bindTexture(r.TEXTURE_CUBE_MAP,I.__webglTexture,r.TEXTURE0+H);let st=i.get(J);if(J.version!==st.__version||q===!0){e.activeTexture(r.TEXTURE0+H);let lt=$t.getPrimaries($t.workingColorSpace),j=v.colorSpace===cn?null:$t.getPrimaries(v.colorSpace),tt=v.colorSpace===cn||lt===j?r.NONE:r.BROWSER_DEFAULT_WEBGL;e.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(r.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ct=v.isCompressedTexture||v.image[0].isCompressedTexture,At=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let it=0;it<6;it++)!ct&&!At?ft[it]=m(v.image[it],!0,n.maxCubemapSize):ft[it]=At?v.image[it].image:v.image[it],ft[it]=Be(v,ft[it]);let ht=ft[0],Rt=s.convert(v.format,v.colorSpace),Pt=s.convert(v.type),Ft=y(v.internalFormat,Rt,Pt,v.normalized,v.colorSpace),O=v.isVideoTexture!==!0,ut=st.__version===void 0||q===!0,Q=J.dataReady,dt=b(v,ht);Wt(r.TEXTURE_CUBE_MAP,v);let xt;if(ct){O&&ut&&e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Ft,ht.width,ht.height);for(let it=0;it<6;it++){xt=ft[it].mipmaps;for(let Ct=0;Ct<xt.length;Ct++){let Tt=xt[Ct];v.format!==Xe?Rt!==null?O?Q&&e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Tt.width,Tt.height,Rt,Tt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Ft,Tt.width,Tt.height,0,Tt.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,Tt.width,Tt.height,Rt,Pt,Tt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Ft,Tt.width,Tt.height,0,Rt,Pt,Tt.data)}}}else{if(xt=v.mipmaps,O&&ut){xt.length>0&&dt++;let it=le(ft[0]);e.texStorage2D(r.TEXTURE_CUBE_MAP,dt,Ft,it.width,it.height)}for(let it=0;it<6;it++)if(At){O?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ft[it].width,ft[it].height,Rt,Pt,ft[it].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ft,ft[it].width,ft[it].height,0,Rt,Pt,ft[it].data);for(let Ct=0;Ct<xt.length;Ct++){let pe=xt[Ct].image[it].image;O?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,pe.width,pe.height,Rt,Pt,pe.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Ft,pe.width,pe.height,0,Rt,Pt,pe.data)}}else{O?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Rt,Pt,ft[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Ft,Rt,Pt,ft[it]);for(let Ct=0;Ct<xt.length;Ct++){let Tt=xt[Ct];O?Q&&e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,Rt,Pt,Tt.image[it]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Ft,Rt,Pt,Tt.image[it])}}}p(v)&&M(r.TEXTURE_CUBE_MAP),st.__version=J.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function yt(I,v,H,q,J,st){let lt=s.convert(H.format,H.colorSpace),j=s.convert(H.type),tt=y(H.internalFormat,lt,j,H.normalized,H.colorSpace),ct=i.get(v),At=i.get(H);if(At.__renderTarget=v,!ct.__hasExternalTextures){let ft=Math.max(1,v.width>>st),ht=Math.max(1,v.height>>st);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?e.texImage3D(J,st,tt,ft,ht,v.depth,0,lt,j,null):e.texImage2D(J,st,tt,ft,ht,0,lt,j,null)}e.bindFramebuffer(r.FRAMEBUFFER,I),we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,J,At.__webglTexture,0,ve(v)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,J,At.__webglTexture,st),e.bindFramebuffer(r.FRAMEBUFFER,null)}function Xt(I,v,H){if(r.bindRenderbuffer(r.RENDERBUFFER,I),v.depthBuffer){let q=v.depthTexture,J=q&&q.isDepthTexture?q.type:null,st=w(v.stencilBuffer,J),lt=v.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;we(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ve(v),st,v.width,v.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ve(v),st,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,st,v.width,v.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,lt,r.RENDERBUFFER,I)}else{let q=v.textures;for(let J=0;J<q.length;J++){let st=q[J],lt=s.convert(st.format,st.colorSpace),j=s.convert(st.type),tt=y(st.internalFormat,lt,j,st.normalized,st.colorSpace);we(v)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ve(v),tt,v.width,v.height):H?r.renderbufferStorageMultisample(r.RENDERBUFFER,ve(v),tt,v.width,v.height):r.renderbufferStorage(r.RENDERBUFFER,tt,v.width,v.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Pe(I,v,H){let q=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(r.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(v.depthTexture);if(J.__renderTarget=v,(!J.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q){if(J.__webglInit===void 0&&(J.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),e.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,v.depthTexture);let ct=s.convert(v.depthTexture.format),At=s.convert(v.depthTexture.type),ft;v.depthTexture.format===Fi?ft=r.DEPTH_COMPONENT24:v.depthTexture.format===Pn&&(ft=r.DEPTH24_STENCIL8);for(let ht=0;ht<6;ht++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ft,v.width,v.height,0,ct,At,null)}}else Z(v.depthTexture,0);let st=J.__webglTexture,lt=ve(v),j=q?r.TEXTURE_CUBE_MAP_POSITIVE_X+H:r.TEXTURE_2D,tt=v.depthTexture.format===Pn?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(v.depthTexture.format===Fi)we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,j,st,0,lt):r.framebufferTexture2D(r.FRAMEBUFFER,tt,j,st,0);else if(v.depthTexture.format===Pn)we(v)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,tt,j,st,0,lt):r.framebufferTexture2D(r.FRAMEBUFFER,tt,j,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(I){let v=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),q){let J=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),v.__depthDisposeCallback=J}v.__boundDepthTexture=q}if(I.depthTexture&&!v.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)Pe(v.__webglFramebuffer[q],I,q);else{let q=I.texture.mipmaps;q&&q.length>0?Pe(v.__webglFramebuffer[0],I,0):Pe(v.__webglFramebuffer,I,0)}else if(H){v.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[q]),v.__webglDepthbuffer[q]===void 0)v.__webglDepthbuffer[q]=r.createRenderbuffer(),Xt(v.__webglDepthbuffer[q],I,!1);else{let J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,st)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(r.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=r.createRenderbuffer(),Xt(v.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,st=v.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,st),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,st)}}e.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(I,v,H){let q=i.get(I);v!==void 0&&yt(q.__webglFramebuffer,I,I.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),H!==void 0&&qt(I)}function fe(I){let v=I.texture,H=i.get(I),q=i.get(v);I.addEventListener("dispose",_);let J=I.textures,st=I.isWebGLCubeRenderTarget===!0,lt=J.length>1;if(lt||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=v.version,o.memory.textures++),st){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<v.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=r.createFramebuffer()}else H.__webglFramebuffer[j]=r.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)H.__webglFramebuffer[j]=r.createFramebuffer()}else H.__webglFramebuffer=r.createFramebuffer();if(lt)for(let j=0,tt=J.length;j<tt;j++){let ct=i.get(J[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=r.createTexture(),o.memory.textures++)}if(I.samples>0&&we(I)===!1){H.__webglMultisampledFramebuffer=r.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let tt=J[j];H.__webglColorRenderbuffer[j]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ct=s.convert(tt.format,tt.colorSpace),At=s.convert(tt.type),ft=y(tt.internalFormat,ct,At,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),ht=ve(I);r.renderbufferStorageMultisample(r.RENDERBUFFER,ht,ft,I.width,I.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+j,r.RENDERBUFFER,H.__webglColorRenderbuffer[j])}r.bindRenderbuffer(r.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=r.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(st){e.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),Wt(r.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps&&v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)yt(H.__webglFramebuffer[j][tt],I,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else yt(H.__webglFramebuffer[j],I,v,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);p(v)&&M(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let j=0,tt=J.length;j<tt;j++){let ct=J[j],At=i.get(ct),ft=r.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(ft,At.__webglTexture),Wt(ft,ct),yt(H.__webglFramebuffer,I,ct,r.COLOR_ATTACHMENT0+j,ft,0),p(ct)&&M(ft)}e.unbindTexture()}else{let j=r.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Wt(j,v),v.mipmaps&&v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)yt(H.__webglFramebuffer[tt],I,v,r.COLOR_ATTACHMENT0,j,tt);else yt(H.__webglFramebuffer,I,v,r.COLOR_ATTACHMENT0,j,0);p(v)&&M(j),e.unbindTexture()}I.depthBuffer&&qt(I)}function Zt(I){let v=I.textures;for(let H=0,q=v.length;H<q;H++){let J=v[H];if(p(J)){let st=T(I),lt=i.get(J).__webglTexture;e.bindTexture(st,lt),M(st),e.unbindTexture()}}}let _e=[],Ue=[];function ti(I){if(I.samples>0){if(we(I)===!1){let v=I.textures,H=I.width,q=I.height,J=r.COLOR_BUFFER_BIT,st=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,lt=i.get(I),j=v.length>1;if(j)for(let ct=0;ct<v.length;ct++)e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let tt=I.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ct=0;ct<v.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),j){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let At=i.get(v[ct]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,At,0)}r.blitFramebuffer(0,0,H,q,0,0,H,q,J,r.NEAREST),l===!0&&(_e.length=0,Ue.length=0,_e.push(r.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(_e.push(st),Ue.push(st),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,Ue)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,_e))}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<v.length;ct++){e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let At=i.get(v[ct]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,lt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ct,r.TEXTURE_2D,At,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let v=I.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[v])}}}function ve(I){return Math.min(n.maxSamples,I.samples)}function we(I){let v=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function B(I){let v=o.render.frame;h.get(I)!==v&&(h.set(I,v),I.update())}function Be(I,v){let H=I.colorSpace,q=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==cr&&H!==cn&&($t.getTransfer(H)===oe?(q!==Xe||J!==ni)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),v}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=D,this.getTextureUnits=P,this.setTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=$,this.rebindTextures=ee,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=ti,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=we,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function U_(r,t){function e(i,n=cn){let s,o=$t.getTransfer(n);if(i===ni)return r.UNSIGNED_BYTE;if(i===ha)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ua)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Nc)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Uc)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return r.BYTE;if(i===kc)return r.SHORT;if(i===Hs)return r.UNSIGNED_SHORT;if(i===ca)return r.INT;if(i===Ai)return r.UNSIGNED_INT;if(i===mi)return r.FLOAT;if(i===Ri)return r.HALF_FLOAT;if(i===Fc)return r.ALPHA;if(i===zc)return r.RGB;if(i===Xe)return r.RGBA;if(i===Fi)return r.DEPTH_COMPONENT;if(i===Pn)return r.DEPTH_STENCIL;if(i===da)return r.RED;if(i===fa)return r.RED_INTEGER;if(i===Ln)return r.RG;if(i===pa)return r.RG_INTEGER;if(i===ma)return r.RGBA_INTEGER;if(i===kr||i===Nr||i===Ur||i===Fr)if(o===oe)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ur)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fr)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===xa||i===_a||i===ya)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ga)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===va||i===Ma||i===ba||i===Sa||i===wa||i===zr||i===Ta)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===va||i===Ma)return o===oe?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ba)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Sa)return s.COMPRESSED_R11_EAC;if(i===wa)return s.COMPRESSED_SIGNED_R11_EAC;if(i===zr)return s.COMPRESSED_RG11_EAC;if(i===Ta)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ea||i===Aa||i===Ra||i===Ca||i===Ia||i===Pa||i===La||i===Da||i===ka||i===Na||i===Ua||i===Fa||i===za||i===Oa)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ea)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Aa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ra)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ca)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ia)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===La)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Da)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ka)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Na)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ua)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===za)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oa)return o===oe?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ba||i===Ha||i===Va)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ba)return o===oe?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ha)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Va)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ga||i===Wa||i===Or||i===Xa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ga)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Or)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`,hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new je({vertexShader:F_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new Ke(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uh=class extends zi{constructor(t,e){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new hh,p={},M=e.getContextAttributes(),T=null,y=null,w=[],b=[],A=new Ut,_=null,S=null,R=new ei;R.viewport=new ye;let C=new ei;C.viewport=new ye;let k=[R,C],D=new sa,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=w[K];return et===void 0&&(et=new Ds,w[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=w[K];return et===void 0&&(et=new Ds,w[K]=et),et.getGripSpace()},this.getHand=function(K){let et=w[K];return et===void 0&&(et=new Ds,w[K]=et),et.getHandSpace()};function U(K){let et=b.indexOf(K.inputSource);if(et===-1)return;let Mt=w[et];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||o),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Z);for(let K=0;K<w.length;K++){let et=b[K];et!==null&&(b[K]=null,w[K].disconnect(et))}P=null,L=null,m.reset();for(let K in p)delete p[K];if(t.setRenderTarget(T),f=null,u=null,d=null,n=null,y=null,jt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),S!==null){let K=S.camera;K.fov=S.fov,K.zoom=S.zoom,K.updateProjectionMatrix(),S=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Nt=null,yt=null;M.depth&&(yt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?Pn:Fi,Nt=M.stencil?Vs:Ai);let Xt={colorFormat:e.RGBA8,depthFormat:yt,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(Xt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ii(u.textureWidth,u.textureHeight,{format:Xe,type:ni,depthTexture:new Sn(u.textureWidth,u.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ii(f.framebufferWidth,f.framebufferHeight,{format:Xe,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),jt.setContext(n),jt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let et=0;et<K.removed.length;et++){let Mt=K.removed[et],Nt=b.indexOf(Mt);Nt>=0&&(b[Nt]=null,w[Nt].disconnect(Mt))}for(let et=0;et<K.added.length;et++){let Mt=K.added[et],Nt=b.indexOf(Mt);if(Nt===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=b.length){b.push(Mt),Nt=Xt;break}else if(b[Xt]===null){b[Xt]=Mt,Nt=Xt;break}if(Nt===-1)break}let yt=w[Nt];yt&&yt.connect(Mt)}}let F=new N,G=new N;function $(K,et,Mt){F.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(Mt.matrixWorld);let Nt=F.distanceTo(G),yt=et.projectionMatrix.elements,Xt=Mt.projectionMatrix.elements,Pe=yt[14]/(yt[10]-1),qt=yt[14]/(yt[10]+1),ee=(yt[9]+1)/yt[5],fe=(yt[9]-1)/yt[5],Zt=(yt[8]-1)/yt[0],_e=(Xt[8]+1)/Xt[0],Ue=Pe*Zt,ti=Pe*_e,ve=Nt/(-Zt+_e),we=ve*-Zt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(we),K.translateZ(ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),yt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let B=Pe+ve,Be=qt+ve,le=Ue-we,I=ti+(Nt-we),v=ee*qt/Be*B,H=fe*qt/Be*B;K.projectionMatrix.makePerspective(le,I,v,H,B,Be),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function rt(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let et=K.near,Mt=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),D.near=C.near=R.near=et,D.far=C.far=R.far=Mt,(P!==D.near||L!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,L=D.far),D.layers.mask=K.layers.mask|6,R.layers.mask=D.layers.mask&-5,C.layers.mask=D.layers.mask&-3;let Nt=K.parent,yt=D.cameras;rt(D,Nt);for(let Xt=0;Xt<yt.length;Xt++)rt(yt[Xt],Nt);yt.length===2?$(D,R,C):D.projectionMatrix.copy(R.projectionMatrix),S===null&&K.isPerspectiveCamera&&(S={camera:K,fov:K.fov,zoom:K.zoom}),at(K,D,Nt)};function at(K,et,Mt){Mt===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Is*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return p[K]};let Gt=null;function Wt(K,et){if(h=et.getViewerPose(c||o),g=et,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Nt=!1;Mt.length!==D.cameras.length&&(D.cameras.length=0,Nt=!0);for(let qt=0;qt<Mt.length;qt++){let ee=Mt[qt],fe=null;if(f!==null)fe=f.getViewport(ee);else{let _e=d.getViewSubImage(u,ee);fe=_e.viewport,qt===0&&(t.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),t.setRenderTarget(y))}let Zt=k[qt];Zt===void 0&&(Zt=new ei,Zt.layers.enable(qt),Zt.viewport=new ye,k[qt]=Zt),Zt.matrix.fromArray(ee.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(ee.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(fe.x,fe.y,fe.width,fe.height),qt===0&&(D.matrix.copy(Zt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Nt===!0&&D.cameras.push(Zt)}let yt=n.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let qt=d.getDepthInformation(Mt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,n.renderState)}if(yt&&yt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let qt=0;qt<Mt.length;qt++){let ee=Mt[qt].camera;if(ee){let fe=p[ee];fe||(fe=new yr,p[ee]=fe);let Zt=d.getCameraImage(ee);fe.sourceTexture=Zt}}}}for(let Mt=0;Mt<w.length;Mt++){let Nt=b[Mt],yt=w[Mt];Nt!==null&&yt!==void 0&&yt.update(Nt,et,c||o)}Gt&&Gt(K,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let jt=new zd;jt.setAnimationLoop(Wt),this.setAnimationLoop=function(K){Gt=K},this.dispose=function(){}}},O_=new Ot,Wd=new kt;Wd.set(-1,0,0,0,1,0,0,0,1);function B_(r,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Vc(r)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,T,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===De&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===De&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),T=M.envMap,y=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function H_(r,t,e,i){let n={},s={},o=[],a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let b=w.program;i.uniformBlockBinding(y,b)}function c(y,w){let b=n[y.id];b===void 0&&(m(y),b=h(y),n[y.id]=b,y.addEventListener("dispose",M));let A=w.program;i.updateUBOMapping(y,A);let _=t.render.frame;s[y.id]!==_&&(u(y),s[y.id]=_)}function h(y){let w=d();y.__bindingPointIndex=w;let b=r.createBuffer(),A=y.__size,_=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,A,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,w,b),b}function d(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let w=n[y.id],b=y.uniforms,A=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let _=0,S=b.length;_<S;_++){let R=b[_];if(Array.isArray(R))for(let C=0,k=R.length;C<k;C++)f(R[C],_,C,A);else f(R,_,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(y,w,b,A){if(x(y,w,b,A)===!0){let _=y.__offset,S=y.value;if(Array.isArray(S)){let R=0;for(let C=0;C<S.length;C++){let k=S[C],D=p(k);g(k,y.__data,R),typeof k!="number"&&typeof k!="boolean"&&!k.isMatrix3&&!ArrayBuffer.isView(k)&&(R+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(S,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,y.__data)}}function g(y,w,b){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,b)}function x(y,w,b,A){let _=y.value,S=w+"_"+b;if(A[S]===void 0)return typeof _=="number"||typeof _=="boolean"?A[S]=_:ArrayBuffer.isView(_)?A[S]=_.slice():A[S]=_.clone(),!0;{let R=A[S];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(y){let w=y.uniforms,b=0,A=16;for(let S=0,R=w.length;S<R;S++){let C=Array.isArray(w[S])?w[S]:[w[S]];for(let k=0,D=C.length;k<D;k++){let P=C[k],L=Array.isArray(P.value)?P.value:[P.value];for(let U=0,V=L.length;U<V;U++){let Z=L[U],F=p(Z),G=b%A,$=G%F.boundary,rt=G+$;b+=$,rt!==0&&A-rt<F.storage&&(b+=A-rt),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=F.storage}}}let _=b%A;return _>0&&(b+=A-_),y.__size=b,y.__cache={},this}function p(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",y),w}function M(y){let w=y.target;w.removeEventListener("dispose",M);let b=o.indexOf(w.__bindingPointIndex);o.splice(b,1),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function T(){for(let y in n)r.deleteBuffer(n[y]);o=[],n={},s={}}return{bind:l,update:c,dispose:T}}var V_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function G_(){return Wi===null&&(Wi=new an(V_,16,16,Ln,Ri),Wi.name="DFG_LUT",Wi.minFilter=Le,Wi.magFilter=Le,Wi.wrapS=Ui,Wi.wrapT=Ui,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var tl=class{constructor(t={}){let{canvas:e=cd(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ni}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let x=f,m=new Set([ma,pa,fa]),p=new Set([ni,Ai,Hs,Vs,ha,ua]),M=new Uint32Array(4),T=new Int32Array(4),y=new N,w=null,b=null,A=[],_=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,k=null,D=null,P=null,L=null;this._outputColorSpace=We;let U=0,V=0,Z=null,F=-1,G=null,$=new ye,rt=new ye,at=null,Gt=new bt(0),Wt=0,jt=e.width,K=e.height,et=1,Mt=null,Nt=null,yt=new ye(0,0,jt,K),Xt=new ye(0,0,jt,K),Pe=!1,qt=new Ns,ee=!1,fe=!1,Zt=new Ot,_e=new N,Ue=new ye,ti={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function we(){return Z===null?et:1}let B=i;function Be(E,z){return e.getContext(E,z)}let le,I,v,H,q,J,st,lt,j,tt,ct,At,ft,ht,Rt,Pt,Ft,O,ut,Q,dt,xt,it;try{let E={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",se,!1),e.addEventListener("webglcontextcreationerror",vi,!1),B===null){let z="webgl2";if(B=Be(z,E),B===null)throw Be(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ct()}catch(E){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",vi,!1),Dt("WebGLRenderer: "+E.message),E}function Ct(){le=new Jg(B),le.init(),dt=new U_(B,le),I=new Bg(B,le,t,dt),v=new k_(B,le),I.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),D=B.createFramebuffer(),P=B.createFramebuffer(),L=B.createFramebuffer(),H=new Qg(B),q=new v_,J=new N_(B,le,v,q,I,dt,H),st=new $g(R),lt=new em(B),xt=new zg(B,lt),j=new Kg(B,lt,H,xt),tt=new ex(B,j,lt,xt,H),O=new tx(B,I,J),Rt=new Hg(q),ct=new y_(R,st,le,I,xt,Rt),At=new B_(R,q),ft=new b_,ht=new R_(le),Ft=new Fg(R,st,v,tt,g,l),Pt=new D_(R,tt,I),it=new H_(B,H,I,v),ut=new Og(B,le,H),Q=new jg(B,le,H),H.programs=ct.programs,R.capabilities=I,R.extensions=le,R.properties=q,R.renderLists=ft,R.shadowMap=Pt,R.state=v,R.info=H}x!==ni&&(S=new nx(x,e.width,e.height,a,n,s));let Tt=new uh(R,B);this.xr=Tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(jt,K,!1))},this.getSize=function(E){return E.set(jt,K)},this.setSize=function(E,z,Y=!0){if(Tt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}jt=E,K=z,e.width=Math.floor(E*et),e.height=Math.floor(z*et),Y===!0&&(e.style.width=E+"px",e.style.height=z+"px"),S!==null&&S.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(jt*et,K*et).floor()},this.setDrawingBufferSize=function(E,z,Y){jt=E,K=z,et=Y,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===ni){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(yt)},this.setViewport=function(E,z,Y,W){E.isVector4?yt.set(E.x,E.y,E.z,E.w):yt.set(E,z,Y,W),v.viewport($.copy(yt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,z,Y,W){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,z,Y,W),v.scissor(rt.copy(Xt).multiplyScalar(et).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(E){v.setScissorTest(Pe=E)},this.setOpaqueSort=function(E){Mt=E},this.setTransparentSort=function(E){Nt=E},this.getClearColor=function(E){return E.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let W=0;if(E){let X=!1;if(Z!==null){let gt=Z.texture.format;X=m.has(gt)}if(X){let gt=Z.texture.type,vt=p.has(gt),mt=Ft.getClearColor(),St=Ft.getClearAlpha(),Et=mt.r,Bt=mt.g,Yt=mt.b;vt?(M[0]=Et,M[1]=Bt,M[2]=Yt,M[3]=St,B.clearBufferuiv(B.COLOR,0,M)):(T[0]=Et,T[1]=Bt,T[2]=Yt,T[3]=St,B.clearBufferiv(B.COLOR,0,T))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),k=E},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",se,!1),e.removeEventListener("webglcontextcreationerror",vi,!1),Ft.dispose(),ft.dispose(),ht.dispose(),q.dispose(),st.dispose(),tt.dispose(),xt.dispose(),it.dispose(),ct.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",qh),Tt.removeEventListener("sessionend",Yh),zn.stop()};function pe(E){E.preventDefault(),Bc("WebGLRenderer: Context Lost."),C=!0}function se(){Bc("WebGLRenderer: Context Restored."),C=!1;let E=H.autoReset,z=Pt.enabled,Y=Pt.autoUpdate,W=Pt.needsUpdate,X=Pt.type;Ct(),H.autoReset=E,Pt.enabled=z,Pt.autoUpdate=Y,Pt.needsUpdate=W,Pt.type=X}function vi(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Di(E){let z=E.target;z.removeEventListener("dispose",Di),Jf(z)}function Jf(E){Kf(E),q.remove(E)}function Kf(E){let z=q.get(E).programs;z!==void 0&&(z.forEach(function(Y){ct.releaseProgram(Y)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,W,X,gt){z===null&&(z=ti);let vt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=tp(E,z,Y,W,X);v.setMaterial(W,vt);let St=Y.index,Et=1;if(W.wireframe===!0){if(St=j.getWireframeAttribute(Y),St===void 0)return;Et=2}let Bt=Y.drawRange,Yt=Y.attributes.position,wt=Bt.start*Et,re=(Bt.start+Bt.count)*Et;gt!==null&&(wt=Math.max(wt,gt.start*Et),re=Math.min(re,(gt.start+gt.count)*Et)),St!==null?(wt=Math.max(wt,0),re=Math.min(re,St.count)):Yt!=null&&(wt=Math.max(wt,0),re=Math.min(re,Yt.count));let Te=re-wt;if(Te<0||Te===1/0)return;xt.setup(X,W,mt,Y,St);let ge,he=ut;if(St!==null&&(ge=lt.get(St),he=Q,he.setIndex(ge)),X.isMesh)W.wireframe===!0?(v.setLineWidth(W.wireframeLinewidth*we()),he.setMode(B.LINES)):he.setMode(B.TRIANGLES);else if(X.isLine){let He=W.linewidth;He===void 0&&(He=1),v.setLineWidth(He*we()),X.isLineSegments?he.setMode(B.LINES):X.isLineLoop?he.setMode(B.LINE_LOOP):he.setMode(B.LINE_STRIP)}else X.isPoints?he.setMode(B.POINTS):X.isSprite&&he.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))he.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let He=X._multiDrawStarts,_t=X._multiDrawCounts,Ze=X._multiDrawCount,Qt=St?lt.get(St).bytesPerElement:1,di=q.get(W).currentProgram.getUniforms();for(let ki=0;ki<Ze;ki++)di.setValue(B,"_gl_DrawID",ki),he.render(He[ki]/Qt,_t[ki])}else if(X.isInstancedMesh)he.renderInstances(wt,Te,X.count);else if(Y.isInstancedBufferGeometry){let He=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,_t=Math.min(Y.instanceCount,He);he.renderInstances(wt,Te,_t)}else he.render(wt,Te)};function Xh(E,z,Y,W){k!==null&&E.isNodeMaterial&&k.setObject(W,E),ee===!0&&Rt.setState(E,Y,!1),E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,so(E,z,W),E.side=Vi,E.needsUpdate=!0,so(E,z,W),E.side=Me):so(E,z,W)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),k!==null&&k.renderStart(E,z,Y),b=ht.get(Y),b.init(z),_.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),fe=this.localClippingEnabled,ee=Rt.init(this.clippingPlanes,fe),ee===!0&&Rt.setGlobalState(this.clippingPlanes,z),k!==null&&Pt.render(b.state.shadowsArray,Y,z);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let vt=0;vt<gt.length;vt++){let mt=gt[vt];Xh(mt,Y,z,X),W.add(mt)}else Xh(gt,Y,z,X),W.add(gt)}),b=_.pop(),k!==null&&k.renderEnd(),W},this.compileAsync=function(E,z,Y=null){let W=this.compile(E,z,Y);return new Promise(X=>{function gt(){if(W.forEach(function(vt){let St=q.get(vt).currentProgram;(St===void 0||St.isReady())&&W.delete(vt)}),W.size===0){X(E);return}setTimeout(gt,10)}le.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Bl=null;function jf(E){Bl&&Bl(E)}function qh(){zn.stop()}function Yh(){zn.start()}let zn=new zd;zn.setAnimationLoop(jf),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(E){Bl=E,Tt.setAnimationLoop(E),E===null?zn.stop():zn.start()},Tt.addEventListener("sessionstart",qh),Tt.addEventListener("sessionend",Yh),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;k!==null&&k.renderStart(E,z);let Y=Tt.enabled===!0&&Tt.isPresenting===!0,W=S!==null&&(Z===null||Y)&&S.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(S===null||S.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(z),z=Tt.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,Z),b=ht.get(E,_.length),b.init(z),b.state.textureUnits=J.getTextureUnits(),_.push(b),Zt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),qt.setFromProjectionMatrix(Zt,Ti,z.reversedDepth),fe=this.localClippingEnabled,ee=Rt.init(this.clippingPlanes,fe),w=ft.get(E,A.length),w.init(),A.push(w),Tt.enabled===!0&&Tt.isPresenting===!0){let vt=R.xr.getDepthSensingMesh();vt!==null&&Hl(vt,z,-1/0,R.sortObjects)}Hl(E,z,0,R.sortObjects),w.finish(),k!==null&&k.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Mt,Nt),ve=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,ve&&Ft.addToRenderList(w,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&Rt.beginShadows();let X=b.state.shadowsArray;if(Pt.render(X,E,z),ee===!0&&Rt.endShadows(),(W&&S.hasRenderPass())===!1){let vt=w.opaque,mt=w.transmissive;if(b.setupLights(),z.isArrayCamera){let St=z.cameras;if(mt.length>0)for(let Et=0,Bt=St.length;Et<Bt;Et++){let Yt=St[Et];$h(vt,mt,E,Yt)}ve&&Ft.render(E);for(let Et=0,Bt=St.length;Et<Bt;Et++){let Yt=St[Et];Zh(w,E,Yt,Yt.viewport)}}else mt.length>0&&$h(vt,mt,E,z),ve&&Ft.render(E),Zh(w,E,z)}Z!==null&&V===0&&(J.updateMultisampleRenderTarget(Z),J.updateRenderTargetMipmap(Z)),W&&S.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),xt.resetDefaultState(),F=-1,G=null,_.pop(),_.length>0?(b=_[_.length-1],J.setTextureUnits(b.state.textureUnits),ee===!0&&Rt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,k!==null&&k.renderEnd()};function Hl(E,z,Y,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLightProbeGrid)b.pushLightProbeGrid(E);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(qt)){W&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Zt);let vt=tt.update(E),mt=E.material;mt.visible&&w.push(E,vt,mt,Y,Ue.z,null,z)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(qt))){let vt=tt.update(E),mt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),Ue.copy(vt.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(Zt)),Array.isArray(mt)){let St=vt.groups;for(let Et=0,Bt=St.length;Et<Bt;Et++){let Yt=St[Et],wt=mt[Yt.materialIndex];wt&&wt.visible&&w.push(E,vt,wt,Y,Ue.z,Yt,z)}}else mt.visible&&w.push(E,vt,mt,Y,Ue.z,null,z)}}let gt=E.children;for(let vt=0,mt=gt.length;vt<mt;vt++)Hl(gt[vt],z,Y,W)}function Zh(E,z,Y,W){let{opaque:X,transmissive:gt,transparent:vt}=E;b.setupLightsView(Y),ee===!0&&Rt.setGlobalState(R.clippingPlanes,Y),W&&v.viewport($.copy(W)),X.length>0&&no(X,z,Y),gt.length>0&&no(gt,z,Y),vt.length>0&&no(vt,z,Y),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function $h(E,z,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let wt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new ii(1,1,{generateMipmaps:!0,type:wt?Ri:ni,minFilter:In,samples:Math.max(4,I.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let gt=b.state.transmissionRenderTarget[W.id],vt=W.viewport||$;gt.setSize(vt.z*R.transmissionResolutionScale,vt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),St=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Gt),Wt=R.getClearAlpha(),Wt<1&&R.setClearColor(16777215,.5),R.clear(),ve&&Ft.render(Y);let Bt=R.toneMapping;R.toneMapping=Ei;let Yt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),ee===!0&&Rt.setGlobalState(R.clippingPlanes,W),no(E,Y,W),J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt),le.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let re=0,Te=z.length;re<Te;re++){let ge=z[re],{object:he,geometry:He,material:_t,group:Ze}=ge;if(_t.side===Me&&he.layers.test(W.layers)){let Qt=_t.side;_t.side=De,_t.needsUpdate=!0,Jh(he,Y,W,He,_t,Ze),_t.side=Qt,_t.needsUpdate=!0,wt=!0}}wt===!0&&(J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt))}R.setRenderTarget(mt,St,Et),R.setClearColor(Gt,Wt),Yt!==void 0&&(W.viewport=Yt),R.toneMapping=Bt}function no(E,z,Y){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,gt=E.length;X<gt;X++){let vt=E[X],{object:mt,geometry:St,group:Et}=vt,Bt=vt.material;Bt.allowOverride===!0&&W!==null&&(Bt=W),mt.layers.test(Y.layers)&&Jh(mt,z,Y,St,Bt,Et)}}function Jh(E,z,Y,W,X,gt){k!==null&&X.isNodeMaterial&&k.setObject(E,X),E.onBeforeRender(R,z,Y,W,X,gt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,z,Y,W,E,gt),X.transparent===!0&&X.side===Me&&X.forceSinglePass===!1?(X.side=De,X.needsUpdate=!0,R.renderBufferDirect(Y,z,W,X,E,gt),X.side=Vi,X.needsUpdate=!0,R.renderBufferDirect(Y,z,W,X,E,gt),X.side=Me):R.renderBufferDirect(Y,z,W,X,E,gt),E.onAfterRender(R,z,Y,W,X,gt)}function so(E,z,Y){z.isScene!==!0&&(z=ti);let W=q.get(E),X=b.state.lights,gt=b.state.shadowsArray,vt=X.state.version,mt=ct.getParameters(E,X.state,gt,z,Y,b.state.lightProbeGridArray),St=ct.getProgramCacheKey(mt),Et=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Bt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=st.get(E.envMap||W.environment,Bt),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Et===void 0&&(E.addEventListener("dispose",Di),Et=new Map,W.programs=Et);let Yt=Et.get(St);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===vt)return jh(E,mt),Yt}else mt.uniforms=ct.getUniforms(E),k!==null&&E.isNodeMaterial&&k.build(E,Y,mt),E.onBeforeCompile(mt,R),Yt=ct.acquireProgram(mt,St),Et.set(St,Yt),W.uniforms=mt.uniforms;let wt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(wt.clippingPlanes=Rt.uniform),jh(E,mt),W.needsLights=ip(E),W.lightsStateVersion=vt,W.needsLights&&(wt.ambientLightColor.value=X.state.ambient,wt.lightProbe.value=X.state.probe,wt.sunLights.value=X.state.sun,wt.sunLightShadows.value=X.state.sunShadow,wt.directionalLights.value=X.state.directional,wt.directionalLightShadows.value=X.state.directionalShadow,wt.spotLights.value=X.state.spot,wt.spotLightShadows.value=X.state.spotShadow,wt.rectAreaLights.value=X.state.rectArea,wt.ltc_1.value=X.state.rectAreaLTC1,wt.ltc_2.value=X.state.rectAreaLTC2,wt.pointLights.value=X.state.point,wt.pointLightShadows.value=X.state.pointShadow,wt.hemisphereLights.value=X.state.hemi,wt.sunShadowMatrix.value=X.state.sunShadowMatrix,wt.sunShadowCascade.value=X.state.sunShadowCascade,wt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,wt.spotLightMatrix.value=X.state.spotLightMatrix,wt.spotLightMap.value=X.state.spotLightMap,wt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=b.state.lightProbeGridArray.length>0,W.currentProgram=Yt,W.uniformsList=null,Yt}function Kh(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function jh(E,z){let Y=q.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Qf(E,z){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let Y=0,W=E.length;Y<W;Y++){let X=E[Y];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function tp(E,z,Y,W,X){z.isScene!==!0&&(z=ti),J.resetTextureUnits();let gt=z.fog,vt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,mt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:$t.workingColorSpace,St=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Et=st.get(W.envMap||vt,St),Bt=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),wt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,Te=!!Y.morphAttributes.color,ge=Ei;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ge=R.toneMapping);let he=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,He=he!==void 0?he.length:0,_t=q.get(W),Ze=b.state.lights;if(ee===!0&&(fe===!0||E!==G)){let me=E===G&&W.id===F;Rt.setState(W,E,me)}let Qt=!1;W.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==Ze.state.version||_t.outputColorSpace!==mt||X.isBatchedMesh&&_t.batching===!1||!X.isBatchedMesh&&_t.batching===!0||X.isBatchedMesh&&_t.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&_t.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&_t.instancing===!1||!X.isInstancedMesh&&_t.instancing===!0||X.isSkinnedMesh&&_t.skinning===!1||!X.isSkinnedMesh&&_t.skinning===!0||X.isInstancedMesh&&_t.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&_t.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&_t.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&_t.instancingMorph===!1&&X.morphTexture!==null||_t.envMap!==Et||W.fog===!0&&_t.fog!==gt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Rt.numPlanes||_t.numIntersection!==Rt.numIntersection)||_t.vertexAlphas!==Bt||_t.vertexTangents!==Yt||_t.morphTargets!==wt||_t.morphNormals!==re||_t.morphColors!==Te||_t.toneMapping!==ge||_t.morphTargetsCount!==He||!!_t.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,_t.__version=W.version);let di=_t.currentProgram;Qt===!0&&(di=so(W,z,X),k&&W.isNodeMaterial&&k.onUpdateProgram(W,di,_t));let ki=!1,dn=!1,cs=!1,ce=di.getUniforms(),be=_t.uniforms;if(v.useProgram(di.program)&&(ki=!0,dn=!0,cs=!0),W.id!==F&&(F=W.id,dn=!0),_t.needsLights){let me=Qf(b.state.lightProbeGridArray,X);_t.lightProbeGrid!==me&&(_t.lightProbeGrid=me,dn=!0)}if(ki||G!==E){v.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ce.setValue(B,"projectionMatrix",E.projectionMatrix),ce.setValue(B,"viewMatrix",E.matrixWorldInverse);let pn=ce.map.cameraPosition;pn!==void 0&&pn.setValue(B,_e.setFromMatrixPosition(E.matrixWorld)),I.logarithmicDepthBuffer&&ce.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ce.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,dn=!0,cs=!0)}if(_t.needsLights&&(Ze.state.sunShadowMap.length>0&&ce.setValue(B,"sunShadowMap",Ze.state.sunShadowMap,J),Ze.state.directionalShadowMap.length>0&&ce.setValue(B,"directionalShadowMap",Ze.state.directionalShadowMap,J),Ze.state.spotShadowMap.length>0&&ce.setValue(B,"spotShadowMap",Ze.state.spotShadowMap,J),Ze.state.pointShadowMap.length>0&&ce.setValue(B,"pointShadowMap",Ze.state.pointShadowMap,J)),X.isSkinnedMesh){ce.setOptional(B,X,"bindMatrix"),ce.setOptional(B,X,"bindMatrixInverse");let me=X.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),ce.setValue(B,"boneTexture",me.boneTexture,J))}X.isBatchedMesh&&(ce.setOptional(B,X,"batchingTexture"),ce.setValue(B,"batchingTexture",X._matricesTexture,J),ce.setOptional(B,X,"batchingIdTexture"),ce.setValue(B,"batchingIdTexture",X._indirectTexture,J),ce.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&ce.setValue(B,"batchingColorTexture",X._colorsTexture,J));let fn=Y.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&O.update(X,Y,di),(dn||_t.receiveShadow!==X.receiveShadow)&&(_t.receiveShadow=X.receiveShadow,ce.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(be.envMapIntensity.value=z.environmentIntensity),be.dfgLUT!==void 0&&(be.dfgLUT.value=G_()),dn){if(ce.setValue(B,"toneMappingExposure",R.toneMappingExposure),_t.needsLights&&ep(be,cs),gt&&W.fog===!0&&At.refreshFogUniforms(be,gt),At.refreshMaterialUniforms(be,W,et,K,b.state.transmissionRenderTarget[E.id]),_t.needsLights&&_t.lightProbeGrid){let me=_t.lightProbeGrid;be.probesSH.value=me.texture,be.probesMin.value.copy(me.boundingBox.min),be.probesMax.value.copy(me.boundingBox.max),be.probesResolution.value.copy(me.resolution)}qs.upload(B,Kh(_t),be,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qs.upload(B,Kh(_t),be,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ce.setValue(B,"center",X.center),ce.setValue(B,"modelViewMatrix",X.modelViewMatrix),ce.setValue(B,"normalMatrix",X.normalMatrix),ce.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let me=W.uniformsGroups;for(let pn=0,hs=me.length;pn<hs;pn++){let tu=me[pn];it.update(tu,di),it.bind(tu,di)}}return di}function ep(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,z,Y){let W=q.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(E.texture).__webglTexture=z,q.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=q.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){Z=E,U=z,V=Y;let W=null,X=!1,gt=!1;if(E){let mt=q.get(E);if(mt.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),$.copy(E.viewport),rt.copy(E.scissor),at=E.scissorTest,v.viewport($),v.scissor(rt),v.setScissorTest(at),F=-1;return}else if(mt.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(mt.__hasExternalTextures)J.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Bt=E.depthTexture;if(mt.__boundDepthTexture!==Bt){if(Bt!==null&&q.has(Bt)&&(E.width!==Bt.image.width||E.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Et=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Et[z])?W=Et[z][Y]:W=Et[z],X=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?W=q.get(E).__webglMultisampledFramebuffer:Array.isArray(Et)?W=Et[Y]:W=Et,$.copy(E.viewport),rt.copy(E.scissor),at=E.scissorTest}else $.copy(yt).multiplyScalar(et).floor(),rt.copy(Xt).multiplyScalar(et).floor(),at=Pe;if(Y!==0&&(W=D),v.bindFramebuffer(B.FRAMEBUFFER,W)&&v.drawBuffers(E,W),v.viewport($),v.scissor(rt),v.setScissorTest(at),X){let mt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,Y)}else if(gt){let mt=z;for(let St=0;St<E.textures.length;St++){let Et=q.get(E.textures[St]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+St,Et.__webglTexture,Y,mt)}}else if(E!==null&&Y!==0){let mt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,Y)}F=-1};function Qh(E){let z=q.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=I.textureFormatReadable(E.format),z.__typeReadable=I.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,W,X,gt,vt,mt=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St){v.bindFramebuffer(B.FRAMEBUFFER,St);try{let Et=E.textures[mt],Bt=Et.format,Yt=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let wt=Qh(Et);if(wt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-X&&B.readPixels(z,Y,W,X,dt.convert(Bt),dt.convert(Yt),gt)}finally{let Et=Z!==null?q.get(Z).__webglFramebuffer:null;v.bindFramebuffer(B.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,W,X,gt,vt,mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&vt!==void 0&&(St=St[vt]),St)if(z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-X){v.bindFramebuffer(B.FRAMEBUFFER,St);let Et=E.textures[mt],Bt=Et.format,Yt=Et.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let wt=Qh(Et);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(z,Y,W,X,dt.convert(Bt),dt.convert(Yt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Te=Z!==null?q.get(Z).__webglFramebuffer:null;v.bindFramebuffer(B.FRAMEBUFFER,Te);let ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ud(B,ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(re),B.deleteSync(ge),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(E.image.width*W),gt=Math.floor(E.image.height*W),vt=z!==null?z.x:0,mt=z!==null?z.y:0;J.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,vt,mt,X,gt),v.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,W=null,X=0,gt=0){let vt,mt,St,Et,Bt,Yt,wt,re,Te,ge=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Y!==null)vt=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,St=Y.isBox3?Y.max.z-Y.min.z:1,Et=Y.min.x,Bt=Y.min.y,Yt=Y.isBox3?Y.min.z:0;else{let be=Math.pow(2,-X);vt=Math.floor(ge.width*be),mt=Math.floor(ge.height*be),E.isDataArrayTexture?St=ge.depth:E.isData3DTexture?St=Math.floor(ge.depth*be):St=1,Et=0,Bt=0,Yt=0}W!==null?(wt=W.x,re=W.y,Te=W.z):(wt=0,re=0,Te=0);let he=dt.convert(z.format),He=dt.convert(z.type),_t;z.isData3DTexture?(J.setTexture3D(z,0),_t=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(J.setTexture2DArray(z,0),_t=B.TEXTURE_2D_ARRAY):(J.setTexture2D(z,0),_t=B.TEXTURE_2D),v.activeTexture(B.TEXTURE0),v.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),v.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),v.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Ze=v.getParameter(B.UNPACK_ROW_LENGTH),Qt=v.getParameter(B.UNPACK_IMAGE_HEIGHT),di=v.getParameter(B.UNPACK_SKIP_PIXELS),ki=v.getParameter(B.UNPACK_SKIP_ROWS),dn=v.getParameter(B.UNPACK_SKIP_IMAGES);v.pixelStorei(B.UNPACK_ROW_LENGTH,ge.width),v.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge.height),v.pixelStorei(B.UNPACK_SKIP_PIXELS,Et),v.pixelStorei(B.UNPACK_SKIP_ROWS,Bt),v.pixelStorei(B.UNPACK_SKIP_IMAGES,Yt);let cs=E.isDataArrayTexture||E.isData3DTexture,ce=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let be=q.get(E),fn=q.get(z),me=q.get(be.__renderTarget),pn=q.get(fn.__renderTarget);v.bindFramebuffer(B.READ_FRAMEBUFFER,me.__webglFramebuffer),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let hs=0;hs<St;hs++)cs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(E).__webglTexture,X,Yt+hs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(z).__webglTexture,gt,Te+hs)),B.blitFramebuffer(Et,Bt,vt,mt,wt,re,vt,mt,B.DEPTH_BUFFER_BIT,B.NEAREST);v.bindFramebuffer(B.READ_FRAMEBUFFER,null),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||q.has(E)){let be=q.get(E),fn=q.get(z);v.bindFramebuffer(B.READ_FRAMEBUFFER,P),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let me=0;me<St;me++)cs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,be.__webglTexture,X,Yt+me):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,X),ce?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,gt,Te+me):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,gt),X!==0?B.blitFramebuffer(Et,Bt,vt,mt,wt,re,vt,mt,B.COLOR_BUFFER_BIT,B.NEAREST):ce?B.copyTexSubImage3D(_t,gt,wt,re,Te+me,Et,Bt,vt,mt):B.copyTexSubImage2D(_t,gt,wt,re,Et,Bt,vt,mt);v.bindFramebuffer(B.READ_FRAMEBUFFER,null),v.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ce?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(_t,gt,wt,re,Te,vt,mt,St,he,He,ge.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(_t,gt,wt,re,Te,vt,mt,St,he,ge.data):B.texSubImage3D(_t,gt,wt,re,Te,vt,mt,St,he,He,ge):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,wt,re,vt,mt,he,He,ge.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,wt,re,ge.width,ge.height,he,ge.data):B.texSubImage2D(B.TEXTURE_2D,gt,wt,re,vt,mt,he,He,ge);v.pixelStorei(B.UNPACK_ROW_LENGTH,Ze),v.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qt),v.pixelStorei(B.UNPACK_SKIP_PIXELS,di),v.pixelStorei(B.UNPACK_SKIP_ROWS,ki),v.pixelStorei(B.UNPACK_SKIP_IMAGES,dn),gt===0&&z.generateMipmaps&&B.generateMipmap(_t),v.unbindTexture()},this.initRenderTarget=function(E){q.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),v.unbindTexture()},this.resetState=function(){U=0,V=0,Z=null,v.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var W_=2760984,Dn;function Xd(){if(Dn)return Dn;let r=new Uint8Array([105,105,105,255,175,175,175,255,235,235,235,255,255,255,255,255]);return Dn=new an(r,4,1,Xe),Dn.minFilter=Dn.magFilter=Ae,Dn.generateMipmaps=!1,Dn.needsUpdate=!0,Dn}function It(r,t={}){return new zs({color:r,gradientMap:Xd(),...t})}var dh=new Map;function X_(r=.03,t=W_){let e=r+":"+t;if(dh.has(e))return dh.get(e);let i=new Re({color:t,side:De});return i.onBeforeCompile=n=>{n.uniforms.uThick={value:r},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute vec3 oNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += oNormal * uThick;`)},i.customProgramCacheKey=()=>"outline"+e,dh.set(e,i),i}function q_(r){let t=r.attributes.position,e=r.attributes.normal,i=new Map,n=o=>`${Math.round(t.getX(o)*1e3)},${Math.round(t.getY(o)*1e3)},${Math.round(t.getZ(o)*1e3)}`;for(let o=0;o<t.count;o++){let a=n(o),l=i.get(a);l||i.set(a,l=[0,0,0]),l[0]+=e.getX(o),l[1]+=e.getY(o),l[2]+=e.getZ(o)}let s=new Float32Array(t.count*3);for(let o=0;o<t.count;o++){let a=i.get(n(o)),l=Math.hypot(a[0],a[1],a[2])||1;s[o*3]=a[0]/l,s[o*3+1]=a[1]/l,s[o*3+2]=a[2]/l}return r.setAttribute("oNormal",new ue(s,3)),r}function mh(r){return r&&r.isMeshToonMaterial&&!r.map&&!r.vertexColors&&!r.transparent&&(!r.emissive||r.emissive.getHex()===0)&&!r.userData.live}var fh=new Map;function kn(r=Vi){return fh.has(r)||fh.set(r,new zs({color:16777215,vertexColors:!0,gradientMap:Xd(),side:r})),fh.get(r)}function Gr(r){let t=r.map(([o,a])=>[o,ph(a)]),e=Wr(t.map(o=>o[1])),i=e.attributes.position.count,n=new Float32Array(i*3),s=0;for(let[o,a]of t){let l=a.attributes.position.count;for(let c=0;c<l;c++)n[(s+c)*3]=o.color.r,n[(s+c)*3+1]=o.color.g,n[(s+c)*3+2]=o.color.b;s+=l,a.dispose()}return e.setAttribute("color",new ue(n,3)),e}function Wr(r){let t=new ae,e=Object.keys(r[0].attributes).filter(i=>r.every(n=>n.attributes[i]));for(let i of e){let n=r[0].attributes[i].itemSize,s=0;for(let l of r)s+=l.attributes[i].count;let o=new Float32Array(s*n),a=0;for(let l of r)o.set(l.attributes[i].array,a),a+=l.attributes[i].array.length;t.setAttribute(i,new ue(o,n))}return t.computeBoundingSphere(),t}function ph(r){let t=0,e=r.map(({geo:l,matrix:c})=>{let h=l.index?l.toNonIndexed():l.clone();return h.attributes.normal||h.computeVertexNormals(),c&&h.applyMatrix4(c),t+=h.attributes.position.count,h}),i=new Float32Array(t*3),n=new Float32Array(t*3),s=new Float32Array(t*2),o=0;for(let l of e)i.set(l.attributes.position.array,o*3),n.set(l.attributes.normal.array,o*3),l.attributes.uv&&s.set(l.attributes.uv.array,o*2),o+=l.attributes.position.count,l.dispose();let a=new ae;return a.setAttribute("position",new ue(i,3)),a.setAttribute("normal",new ue(n,3)),a.setAttribute("uv",new ue(s,2)),a.computeBoundingSphere(),a}var Qn=class{constructor(){this.byMat=new Map,this.all=[]}add(t,e,i=0,n=0,s=0,o=0,a=0,l=0,c=!0){let h=new Ot().compose(new N(i,n,s),new pi().setFromEuler(new Oi(o,a,l,"YXZ")),new N(1,1,1));return this.addM(t,e,h,c)}addM(t,e,i,n=!0){return this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push({geo:t,matrix:i}),n&&this.all.push({geo:t,matrix:i}),this}build(t,{thickness:e=.022,shadows:i=!0}={}){let n=new Map,s=new Map;for(let[o,a]of this.byMat)if(mh(o)){let l=o.side;n.has(l)||n.set(l,[]),n.get(l).push([o,a])}else s.set(o,a);for(let[o,a]of n){let l=new Kt(Gr(a),kn(o));l.castShadow=i,l.receiveShadow=i,t.add(l)}for(let[o,a]of s){let l=new Kt(ph(a),o);l.castShadow=i,l.receiveShadow=i,t.add(l)}if(this.all.length&&e>0){let o=q_(ph(this.all)),a=new Kt(o,X_(e));a.renderOrder=-1,t.add(a)}return t}};var nl=null;function rl(){return nl||(nl={skin:It(15843738),cheek:It(16752266),hair:It(8014370),hat:It(16763904),hatBand:It(16740193),suit:It(16747069),suitDot:It(16774084),black:It(2760984),white:It(16513780),offwhite:It(15659250),orange:It(16747039),red:It(15289148),gullWing:It(12174284),gullBack:It(10990268),gullTip:It(3422268),beak:It(16761370),beakSpot:It(14832954),rockGrey:It(10725291),rockDark:It(8752017),rockTan:It(13218703),castle:It(14266995),castleDark:It(11831888),flag:It(15289148,{side:Me}),stick:It(15391668),wood:It(13209426),woodDark:It(9067056),rope:It(15258530),pole:It(16184302),umbA:It(16740193,{side:Me}),umbB:It(16774102,{side:Me}),umbC:It(6273264,{side:Me}),umbD:It(16761370,{side:Me}),bark:It(10119740),barkDark:It(8213040),leaf:It(7520332,{side:Me}),leafDark:It(5216821,{side:Me}),coco:It(7031338),fence:It(16183264),fenceDark:It(14208180),chair:It(15289148),chairWhite:It(16513780),shell:It(16767176),shellDark:It(15246990),star:It(16751178),weed:It(6199882),bucket:It(6273264),spade:It(16761370)},nl)}var ie=(r,t=1,e=1,i=1,n=14,s=10)=>new Sr(r,n,s).scale(t,e,i),ne=(r,t,e)=>new wn(r,t,e),Se=(r,t,e,i=12)=>new Wn(r,t,e,i),sl=(r,t,e=12)=>new Xn(r,t,e),ts=(r,t=1,e=1,i=1,n=22,s=16)=>{let o=r*Math.max(t,e,i);return ie(r,t,e,i,Math.max(n,Math.round(o*120+8)),Math.max(s,Math.round(o*90+6)))},Y_=(r,t)=>de(r,t);function Z_(r,t=.018){let e=new zt;return e.userData.part={fn:r,thick:t},e}function de(r,t=.018){let e=new Qn;return r(e,rl()),e.build(new zt,{thickness:t})}var gh=null,xh=new Map;function es(r=.4,t=.28){if(!gh){let i=document.createElement("canvas");i.width=i.height=64;let n=i.getContext("2d"),s=n.createRadialGradient(32,32,2,32,32,31);s.addColorStop(0,"rgba(60,40,20,1)"),s.addColorStop(.55,"rgba(60,40,20,0.6)"),s.addColorStop(1,"rgba(60,40,20,0)"),n.fillStyle=s,n.fillRect(0,0,64,64),gh=new bn(i)}xh.has(r)||xh.set(r,new Ke(r*2,r*2).rotateX(-Math.PI/2));let e=new Kt(xh.get(r),new Re({map:gh,transparent:!0,opacity:t,depthWrite:!1}));return e.renderOrder=1,e}function Zd(){let r=new zt,t=new zt;r.add(t),t.add(de((c,h)=>{c.add(ts(1,.2,.22,.17,30,22),h.suit,0,.42,0),c.add(new Hi(.092,.014,6,24).rotateX(Math.PI/2).scale(1,1,.86),h.suitDot,0,.615,0,0,0,0,!1),c.add(ie(.035),h.suitDot,-.07,.48,.15,0,0,0,!1),c.add(ie(.03),h.suitDot,.08,.38,.155,0,0,0,!1),c.add(ie(.028),h.suitDot,.02,.56,.12,0,0,0,!1)}));let e=new zt;e.position.set(0,.74,0),t.add(e),e.add(de((c,h)=>{c.add(ts(.2,1,.95,1),h.skin,0,0,0),c.add(ie(.05,1.1,.8,.8),h.skin,0,-.02,.19,0,0,0,!1);for(let d of[-1,1])c.add(ie(.032,.9,1.2,.7),h.black,d*.075,.03,.175,0,0,0,!1),c.add(ie(.01),h.white,d*.075+.01,.045,.2,0,0,0,!1),c.add(ie(.04,1,.6,.4),h.cheek,d*.12,-.04,.15,0,0,0,!1),c.add(ie(.045,.6,1,.8),h.skin,d*.2,0,0,0,0,0,!1);c.add(new Hi(.045,.012,6,12,Math.PI).rotateZ(Math.PI),h.black,0,-.07,.17,0,0,0,!1),c.add(ts(.18,1.08,.6,1.05),h.hair,0,.05,-.05,0,0,0,!1);for(let d=0;d<7;d++){let u=Math.PI*(.35+d*.217);c.add(ie(.038,1,1,1,10,8),h.hair,Math.cos(u)*.175,.02-d%2*.025,-Math.sin(u)*.17,0,0,0,!1)}}));let i=de((c,h)=>{c.add(Se(.34,.34,.03,20),h.hat,0,0,0),c.add(ts(.2,1,.75,1,16,8),h.hat,0,.06,0),c.add(Se(.205,.205,.05,20),h.hatBand,0,.04,0,0,0,0,!1)});i.position.set(0,.12,-.01),i.rotation.x=-.12,e.add(i);let n=[],s=[],o=[],a=[];for(let c of[-1,1]){let h=new zt;h.position.set(c*.165,.565,0),t.add(h),h.add(de((g,x)=>{g.add(ie(.058,1,1,1,16,12),x.skin,0,0,0),g.add(Se(.048,.044,.12,14),x.skin,0,-.06,0)},.014));let d=new zt;d.position.set(0,-.12,0),h.add(d),d.add(de((g,x)=>{g.add(ie(.046,1,1,1,14,10),x.skin,0,0,0),g.add(Se(.044,.04,.1,14),x.skin,0,-.05,0),g.add(ie(1,.056,.062,.046,18,12),x.skin,0,-.125,.004),g.add(ie(.022,1,1.2,1,10,8),x.skin,-c*.03,-.11,.032,0,0,0,!1)},.014)),h.rotation.z=c*.35,n.push(h),o.push(d);let u=new zt;u.position.set(c*.085,.28,0),t.add(u),u.add(de((g,x)=>{g.add(ie(.068,1,.9,1,16,12),x.suit,0,.005,0),g.add(new Hi(.058,.012,6,18).rotateX(Math.PI/2),x.suitDot,0,-.035,0,0,0,0,!1),g.add(Se(.058,.053,.11,14),x.skin,0,-.06,0)},.014));let f=new zt;f.position.set(0,-.115,0),u.add(f),f.add(de((g,x)=>{g.add(ie(.054,1,1,1,14,10),x.skin,0,0,0),g.add(Se(.052,.046,.1,14),x.skin,0,-.05,0),g.add(ie(1,.062,.042,.088,18,12),x.skin,0,-.112,.03),g.add(ie(1,.07,.022,.1,18,10),x.hatBand,0,-.142,.032),g.add(new Hi(.05,.01,5,14,Math.PI).rotateX(-.35),x.hatBand,0,-.125,.045,0,0,0,!1)},.014)),s.push(u),a.push(f)}let l=es(.32,.3);return l.position.y=.012,r.add(l),{root:r,body:t,head:e,hat:i,arms:n,legs:s,elbows:o,knees:a,shadow:l}}function ol(r=!1){let t=r?Z_:Y_,e=new zt,i=new zt;e.add(i),i.add(t((h,d)=>{h.add(ts(1,.17,.16,.36),d.white,0,0,0),h.add(ts(1,.15,.08,.3),d.gullBack,0,.07,-.04),h.add(ne(.2,.03,.18),d.gullWing,0,.02,-.38,-.12,0,0),h.add(ne(.14,.032,.08),d.gullTip,0,.02,-.46,-.12,0,0,!1)}));let n=new zt;n.position.set(0,.13,.28),i.add(n),n.add(t((h,d)=>{h.add(ts(.12,1,.95,1.05),d.white,0,0,0);for(let u of[-1,1])h.add(ie(.026),d.black,u*.075,.035,.06,0,0,0,!1),h.add(ie(.008),d.white,u*.08,.045,.08,0,0,0,!1),h.add(ne(.05,.012,.012),d.black,u*.07,.07,.06,0,0,u*-.35,!1)}));let s=t((h,d)=>{h.add(sl(.035,.17,8).rotateX(Math.PI/2).scale(1,.7,1),d.beak,0,0,.08)},.012),o=t((h,d)=>{h.add(sl(.03,.14,8).rotateX(Math.PI/2).scale(1,.5,1),d.beak,0,0,.07),h.add(ie(.016),d.beakSpot,0,-.008,.11,0,0,0,!1)},.012);s.position.set(0,.005,.09),o.position.set(0,-.022,.09),n.add(s,o);let a=[];for(let h of[-1,1]){let d=new zt;d.position.set(h*.13,.05,.04),i.add(d),d.add(t((f,g)=>{f.add(ne(.36,.03,.24),g.gullWing,h*.18,0,0)}));let u=new zt;u.position.set(h*.36,0,0),d.add(u),u.add(t((f,g)=>{f.add(ne(.3,.026,.19),g.gullWing,h*.15,0,-.02),f.add(ne(.13,.028,.15),g.gullTip,h*.32,0,-.04)})),a.push({inner:d,outer:u,s:h})}let l=t((h,d)=>{for(let u of[-1,1])h.add(Se(.016,.016,.2,5),d.orange,u*.06,-.2,0,0,0,0,!1),h.add(ne(.08,.014,.09),d.orange,u*.06,-.3,.03,0,0,0,!1)});i.add(l);let c=es(.42,.22);return{root:e,body:i,head:n,beakTop:s,beakBot:o,wings:a,legs:l,shadow:c}}var yh=[()=>new Fs(.22,2),()=>new Tr(.13,.05,96,12,2,3),()=>new br(.24,0).scale(1,1.35,1),()=>new Yn(.22,0),()=>new Hi(.15,.07,14,32),()=>new vr(.1,.18,6,12).rotateZ(.6),()=>{let r=new Fs(.22,2),t=r.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),n=t.getY(e),s=t.getZ(e),o=1+.22*Math.sin(i*19+n*7)*Math.cos(s*15-n*5);t.setXYZ(e,i*o,n*o,s*o)}return r.computeVertexNormals(),r},()=>new wr(.26,0)],vh=yh.length,_h=new Map;function $d(r=0){let t=r%yh.length;if(!_h.has(t)){let o=new Qn;o.add(yh[t](),It(16767322,{emissive:6965776}),0,0,0);let a=o.build(new zt,{thickness:.02,shadows:!1});_h.set(t,a.children.map(l=>[l.geometry,l.material.isMeshToonMaterial?null:l.material,l.renderOrder]))}let e=It(16767322,{emissive:6965776}),i=new zt,n=new zt;i.add(n);for(let[o,a,l]of _h.get(t)){let c=new Kt(o,a||e);c.renderOrder=l,n.add(c)}let s=es(.3,.3);return{root:i,spin:n,mat:e,shadow:s,dispose(){e.dispose(),s.material.dispose()}}}function Jd(r=.5,t=1){let e=t*9301+49297,i=()=>(e=(e*9301+49297)%233280)/233280;return de((n,s)=>{let o=new Yn(r,0).scale(1,.62,.9+i()*.2);n.add(o,i()<.5?s.rockGrey:s.rockTan,0,r*.32,0,0,i()*6,0),n.add(new Yn(r*.45,0).scale(1,.7,1),s.rockDark,r*.62,r*.18,r*.25,0,i()*6,0)},.022)}function Kd(r=1){return de((t,e)=>{t.add(Se(.42,.5,.38,14),e.castle,0,.19,0),t.add(Se(.3,.34,.26,12),e.castle,0,.5,0);for(let i=0;i<6;i++){let n=i/6*Math.PI*2;t.add(ne(.08,.08,.08),e.castle,Math.cos(n)*.27,.67,Math.sin(n)*.27,0,-n,0)}t.add(Se(.01,.01,.42,4),e.stick,0,.82,0,0,0,0,!1),t.add(new Ke(.17,.11).translate(.085,0,0),e.flag,.01,.97,0,0,0,0,!1),t.add(ne(.12,.16,.05),e.castleDark,0,.1,.47,0,0,0,!1)},.02*r)}function al(r=0){let t=new zt;t.add(de((x,m)=>{x.add(Se(.035,.035,2.5,8),m.pole,0,1.25,0),x.add(ie(.05),m.pole,0,2.52,0)},.016));let e=new zt;e.position.y=2.35,t.add(e);let i=rl(),n=[[i.umbA,i.umbB],[i.umbC,i.umbB],[i.umbD,i.umbA],[i.umbC,i.umbD]][r%4],s=8,o=1.35,a=Math.PI/s,l=[],c=[];for(let x=0;x<s;x++){let m=new ae,p=[0,0,0,Math.sin(-a)*o,0,Math.cos(-a)*o,Math.sin(a)*o,0,Math.cos(a)*o];m.setAttribute("position",new Ht(p,3)),m.computeVertexNormals(),l.push(Gr([[n[x%2],[{geo:m,matrix:null}]]])),c.push(new Wn(.018,.018,2*Math.sin(a)*o,5).rotateZ(Math.PI/2).translate(0,0,Math.cos(a)*o).toNonIndexed())}let h=Yd(l,kn(Me));h.castShadow=!0,h.receiveShadow=!0;let d=Yd(c,$_());e.add(h,d);let u=[],f=new Ot,g=new Ot;for(let x=0;x<s;x++)u.push(new Ot);return{root:t,canopy:e,set(x){let m=te.lerp(1.45,.38,x);f.makeRotationX(m);for(let p=0;p<s;p++)u[p].multiplyMatrices(g.makeRotationY(p/s*Math.PI*2),f);h.pose(u),d.pose(u),e.position.y=te.lerp(2,2.35,x)}}}var qd=null,$_=()=>qd||(qd=new Re({color:2760984}));function Yd(r,t){let e=Wr(r),i=r.map(s=>({p:s.attributes.position.array.slice(),n:s.attributes.normal.array.slice()}));for(let s of r)s.dispose();let n=new Kt(e,t);return n.pose=s=>{let o=e.attributes.position.array,a=e.attributes.normal.array,l=0;for(let c=0;c<i.length;c++){let h=s[c].elements,d=i[c].p,u=i[c].n;for(let f=0;f<d.length;f+=3){let g=d[f],x=d[f+1],m=d[f+2];o[l+f]=h[0]*g+h[4]*x+h[8]*m+h[12],o[l+f+1]=h[1]*g+h[5]*x+h[9]*m+h[13],o[l+f+2]=h[2]*g+h[6]*x+h[10]*m+h[14];let p=u[f],M=u[f+1],T=u[f+2];a[l+f]=h[0]*p+h[4]*M+h[8]*T,a[l+f+1]=h[1]*p+h[5]*M+h[9]*T,a[l+f+2]=h[2]*p+h[6]*M+h[10]*T}l+=d.length}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()},n}function jd(r=0){let t=new zt,e=.18+r%3*.06;return t.add(de((i,n)=>{for(let a=0;a<9;a++){let l=a/9;i.add(Se(.13-l*.04,.15-l*.04,.36,9),a%2?n.bark:n.barkDark,Math.sin(l*1.2)*e*2.4,.18+a*.33,0,0,0,-l*e)}let s=Math.sin(1.2)*e*2.4,o=3.1;for(let a=0;a<3;a++)i.add(ie(.09),n.coco,s+Math.cos(a*2.1)*.1,o-.08,Math.sin(a*2.1)*.1);for(let a=0;a<7;a++){let l=a/7*Math.PI*2+r,c=new Ke(.42,1.4,1,4),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)+.7;h.setX(d,h.getX(d)*(1-u/1.6)),h.setZ(d,-u*u*.28)}c.rotateX(-Math.PI/2+.25).translate(0,0,.7),i.add(c,a%2?n.leaf:n.leafDark,s,o,0,0,l,0,!1)}},.02)),t}function Qd(r=2.6,t=1){let e=new zt;e.add(de((n,s)=>{for(let o of[-1,1])n.add(Se(.06,.07,.9,8),s.woodDark,o*(t/2+.08),.3,0),n.add(Se(.06,.07,.6,8),s.woodDark,o*(t/2+.08),.15,r);n.add(Se(.025,.025,t+.2,6).rotateZ(Math.PI/2),s.rope,0,.7,0)}));let i=new zt;return e.add(i),i.add(de((n,s)=>{for(let a=0;a<7;a++)n.add(ne(t,.07,r/7-.04),a%2?s.wood:s.woodDark,0,.12,(a+.5)*r/7,0,0,(a%3-1)*.015);for(let a of[-1,1])n.add(ne(.07,.09,r),s.woodDark,a*(t/2-.05),.07,r/2)})),{root:e,deck:i,set(n){i.rotation.x=te.lerp(-1.25,0,n)}}}function tf(r){return de((t,e)=>{let i=Math.max(2,Math.round(r/.32));for(let n=0;n<=i;n++){let s=-r/2+n/i*r;t.add(ne(.1,.62,.06),e.fence,s,.31,0),t.add(sl(.072,.1,4).rotateY(Math.PI/4),e.fence,s,.66,0,0,0,0,!1)}t.add(ne(r,.07,.05),e.fenceDark,0,.22,-.05),t.add(ne(r,.07,.05),e.fenceDark,0,.48,-.05)},.016)}function ef(r){let t=new zt;t.add(de((i,n)=>{for(let s of[-1,1])i.add(ne(.14,.8,.14),n.fenceDark,s*r/2,.4,0),i.add(ie(.09),n.red,s*r/2,.86,0)}));let e=new zt;return e.position.x=-r/2+.08,t.add(e),e.add(de((i,n)=>{let s=r-.16,o=4;for(let a=0;a<=o;a++)i.add(ne(.09,.58,.05),n.fence,a/o*s,.33,0);i.add(ne(s,.07,.05),n.fenceDark,s/2,.2,-.04),i.add(ne(s,.07,.05),n.fenceDark,s/2,.5,-.04),i.add(ne(Math.hypot(s,.3),.06,.04),n.fenceDark,s/2,.35,-.06,0,0,Math.atan2(.3,s)),i.add(Se(.04,.04,.1,8).rotateX(Math.PI/2),n.red,s-.06,.4,.06,0,0,0,!1)})),{root:t,leaf:e,set(i){e.rotation.y=-i*1.7}}}function nf(){return de((r,t)=>{for(let e of[-1,1])for(let i of[-1,1])r.add(ne(.1,2,.1),t.chairWhite,e*.45,1,i*.45,i*.08,0,-e*.08);r.add(ne(1,.1,.9),t.chair,0,1.95,0),r.add(ne(1,.7,.1),t.chair,0,2.35,-.42);for(let e=0;e<4;e++)r.add(ne(.8,.06,.08),t.chairWhite,0,.35+e*.4,.5);r.add(Se(.025,.025,1.2,6),t.chairWhite,.45,2.9,-.4),r.add(new Ke(.4,.26).translate(.2,0,0),t.flag,.47,3.35,-.4,0,0,0,!1)},.02)}function sf(r,t=0){return de((e,i)=>{if(r==="shell"){e.add(ie(1,.12,.05,.1),i.shell,0,.02,0,0,t,0);for(let n=-2;n<=2;n++)e.add(ne(.012,.055,.16),i.shellDark,n*.04,.03,0,0,t+n*.25,0,!1)}else if(r==="star"){for(let n=0;n<5;n++){let s=n/5*Math.PI*2+t;e.add(sl(.05,.2,5).rotateZ(-Math.PI/2).translate(.1,0,0).scale(1,.5,1),i.star,0,.025,0,0,s,0)}e.add(ie(.06,1,.5,1),i.star,0,.025,0)}else if(r==="weed")for(let n=0;n<4;n++)e.add(ne(.04,.02,.3),i.weed,0,.01,0,0,t+n*.9,0,!1);else r==="bucket"&&(e.add(Se(.15,.11,.24,14),i.bucket,0,.12,0),e.add(new Hi(.15,.012,5,14,Math.PI),i.black,0,.24,0,0,t,0,!1),e.add(ne(.06,.02,.45),i.spade,.25,.04,.05,0,.5,0),e.add(ne(.14,.02,.16),i.spade,.35,.04,.24,0,.5,0))},.012)}function rf(r,t=.8){return de((e,i)=>{r.forEach((n,s)=>{if(e.add(ne(t,.06,.2),s%2?i.wood:i.woodDark,n.x,n.y,n.z,0,n.a,(s%3-1)*.012),s%6===0||s===r.length-1)for(let o of[-1,1]){let a=Math.cos(n.a)*o*(t/2+.04),l=-Math.sin(n.a)*o*(t/2+.04);e.add(Se(.045,.05,.22,7),i.woodDark,n.x+a,n.y+.02,n.z+l)}})},.014)}var J_=0,ll=.26,is={wood:1.6,sand:1,soft:.62,water:.45,mud:.36},Mh=-.09,ns=11,bh=-.62,li=(r,t,e)=>{let i=Math.max(0,Math.min(1,(e-r)/(t-r)));return i*i*(3-2*i)};function Sh(r,t,e,i,n,s){let o=n-e,a=s-i,l=o*o+a*a,c=l?((r-e)*o+(t-i)*a)/l:0;c=Math.max(0,Math.min(1,c));let h=e+o*c,d=i+a*c;return{d:Math.hypot(r-h,t-d),t:c,x:h,z:d}}var ci=class r{constructor(t){this.scene=t,this.group=new zt,t.add(this.group),this.level=null,this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.sandMat=It(16777215,{vertexColors:!0}),this.water=this.makeWater(),t.add(this.water)}coast(t,e){if(this.flip){let s=t;t=e,e=s}let i=Math.pow(t**4+e**4,.25),n=Math.atan2(e,t);return 7.05+.32*Math.sin(3*n+1)+.18*Math.sin(5*n+2.3)-i}baseHeight(t,e){let i=this.coast(t,e);if(this.flip){let s=t;t=e,e=s}let n=.035*Math.sin(t*1.3+e*.4)*Math.cos(e*1.1-t*.3)+.02*Math.sin(t*3.1+1)*Math.sin(e*2.7);return-.9+1.06*li(-1.6,.6,i)+n*li(-.5,1,i)}heightAt(t,e){let i=this.baseHeight(t,e),n=this.level,s=i<=-.9+1e-9;if(n&&n.stream&&!s){let o=this.streamDist(t,e).d,a=n.stream.w;i=Math.min(i,-.38+(i+.38)*li(a*.42,a*1.08,o))}if(n&&n.pools&&!s)for(let o of n.pools){let a=Math.hypot((t-o.x)/o.rx,(e-o.z)/o.rz);i=Math.min(i,-.3+(i+.3)*li(.55,1.15,a))}if(n&&n.soft&&(i+=.16*(1-li(.25,1.15,this.patch(n.soft,t,e)))),n&&n.mud&&(i-=.025*(1-li(.7,1.05,this.patch(n.mud,t,e)))),n&&n.shallows){let o=li(.8,1.2,this.patch(n.shallows,t,e));i=Mh+(i-Mh)*o}return i}patch(t,e,i){let n=9;for(let s of t){let o=s.a||0,a=Math.cos(o),l=Math.sin(o),c=e-s.x,h=i-s.z,d=(c*a+h*l)/s.rx,u=(-c*l+h*a)/s.rz,f=Math.min(n,1.3)/.89;if(d*d+u*u>=f*f)continue;let g=Math.hypot(d,u)*(1+.07*Math.sin(3*Math.atan2(u,d)+s.x*2.1)+.04*Math.sin(5*Math.atan2(u,d)+s.z));g<n&&(n=g)}return n}onWalk(t,e,i=0){let n=this.level;if(!n||!n.walks)return!1;for(let s of n.walks)for(let o=0;o<s.pts.length-1;o++)if(Sh(t,e,s.pts[o][0],s.pts[o][1],s.pts[o+1][0],s.pts[o+1][1]).d<(s.w||.8)/2+i)return!0;return!1}wading(t,e){let i=this.level;return!!(i&&i.shallows)&&this.patch(i.shallows,t,e)<1.12&&this.heightAt(t,e)>Mh-.07}groundKind(t,e){for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return"wood";let i=this.level;return i?this.onWalk(t,e)?"wood":i.shallows&&this.patch(i.shallows,t,e)<1&&this.heightAt(t,e)<.02?"water":i.mud&&this.patch(i.mud,t,e)<1?"mud":i.soft&&this.patch(i.soft,t,e)<.95?"soft":"sand":"sand"}speedAt(t,e){for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return 1;return this.speedBase(t,e)}groundAt(t,e){let i=this.heightAt(t,e);for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return Math.max(i,n.y+.16);return this.level&&this.level.walks&&this.onWalk(t,e,.05)?Math.max(i,.02)+.07:i}streamDist(t,e){let i=this.level.stream.pts,n={d:1e9};for(let s=0;s<i.length-1;s++){let o=Sh(t,e,i[s][0],i[s][1],i[s+1][0],i[s+1][1]);o.d<n.d&&(n=o,n.i=s)}return n}onDeck(t,e,i,n){let s=e-t.x,o=i-t.z,a=s*t.dir[0]+o*t.dir[1],l=s*-t.dir[1]+o*t.dir[0];return a>-.2-n&&a<t.len+.2+n&&Math.abs(l)<t.width/2+n}inside(t,e,i=0){return this.coast(t,e)>i}walkable(t,e){return this.onBridge(t,e)?!0:this.walkableBase(t,e)&&this.passFence(t,e)}onBridge(t,e,i=!1){for(let n of this.toggles)if(n.kind==="bridge"&&(i||n.v>.98)&&this.onDeck(n,t,e,-.12))return!0;return!1}walkableBase(t,e){if(this.coast(t,e)<.25)return!1;let i=ll*.7,n=this.level,s=(o,a,l)=>this.heightAt(o,a)<l&&!(n.shallows&&this.wading(o,a));if(!(n.walks&&this.onWalk(t,e,-.1))&&(s(t,e,.045)||s(t+i,e,.03)||s(t-i,e,.03)||s(t,e+i,.03)||s(t,e-i,.03)))return!1;for(let o of this.kidBlocks)if((t-o.x)**2+(e-o.z)**2<(o.r+ll)**2)return!1;return!0}passFence(t,e,i=!1){let n=this.fence;if(!n)return!0;let s=Sh(t,e,n.a[0],n.a[1],n.b[0],n.b[1]);return s.d>=.1+ll?!0:Math.abs(s.t-n.gate)*n.len<n.gw/2-.12-ll*.4&&(i||this.gate.v>.9)}speedBase(t,e){let i=this.level;if(!i)return 1;if(i.walks&&this.onWalk(t,e))return is.wood;let n=1;return i.shallows&&(n=Math.min(n,is.water+(1-is.water)*li(.85,1.12,this.patch(i.shallows,t,e)))),i.mud&&(n=Math.min(n,is.mud+(1-is.mud)*li(.9,1.08,this.patch(i.mud,t,e)))),i.soft&&(n=Math.min(n,is.soft+(1-is.soft)*li(.8,1.05,this.patch(i.soft,t,e)))),n}load(t){this.level=t,this.flip=!!t.mirrored;for(let e of[...this.group.children])this.group.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()});this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.fence=null,this.gate=null,this.group.add(this.makeSand()),this.updateHeightTexture();for(let e of t.things)this.addThing(e);if(t.fence&&this.addFence(t.fence),t.walks)for(let e of t.walks)this.addWalk(e);this.addTufts(),this.batchStatics()}batchStatics(){let t=new Set;for(let l of this.toggles)(l.obj.root||l.obj).traverse(c=>t.add(c));this.group.updateMatrixWorld(!0);let e=new Ot().copy(this.group.matrixWorld).invert(),i=new Map,n=[],s=new Ot,o=new kt,a=new N;this.group.traverse(l=>{if(!l.isMesh||t.has(l)||l.isInstancedMesh)return;let c=l.material,h,d,u;if(c===kn(c.side))u="color",d=c;else if(mh(c))u="plain",d=kn(c.side);else if(c.side===De&&l.geometry.attributes.oNormal)u="outline",d=c;else return;h=(u==="outline"?"o":"c")+d.uuid,i.has(h)||i.set(h,{target:d,outline:u==="outline",geos:[],cast:!1,recv:!1});let f=i.get(h);s.multiplyMatrices(e,l.matrixWorld);let g=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();if(u==="plain"&&(g=Gr([[c,[{geo:g,matrix:null}]]])),g.applyMatrix4(s),u==="outline"){o.getNormalMatrix(s);let x=g.attributes.oNormal;for(let m=0;m<x.count;m++)a.fromBufferAttribute(x,m).applyMatrix3(o).normalize(),x.setXYZ(m,a.x,a.y,a.z)}for(let x of Object.keys(g.attributes))["position","normal","color","oNormal"].includes(x)||g.deleteAttribute(x);f.geos.push(g),f.cast=f.cast||l.castShadow,f.recv=f.recv||l.receiveShadow||u!=="outline",n.push(l)});for(let l of n)l.parent.remove(l),l.geometry.dispose();for(let l of i.values()){let c=Wr(l.geos);for(let d of l.geos)d.dispose();let h=new Kt(c,l.target);h.castShadow=l.cast,h.receiveShadow=!l.outline&&l.recv,l.outline&&(h.renderOrder=-1),h.name="statics",this.group.add(h)}}static footprint(t){switch(t.t){case"rock":return t.r*.95;case"castle":return .48;case"palm":return .2;case"lifeguard":return .7;case"umbrella":return .08;case"deco":return t.k==="bucket"?.18:0;default:return 0}}bridgeAt(t){let e=this.streamDist(t.x,t.z),i=this.level.stream.pts,n=e.i,s=i[n+1][0]-i[n][0],o=i[n+1][1]-i[n][1],a=Math.hypot(s,o);s/=a,o/=a;let l=-o,c=s;l+c>0&&(l=-l,c=-c);let h=t.len||2.6,d=1,u=e.x-l*h/2,f=e.z-c*h/2,g=Math.max(this.heightAt(u,f),this.heightAt(u+l*h,f+c*h),.06)-.02;return{kind:"bridge",x:u,z:f,y:g,dir:[l,c],len:h,width:d,on:!!t.down,v:t.down?1:0,tapR:1.4,tapY:.3,tapX:e.x,tapZ:e.z}}fenceAt(t){let[e,i]=t.a,[n,s]=t.b,o=Math.hypot(n-e,s-i),a=(n-e)/o,l=(s-i)/o;this.fence={a:t.a,b:t.b,gate:t.gate,gw:t.gw,len:o};let c=e+a*t.gate*o,h=i+l*t.gate*o;return this.gate={kind:"gate",x:c,z:h,y:this.heightAt(c,h),on:!1,v:0,tapR:1.1,tapY:.4},this.toggles.push(this.gate),{len:o,dx:a,dz:l,ang:Math.atan2(-l,a)}}addThing(t){let e=this.heightAt(t.x,t.z),i=r.footprint(t);i&&this.kidBlocks.push({x:t.x,z:t.z,r:i});let n=null;switch(t.t){case"rock":n=Jd(t.r,Math.round(t.x*7+t.z*3));break;case"castle":n=Kd(),n.rotation.y=Math.atan2(1,1);break;case"palm":{n=jd(t.seed||0);let s=(t.seed||0)*1.7+.8;n.rotation.y=s;let o=.18+(t.seed||0)%3*.06,a=Math.sin(1.2)*o*2.4,l=t.x+Math.cos(s)*a,c=t.z-Math.sin(s)*a;this.gullBlocks.push({x:l,z:c,r:1.15,h:3.4,on:()=>!0});break}case"lifeguard":n=nf(),n.rotation.y=Math.PI/4,this.gullBlocks.push({x:t.x,z:t.z,r:.9,h:3.5,on:()=>!0});break;case"deco":n=sf(t.k,t.x*3+t.z);break;case"umbrella":{let s=al(t.c||0);n=s.root;let o={kind:"umbrella",x:t.x,z:t.z,y:e,obj:s,on:!!t.open,v:t.open?1:0,tapR:1.1,tapY:1.6};s.set(o.v),this.toggles.push(o),this.gullBlocks.push({x:t.x,z:t.z,r:1.35,h:2.7,on:()=>o.v>.5,soft:()=>o.v});break}case"bridge":{let s=this.bridgeAt(t),o=Qd(s.len,s.width);s.obj=o,n=o.root,n.position.set(s.x,s.y,s.z),n.rotation.y=Math.atan2(s.dir[0],s.dir[1]),o.set(s.v),this.toggles.push(s),this.group.add(n);return}}n&&(n.position.set(t.x,e,t.z),this.group.add(n))}addFence(t){let[e,i]=t.a,{len:n,dx:s,dz:o,ang:a}=this.fenceAt(t),l=t.gate*n-t.gw/2,c=t.gate*n+t.gw/2;for(let[u,f]of[[0,l],[c,n]]){if(f-u<.2)continue;let g=(u+f)/2,x=tf(f-u),m=e+s*g,p=i+o*g;x.position.set(m,this.heightAt(m,p),p),x.rotation.y=a,this.group.add(x)}let h=this.gate,d=h.obj=ef(t.gw);d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=a,this.group.add(d.root),d.set(0)}addWalk(t){let e=[];for(let n=0;n<t.pts.length-1;n++){let[s,o]=t.pts[n],[a,l]=t.pts[n+1],c=Math.hypot(a-s,l-o),h=Math.max(1,Math.round(c/.24)),d=Math.atan2(a-s,l-o);for(let u=n?1:0;u<=h;u++){let f=s+(a-s)*u/h,g=o+(l-o)*u/h;e.push({x:f,z:g,a:d,y:Math.max(this.heightAt(f,g),.02)+.04})}}let i=rf(e,t.w||.8);i.traverse(n=>{n.isMesh&&(n.castShadow=!1)}),this.group.add(i)}addTufts(){let t=It(9225829,{side:Me}),e=It(6199882,{side:Me}),i=new Xn(.05,.4,3).translate(0,.2,0),n=11,s=()=>(n=n*16807%2147483647)/2147483647,o=[],a=[];for(let l=0;l<60;l++){let c=s()*Math.PI*2,h=Math.cos(c)*6.3,d=Math.sin(c)*6.3;if(h+d>1)continue;let u=0;for(;this.coast(h*(1+u),d*(1+u))>.9&&u<.4;)u+=.02;let f=h*(1+u),g=d*(1+u);if(!(this.heightAt(f,g)<.1))for(let x=0;x<4;x++){let m=i.clone().rotateZ((s()-.5)*.7).rotateY(s()*6).translate(f+(s()-.5)*.25,this.heightAt(f,g)-.02,g+(s()-.5)*.25);(x%2?o:a).push(m)}}for(let[l,c]of[[o,t],[a,e]]){if(!l.length)continue;let h=K_(l),d=new Kt(h,c);d.castShadow=!0,this.group.add(d)}}makeSand(){let e=new Ke(ns*2,ns*2,176,176).rotateX(-Math.PI/2),i=e.attributes.position,n=new Float32Array(i.count*3),s=new bt(15323030),o=new bt(13808762),a=new bt(12162654),l=new bt(13217914),c=new bt,h=new bt,d=new bt(7228462),u=new bt(9924680),f=new bt(9139552),g=new bt(16180148),x=new bt(14862220);for(let T=0;T<i.count;T++){let y=i.getX(T),w=i.getZ(T),b=this.heightAt(y,w);i.setY(T,b),b>.16?c.copy(s):b>.05?c.copy(o).lerp(s,(b-.05)/.11):b>0?c.copy(a).lerp(o,b/.05):c.copy(l).lerp(a,Math.max(0,1+b/.25));let A=this.level;if(A.soft){let R=1-li(.7,1.05,this.patch(A.soft,y,w));R>0&&(h.copy(g).lerp(x,Math.sin(y*7+w*5+Math.sin(w*3)*1.5)>.55?1:0),c.lerp(h,R))}if(A.mud){let R=this.patch(A.mud,y,w);if(R<1.06){h.copy(u).lerp(d,li(.95,.55,R));let C=Math.sin(y*4.1+1.3)*Math.sin(w*3.7-.4);R<.8&&C>.72&&h.copy(f),c.lerp(h,1-li(.97,1.06,R))}}let _=Math.sin(y*12.9898+w*78.233)*43758.5453,S=1-(_-Math.floor(_))*.05;n[T*3]=c.r*S,n[T*3+1]=c.g*S,n[T*3+2]=c.b*S}e.setAttribute("color",new ue(n,3)),e.computeVertexNormals();let m=e.index.array,p=[];for(let T=0;T<m.length;T+=3){let y=m[T],w=m[T+1],b=m[T+2];(i.getY(y)>bh||i.getY(w)>bh||i.getY(b)>bh)&&p.push(y,w,b)}e.setIndex(p);let M=new Kt(e,this.sandMat);return M.receiveShadow=!0,M}makeWater(){this.hData=new Uint8Array(256*256*4),this.hTex=new an(this.hData,256,256,Xe),this.hTex.magFilter=this.hTex.minFilter=Le,this.hTex.needsUpdate=!0,this.waterUniforms={uTime:{value:0},uH:{value:this.hTex},uExt:{value:ns},uTint:{value:new bt(1,1,1)},uDeep:{value:new bt(4169680)},uShallow:{value:new bt(8378086)},uFoam:{value:new bt(16645366)}};let e=new je({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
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
        }`}),i=new Kt(new Ke(400,400).rotateX(-Math.PI/2),e);return i.position.y=J_,i.renderOrder=2,i}updateHeightTexture(){let e=this.hData;for(let i=0;i<256;i++)for(let n=0;n<256;n++){let s=-ns+(n+.5)/256*2*ns,o=-ns+(i+.5)/256*2*ns,a=this.heightAt(s,o),l=Math.max(0,Math.min(255,Math.round((a+1.1)/1.6*255))),c=(i*256+n)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}this.hTex.needsUpdate=!0}update(t,e,i){this.waterUniforms.uTime.value=e,this.waterUniforms.uTint.value.copy(i);let n=!1;for(let s of this.toggles){let o=s.on?1:0;if(Math.abs(s.v-o)>.001){let a=s.kind==="umbrella"?s.on?3.2:2.2:s.kind==="bridge"?1.6:2.2;s.v+=Math.sign(o-s.v)*Math.min(Math.abs(o-s.v),t*a);let l=s.v;s.kind==="umbrella"&&s.on&&(l=Math.min(1.08,l*1.08-(l>.9?(l-.9)*.8:0))),s.obj.set(l),n=!0,Math.abs(s.v-o)<=.001&&(s.v=o,s.obj.set(o),s.settled=!0)}}return n}};function K_(r){let t=0;for(let o of r)t+=(o.index?o.toNonIndexed():o).attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),n=0;for(let o of r)o.index&&(o=o.toNonIndexed()),o.computeVertexNormals(),e.set(o.attributes.position.array,n*3),i.set(o.attributes.normal.array,n*3),n+=o.attributes.position.count;let s=new ae;return s.setAttribute("position",new ue(e,3)),s.setAttribute("normal",new ue(i,3)),s}function of(r){let t=Object.create(ci.prototype);t.level=r,t.flip=!!r.mirrored,t.toggles=[],t.kidBlocks=[],t.gullBlocks=[],t.fence=null,t.gate=null;for(let e of r.things){let i=ci.footprint(e);i&&t.kidBlocks.push({x:e.x,z:e.z,r:i}),e.t==="bridge"&&t.toggles.push(t.bridgeAt(e))}return r.fence&&t.fenceAt(r.fence),t}var nt=Math.round(75),Zs=class{constructor(t){this.world=t,this.n=nt,this.open=new Uint8Array(nt*nt),this.best=new Uint8Array(nt*nt),this.cost=new Float32Array(nt*nt).fill(1),this.minC=1,this.g=new Float32Array(nt*nt),this.from=new Int32Array(nt*nt),this.seen=new Uint32Array(nt*nt),this.done=new Uint32Array(nt*nt),this.gen=0,this.heap=new wh}fresh(){return++this.gen>=4294967280&&(this.seen.fill(0),this.done.fill(0),this.gen=1),this.heap.clear(),this.gen}cx(t){return Math.floor((t- -7.5)/.2)}wx(t){return-7.5+(t+.5)*.2}rebuild(){let t=this.world;if(this.baseFor!==t.level){this.base=this.base||new Uint8Array(nt*nt),this.baseCost=this.baseCost||new Float32Array(nt*nt);for(let s=0;s<nt;s++){let o=this.wx(s);for(let a=0;a<nt;a++){let l=this.wx(a),c=s*nt+a;this.base[c]=t.walkableBase(l,o)?1:0,this.baseCost[c]=1/t.speedBase(l,o)}}this.touch=[];let i=t.fence,n=t.toggles.filter(s=>s.kind==="bridge");for(let s=0;s<nt*nt;s++){let o=this.wx(s%nt),a=this.wx(s/nt|0);(n.some(l=>t.onDeck(l,o,a,.05))||i&&!t.passFence(o,a,!0)||i&&!t.passFence(o,a))&&this.touch.push(s)}this.baseFor=t.level}this.cost.set(this.baseCost),this.open.set(this.base),this.best.set(this.base);for(let i of this.touch){let n=this.wx(i%nt),s=this.wx(i/nt|0),o=t.onBridge(n,s),a=t.onBridge(n,s,!0);this.open[i]=o||this.base[i]&&t.passFence(n,s)?1:0,this.best[i]=a||this.base[i]&&t.passFence(n,s,!0)?1:0;for(let l of t.toggles)if(l.kind==="bridge"&&l.v>.98&&t.onDeck(l,n,s,0)){this.cost[i]=1;break}}let e=1;for(let i=0;i<this.cost.length;i++)this.cost[i]<e&&(e=this.cost[i]);this.minC=e}adopt(t){!t||t.baseFor!==this.world.level||(this.base=new Uint8Array(t.base),this.baseCost=new Float32Array(t.baseCost),this.touch=t.touch,this.baseFor=t.baseFor)}fill(t){let e=this.world;for(let i=0;i<nt;i++)for(let n=0;n<nt;n++)t[i*nt+n]=e.walkable(this.wx(n),this.wx(i))?1:0}free(t,e,i=this.open){let n=this.cx(t),s=this.cx(e);return n<0||s<0||n>=nt||s>=nt?!1:i[s*nt+n]===1}nearestFree(t,e,i=this.open,n=18){let s=this.cx(t),o=this.cx(e),a=null,l=1e9;for(let c=0;c<=n;c++){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){if(Math.max(Math.abs(d),Math.abs(h))!==c)continue;let u=s+d,f=o+h;if(u<0||f<0||u>=nt||f>=nt||i[f*nt+u]!==1)continue;let g=d*d+h*h;g<l&&(l=g,a=[this.wx(u),this.wx(f)])}if(a)return a}return null}clear(t,e,i,n,s=this.open){let o=this.cx(t),a=this.cx(e),l=this.cx(i),c=this.cx(n),h=(y,w)=>y>=0&&w>=0&&y<nt&&w<nt&&s[w*nt+y]===1;if(!h(o,a))return!1;let d=i-t,u=n-e,f=d>0?1:-1,g=u>0?1:-1,x=d?Math.abs(.2/d):1/0,m=u?Math.abs(.2/u):1/0,p=d?(d>0?-7.5+(o+1)*.2-t:t-(-7.5+o*.2))/Math.abs(d):1/0,M=u?(u>0?-7.5+(a+1)*.2-e:e-(-7.5+a*.2))/Math.abs(u):1/0,T=Math.abs(l-o)+Math.abs(c-a)+2;for(;(o!==l||a!==c)&&T-- >0;){if(Math.abs(p-M)<1e-9){if(!h(o+f,a)||!h(o,a+g))return!1;o+=f,a+=g,p+=x,M+=m}else p<M?(o+=f,p+=x):(a+=g,M+=m);if(!h(o,a))return!1}return!0}path(t,e,i,n,s=this.open){let o=[t,e];if(!this.free(t,e,s)&&(o=this.nearestFree(t,e,s,6),!o))return null;let a=[i,n];if(!this.free(i,n,s)&&(a=this.nearestFree(i,n,s),!a))return null;if(this.clear(o[0],o[1],a[0],a[1],s))return[a];let l=this.cx(o[0]),c=this.cx(o[1]),h=this.cx(a[0]),d=this.cx(a[1]),u=c*nt+l,f=d*nt+h,g=this.g,x=this.from,m=this.seen,p=this.done,M=this.fresh(),T=this.heap,y=C=>{let k=C%nt,D=C/nt|0,P=Math.abs(k-h),L=Math.abs(D-d);return Math.max(P,L)+.4142*Math.min(P,L)};g[u]=0,x[u]=-1,m[u]=M,T.push(u,y(u));let w=!1;for(;T.size;){let C=T.pop();if(p[C]===M)continue;if(C===f){w=!0;break}p[C]=M;let k=C%nt,D=C/nt|0;for(let P=-1;P<=1;P++)for(let L=-1;L<=1;L++){if(!L&&!P)continue;let U=k+L,V=D+P;if(U<0||V<0||U>=nt||V>=nt)continue;let Z=V*nt+U;if(s[Z]!==1||p[Z]===M||L&&P&&(s[D*nt+U]!==1||s[V*nt+k]!==1))continue;let F=g[C]+(L&&P?1.4142:1);(m[Z]!==M||F<g[Z])&&(m[Z]=M,g[Z]=F,x[Z]=C,T.push(Z,F+y(Z)))}}if(!w)return null;let b=[];for(let C=f;C!==-1&&C!==u;C=x[C])b.push([this.wx(C%nt),this.wx(C/nt|0)]);b.reverse(),b[b.length-1]=a;let A=[],_=o[0],S=o[1],R=0;for(;R<b.length;){let C=R;for(let k=b.length-1;k>R;k--)if(this.clear(_,S,b[k][0],b[k][1],s)){C=k;break}A.push(b[C]),_=b[C][0],S=b[C][1],R=C+1}return A}costAt(t,e){let i=Math.min(nt-1,Math.max(0,this.cx(t))),n=Math.min(nt-1,Math.max(0,this.cx(e)));return this.cost[n*nt+i]}segTime(t,e,i,n){let s=Math.hypot(i-t,n-e);if(s<1e-6)return 0;let o=Math.max(1,Math.ceil(s/(.2*.5))),a=0;for(let l=0;l<o;l++){let c=(l+.5)/o;a+=this.costAt(t+(i-t)*c,e+(n-e)*c)}return a*s/o}pathTime(t,e,i){if(!i)return 1/0;let n=0,s=t,o=e;for(let a of i)n+=this.segTime(s,o,a[0],a[1]),s=a[0],o=a[1];return n}fastPath(t,e,i,n,s=this.open){let o=[t,e];if(!this.free(t,e,s)&&(o=this.nearestFree(t,e,s,6),!o))return null;let a=[i,n];if(!this.free(i,n,s)&&(a=this.nearestFree(i,n,s),!a))return null;let l=this.cx(o[0]),c=this.cx(o[1]),h=this.cx(a[0]),d=this.cx(a[1]),u=c*nt+l,f=d*nt+h,g=this.cost,x=this.minC,m=this.g,p=this.from,M=this.seen,T=this.done,y=this.fresh(),w=this.heap,b=D=>{let P=D%nt,L=D/nt|0,U=Math.abs(P-h),V=Math.abs(L-d);return(Math.max(U,V)+.4142*Math.min(U,V))*x};m[u]=0,p[u]=-1,M[u]=y,w.push(u,b(u));let A=!1;for(;w.size;){let D=w.pop();if(T[D]===y)continue;if(D===f){A=!0;break}T[D]=y;let P=D%nt,L=D/nt|0;for(let U=-1;U<=1;U++)for(let V=-1;V<=1;V++){if(!V&&!U)continue;let Z=P+V,F=L+U;if(Z<0||F<0||Z>=nt||F>=nt)continue;let G=F*nt+Z;if(s[G]!==1||T[G]===y||V&&U&&(s[L*nt+Z]!==1||s[F*nt+P]!==1))continue;let $=m[D]+(V&&U?1.4142:1)*(g[D]+g[G])*.5;(M[G]!==y||$<m[G])&&(M[G]=y,m[G]=$,p[G]=D,w.push(G,$+b(G)))}}if(!A)return null;let _=[o],S=[];for(let D=f;D!==-1&&D!==u;D=p[D])S.push([this.wx(D%nt),this.wx(D/nt|0)]);S.reverse(),S.length?S[S.length-1]=a:S.push(a),_.push(...S);let R=[0];for(let D=1;D<_.length;D++)R.push(R[D-1]+this.segTime(_[D-1][0],_[D-1][1],_[D][0],_[D][1]));let C=[],k=0;for(;k<_.length-1;){let D=_.length-1;for(;D>k+1&&!(this.clear(_[k][0],_[k][1],_[D][0],_[D][1],s)&&this.segTime(_[k][0],_[k][1],_[D][0],_[D][1])<=R[D]-R[k]+.02);D--);C.push(_[D]),k=D}return C}flood(t,e,i=this.open,n=!1){let s=[t,e];if(!this.free(t,e,i)&&(s=this.nearestFree(t,e,i,6),!s))return null;let o=this.cx(s[1])*nt+this.cx(s[0]),a=this.cost,l=new Float32Array(nt*nt).fill(1e9),c=new Int32Array(nt*nt).fill(-1),h=new Uint8Array(nt*nt),d=this.heap;for(d.clear(),l[o]=0,d.push(o,0);d.size;){let u=d.pop();if(h[u])continue;h[u]=1;let f=u%nt,g=u/nt|0;for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){if(!m&&!x)continue;let p=f+m,M=g+x;if(p<0||M<0||p>=nt||M>=nt)continue;let T=M*nt+p;if(i[T]!==1||h[T]||m&&x&&(i[g*nt+p]!==1||i[M*nt+f]!==1))continue;let y=m&&x?1.4142:1;n&&(y*=(a[u]+a[T])*.5);let w=l[u]+y;w<l[T]&&(l[T]=w,c[T]=u,d.push(T,w))}}return{start:s,S:o,g:l,from:c,arr:i,weighted:n}}routeFrom(t,e,i){if(!t)return null;let n=t.arr,s=[e,i];if(!this.free(e,i,n)&&(s=this.nearestFree(e,i,n),!s))return null;let o=this.cx(s[1])*nt+this.cx(s[0]);if(t.g[o]>=1e9)return null;if(!t.weighted&&this.clear(t.start[0],t.start[1],s[0],s[1],n))return[s];let a=[];for(let l=o;l!==-1&&l!==t.S;l=t.from[l])a.push([this.wx(l%nt),this.wx(l/nt|0)]);return a.reverse(),a.length?a[a.length-1]=s:a.push(s),t.weighted?this.pullFast([t.start,...a],n):this.pull(t.start,a,n)}routeTo(t,e,i){if(!t)return null;let n=t.arr,s=[e,i];if(!this.free(e,i,n)&&(s=this.nearestFree(e,i,n,6),!s))return null;let o=this.cx(s[1])*nt+this.cx(s[0]);if(t.g[o]>=1e9)return null;let a=t.start;if(!t.weighted&&this.clear(s[0],s[1],a[0],a[1],n))return[a];let l=[];for(let c=t.from[o];c!==-1&&c!==t.S;c=t.from[c])l.push([this.wx(c%nt),this.wx(c/nt|0)]);return l.push(a),t.weighted?this.pullFast([s,...l],n):this.pull(s,l,n)}pull(t,e,i){let n=[],s=t[0],o=t[1],a=0;for(;a<e.length;){let l=a;for(let c=e.length-1;c>a;c--)if(this.clear(s,o,e[c][0],e[c][1],i)){l=c;break}n.push(e[l]),s=e[l][0],o=e[l][1],a=l+1}return n}pullFast(t,e){let i=[0];for(let o=1;o<t.length;o++)i.push(i[o-1]+this.segTime(t[o-1][0],t[o-1][1],t[o][0],t[o][1]));let n=[],s=0;for(;s<t.length-1;){let o=t.length-1;for(;o>s+1&&!(this.clear(t[s][0],t[s][1],t[o][0],t[o][1],e)&&this.segTime(t[s][0],t[s][1],t[o][0],t[o][1])<=i[o]-i[s]+.02);o--);n.push(t[o]),s=o}return n}length(t,e,i){if(!i)return 1/0;let n=0,s=t,o=e;for(let a of i)n+=Math.hypot(a[0]-s,a[1]-o),s=a[0],o=a[1];return n}},wh=class{constructor(){this.k=[],this.p=[]}clear(){this.k.length=0,this.p.length=0}get size(){return this.k.length}push(t,e){let i=this.k,n=this.p,s=i.length;for(i.push(t),n.push(e);s>0;){let o=s-1>>1;if(n[o]<=e)break;i[s]=i[o],n[s]=n[o],s=o}i[s]=t,n[s]=e}pop(){let t=this.k,e=this.p,i=t[0],n=t.pop(),s=e.pop();if(t.length){let o=0;for(;;){let a=2*o+1,l=a+1,c=o,h=s;if(a<t.length&&e[a]<h&&(c=a,h=e[a]),l<t.length&&e[l]<h&&(c=l,h=e[l]),c===o)break;t[o]=t[c],e[o]=e[c],o=c}t[o]=n,e[o]=s}return i}};var gi=2.4,j_=r=>{for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r},cl=class{constructor(t,e,i,n){this.world=e,this.grid=i,this.audio=n,this.m=Zd(),this.root=this.m.root,this.root.traverse(s=>{s.isMesh&&(s.castShadow=!1)}),t.add(this.root),this.pos=new N,this.heading=Math.PI*1.25,this.speed=0,this.path=[],this.goal=null,this.phase=0,this.lastStep=0,this.mood=null,this.moodT=0,this.holding=null,this.slipT=0,this.avoid=[],this.ground="sand"}get busy(){return this.slipT>0||this.mood==="wipe"}slip(){if(this.slipT>0)return;this.slipT=.85;let t=Math.max(this.speed,1.2)*1.25;this.slideX=Math.sin(this.heading)*t,this.slideZ=Math.cos(this.heading)*t,this.mood=null}place(t,e){let i=this.grid.nearestFree(t,e)||[t,e];this.pos.set(i[0],this.world.groundAt(i[0],i[1]),i[1]),this.path=[],this.goal=null,this.speed=0,this.heading=Math.atan2(-1,-1),this.mood=null,this.sync()}walkTo(t,e){let i=this.grid.path(this.pos.x,this.pos.z,t,e);return!i||!i.length?!1:(this.path=i,this.goal=i[i.length-1],!0)}stop(){this.path=[],this.goal=null}get moving(){return this.path.length>0}remaining(){return this.path.length?this.grid.length(this.pos.x,this.pos.z,this.path):0}replan(){if(this.goal){let t=this.goal;this.walkTo(t[0],t[1])||this.stop()}}setMood(t,e=1.6){this.mood=t,this.moodT=e}update(t,e){if(this.slipT>0)return this.slipping(t,e);let i=0,n=0,s=0;if(this.path.length&&!this.mood){let g=this.path[0],x=g[0]-this.pos.x,m=g[1]-this.pos.z,p=Math.hypot(x,m);for(let M of this.avoid){let T=M.x-this.pos.x,y=M.z-this.pos.z,w=Math.hypot(T,y);if(w>.85||w<.001||(T*x+y*m)/Math.max(p,.001)<-.15)continue;let A=Math.sign(T*m-y*x)||1,_=(.85-w)/.85*1.6;n+=m/Math.max(p,.001)*A*_-T/w*_*.6,s+=-x/Math.max(p,.001)*A*_-y/w*_*.6}if(p<(n||s?.22:.06))this.path.shift(),this.path.length||(this.goal=null);else{i=gi*this.world.speedAt(this.pos.x,this.pos.z)*Math.min(1,.35+p*1.2+(this.path.length>1?1:0));let T=Math.atan2(x,m)-this.heading;for(;T>Math.PI;)T-=Math.PI*2;for(;T<-Math.PI;)T+=Math.PI*2;this.heading+=T*Math.min(1,t*12),i*=1-Math.min(.7,Math.abs(T)/Math.PI)}}if(this.speed+=(i-this.speed)*Math.min(1,t*10),this.speed>.01&&this.path.length){let g=this.path[0],x=g[0]-this.pos.x,m=g[1]-this.pos.z,p=Math.hypot(x,m);if(n||s){x=x/p+n,m=m/p+s;let b=Math.hypot(x,m)||1;x/=b,m/=b,p=Math.max(p,.3)}else x/=p,m/=p;let M=Math.min(p,this.speed*t),T=this.pos.x+x*M,y=this.pos.z+m*M;(n||s)&&(this.heading+=j_(Math.atan2(x,m)-this.heading)*Math.min(1,t*8));let w=this.grid;w.free(T,y)||!w.free(this.pos.x,this.pos.z)?(this.pos.x=T,this.pos.z=y,this.blocked=0):w.free(T,this.pos.z)?this.pos.x=T:w.free(this.pos.x,y)?this.pos.z=y:++this.blocked>3?(this.blocked=0,this.stop()):this.replan()}else this.path.length||(this.speed*=.8);let o=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,t*14);let a=Math.min(1,this.speed/gi),l=this.ground==="mud"||this.ground==="water";this.phase+=t*(4+7*a)*(a>.05?1:0);let c=Math.sin(this.phase*1.5)*.65*(l&&a>.05?Math.min(1,a*2.2):a),h=this.m,d=!1;h.legs[0].rotation.x=c,h.legs[1].rotation.x=-c;let u=l&&a>.05?.75:.45;h.knees[0].rotation.x=(Math.max(0,c)*1.1+.08)*u*2*Math.min(1,a*2),h.knees[1].rotation.x=(Math.max(0,-c)*1.1+.08)*u*2*Math.min(1,a*2),h.elbows[0].rotation.x=h.elbows[1].rotation.x=-.15-.45*a,h.arms[0].rotation.x=-c*.8,h.arms[1].rotation.x=c*.8,h.arms[0].rotation.z=-.35,h.arms[1].rotation.z=.35,h.body.position.y=Math.abs(Math.cos(this.phase*1.5))*.05*a,h.body.rotation.z=Math.sin(this.phase*1.5)*.05*a,h.head.rotation.y=0,h.head.rotation.x=0;let f=Math.floor(this.phase*1.5/Math.PI);if(a>.25&&f!==this.lastStep&&(this.lastStep=f,this.ground=this.world.groundKind(this.pos.x,this.pos.z),this.audio.step(this.ground)),a<.05&&!this.mood&&(h.body.position.y=Math.sin(e*2.2)*.008,h.head.rotation.y=Math.sin(e*.7)*.25),this.mood){this.moodT-=t;let g=e*9;if(this.mood==="cheer"){let x=Math.abs(Math.sin(g*.7));h.body.position.y=x*.16,d=!0,h.arms[0].rotation.z=-2.7,h.arms[1].rotation.z=2.7,h.arms[0].rotation.x=h.arms[1].rotation.x=0,h.elbows[0].rotation.x=h.elbows[1].rotation.x=-.1,h.legs[0].rotation.x=h.legs[1].rotation.x=-.35*x,h.knees[0].rotation.x=h.knees[1].rotation.x=.75*x,this.holding&&this.holding.position.set(this.pos.x,this.pos.y+1.25+h.body.position.y,this.pos.z)}else if(this.mood==="wave")h.arms[1].rotation.z=2.4+Math.sin(g)*.45,h.elbows[1].rotation.x=-.3+Math.sin(g)*.25,h.head.rotation.x=-.25;else if(this.mood==="shrug"){let x=Math.sin(Math.min(1,(1.6-this.moodT)*2)*Math.PI);h.arms[0].rotation.z=-.35-x*.9,h.arms[1].rotation.z=.35+x*.9,h.body.position.y=-x*.03,h.head.rotation.z=x*.15}else if(this.mood==="wipe")h.arms[0].rotation.x=h.arms[1].rotation.x=-1.5+Math.sin(g*1.3)*.2,h.elbows[0].rotation.x=h.elbows[1].rotation.x=-1.2+Math.sin(g*1.3)*.2,h.arms[0].rotation.z=-.5,h.arms[1].rotation.z=.5,h.head.rotation.y=Math.sin(g*.9)*.35,h.legs[0].rotation.x=h.legs[1].rotation.x=0,h.knees[0].rotation.x=h.knees[1].rotation.x=0;else if(this.mood==="throw"){let x=1-Math.max(0,this.moodT)/.45;h.arms[1].rotation.x=-2.8+x*3.2,h.arms[1].rotation.z=.3,h.elbows[1].rotation.x=-.9*(1-x)}else if(this.mood==="dance"){let x=Math.abs(Math.sin(g*.6));h.body.rotation.z=Math.sin(g*.6)*.22,h.body.position.y=x*.12,d=!0,h.knees[0].rotation.x=h.knees[1].rotation.x=.5*x,h.legs[0].rotation.x=h.legs[1].rotation.x=-.25*x,h.arms[0].rotation.z=-1.6-Math.sin(g*.6)*.8,h.arms[1].rotation.z=1.6-Math.sin(g*.6)*.8,this.heading+=t*3}this.moodT<=0&&(this.mood=null,h.head.rotation.z=0,h.body.rotation.z=0)}return this.plant(d),this.sync(),!0}slipping(t,e){this.slipT-=t;let i=Math.max(0,this.slipT/.85),n=this.pos.x+this.slideX*i*t,s=this.pos.z+this.slideZ*i*t;this.grid.free(n,s)&&(this.pos.x=n,this.pos.z=s),this.heading+=t*13*i+t*2,this.speed=0;let a=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(a-this.pos.y)*Math.min(1,t*14);let l=this.m;return l.arms[0].rotation.z=-1.5,l.arms[1].rotation.z=1.5,l.arms[0].rotation.x=l.arms[1].rotation.x=0,l.legs[0].rotation.x=.4,l.legs[1].rotation.x=-.4,l.body.rotation.z=Math.sin(e*20)*.18*i,l.body.position.y=0,l.knees[0].rotation.x=.3,l.knees[1].rotation.x=.1,l.elbows[0].rotation.x=l.elbows[1].rotation.x=-.2,this.slipT<=0&&(this.slipT=0,l.body.rotation.z=0,this.replan()),this.plant(!1),this.sync(),!0}plant(t){let e=this.m,i=t?.28:.28-e.body.position.y;e.legs[0].position.y=e.legs[1].position.y=i}sync(){this.root.position.copy(this.pos),this.root.rotation.y=this.heading}};var hl=(r=0)=>(t,e)=>t+e<r,hi=[{name:"First Beach",kid:{x:4.2,z:4.2},gulls:[{x:-9.5,z:-5},{x:-8.2,z:-8.2},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-1.4,z:-2.2,open:!1,c:0},{t:"rock",x:.2,z:1.6,r:.55},{t:"rock",x:-2.6,z:-.6,r:.45},{t:"rock",x:2.2,z:-3.1,r:.5},{t:"deco",k:"bucket",x:3.2,z:1.2},{t:"deco",k:"star",x:-1.2,z:3.6},{t:"deco",k:"shell",x:-4.2,z:1.8},{t:"deco",k:"shell",x:1.4,z:-1},{t:"deco",k:"weed",x:-3.6,z:-4}],spawn:{near:3.5,far:8}},{name:"Castles",kid:{x:4.4,z:4},gulls:[{x:-9.6,z:-5.6},{x:-8.5,z:-9},{x:-5.4,z:-9.8}],things:[{t:"castle",x:-5,z:3.6},{t:"castle",x:-4,z:2.7},{t:"castle",x:-3,z:1.8},{t:"castle",x:-.6,z:-.4},{t:"castle",x:.4,z:-1.3},{t:"castle",x:1.4,z:-2.2},{t:"castle",x:3.8,z:-4.4},{t:"castle",x:4.8,z:-5.3},{t:"palm",x:-2.2,z:-2.8},{t:"palm",x:2.6,z:2.4,seed:2},{t:"rock",x:-4.6,z:-1.4,r:.5},{t:"rock",x:.8,z:-5,r:.45},{t:"deco",k:"star",x:1.8,z:4.4},{t:"deco",k:"shell",x:-3.4,z:-4.6},{t:"deco",k:"bucket",x:-1,z:2}],mud:[{x:-1.75,z:.75,rx:1.5,rz:1,a:.83},{x:2,z:.5,rx:1.4,rz:.95,a:.4},{x:-3.6,z:-2.6,rx:1.2,rz:.85,a:-.5}],mudAlt:[{from:0,to:{x:2.6,z:-3.3}}],spawn:{near:4,far:9,prefer:hl(-.5),preferChance:.75}},{name:"The Stream",kid:{x:4,z:4.4},gulls:[{x:-9.5,z:-6.5},{x:-7.6,z:-9.2},{x:-4.6,z:-9.8}],stream:{pts:[[-9,8.5],[-4.5,4.6],[-1.6,1.4],[1.4,-1],[4.4,-4.6],[9,-8.5]],w:.95},things:[{t:"bridge",x:.1,z:.25,len:2.7},{t:"rock",x:2.6,z:1.6,r:.5},{t:"rock",x:-3.6,z:-2.4,r:.55},{t:"rock",x:-.8,z:-4.6,r:.45},{t:"palm",x:4.6,z:.6,seed:1},{t:"deco",k:"weed",x:-2,z:3},{t:"deco",k:"star",x:-4.6,z:-.6},{t:"deco",k:"shell",x:2,z:-4.4}],shallows:[{x:2.95,z:-2.8,rx:1.45,rz:.62,a:.69}],shallowsAlt:[{from:0,to:{x:-3.05,z:3}}],mud:[{x:-2.6,z:-1.2,rx:1.4,rz:.95,a:.7},{x:1.6,z:2.4,rx:1,rz:.75,a:-.8}],spawn:{near:4,far:9.5,prefer:hl(-1.6),preferChance:.8}},{name:"Umbrellas",kid:{x:4.4,z:4.4},gulls:[{x:-9.5,z:-5},{x:-7.6,z:-7.6},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-2,z:.4,open:!1,c:0},{t:"umbrella",x:.6,z:-2.4,open:!1,c:1},{t:"umbrella",x:-3.4,z:-3.6,open:!1,c:2},{t:"rock",x:1.6,z:1.8,r:.5},{t:"castle",x:-.6,z:3.2},{t:"castle",x:3,z:-.8},{t:"deco",k:"bucket",x:-.7,z:-2.9},{t:"deco",k:"star",x:2.6,z:-3.6},{t:"deco",k:"shell",x:-4.4,z:1.2}],walks:[{pts:[[3.7,2.3],[.6,-.2],[-3.2,-1.6]],w:.8}],soft:[{x:-2.8,z:2.2,rx:1.6,rz:1,a:-.6},{x:1.8,z:-3.9,rx:1.5,rz:.95,a:-.7}],spawn:{near:4,far:9}},{name:"Garden Gate",kid:{x:4.6,z:4.6},gulls:[{x:-9.5,z:-4.5},{x:-7.4,z:-7.4},{x:-4.5,z:-9.5}],stream:{pts:[[-9,12.2],[-3.4,6.4],[.6,2.6],[3.8,-.4],[6.4,-3],[12,-8.5]],w:.85},fence:{a:[-7.2,3.4],b:[3.4,-7.2],gate:.5,gw:1.5},things:[{t:"bridge",x:1.95,z:1.3,len:2.5},{t:"lifeguard",x:-4.2,z:-4.4},{t:"palm",x:-.4,z:4.6,seed:2},{t:"rock",x:.4,z:-.6,r:.45},{t:"rock",x:-1.6,z:-3.8,r:.5},{t:"deco",k:"shell",x:4.8,z:1.4},{t:"deco",k:"star",x:-2.6,z:-1.6},{t:"deco",k:"weed",x:1.6,z:-4.4}],walks:[{pts:[[.7,.2],[-1.4,-1.4]],w:.8}],mud:[{x:-1.9,z:1,rx:1.3,rz:.95,a:.8},{x:1,z:-1.9,rx:1.3,rz:.95,a:.8}],soft:[{x:-1.2,z:-5.6,rx:1.7,rz:1,a:.3},{x:-5.6,z:-1.4,rx:1,rz:1.6,a:.2}],spawn:{near:4,far:10,prefer:hl(-4.4),preferChance:.7}},{name:"Windy Day",kid:{x:4.2,z:4.4},gulls:[{x:-9.5,z:-7.5},{x:-7.5,z:-9.5},{x:-10,z:-2.5}],wind:{x:.9,z:-.9,strength:1.5,gust:.8},stream:{pts:[[-9,8.2],[-4.2,4],[-1.2,1.4],[1.6,-1.6],[4.6,-4.2],[9,-8.6]],w:.9},pools:[{x:-3.8,z:-1.8,rx:.9,rz:.7}],things:[{t:"bridge",x:.35,z:-.05,len:2.7},{t:"umbrella",x:-1.8,z:-2.6,open:!1,c:3},{t:"umbrella",x:-4.2,z:.6,open:!1,c:0},{t:"umbrella",x:.8,z:-4.6,open:!1,c:1},{t:"palm",x:3.6,z:.6},{t:"rock",x:1.6,z:3.2,r:.5},{t:"castle",x:-2.6,z:-5},{t:"deco",k:"star",x:3,z:-2},{t:"deco",k:"shell",x:-5,z:-3.8},{t:"deco",k:"bucket",x:2.6,z:2}],shallows:[{x:-2.7,z:2.7,rx:1.4,rz:.6,a:.86}],mud:[{x:-.3,z:-2.7,rx:1.3,rz:.9,a:.5},{x:2.6,z:-4.4,rx:1.2,rz:.8,a:-.6},{x:-5,z:.9,rx:1,rz:.75,a:.9}],soft:[{x:-4.8,z:-3.4,rx:1.3,rz:.9,a:.5}],spawn:{near:4,far:10,prefer:hl(-1.8),preferChance:.75}}],Q_=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:3,speed:1.03,poop:4,aim:0,block:0,shoo:!1,dive:.25},{gulls:4,speed:1.06,poop:4,aim:0,block:0,shoo:!0,dive:.3},{gulls:4,speed:1.09,poop:5,aim:.45,block:0,shoo:!0,dive:.35},{gulls:5,speed:1.12,poop:5,aim:.5,block:.5,shoo:!0,dive:.4},{gulls:5,speed:1.15,poop:6,aim:.6,block:.6,shoo:!0,dive:.45}],ty=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:4,speed:1.07,poop:5,aim:0,block:0,shoo:!1,dive:.35},{gulls:4,speed:1.14,poop:6,aim:.3,block:0,shoo:!0,dive:.45},{gulls:5,speed:1.21,poop:7,aim:.55,block:.35,shoo:!0,dive:.5},{gulls:5,speed:1.28,poop:7,aim:.65,block:.6,shoo:!0,dive:.55},{gulls:6,speed:1.35,poop:8,aim:.75,block:.7,shoo:!0,dive:.6}];function Th(r,t=!1){if(r<hi.length)return{...(t?ty:Q_)[r],n:r};let e=r-hi.length+1;return t?{gulls:6,speed:Math.min(1.6,1.35+.0125*e),poop:Math.min(11,8+Math.floor(e/4)),aim:Math.min(.9,.75+.0075*e),block:Math.min(.85,.7+.0075*e),shoo:!0,dive:Math.min(.75,.6+.0075*e),n:r}:{gulls:e>=6?6:5,speed:Math.min(1.3,1.15+.0075*e),poop:Math.min(9,6+Math.floor(e/5)),aim:Math.min(.8,.6+.01*e),block:Math.min(.8,.6+.01*e),shoo:!0,dive:Math.min(.6,.45+.0075*e),n:r}}var Eh=[{x:-7,z:-3},{x:-3,z:-7},{x:-6.6,z:-6.6}];var xi=(r,t)=>r+Math.random()*(t-r),af=(r,t)=>t&&Math.random()<.5?r.map((e,i)=>({...e,...(t.find(n=>n.from===i)||{}).to})):r,ey=[1,2,2,3,3,4],iy=[0,1,1,1,1,1];function cf(r,t,e,i){let n=i[0]-e[0],s=i[1]-e[1],o=n*n+s*s||1,a=Math.max(0,Math.min(1,((r-e[0])*n+(t-e[1])*s)/o));return Math.hypot(r-e[0]-n*a,t-e[1]-s*a)}function lf(r,t,e){let i=1e9;for(let n=0;n<e.length-1;n++)i=Math.min(i,cf(r,t,e[n],e[n+1]));return i}function Ah(r,t=!0,e=!1){let i=t?o=>({...o,x:o.z,z:o.x}):o=>({...o}),n=t?o=>[o[1],o[0]]:o=>[o[0],o[1]],s=o=>({...i(o),a:t?Math.PI/2-(o.a||0):o.a||0});return{...r,mirrored:t!==!!r.mirrored,kid:i(r.kid),gulls:r.gulls.map(i),things:r.things.map(i),stream:r.stream&&{...r.stream,pts:r.stream.pts.map(n)},pools:r.pools&&r.pools.map(i),fence:r.fence&&{...r.fence,a:n(r.fence.a),b:n(r.fence.b)},walks:r.walks&&r.walks.map(o=>({...o,pts:o.pts.map(n)})),shallows:r.shallows&&(e?af(r.shallows,r.shallowsAlt):r.shallows).map(s),mud:r.mud&&(e?af(r.mud,r.mudAlt):r.mud).map(s),soft:r.soft&&r.soft.map(s),wind:r.wind&&(t?{...r.wind,x:r.wind.z,z:r.wind.x}:{...r.wind}),spawn:r.spawn&&t&&r.spawn.prefer?{...r.spawn,prefer:(o=>(a,l)=>o(l,a))(r.spawn.prefer)}:r.spawn}}function hf(r,{beach:t,lap:e=0,little:i=!1,teaching:n=!1,coast:s}){if(n)return{...r,mirrored:!1};let o=Ah(r,Math.random()<.5,!0),a=o.kid,l=(x,m,p)=>o.stream&&lf(x,m,o.stream.pts)<o.stream.w+p||(o.pools||[]).some(M=>Math.hypot((x-M.x)/(M.rx+p),(m-M.z)/(M.rz+p))<1),c=(x,m,p)=>(o.walks||[]).some(M=>lf(x,m,M.pts)<M.w/2+p),h=(x,m,p)=>o.fence&&cf(x,m,o.fence.a,o.fence.b)<p,d=(x,m,p,M)=>o.things.some(T=>T!==M&&T.t!=="deco"&&Math.hypot(x-T.x,m-T.z)<p);for(let x of o.things){let m={rock:.4,deco:.5,palm:.35,umbrella:.35}[x.t];if(m)for(let p=0;p<6;p++){let M=x.x+xi(-m,m),T=x.z+xi(-m,m);if(!(s(M,T)<1.2||Math.hypot(M-a.x,T-a.z)<1.4||l(M,T,.5)||h(M,T,.6)||c(M,T,.4)||d(M,T,x.t==="deco"?.3:1,x))){x.x=M,x.z=T;break}}}let u=i?[.85,1.1]:[.9,1.25];for(let x of[...o.mud||[],...o.soft||[]]){let m=x.x+xi(-.45,.45),p=x.z+xi(-.45,.45);Math.hypot(m-a.x,p-a.z)>1.6&&(x.x=m,x.z=p),x.rx*=xi(u[0],u[1]),x.rz*=xi(u[0],u[1]),x.a+=xi(-.35,.35)}let f=(i?iy:ey)[t]+(i?0:Math.min(2,e));t===0&&!e&&(f=i?0:1);let g=[...o.mud||[],...o.soft||[]];for(let x=0,m=0;x<f&&m<200;m++){let p=xi(-5,5),M=xi(-3.2,2.6),T=(p+M)/Math.SQRT2*.95,y=(M-p)/Math.SQRT2*.95;if(s(T,y)<1.4||Math.hypot(T-a.x,y-a.z)<2.2||l(T,y,.9)||c(T,y,.8)||h(T,y,.9)||d(T,y,1)||g.some(A=>Math.hypot(T-A.x,y-A.z)<Math.max(A.rx,A.rz)+.9))continue;let w=Math.random()<(i?.6:.35),b={x:T,z:y,rx:xi(.8,1.35),rz:xi(.6,.95),a:xi(0,Math.PI)};w?(o.soft=o.soft||[]).push(b):(o.mud=o.mud||[]).push(b),g.push(b),x++}return o}var Xr=[{id:"pinwheel",from:2},{id:"brolly",from:4},{id:"chips",from:7}],df=r=>Xr.filter(t=>r>=t.from).length,ny={big:5.5,little:8},sy=1.7,ry=2.8,oy=1.5,uf=30,ay=9,ly={big:3,little:4},cy={big:3.2,little:4.5},hy={pinwheel:`<svg viewBox="0 0 48 48"><path d="M24 24 V44" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <g stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"><path d="M24 24 L24 6 L34 14 Z" fill="#ff6f61"/><path d="M24 24 L42 24 L34 34 Z" fill="#5fb8f0"/>
    <path d="M24 24 L24 42 L14 34 Z" fill="#ffc21a"/><path d="M24 24 L6 24 L14 14 Z" fill="#72c04c"/></g><circle cx="24" cy="24" r="3" fill="#fff" stroke="#2a2118" stroke-width="2"/></svg>`,brolly:`<svg viewBox="0 0 48 48"><path d="M24 12 V40 q0 4 -4 4 q-3 0 -3 -3" fill="none" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M4 24 Q24 -4 44 24 Q39 20 34 24 Q29 20 24 24 Q19 20 14 24 Q9 20 4 24 Z" fill="#ff6f61" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 9 Q18 14 14 24 M24 9 Q30 14 34 24" fill="none" stroke="#fff3d6" stroke-width="2.5"/></svg>`,chips:`<svg viewBox="0 0 48 48"><path d="M12 8 L36 8 L38 42 L10 42 Z" fill="#e94b3c" stroke="#2a2118" stroke-width="3" stroke-linejoin="round"/>
    <path d="M11 20 H37 V30 H11 Z" fill="#ffd23f" stroke="#2a2118" stroke-width="2"/><path d="M12 8 l3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3" fill="none" stroke="#2a2118" stroke-width="2"/>
    <circle cx="19" cy="25" r="2.2" fill="#e09a2a"/><circle cx="27" cy="24" r="2.2" fill="#e09a2a"/><circle cx="31" cy="27" r="1.6" fill="#e09a2a"/></svg>`},uy=`
#bag{position:fixed;left:calc(env(safe-area-inset-left,0px) + 12px);top:calc(50% - 55px);z-index:7;display:flex;flex-direction:column;gap:8px;pointer-events:none}
#bag button{pointer-events:auto;width:clamp(50px,10vmin,70px);height:clamp(50px,10vmin,70px);border-radius:50%;background:#fff8ec;border:3px solid #2a2118;
  box-shadow:0 4px 0 #2a2118;padding:6px;display:none;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent;transition:transform .15s}
#bag button.have{display:block}
#bag button svg{width:100%;height:100%;display:block}
#bag button.used{opacity:.35;box-shadow:none;transform:translateY(4px)}
#bag button.armed{background:#ffd23f;transform:scale(1.12);animation:bag-arm .9s ease-in-out infinite}
#bag button.new{animation:bag-new 1s cubic-bezier(.3,1.7,.5,1)}
@keyframes bag-arm{50%{transform:scale(1.2)}}
@keyframes bag-new{0%{transform:scale(.3) rotate(-30deg)}60%{transform:scale(1.3) rotate(8deg)}100%{transform:scale(1)}}
`;function dy(){let r=new zt;r.add(de((e,i)=>{e.add(Se(.022,.022,.75,8),i.stick,0,.375,0)},.012));let t=new zt;return t.position.set(0,.78,.04),r.add(t),t.add(de((e,i)=>{let n=[i.umbA,i.umbC,i.umbD,i.leaf];for(let s=0;s<4;s++){let o=new ae,a=[0,0,0,0,.24,0,.17,.1,.03];o.setAttribute("position",new Ht(a,3)),o.computeVertexNormals(),e.add(o,n[s],0,0,0,0,0,-s*Math.PI/2,!1)}},0)),t.add(de((e,i)=>{e.add(ie(.035),i.white,0,0,.02)},.01)),{root:r,blades:t}}function fy(){let r=new zt;return r.add(de((t,e)=>{t.add(ne(.24,.3,.09),e.red,0,.13,0,-.5,0,.2),t.add(ne(.245,.09,.095),e.hat,0,.13,0,-.5,0,.2,!1);for(let i=0;i<6;i++){let n=i*1.1+.4,s=.2+i%3*.07;t.add(ie(.035,1.2,.4,1),e.spade,Math.cos(n)*s,.015,Math.sin(n)*s,0,0,0,!1)}},.014)),{root:r}}var ul=class{constructor(t){if(this.game=t,this.group=new zt,t.scene.add(this.group),this.kit={},this.armed=null,this.flying=[],this.placed=[],this.buttons={},this.used=0,typeof document>"u")return;let e=document.createElement("style");e.textContent=uy,document.head.appendChild(e);let i=document.createElement("div");i.id="bag";for(let n of Xr){let s=document.createElement("button");s.innerHTML=hy[n.id],s.setAttribute&&s.setAttribute("aria-label",n.id),s.addEventListener("pointerdown",o=>{o.preventDefault&&o.preventDefault(),o.stopPropagation&&o.stopPropagation(),this.press(n.id)}),i.appendChild(s),this.buttons[n.id]=s}document.body.appendChild(i),this.bag=i}get little(){return this.game.mode==="little"}unlocked(t){return Xr.filter(e=>t>=e.from).map(e=>e.id)}reset(t){for(let i of this.placed)this.remove(i);for(let i of this.flying)this.group.remove(i.obj.root);this.placed=[],this.flying=[],this.armed=null,this.used=0;let e=this.unlocked(t);this.kit={};for(let i of e)this.kit[i]=1;for(let i of Xr){let n=this.buttons[i.id];!n||!n.classList||(n.classList.toggle("have",e.includes(i.id)),n.classList.remove("used","armed"))}this.newOnes=e.filter(i=>!this.game.tut.done.has(i))}screenOf(t){let e=this.buttons[t];if(!e||!e.getBoundingClientRect)return null;let i=e.getBoundingClientRect();return i.width?{sx:i.left+i.width/2,sy:i.top+i.height/2}:null}press(t){let e=this.game;if(this.kit[t]){if(e.tut.step&&e.tut.step.id===t)e.learned(t);else if(e.paused)return;this.armed=this.armed===t?null:t;for(let i of Xr){let n=this.buttons[i.id];n&&n.classList&&n.classList.toggle("armed",this.armed===i.id)}e.audio.tap()}}throwAt(t,e){let i=this.game,n=this.armed;if(!n||!this.kit[n]||i.paused)return!1;let s=i.kid.pos,o=ny[i.mode]||5.5,a=t-s.x,l=e-s.z,c=Math.hypot(a,l);c>o&&(t=s.x+a/c*o,e=s.z+l/c*o,c=o);let h=!1;for(let x=0;x<=10;x++){let m=1-x/10,p=s.x+(t-s.x)*m,M=s.z+(e-s.z)*m;if(i.grid.free(p,M)&&i.world.heightAt(p,M)>-.02){t=p,e=M,h=!0;break}}if(!h)return!1;this.kit[n]--,this.used++,this.armed=null;let d=this.buttons[n];d&&d.classList&&(d.classList.remove("armed"),this.kit[n]||d.classList.add("used"));let u=n==="pinwheel"?dy():n==="brolly"?al(1):fy();n==="brolly"&&(u.set(0),u.root.scale.setScalar(.55));let f=new N(s.x,s.y+.9,s.z);u.root.position.copy(f),this.group.add(u.root);let g=.35+Math.min(.35,c*.05);return this.flying.push({id:n,obj:u,from:f,x:t,z:e,t:0,T:g}),i.kid.heading=Math.atan2(t-s.x,e-s.z),i.kid.setMood("throw",.45),i.audio.flap(.35,0),!0}remove(t){if(this.group.remove(t.obj.root),t.shadow&&this.group.remove(t.shadow),t.block){let e=this.game.world.gullBlocks.indexOf(t.block);e>=0&&this.game.world.gullBlocks.splice(e,1)}if(t.id==="chips")for(let e of this.game.gulls)e.snack===t.lure&&e.endSnack&&e.endSnack()}land(t){let e=this.game,i=e.world,n=i.groundAt(t.x,t.z),s={id:t.id,x:t.x,z:t.z,y:n,obj:t.obj,t:0,state:"on"};if(t.obj.root.position.set(t.x,n,t.z),t.obj.root.rotation.set(0,Math.random()*Math.PI*2,0),t.id==="brolly")t.obj.root.scale.setScalar(1),t.obj.root.rotation.y=0,s.v=0,s.block={x:t.x,z:t.z,r:1.35,h:2.7,on:()=>s.v>.5,soft:()=>s.v},i.gullBlocks.push(s.block);else if(t.id==="chips"){s.lure={x:t.x,z:t.z,t:0,max:cy[e.mode]||3.2,on:()=>s.state==="on"};let o=e.gulls.filter(a=>!a.carrying&&a.state!=="away"&&a.state!=="cheer"&&a.state!=="snack"&&Math.hypot(a.pos.x-t.x,a.pos.z-t.z)<ay).sort((a,l)=>Math.hypot(a.pos.x-t.x,a.pos.z-t.z)-Math.hypot(l.pos.x-t.x,l.pos.z-t.z)).slice(0,ly[e.mode]||3);o.forEach((a,l)=>a.goSnack(s.lure,l)),s.n=o.length,this.lured=(this.lured||0)+o.length}s.shadow=es(.25,.25),s.shadow.position.set(t.x,n+.013,t.z),this.group.add(s.shadow),this.placed.push(s),e.fx.burst(t.x,n+.2,t.z,6),e.audio.tap()}update(t,e){let i=this.game;for(let n=this.flying.length-1;n>=0;n--){let s=this.flying[n];s.t+=t;let o=Math.min(1,s.t/s.T),a=i.world.groundAt(s.x,s.z),l=s.obj.root;l.position.set(s.from.x+(s.x-s.from.x)*o,s.from.y+(a-s.from.y)*o+Math.sin(o*Math.PI)*1.3,s.from.z+(s.z-s.from.z)*o),l.rotation.x=o*6,o>=1&&(this.flying.splice(n,1),l.rotation.x=0,this.land(s))}for(let n=this.placed.length-1;n>=0;n--){let s=this.placed[n];if(s.t+=t,s.id==="pinwheel"){if(s.spin=(s.spin||.6)+(s.state==="whirr"?t*30:0),s.obj.blades.rotation.z-=t*s.spin,s.state==="on"){if(i.gulls.find(a=>this.scary(a,s)&&Math.hypot(a.pos.x-s.x,a.pos.z-s.z)<sy)){s.state="whirr",s.t=0;for(let a of i.gulls)!this.scary(a,s)||Math.hypot(a.pos.x-s.x,a.pos.z-s.z)>ry||(a.state==="block"&&(a.state="roam",a.roamWalkT=.5),a.spinOut(a.pos.x-s.x,a.pos.z-s.z,"scare")&&(i.delayGull(a,oy),this.scared=(this.scared||0)+1));i.audio.bonk(0),i.fx.burst(s.x,s.y+.8,s.z,12)}}else if(s.t>1.2){let o=Math.min(1,(s.t-1.2)/.6);s.obj.root.rotation.z=o*1.2,s.obj.root.position.y=s.y-o*.5,o>=1&&(this.remove(s),this.placed.splice(n,1))}}else if(s.id==="brolly"){let o=s.t<uf;if(s.v+=((o?1:0)-s.v)*Math.min(1,t*6),s.obj.set(s.v),!o&&s.v<.05){let a=Math.min(1,(s.t-uf-.6)/.5);a>0&&s.obj.root.scale.setScalar(Math.max(.01,1-a)),a>=1&&(this.remove(s),this.placed.splice(n,1))}}else if(s.id==="chips"&&(s.state==="on"&&s.t>s.lure.max+2.5&&(s.state="gone"),s.state==="gone")){let o=Math.min(1,(s.t-s.lure.max-2.5)/.5);s.obj.root.scale.setScalar(Math.max(.01,1-o)),o>=1&&(this.remove(s),this.placed.splice(n,1))}}}scary(t,e){return t.spinT>0||t.carrying||t.state==="away"||t.state==="cheer"||t.state==="snack"?!1:t.pos.y-e.y<2.4}};var Ci=hi.length;function dl(...r){let t=2166136261;for(let e of r)t^=(e>>>0)+2654435769+(t<<6)+(t>>>2),t=Math.imul(t,16777619)>>>0;return t>>>0}function Ih(r){let t=r>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+e()*(n-i),e.int=(i,n)=>Math.floor(i+e()*(n-i+1)),e.pick=i=>i[Math.floor(e()*i.length)],e}var ff=(r=0)=>(t,e)=>t+e<r,$s=new Map;function py(r){let t=of(r),e=new Zs(t);return e.rebuild(),{w:t,g:e}}function my(r,t,e,i,n=28){let s=r.spawn,o=r.kid,a=[];for(let l=0;l<600&&a.length<n;l++){let c=i.range(-6.4,6.4),h=i.range(-6.4,6.4);if(!e.free(c,h,e.best)||t.coast(c,h)<.9||s.prefer&&!s.prefer(c,h)&&l<450)continue;let d=Math.hypot(c-o.x,h-o.z);d<s.near||d>s.far||t.speedAt(c,h)<.95||t.toggles.some(u=>u.kind==="umbrella"&&Math.hypot(c-u.x,h-u.z)<1.6)||a.push([c,h])}return a}function gy(r,t=1){let{w:e,g:i}=py(r),n=Ih(t^1540483477),s=r.kid,o=i.n,a={startOpen:i.free(s.x,s.z,i.best)&&i.free(s.x,s.z,i.open)},l=0,c=0;for(let b=0;b<i.best.length;b++)l+=i.best[b],e.coast(i.wx(b%o),i.wx(b/o|0))>.25&&c++;a.open=l,a.room=l/Math.max(1,c);let h=i.flood(s.x,s.z,i.best),d=i.flood(s.x,s.z,i.best,!0),u=i.flood(s.x,s.z,i.open),f=0;if(h)for(let b=0;b<h.g.length;b++)h.g[b]<1e9&&f++;a.reach=f/Math.max(1,l);let g=a.startOpen?my(r,e,i,n):[];a.spots=g.length;let x=0,m=0,p=0,M=0,T=0;for(let[b,A]of g){let _=i.routeFrom(h,b,A),S=i.routeFrom(d,b,A),R=i.pathTime(s.x,s.z,_)/gi,C=i.pathTime(s.x,s.z,S)/gi;if(!isFinite(R)||!isFinite(C)){p=1e9;continue}x+=Math.max(0,R-C),m+=C,p=Math.max(p,C),R-C>.4&&M++,(!u||u.g[i.cx(A)*o+i.cx(b)]>=1e9)&&T++}let y=Math.max(1,g.length);if(a.gap=x/y,a.gapShare=M/y,a.quick=m/y,a.maxQuick=p,a.shut=T/y,a.ways=0,g.length>=4){let b=new Uint8Array(i.best),A=0,_=0,S=g.slice().sort((C,k)=>C[0]+C[1]-(k[0]+k[1]))[Math.floor(g.length/2)],R=i.routeFrom(d,S[0],S[1]);if(R){let C=s.x,k=s.z;for(let P of R){let L=Math.ceil(Math.hypot(P[0]-C,P[1]-k)/.1);for(let U=0;U<=L;U++){let V=C+(P[0]-C)*U/L,Z=k+(P[1]-k)*U/L;if(!(Math.hypot(V-s.x,Z-s.z)<1.3))for(let F=-4;F<=4;F++)for(let G=-4;G<=4;G++){if(G*G+F*F>16)continue;let $=i.cx(V)+G,rt=i.cx(Z)+F;$>=0&&rt>=0&&$<o&&rt<o&&(b[rt*o+$]=0)}}C=P[0],k=P[1]}let D=i.flood(s.x,s.z,b);for(let[P,L]of g){let U=i.cx(L)*o+i.cx(P);b[U]&&(_++,D&&D.g[U]<1e9&&A++)}a.ways=_?A/_:0}}let w=r.things.filter(b=>ci.footprint(b)>.1);a.things=w.length,a.overlap=0;for(let b=0;b<w.length;b++)for(let A=b+1;A<w.length;A++){let _=w[b],S=w[A];_.t==="castle"&&S.t==="castle"||Math.hypot(_.x-S.x,_.z-S.z)<ci.footprint(_)+ci.footprint(S)+.12&&a.overlap++}return Object.defineProperty(a,"grid",{value:{base:i.base,baseCost:i.baseCost,touch:i.touch,baseFor:i.baseFor},enumerable:!1}),a.hard=a.gap+.06*a.quick+.5*a.shut+.4*(1-Math.min(1,a.room/.85)),a}var Ch={big:{from:1,step:.04,cap:1.8,width:.35,gap:[.35,.02,.75],share:.3,kit:.06},little:{from:.55,step:.03,cap:.9,width:.25,gap:[.15,.01,.3],share:.12,kit:0}};function pf(r,t){let e=Ch[t?"little":"big"],i=r-Ci,n=Math.min(e.cap,e.from+e.step*i+e.kit*df(r));return[n,n+e.width]}var mf={start:r=>r.startOpen,reach:r=>r.reach>=.97,room:r=>r.room>=.66,spots:r=>r.spots>=20,ways:r=>r.ways>=.5,route:(r,t,e)=>{let i=Ch[e?"little":"big"].gap;return r.gap>=Math.min(i[2],i[0]+i[1]*(t-Ci))&&r.gapShare>=Ch[e?"little":"big"].share},fair:r=>r.maxQuick<=6.8,clutter:r=>r.overlap===0&&r.things<=34,fresh:(r,t,e,i,n)=>i.theme!==n,harder:(r,t,e)=>{let[i,n]=pf(t,e);return r.hard>=i&&r.hard<n}},xy=Object.keys(mf),_y=["start","reach","room","spots","ways","clutter"];function yy(r,t,e,i,n){return xy.filter(s=>!mf[s](t,e,i,r,n))}var fl=Math.SQRT1_2,Oe=(r,t)=>({x:(r+t)*fl,z:(r-t)*fl}),Nn=(r,t)=>ci.prototype.coast.call({flip:!1},r,t),qr=Math.PI/4,gf={wall:"Castle Wall",stream:"Bridge and Ford",fence:"Long Fence",pools:"Rock Pools",boardwalk:"Boardwalk Dunes"},vy=Object.keys(gf);function xf(r,t){let e=t-Ci;if(e<0)return null;let i=o=>{let a=Ih(dl(r,77,o)),l=vy.slice();for(let c=l.length-1;c>0;c--){let h=Math.floor(a()*(c+1));[l[c],l[h]]=[l[h],l[c]]}return l},n=Math.floor(e/5),s=i(n);return n>0&&s[0]===i(n-1)[4]&&([s[0],s[1]]=[s[1],s[0]]),s[e%5]}function Rh(r,t,e){let i=1e9;for(let n=0;n<r.length-1;n++){let[s,o]=r[n],[a,l]=r[n+1],c=a-s,h=l-o,d=c*c+h*h,u=Math.max(0,Math.min(1,((t-s)*c+(e-o)*h)/d));i=Math.min(i,Math.hypot(t-s-c*u,e-o-h*u))}return i}function My(r,t,e,i,n){let s=Ih(dl(t,r,e)),o=xf(t,r),a=Math.min(1,(r-Ci)/20),l=s.range(6,6.35),c=s.range(-.35,.35),h={name:`${gf[o]} (level ${r+1})`,theme:o,made:{n:r,run:t,a:e},kid:Oe(l,c),gulls:s.pick(hi).gulls.map(A=>({...A})),things:[],mud:[],soft:[],shallows:[],pools:[],walks:[]},d=h.kid,u=[],f=(A,_,S)=>h.stream&&Rh(h.stream.pts,A,_)<h.stream.w+S||h.pools.some(R=>Math.hypot((A-R.x)/(R.rx+S),(_-R.z)/(R.rz+S))<1)||h.fence&&Rh([h.fence.a,h.fence.b],A,_)<S+.2||h.walks.some(R=>Rh(R.pts,A,_)<R.w/2+S)?!1:!u.some(R=>Math.hypot(A-R.x,_-R.z)<R.r+S),g=(A,_)=>{h.things.push(A),u.push({x:A.x,z:A.z,r:_})},x=(A,_,S,R=40,C=[-5.5,4.2])=>{for(let k=0;k<R;k++){let D=Oe(s.range(C[0],C[1]),s.range(-5.5,5.5));if(!(Nn(D.x,D.z)<1.2||Math.hypot(D.x-d.x,D.z-d.z)<1.8||!f(D.x,D.z,_+S)))return g(A(D),_),D}return null};u.push({x:d.x,z:d.z,r:1.2});let m=s.range(-1.2,1),p=a>.25&&s()<.35+.4*a;p&&(m=s.range(.6,1.4));let M=[o];p&&M.push(s.pick(["wall","pools","stream"].filter(A=>A!==o&&!(o==="stream"&&A==="stream")))),M.forEach((A,_)=>{let S=_===0?m:s.range(-3.9,-2.9),R=[],C=s.range(0,6),k=(D,P,L,U)=>{for(let V=0;V<60&&R.length<D;V++){let Z=s.range(P,L);R.every(F=>Math.abs(F-Z)>U)&&R.push(Z)}return R};if(A==="wall"){k(a>.55||_?2:s.int(2,3),-4.6,4.6,2.8);for(let L=-10;L<=10;L+=1.3){if(R.some(V=>Math.abs(L-V)<1.05))continue;let U=Oe(S+.3*Math.sin(L*.6+C),L);Nn(U.x,U.z)<-.15||g({t:"castle",...U},.48)}let D=s.pick(R),P=Oe(S+.3*Math.sin(D*.6+C),D);h.mud.push({...P,rx:s.range(1.3,1.6),rz:s.range(.85,1.05),a:qr+s.range(-.2,.2)})}else if(A==="pools"){k(a>.55||_?2:3,-4.4,4.4,2.8);let D=-8;for(;D<8;){let P=s.range(1.6,2.4),L=D+P/2;if(!R.some(U=>Math.abs(L-U)<1.1+P/2)){let U=Oe(S+s.range(-.3,.3),L);Nn(U.x,U.z)>.6?(h.pools.push({...U,rx:P*.42,rz:s.range(.6,.85),a:0}),u.push({x:U.x,z:U.z,r:P*.45})):Nn(U.x,U.z)>-.4&&g({t:"rock",...U,r:.55},.55)}D+=P*.82}for(let P of h.pools){let L=(P.rx+P.rz)/2;P.rx=P.rz=L}}else if(A==="stream"){let D=[];for(let U=-13;U<=13.01;U+=3.25){let V=Oe(S+.55*Math.sin(U*.33+C),U);D.push([V.x,V.z])}h.stream={pts:D,w:s.range(.85,.95)};let P=s.range(-2.8,2.8),L=Oe(S+.55*Math.sin(P*.33+C),P);h.things.push({t:"bridge",x:L.x,z:L.z,len:2.7}),u.push({x:L.x,z:L.z,r:1.6});for(let U=0;U<30;U++){let V=s.range(-5,5);if(Math.abs(V-P)<3.4)continue;let Z=Oe(S+.55*Math.sin(V*.33+C),V);if(Nn(Z.x,Z.z)<1.6)continue;let F=.55*.33*Math.cos(V*.33+C);h.shallows.push({...Z,rx:s.range(1.4,1.55),rz:s.range(.58,.66),a:qr-Math.atan(F)}),u.push({x:Z.x,z:Z.z,r:1.5});break}}else if(A==="fence"){let D=s.range(2.6,4.2),P=s()<.5?1:-1,L=Oe(S,-12*P),U=Oe(S,D*P),V=s.range(-3.2,D-2);h.fence={a:[L.x,L.z],b:[U.x,U.z],gate:(V+12)/(D+12),gw:1.5};let Z=Oe(S,V*P);u.push({x:Z.x,z:Z.z,r:1.2});let F=s()<.5?Oe(S+1,V*P):Oe(S+.2,(D+1.1)*P);Nn(F.x,F.z)>.8&&h.mud.push({...F,rx:s.range(1.1,1.4),rz:s.range(.8,1),a:qr+s.range(-.3,.3)})}else if(A==="boardwalk"){let D=s()<.5?1:-1,P=s.range(.75,.85),L=[[l-1.6,c],[l-4,2.2*D],[l-7,-1.6*D],[l-9.6,1.4*D]].map(([U,V])=>{let Z=Oe(U,V);return[Z.x,Z.z]});h.walks.push({pts:L,w:P});for(let[U,V]of[[2.6,-.6*D],[-.6,.6*D],[-3.4,0]]){let Z=Oe(U+s.range(-.3,.3),V);f(Z.x,Z.z,.4)&&(s()<.6?h.soft:h.mud).push({...Z,rx:s.range(1.2,1.6),rz:s.range(.8,1.05),a:-qr+s.range(-.3,.3)})}}});let T=o==="boardwalk"?-1.5:m-.7;h.spawn={near:4,far:10,farK:T/fl,prefer:ff(T/fl),preferChance:.75};let y=Math.max(0,Math.round((i?1+a:2+3.5*a)*n)),w=i?1:1+.25*a;for(let A=0,_=0;A<y&&_<120;_++){let S=Oe(s.range(-5,3.6),s.range(-4.6,4.6));if(Nn(S.x,S.z)<1.4||Math.hypot(S.x-d.x,S.z-d.z)<2.2||!f(S.x,S.z,.9)||[...h.mud,...h.soft,...h.shallows].some(C=>Math.hypot(S.x-C.x,S.z-C.z)<Math.max(C.rx,C.rz)+1))continue;let R={...S,rx:s.range(.8,1.35)*w*Math.min(1.25,Math.max(.8,n)),rz:s.range(.6,.95)*w,a:s.range(0,Math.PI)};(s()<(i?.6:.35)?h.soft:h.mud).push(R),A++}for(let A=Math.round((n-1.1)*(i?1.5:3)),_=0;A>0&&_<60;_++){let S=Oe(s.range(Math.min(m,0)-3.5,3.4),c+s.range(-1.6,1.6));Nn(S.x,S.z)<1.4||Math.hypot(S.x-d.x,S.z-d.z)<2||!f(S.x,S.z,.7)||[...h.mud,...h.soft,...h.shallows].some(R=>Math.hypot(S.x-R.x,S.z-R.z)<Math.max(R.rx,R.rz)+.4)||(h.mud.push({...S,rx:s.range(1,1.4),rz:s.range(.7,.95),a:-qr+s.range(-.4,.4)}),A--)}let b=s.int(o==="boardwalk"?2:1,3);for(let A=0;A<b;A++)x(_=>({t:"umbrella",..._,open:!1,c:s.int(0,3)}),.4,.9,40,[-5,2]);for(let A=s.int(1,3);A>0;A--){let _=s.range(.4,.55);x(S=>({t:"rock",...S,r:_}),_,.35)}for(let A=s.int(0,2);A>0;A--)x(_=>({t:"palm",..._,seed:s.int(0,2)}),.25,.6);s()<.25&&x(A=>({t:"lifeguard",...A}),.75,.6,30,[-5,-1.5]);for(let A=s.int(4,7);A>0;A--)x(_=>({t:"deco",k:s.pick(["shell","star","weed","bucket","shell"]),..._}),.2,.15,20,[-6,5]);if(a>.15&&s()<.3){let A=s.range(0,Math.PI*2);h.wind={x:Math.cos(A),z:Math.sin(A),strength:s.range(1.1,1.6),gust:s.range(.5,.85)}}for(let A of["mud","soft","shallows","pools","walks"])h[A].length||delete h[A];return h.things.length||delete h.things,h.things=h.things||[],s()<.5?Ah(h):{...h,mirrored:!1}}var by=20,Sy=500;function _f(r,{run:t=1,visit:e=0,little:i=!1}={}){let n=`${t}/${r}/${e}/${i?"L":"B"}`;if($s.has(n))return $s.get(n);let s=r-1>=Ci?xf(t,r-1):null,[o,a]=pf(r,i),l=1,c=null,h=typeof performance<"u"?performance.now():0,d=0;for(let f=0;f<by;f++){d++;let g=My(r,t,dl(e,f),i,l),x=gy(g,dl(t,r,f)),m=yy(g,x,r,i,s),p=m.length*10+(m.includes("harder")?Math.abs(x.hard-(o+a)/2):0)+(_y.some(M=>m.includes(M))?1e3:0);if((!c||p<c.score)&&(c={L:g,m:x,fails:m,score:p}),!m.length||h&&performance.now()-h>Sy&&c.score<100)break;(x.hard<o||x.hard>=a)&&(l=Math.max(.3,Math.min(2.6,l*Math.max(.6,Math.min(1.8,((o+a)/2/Math.max(.2,x.hard))**2)))))}let u={...c,tries:d,ms:(typeof performance<"u"?performance.now():0)-h,band:[o,a]};return u.L.check={fails:u.fails,hard:+u.m.hard.toFixed(2),band:[+o.toFixed(2),+a.toFixed(2)],tries:d},u.grid=u.m.grid,$s.size>6&&$s.delete($s.keys().next().value),$s.set(n,u),u}function yf(r){return r.spawn&&r.spawn.farK!=null&&(r.spawn.prefer=ff(r.spawn.farK)),r}var vf=(r,t,e,i)=>`${t}/${r}/${e}/${i?"L":"B"}`,pl=class{constructor(){this.ready=new Map,this.asked=new Map,this.id=0,this.w=null;try{if(typeof Worker>"u")return;this.w=new Worker(new URL("./genworker.js",import.meta.url),{type:"module"}),this.w.onmessage=t=>this.got(t.data),this.w.onerror=()=>this.stop(),this.w.onmessageerror=()=>this.stop()}catch{this.w=null}}stop(){if(this.w)try{this.w.terminate()}catch{}this.w=null,this.asked.clear()}ask(t,e,i,n){if(!this.w)return;let s=vf(t,e,i,n);if(this.ready.has(s)||[...this.asked.values()].includes(s))return;let o=++this.id;this.asked.set(o,s);try{this.w.postMessage({id:o,n:t,run:e,visit:i,little:n})}catch{this.stop()}}got(t){if(!t||!this.asked.has(t.id))return;let e=this.asked.get(t.id);if(this.asked.delete(t.id),!!t.ok)for(this.ready.set(e,t);this.ready.size>4;)this.ready.delete(this.ready.keys().next().value)}take(t,e,i,n){let s=vf(t,e,i,n),o=this.ready.get(s);if(!o)return null;this.ready.delete(s);let a=yf(o.L);return{L:a,fails:o.fails,tries:o.tries,ms:o.ms,band:o.band,pre:!0,grid:o.grid&&{...o.grid,baseFor:a}}}};var Mf=9,wy=16,Ty=9,Ey=25,Ay=`
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;function Ry(){let r=document.createElement("canvas");r.width=r.height=128;let t=r.getContext("2d");if(!t||!t.beginPath)return null;t.translate(64,64);let e=(i,n,s,o)=>{t.beginPath();for(let a=0;a<=n;a++){let l=a/n*Math.PI*2,c=i*(1+s*Math.sin(l*5+o)*Math.cos(l*3-o));a?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}t.closePath()};t.lineWidth=5,t.strokeStyle="#2a2118",t.fillStyle="#fbfaf4",e(40,60,.18,1.3),t.fill(),t.stroke();for(let[i,n,s]of[[44,-10,9],[-38,26,7],[12,46,8],[-30,-38,6]])t.beginPath(),t.arc(i,n,s,0,Math.PI*2),t.fill(),t.stroke();return t.fillStyle="#d8dccf",e(20,40,.25,4.1),t.fill(),t.fillStyle="#8a8f7a",t.beginPath(),t.arc(4,-2,6,0,Math.PI*2),t.fill(),new bn(r)}var Cy=r=>{let t=[];for(let e=0;e<24;e++){let i=e/24*Math.PI*2,n=40*(1+.2*Math.sin(i*5+r)*Math.cos(i*3-r));t.push(`${(50+Math.cos(i)*n).toFixed(1)},${(50+Math.sin(i)*n).toFixed(1)}`)}return`<svg viewBox="0 0 100 100"><polygon points="${t.join(" ")}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44+r*3)%60+20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`},Yr=class r{constructor(t,e,i,n){this.scene=t,this.world=e,this.audio=i,this.fx=n,this.drops=[],this.splats=[],this.tex=Ry(),this.splatGeo=new Ke(.62,.62).rotateX(-Math.PI/2);let s=document.createElement("style");s.textContent=Ay,document.head.appendChild(s),this.eyes=document.createElement("div"),this.eyes.id="eyes",document.body.appendChild(this.eyes),this.eyesT=0,this.onSplat=null}clear(){for(let t of this.drops)this.scene.remove(t.m),this.scene.remove(t.sh),t.sh.material.dispose();for(let t of this.splats)this.scene.remove(t.m),t.m.material.dispose();this.drops=[],this.splats=[]}static fallTime(t){return Math.sqrt(2*Math.max(.2,t)/Mf)}drop(t,e,i,n,s,o=0){let a=Math.max(this.world.heightAt(t,i),0),l=r.fallTime(e-a),c=t+n*l,h=i+s*l;this.dropProto||(this.dropProto=de((f,g)=>{f.add(ie(.09,1,1.25,1),g.white,0,0,0),f.add(ie(.035),g.rockDark,.03,.04,.06,0,0,0,!1)},.012));let d=this.dropProto.clone();d.position.set(t,e,i),this.scene.add(d);let u=es(.26,0);u.position.set(c,Math.max(this.world.heightAt(c,h),0)+.02,h),this.scene.add(u),this.drops.push({m:d,sh:u,x:t,y:e,z:i,vx:n,vz:s,vy:0,t:0,T:l,lx:c,lz:h}),this.audio.poopWhistle(l,o)}splatAt(t,e,i){for(let n of this.splats)if(n.t>.15&&Math.hypot(n.x-t,n.z-e)<i)return n;return null}smear(t){t.gone=!0,t.life=Math.min(t.life,t.t+.35),this.fx.burst(t.x,t.y+.05,t.z,6,16513780)}eyesHit(){this.eyes.innerHTML="";let t=3+Math.floor(Math.random()*2);for(let e=0;e<t;e++){let i=22+Math.random()*14,n=12+Math.random()*64,s=10+Math.random()*56,o=document.createElement("div");o.innerHTML=Cy(e*2.3+Math.random()*3);let a=o.firstElementChild;a&&(a.style.cssText=`left:${n}vw;top:${s}vh;width:${i}vmin;height:${i}vmin;transform:rotate(${(Math.random()*60-30).toFixed(0)}deg)`,this.eyes.appendChild(a))}this.eyes.classList.remove("wipe"),this.eyes.classList.add("on"),this.eyesT=1.9}update(t,e){this.eyeCool=Math.max(0,(this.eyeCool||0)-t);let i=[],n=this.world;for(let s=this.drops.length-1;s>=0;s--){let o=this.drops[s];o.t+=t,o.vy-=Mf*t,o.x+=o.vx*t,o.z+=o.vz*t,o.y+=o.vy*t,o.m.position.set(o.x,o.y,o.z),o.m.rotation.x+=t*4;let a=Math.min(1,o.t/o.T);o.sh.material.opacity=.12+.3*a,o.sh.scale.setScalar(.5+.7*a);let l=null;for(let h of n.gullBlocks)if(h.on()&&Math.hypot(o.x-h.x,o.z-h.z)<h.r&&o.y<(h.h||2.2)+.1&&o.y>(h.h||2.2)-.5){l="shield";break}!l&&e&&o.y<e.pos.y+1.05&&o.y>e.pos.y+.4&&Math.hypot(o.x-e.pos.x,o.z-e.pos.z)<.42&&(l=this.eyeCool>0?"shield":"kid",l==="kid"&&(this.eyeCool=Ey));let c=n.heightAt(o.x,o.z);if(!l&&o.y<=Math.max(c,0)+.03&&(l=c>.02?"splat":"sea"),!!l){if(this.scene.remove(o.m),this.scene.remove(o.sh),o.sh.material.dispose(),this.drops.splice(s,1),l==="splat"){let h=c+.012+this.splats.length*5e-4,d=new Kt(this.splatGeo,new Re({map:this.tex,transparent:!0,depthWrite:!1,opacity:1}));d.position.set(o.x,h,o.z),d.rotation.y=Math.random()*Math.PI*2,d.scale.setScalar(.2),d.renderOrder=2,this.scene.add(d),this.splats.push({m:d,x:o.x,y:h,z:o.z,t:0,life:wy}),this.splats.length>Ty&&(this.splats[0].life=Math.min(this.splats[0].life,this.splats[0].t+.5)),this.audio.splat(0)}else l==="shield"?(this.fx.burst(o.x,o.y,o.z,5,16513780),this.audio.plip()):l==="sea"?this.fx.ring(o.x,.02,o.z):l==="kid"&&(this.eyesHit(),this.audio.splat(0,1.4));i.push({kind:l,x:o.x,z:o.z})}}for(let s=this.splats.length-1;s>=0;s--){let o=this.splats[s];o.t+=t;let a=Math.min(1,o.t/.12);o.m.scale.set(a*(o.gone?1.35:1),1,a*(o.gone?.8:1)),o.m.material.opacity=Math.max(0,Math.min(1,(o.life-o.t)/1.5)),o.t>=o.life&&(this.scene.remove(o.m),o.m.material.dispose(),this.splats.splice(s,1))}return this.eyesT>0&&(this.eyesT-=t,this.eyesT<.8&&!this.eyes.classList.contains("wipe")&&this.eyes.classList.add("wipe"),this.eyesT<=0&&(this.eyes.classList.remove("on","wipe"),this.eyes.innerHTML="")),i}};var Iy=new Ot().makeScale(0,0,0),Ph=new WeakMap;function ml(r){return Ph.has(r)||Ph.set(r,new Lh(r)),Ph.get(r)}var Lh=class{constructor(t,e=8){this.scene=t,this.cap=e,this.members=[],this.kinds=[],ol(!0).root.traverse(n=>{if(!n.userData.part)return;let{fn:s,thick:o}=n.userData.part,a=new Qn;s(a,rl());let l=a.build(new zt,{thickness:o,shadows:!1}),c=[];for(let h of l.children){let d=new Mn(h.geometry,h.material,e);d.instanceMatrix.setUsage($a),d.frustumCulled=!1,d.renderOrder=h.renderOrder,d.receiveShadow=h.material===kn(h.material.side),d.count=0,t.add(d),c.push(d)}this.kinds.push(c)})}add(t){let e=[];t.root.traverse(i=>{i.userData.part&&e.push(i)}),this.members.push({m:t,parts:e})}remove(t){this.members=this.members.filter(e=>e.m!==t)}sync(){let t=[];for(let e of this.members)Py(e.m.root,this.scene)&&t.push(e);t.length>this.cap&&this.grow(t.length);for(let e of t)e.m.root.updateMatrixWorld(!0);for(let e=0;e<this.kinds.length;e++){let i=this.kinds[e];for(let n=0;n<t.length;n++){let s=t[n].parts[e],o=Ly(s,t[n].m.root)?s.matrixWorld:Iy;for(let a of i)a.setMatrixAt(n,o)}for(let n of i)n.count=t.length,n.instanceMatrix.needsUpdate=!0}}grow(t){this.cap=Math.max(t,this.cap*2);for(let e of this.kinds)for(let i=0;i<e.length;i++){let n=e[i],s=new Mn(n.geometry,n.material,this.cap);s.instanceMatrix.setUsage($a),s.frustumCulled=!1,s.renderOrder=n.renderOrder,s.receiveShadow=n.receiveShadow,this.scene.remove(n),n.dispose(),this.scene.add(s),e[i]=s}}};function Py(r,t){for(;r;){if(!r.visible)return!1;if(r===t)return!0;r=r.parent}return!1}function Ly(r,t){for(let e=r;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}var Dh=2.2,ss=3.1,Dy=.85,bf=3.6,ky=[0,-.36,-.72],Sf=[3.1,2.7,3.5,2.35,3.9,4.3],kh=2.6,Nh=6.2,wf=.5,Ny=`
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`,Tf=!1,Ii=r=>{for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;return r},gl=class{constructor(t,e,i,n,s){if(this.i=e,this.audio=n,this.grid=s,this.m=ol(!0),this.root=this.m.root,this.flock=ml(t),this.flock.add(this.m),this.root.scale.setScalar(1.15),t.add(this.root),this.shadow=this.m.shadow,t.add(this.shadow),this.perch=i,this.voice=[1,1.12,.9][e%3],this.pos=new N(i.x,ss,i.z),this.heading=Math.atan2(-i.x,-i.z),this.speed=1.6,this.vy=0,this.turn=0,this.state="roam",this.spinT=0,this.windT=0,this.vx=0,this.vz=0,this.bomb=!1,this.wp=null,this.roamWalkT=0,this.idleT=0,this.t=0,this.flapPhase=Math.random()*6,this.flapAmp=.3,this.squawkT=0,this.circleA=e*2.1,this.carrying=null,this.hoverT=0,this.plan=null,this.walking=!1,this.flyScale=1,this.walkScale=1,this.fold=0,this.waddle=0,this.landedNow=!1,this.landSeen=!1,!Tf){Tf=!0;let o=document.createElement("style");o.textContent=Ny,document.head.appendChild(o)}this.bubble=document.createElement("div"),this.bubble.className="bubble",this.bubble.textContent="MINE!",document.body.appendChild(this.bubble),this.bubbleT=0}dispose(t){t.remove(this.root),t.remove(this.shadow),this.shadow.material.dispose(),this.flock.remove(this.m),this.bubble.remove()}spot(t){this.state="chase",this.t=0,this.stoop=null;let e=this.plan,i=!1;if(e&&e.walk&&e.fromGround&&this.walking&&t){let n=this.grid.path(this.pos.x,this.pos.z,t.pos.x,t.pos.z),s=n&&n[n.length-1];s&&Math.hypot(s[0]-t.pos.x,s[1]-t.pos.z)<.3&&(this.path=n,i=!0)}i||(e&&(e.fromGround=!1),this.takeOff(),e&&e.walk&&!e.land&&(e.walk=!1)),this.say("MINE!")}say(t){this.bubble.textContent=t,this.bubbleT=1.15,this.squawkT=.55,this.audio.mine(this.voice,this.pan||0,this.i)}goHome(){this.stoop=null,this.state="roam",this.t=0,this.wp=null,this.bomb=!1,this.circleT=0,this.paced=!1,this.takeOff()}pace(t,e,i){this.circleT=0,this.paced=!1,this.diving=!1;let n=this.plan;if(!n||t<=0)return;if(n.walk&&n.fromGround&&this.walking){let c=this.timeLeftNoSpin(e,i);if(t>c*2)n.fromGround=!1;else{this.walkScale=Math.max(.5,c/t);return}}let s=n.walk&&n.land?n.land[0]:e.pos.x,o=n.walk&&n.land?n.land[1]:e.pos.z,a=Math.hypot(s-this.pos.x,o-this.pos.z)/i+.5,l=t-this.timeLeftNoSpin(e,i);l<=0||(this.flyScale=Math.max(.62,a/(a+l)),this.circleT=Math.max(0,l-(a/this.flyScale-a)),this.circleDir=Math.random()<.5?-1:1,this.paced=!0)}spinOut(t,e,i="bump"){if(this.spinT>0||this.state==="away"||this.state==="cheer"||this.carrying)return!1;let n=Math.hypot(t,e)||1;return this.stoop=null,this.spinT=.8,this.spinDir=Math.random()<.5?-1:1,this.pvx=t/n*2.4,this.pvz=e/n*2.4,this.speed*=.3,this.turn=0,this.windT=0,this.spun=i,this.audio.gullCall(this.voice*1.25,this.pan||0,.55,this.i),!0}goSnack(t,e){this.stoop=null,this.circleT=0,this.bomb=!1,this.wp=null,this.diving=!1,this.state="snack",this.t=0;let i=0,n=0;for(let s=0;s<8;s++){let o=e*2.1+s*.8+Math.random()*.3,a=Math.cos(o)*.62,l=Math.sin(o)*.62;if(this.grid.free(t.x+a,t.z+l)){i=a,n=l;break}}if(this.snack={...t,on:t.on,ox:i,oz:n,wait:99,near:0},this.snackOf=t,this.walking){let s=Math.hypot(this.pos.x-t.x,this.pos.z-t.z),o=s<3?this.grid.path(this.pos.x,this.pos.z,t.x+this.snack.ox,t.z+this.snack.oz):null;o&&o.length?(this.path=o,this.snack.wait=s/1.5+.3):this.takeOff()}}endSnack(){this.state==="snack"&&(this.snack=null,this.snackOf=null,this.goHome())}blockAt(t,e,i){this.state="block",this.t=0,this.blockT=0,this.blockSaid=!1,this.bomb=!1,this.home=[t,e],this.wp={x:t,z:e,y:i.groundAt(t,e)+.05,land:!0},this.takeOff()}takeOff(){this.stoop=null,this.landSeen=!1,this.walking&&(this.walking=!1,this.vy=1.6,this.speed=1.2,this.path=[])}pickRoam(t){let{world:e,kid:i,item:n}=t,s=this.grid,o=n&&(n.state==="ready"||n.state==="pop");if(this.bomb){let c=i.speed||0;return{x:i.pos.x+Math.sin(i.heading)*c*1.2,z:i.pos.z+Math.cos(i.heading)*c*1.2,y:ss-.7,land:!1}}let a=(c,h)=>Math.hypot(c-i.pos.x,h-i.pos.z)>2.2&&(!o||Math.hypot(c-n.pos.x,h-n.pos.z)>Math.max(2.5,this.keepOff||0)),l=Math.random()<.6;for(let c=0;c<40;c++){let h=Math.random()*Math.PI*2,d=l?1+Math.random()*5.5:2+Math.random()*7.5,u=Math.cos(h)*d,f=Math.sin(h)*d;if(a(u,f)){if(l){if(!s||!s.free(u,f)||e.coast(u,f)<.7||e.gullBlocks.some(g=>g.on()&&Math.hypot(u-g.x,f-g.z)<g.r+.3))continue;return{x:u,z:f,y:e.groundAt(u,f)+.05,land:!0}}if(!(e.coast(u,f)<-1&&!(u+f<-6&&d<9.5)))return{x:u,z:f,y:ss+(Math.random()-.5)*.6,land:!1}}}return{x:this.perch.x,z:this.perch.z,y:ss,land:!1}}timeLeft(t,e){return this.timeLeftNoSpin(t,e)+this.spinT+(this.state==="chase"&&this.circleT||0)}timeLeftNoSpin(t,e){let i=this.plan;if(this.state==="chase"&&this.walking)return(this.grid.length(this.pos.x,this.pos.z,this.path)+.2)/i.walkSpeed;let n=this.walking?.5:0;if(i&&i.walk&&i.fromGround&&this.walking)return(Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)*(i.walkLen/Math.max(.5,i.straight))+.2)/i.walkSpeed;if(i&&i.walk&&i.land)return n+Math.hypot(i.land[0]-this.pos.x,i.land[1]-this.pos.z)/e+.5+i.walkLen/i.walkSpeed;let s=Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z);if(i&&i.dive&&!this.walking){let o=this.stoop;return o?Math.max(0,o.pause-o.t)+Math.hypot(s,this.pos.y-t.pos.y)/Nh:n+Math.max(0,s-kh)/e+wf+Math.hypot(kh,bf-t.pos.y)/Nh}return n+s/e}update(t,e,i){let{world:n,item:s,kid:o,gulls:a,wind:l,speedScale:c}=i;if(this.spinT>0)return this.spinning(t,i);if(this.t+=t,this.state==="snack"){let F=this.snack;if(F.t+=t,!F.on()||F.t>F.max+Math.min(F.wait,8)){this.endSnack();return}if(this.walking){this.walk(t,i);return}}let h,d,u,f,g=2.6;if((this.state==="roam"||this.state==="block")&&this.walking){this.walk(t,i);return}else if(this.state==="roam"||this.state==="block"){this.state==="block"&&(this.blockT+=t,this.blockT>6?this.goHome():this.wp||(this.wp={x:this.home[0],z:this.home[1],y:n.groundAt(this.home[0],this.home[1])+.05,land:!0})),(!this.wp||this.t>9)&&(this.wp=this.pickRoam(i),this.t=0);let F=this.wp,G=Math.hypot(F.x-this.pos.x,F.z-this.pos.z);if(h=F.x,d=F.z,f=this.state==="block"?i.cruise*.9:this.bomb?2.8:1.9,g=this.bomb?3:2,F.land){if(u=G>2.4?ss:F.y+.25+Math.max(0,G-.4)*.8,G<2.2?(g=9,this.landing=!0,f=Math.min(f,.5+G*1.2)):this.landing=!1,G<.3&&this.pos.y-F.y<.5){this.land(n),this.roamWalkT=this.state==="block"?99:7+Math.random()*10,this.idleT=.6;return}}else u=F.y+Math.sin(e*.7+this.i)*.15,this.landing=!1,G<1&&(this.wp=null);Math.random()<t*.04&&this.audio.gullCall(this.voice,this.pan||0,.35,this.i)}else if(this.state==="away"){if(!this.awayTo){let F=Math.atan2(this.pos.z,this.pos.x)+(Math.random()-.5);this.awayTo=[Math.cos(F)*8.5,Math.sin(F)*8.5]}h=this.awayTo[0],d=this.awayTo[1],u=ss+.3,f=3.4,(this.t>2.2||Math.hypot(h-this.pos.x,d-this.pos.z)<1.2)&&(this.carrying&&(this.carrying.visible=!1,this.carrying=null),this.awayTo=null,this.goHome())}else if(this.state==="chase"&&this.walking){this.walk(t,i);return}else if(this.state==="chase"&&this.stoop){this.stooping(t,i);return}else if(this.state==="chase"){f=i.cruise*c*this.flyScale;let F=this.plan&&this.plan.walk,G=F?this.plan.land[0]:s.pos.x,$=F?this.plan.land[1]:s.pos.z,rt=F?n.groundAt(G,$)+.05:s.pos.y,at=Math.hypot(G-this.pos.x,$-this.pos.z);if(this.circleT>0){let Gt=1.8+.55*(Math.floor(this.i/3)%2);if(Math.hypot(this.pos.x-G,this.pos.z-$)<Gt+1){this.circleT-=t;let jt=Math.atan2(this.pos.z-$,this.pos.x-G)+this.circleDir*.8;h=G+Math.cos(jt)*Gt,d=$+Math.sin(jt)*Gt,u=Sf[this.i%6],g=3.2,this.landing=!1}else h=G,d=$,u=Sf[this.i%6],this.landing=!1}else{let Gt=this.detour(n,G,$);h=Gt[0],d=Gt[1],u=at>2.4||Gt.detour?Dh+ky[this.i%3]:rt+.25+Math.max(0,at-.4)*.8;let Wt=Math.hypot(o.pos.x-G,o.pos.z-$);if(!F&&this.plan&&this.plan.dive){if(!Gt.detour&&!this.underCover(n,G,$)&&at<kh+.3&&Wt>.8&&this.pos.y>rt+1.6)return this.stoop={t:0,pause:wf,go:!1},this.speed*=.5,this.diveSeen=!0,this.bubble.textContent="!!",this.bubbleT=.9,this.audio.diveWarn(this.pan||0),this.stooping(t,i);Wt>.8&&(u=Math.max(u,bf))}if(!F&&Wt<.6&&at<1.6&&this.hoverT<1.5&&(u=Math.max(u,rt+1.1),f*=.5,this.hoverT+=t),at<2.2&&!Gt.detour?(g=9,this.landing=!0,f=Math.min(f,.6+at*1.4)):(this.landing=!1,this.landTry=0),F){if(this.landing&&!this.landSeen&&(this.landSeen=!0,this.landedNow=!0),this.landing&&(this.landTry=(this.landTry||0)+t),this.landTry>2.2){this.plan.walk=!1,this.landTry=0;return}if(at<.3&&this.pos.y-rt<.5){this.land(n);return}}else at<.4&&this.pos.y-rt<.55&&i.grab(this)}}else if(this.state==="snack"){let F=this.snack,G=F.x+F.ox,$=F.z+F.oz,rt=n.groundAt(G,$),at=Math.hypot(G-this.pos.x,$-this.pos.z);if(h=G,d=$,f=i.cruise,g=2.6,u=at>2.4?Dh:rt+.25+Math.max(0,at-.4)*.8,at<2.2?(g=9,this.landing=!0,f=Math.min(f,.5+at*1.2)):this.landing=!1,at<1.3&&(F.near+=t),at<.35&&this.pos.y-rt<.5||F.near>1.2&&this.grid.free(this.pos.x,this.pos.z)){this.land(n),F.wait=F.t,this.say("MINE!"),this.path=at>.3?this.grid.path(this.pos.x,this.pos.z,G,$)||[]:[];return}}else this.state==="cheer"&&(this.circleA+=t*1.4,h=i.center.x+Math.cos(this.circleA+this.i*2)*3,d=i.center.z+Math.sin(this.circleA+this.i*2)*3,u=Dh+.6,f=3.2);{let F=Math.hypot(o.pos.x-this.pos.x,o.pos.z-this.pos.z),G=n.groundAt(o.pos.x,o.pos.z);F<.85&&this.pos.y-G<1.4&&(u=Math.max(u,G+1.4),f*=.6)}let x=h-this.pos.x,m=d-this.pos.z,p=0,M=0;{let F=Math.hypot(x,m)||1;x/=F,m/=F}for(let F of a){if(F===this||F.carrying)continue;let G=this.pos.x-F.pos.x,$=this.pos.z-F.pos.z,rt=Math.hypot(G,$),at=this.pos.y-F.pos.y;if(rt<1&&rt>.001&&Math.abs(at)<.8&&!this.landing&&(x+=G/rt*(1-rt)*1.6,m+=$/rt*(1-rt)*1.6),rt<.75&&Math.abs(at)<.6){let Gt=rt>.001?(.75-rt)/rt:0;p+=G*Gt,M+=$*Gt,(at>.02||Math.abs(at)<=.02&&this.i>F.i)&&(u=Math.max(u,F.pos.y+.75))}}let T=Math.atan2(x,m),y=Ii(T-this.heading),w=this.landing?7:3.2,b=te.clamp(y*g,-w,w);this.turn+=(b-this.turn)*Math.min(1,t*(this.landing?14:6)),this.heading=Ii(this.heading+this.turn*t);let A=f*(1-Math.min(.45,Math.abs(y)*.25));this.speed+=(A-this.speed)*Math.min(1,t*(this.landing?4:1.8));let _=Math.sin(this.heading)*this.speed,S=Math.cos(this.heading)*this.speed;if(l){let F=.6+l.gust*.4*Math.sin(e*.9+this.i*1.3)+.2*Math.sin(e*2.3),G=this.state==="chase"?l.strength*(this.landing?.35:1):l.strength*.4;_+=l.x*G*F,S+=l.z*G*F}if(this.pos.x+=(_+p*2.5)*t,this.pos.z+=(S+M*2.5)*t,this.vx=_,this.vz=S,this.landing){let F=this.state==="chase"&&this.plan&&this.plan.walk?this.plan.land:[s.pos.x,s.pos.z],G=F[0]-this.pos.x,$=F[1]-this.pos.z,rt=Math.hypot(G,$);if(rt>.001){let at=Math.min(rt,t*.9);this.pos.x+=G/rt*at,this.pos.z+=$/rt*at}}let R=te.clamp((u-this.pos.y)*2.4,-2.6,1.8);this.vy+=(R-this.vy)*Math.min(1,t*4),this.pos.y+=this.vy*t;let C=n.heightAt(this.pos.x,this.pos.z);this.pos.y<Math.max(C,0)+.32&&(this.pos.y=Math.max(C,0)+.32,this.vy=Math.max(0,this.vy));let k=this.m;k.body.rotation.z=te.clamp(-this.turn*.3,-.75,.75),k.body.rotation.x=te.clamp(-this.vy*.18,-.5,.45);let D=te.clamp(.25+Math.max(0,this.vy)*.5+Math.abs(this.speed-A)*.4+(this.state==="chase"&&this.t<1?.6:0)+(this.carrying?.5:0),.15,1);this.flapAmp+=(D-this.flapAmp)*Math.min(1,t*3);let P=Math.sin(this.flapPhase);this.flapPhase+=t*(7+6*this.flapAmp);let L=Math.sin(this.flapPhase);P>0&&L<=0&&this.flapAmp>.45&&this.audio.flap(this.flapAmp*.6,this.pan||0);let U=.12;if(this.fold=Math.max(0,this.fold-t*4),this.wingPose(L,U),this.windT>0&&(this.windT-=t,k.body.rotation.x+=Math.sin(this.t*40)*.25,k.body.rotation.z+=Math.sin(this.t*31)*.2),k.legs.visible=this.pos.y-C<1,this.squawkT>0){this.squawkT-=t;let F=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);k.beakBot.rotation.x=.55*F,k.beakTop.rotation.x=-.18*F,k.head.rotation.x=-.3*F}else k.beakBot.rotation.x=0,k.beakTop.rotation.x=0,k.head.rotation.x=0;this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let V=Math.max(C,0)+.015,Z=this.pos.y-V;this.shadow.position.set(this.pos.x,V,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-Z*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-Z*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}stooping(t,e){let{world:i,item:n,kid:s,speedScale:o}=e,a=this.m,l=this.stoop;l.t+=t;let c=n.pos.x,h=n.pos.z,d=n.pos.y+.25,u=this.detour(i,c,h).detour||this.underCover(i,c,h),f=i.groundAt(s.pos.x,s.pos.z),g=Math.hypot(s.pos.x-c,s.pos.z-h)<.7||Math.hypot(s.pos.x-this.pos.x,s.pos.z-this.pos.z)<.6&&this.pos.y-f<1.4,x=Math.atan2(c-this.pos.x,h-this.pos.z);if(this.heading=Ii(this.heading+te.clamp(Ii(x-this.heading),-6*t,6*t)),this.turn=0,l.t<l.pause){if(u||g){this.stoop=null,this.plan.dive=!1;return}this.speed*=Math.max(0,1-t*6),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.pos.y+=Math.sin(l.t*18)*.25*t+.35*t,this.vx=this.vz=0,this.vy=0,this.flapAmp=1,this.flapPhase+=t*20,this.fold=0,this.wingPose(Math.sin(this.flapPhase),.35),a.body.rotation.x=-.35,a.body.rotation.z=0,a.beakBot.rotation.x=.4,a.head.rotation.x=.35}else{if(l.go||(l.go=!0,this.audio.diveDrop(this.pan||0)),u){let S=this.pos.x-c,R=this.pos.z-h;this.plan.dive=!1,this.spinOut(S,R,"umbrella"),this.audio.bonk(this.pan||0);return}if(g){this.stoop=null,this.plan.dive=!1,this.vy=1.2;return}let T=c-this.pos.x,y=d-this.pos.y,w=h-this.pos.z,b=Math.hypot(T,y,w),A=Nh*Math.min(1,.35+(l.t-l.pause)*3)*(o||1),_=Math.min(b,A*t);this.pos.x+=T/b*_,this.pos.y+=y/b*_,this.pos.z+=w/b*_,this.vx=T/b*A,this.vz=w/b*A,this.vy=y/b*A,this.speed=Math.hypot(this.vx,this.vz),this.fold=Math.min(.8,this.fold+t*6),this.flapAmp=.1,this.wingPose(0,.05),a.body.rotation.x=.85,a.body.rotation.z=0,a.beakBot.rotation.x=0,a.head.rotation.x=-.2,b-_<.3&&(this.stoop=null,this.vy=0,this.speed=1,this.fold=0,a.body.rotation.x=0,this.pos.y=Math.max(this.pos.y,n.pos.y+.3),e.grab(this))}let m=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.pos.y<m+.32&&(this.pos.y=m+.32),a.legs.visible=this.pos.y-m<1,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let p=m+.015,M=this.pos.y-p;this.shadow.position.set(this.pos.x,p,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-M*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-M*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t),this.squawkT>0&&(this.squawkT-=t)}underCover(t,e,i){for(let n of t.gullBlocks)if(n.on()&&Math.hypot(e-n.x,i-n.z)<n.r+.1)return!0;return!1}detour(t,e,i){let n=this.pos.x,s=this.pos.z,o=e-n,a=i-s,l=Math.hypot(o,a);if(l<.5)return[e,i];let c=o/l,h=a/l,d=null,u=1e9;for(let w of t.gullBlocks){if(!w.on()||Math.hypot(e-w.x,i-w.z)<w.r+.1)continue;let b=w.r+.45,A=w.x-n,_=w.z-s,S=A*c+_*h;if(S<-b*.5||S>l+b*.3)continue;let R=A*-h+_*c;Math.abs(R)>b||S<u&&(u=S,d={b:w,side:R,r:b,cx:A,cz:_})}if(!d)return[e,i];let{b:f,side:g,r:x}=d,m=Math.abs(g)<.05?this.i%2?1:-1:-Math.sign(g),p=-h*m,M=c*m,T=[f.x+p*(x+.25),f.z+M*(x+.25)];return Math.hypot(n-f.x,s-f.z)<x+.6&&(T[0]+=c*x,T[1]+=h*x),T.detour=!0,T}wingPose(t,e=.12){let i=this.fold;for(let n of this.m.wings){let s=n.s;n.inner.rotation.set(0,s*1.75*i,s*((e+t*.75*this.flapAmp)*(1-i)+.1*i)),n.outer.rotation.set(0,s*2.4*i,s*(Math.sin(this.flapPhase-.7)*.6*this.flapAmp-.05)*(1-i))}}land(t){let e=this.plan;this.walking=!0,this.path=this.state==="chase"&&e&&e.path?e.path.slice():[],this.pos.y=t.groundAt(this.pos.x,this.pos.z)+.34,this.vy=0,this.speed=0,this.turn=0,this.audio.flap(.4,this.pan||0)}walk(t,e){let{world:i,item:n,speedScale:s,kid:o}=e,a=this.plan,l=this.m,c=this.state==="chase",h=this.state==="block",d=this.state==="snack",u=c?a.walkSpeed*s*this.walkScale:h||d?1.5:Dy,f=!1;if(this.vx=0,this.vz=0,h){this.blockT+=t;let p=n.pos.x-o.pos.x,M=n.pos.z-o.pos.z,T=Math.hypot(p,M)||1,y=((o.pos.x-this.home[0])*p+(o.pos.z-this.home[1])*M)/T>.3,w=!(n.state==="ready"||n.state==="pop");if(y||w||this.blockT>12)this.state="roam",this.roamWalkT=1+Math.random()*2,this.path=[];else{let b=Math.hypot(o.pos.x-this.pos.x,o.pos.z-this.pos.z);b<1.7&&!this.blockSaid&&(this.blockSaid=!0,this.say("MINE!"));let A=o.pos.x+p/T*1,_=o.pos.z+M/T*1,S=A-this.home[0],R=_-this.home[1],C=Math.hypot(S,R);C>.7&&(A=this.home[0]+S/C*.7,_=this.home[1]+R/C*.7),b>3&&(A=this.home[0],_=this.home[1]),this.path=Math.hypot(A-this.pos.x,_-this.pos.z)>.12&&this.grid.free(A,_)?[[A,_]]:[],this.path.length||(this.heading=Ii(this.heading+Ii(Math.atan2(o.pos.x-this.pos.x,o.pos.z-this.pos.z)-this.heading)*Math.min(1,t*6)))}}if(d){if(!this.path.length){let p=this.snack;p.wait>90&&(p.wait=p.t),this.heading=Ii(this.heading+Ii(Math.atan2(p.x-this.pos.x,p.z-this.pos.z)-this.heading)*Math.min(1,t*6))}}else if(!c&&!h){this.roamWalkT-=t;let p=this.pos.x-o.pos.x,M=this.pos.z-o.pos.z,T=Math.hypot(p,M);if(this.roamWalkT<=0||T<1.3){if(this.roamWalkT>0&&Math.random()<.6&&this.audio.gullCall(this.voice*1.1,this.pan||0,.45,this.i),this.takeOff(),this.wp=null,this.t=0,T<1.3){let y=T>.001?p/T:1,w=T>.001?M/T:0;this.heading=Math.atan2(y,w),this.wp={x:this.pos.x+y*3.5,z:this.pos.z+w*3.5,y:ss}}return}if(!this.path.length&&(this.idleT-=t,this.idleT<=0)){this.idleT=.8+Math.random()*2.2;for(let y=0;y<12;y++){let w=Math.random()*Math.PI*2,b=.6+Math.random()*1.8,A=this.pos.x+Math.cos(w)*b,_=this.pos.z+Math.sin(w)*b;if(!this.grid.free(A,_)||i.coast(A,_)<.5||Math.hypot(A-o.pos.x,_-o.pos.z)<1.8||(n.state==="ready"||n.state==="pop")&&Math.hypot(A-n.pos.x,_-n.pos.z)<Math.max(2.5,this.keepOff||0))continue;let R=this.grid.path(this.pos.x,this.pos.z,A,_);if(R&&R.length){this.path=R;break}}}}if(this.path.length){let p=this.path[0],M=p[0]-this.pos.x,T=p[1]-this.pos.z,y=Math.hypot(M,T),w=0,b=0,A=h?[]:[{x:o.pos.x,z:o.pos.z,r:.8}];for(let _ of e.gulls)_!==this&&_.walking&&A.push({x:_.pos.x,z:_.pos.z,r:.55});for(let _ of A){let S=_.x-this.pos.x,R=_.z-this.pos.z,C=Math.hypot(S,R);if(C>_.r||C<.001||(S*M+R*T)/Math.max(y,.001)<-.1)continue;let k=Math.sign(S*T-R*M)||1,D=(_.r-C)/_.r*1.5;w+=T/Math.max(y,.001)*k*D-S/C*D*.5,b+=-M/Math.max(y,.001)*k*D-R/C*D*.5}if(y<(w||b?.2:.06))this.path.shift();else{if(w||b){let P=M/y+w,L=T/y+b,U=Math.hypot(P,L)||1;M=P/U,T=L/U,y=Math.max(y,.3)}else M/=y,T/=y;let _=Math.atan2(M,T),S=Ii(_-this.heading);this.heading=Ii(this.heading+S*Math.min(1,t*10));let R=u*(1-Math.min(.6,Math.abs(S)/Math.PI));this.speed+=(R-this.speed)*Math.min(1,t*8);let C=Math.min(y,this.speed*t),k=this.pos.x+M*C,D=this.pos.z+T*C;this.grid.free(k,D)||!this.grid.free(this.pos.x,this.pos.z)?(this.pos.x=k,this.pos.z=D):this.grid.free(k,this.pos.z)?this.pos.x=k:this.grid.free(this.pos.x,D)&&(this.pos.z=D),this.vx=M*this.speed,this.vz=T*this.speed,f=!0}}if(c&&!this.path.length){let p=n.pos.x-this.pos.x,M=n.pos.z-this.pos.z,T=Math.hypot(p,M);if(T>.05){let y=Math.min(T,u*t);this.pos.x+=p/T*y,this.pos.z+=M/T*y,this.heading=Math.atan2(p,M),f=!0}}c&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<.4&&e.grab(this);let g=i.groundAt(this.pos.x,this.pos.z),x=Math.sin(this.waddle);f&&(this.waddle+=t*(9+this.speed*3));let m=Math.sin(this.waddle);if(f&&x>0!=m>0&&this.audio.patter(this.pan||0),this.pos.y=g+.34+(f?Math.abs(m)*.05:0),l.body.rotation.z=f?m*.16:0,l.body.rotation.x=f?.12:0,l.legs.visible=!0,h?(this.fold=Math.max(.15,this.fold-t*5),this.flapAmp+=(.7-this.flapAmp)*Math.min(1,t*4),this.flapPhase+=t*11,this.wingPose(Math.sin(this.flapPhase)),l.body.rotation.x=-.15):(this.fold=Math.min(1,this.fold+t*5),this.flapAmp+=(.15-this.flapAmp)*Math.min(1,t*3),this.wingPose(0)),this.squawkT>0){this.squawkT-=t;let p=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);l.beakBot.rotation.x=.55*p,l.beakTop.rotation.x=-.18*p,l.head.rotation.x=-.3*p}else{l.beakBot.rotation.x=0,l.beakTop.rotation.x=0;let p=!f&&!c?Math.max(0,Math.sin(this.t*(d?11:5)+this.i))**6*(d?1.1:.9):0;l.head.rotation.x=f?Math.sin(this.waddle*2)*.12:p}this.root.position.copy(this.pos),this.root.rotation.y=this.heading,this.shadow.position.set(this.pos.x,g+.015,this.pos.z),this.shadow.scale.setScalar(1.05),this.shadow.material.opacity=.3,this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}spinning(t,e){let{world:i,item:n}=e,s=this.m;this.t+=t,this.spinT-=t;let o=Math.max(0,this.spinT/.8),a=this.pos.x+this.pvx*o*t,l=this.pos.z+this.pvz*o*t;(!this.walking||this.grid.free(a,l))&&(this.pos.x=a,this.pos.z=l),this.heading=Ii(this.heading+t*16*this.spinDir*(.3+o));let c=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.walking?this.pos.y=i.groundAt(this.pos.x,this.pos.z)+.34:(this.vy=0,this.pos.y=Math.max(c+.32,this.pos.y-t*.4)),this.vx=this.pvx*o,this.vz=this.pvz*o,s.body.rotation.z=Math.sin(this.t*30)*.5*o,s.body.rotation.x=.3*o,this.flapAmp=1,this.flapPhase+=t*22,this.fold=this.walking?Math.max(.3,this.fold-t*4):0,this.wingPose(Math.sin(this.flapPhase),.12),s.beakBot.rotation.x=.45*o,s.head.rotation.x=-.2*o,s.legs.visible=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let h=c+.015,d=this.pos.y-h;this.shadow.position.set(this.pos.x,h,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-d*.12,.6,1.1)),this.bubbleT>0&&(this.bubbleT-=t),this.spinT<=0&&(this.spinT=0,s.body.rotation.z=0,s.beakBot.rotation.x=0,this.walking&&this.state==="chase"?this.path=this.grid.path(this.pos.x,this.pos.z,n.pos.x,n.pos.z)||[]:this.walking&&(this.path=[]))}placeBubble(t,e,i){let n=this.bubbleT>0;this.bubble.classList.toggle("on",n);let s=new N(this.pos.x,this.pos.y+.55,this.pos.z).project(t);if(this.pan=te.clamp(s.x*.7,-.8,.8),!n)return;let o=(s.x*.5+.5)*e,a=(-s.y*.5+.5)*i,l=1.15-this.bubbleT,c=l<.18?.4+l/.18*.75:l<.3?1.15-(l-.18)/.12*.15:1,h=this.bubble.offsetWidth,d=this.bubble.offsetHeight,u=te.clamp(o,h/2+6,e-h/2-6),f=Math.max(d+8,a-14);this.bubble.style.transform=`translate(${(u-h/2).toFixed(1)}px, ${(f-d-12).toFixed(1)}px) scale(${c.toFixed(3)}) rotate(${this.i%2?4:-4}deg)`}};var Uy=`<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`,Fy=`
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
`,zy={walk:"Tap the sand to walk there",item:"Get the mystery thing before the gulls do!",mine:'The gulls shout "MINE!" when they want it. Hurry!',umbrella:"Tap the umbrella. Flying gulls have to go round it.",walker:"Watch this gull: it lands and walks. Walkers have to go round rocks.",poop:"Eww, gull poop! It is slippery, so walk round it.",shoo:"Tap a gull to shoo it away!",shield:"Gulls can poop on you! Open an umbrella and stand under it.",blocker:"A cheeky gull is in your way! Walk round it, or tap it to shoo it.",castle:"Sandcastles are in the way. Find a gap to get through!",palm:"Flying gulls have to go round palm trees.",bridge:"You cannot walk in the water. Tap the bridge to put it down!",gate:"The fence is in the way. Tap the gate to open it!",lifeguard:"Flying gulls have to go round the lifeguard chair.",pool:"Tide pools are too deep to walk through. Go round!",wind:"It is windy! The wind blows the gulls about.",mud:"Mud is sticky and slow! Tap the sand to go round it.",wade:"You can splash through shallow water, but it is slow.",boardwalk:"Wooden paths are fast! Walk along them.",dune:"Soft sand is a bit slow. Hard sand is quicker.",dive:"Look out, a gull is diving! When one stops in the air, hurry!",diveShield:"An open umbrella over the prize bounces a diving gull off!",pinwheel:"New! A pinwheel. Tap it, then tap the sand to throw it. It scares gulls away once!",brolly:"New! Your own umbrella. Tap it, then tap the sand. Flying gulls must go round it.",chips:"New! A bag of chips. Throw it and the gulls go for the chips instead!"},xl=class{constructor(){let t=document.createElement("style");t.textContent=Fy,document.head.appendChild(t),this.el=document.createElement("div"),this.el.className="coach",this.el.innerHTML=`<div class="dim"></div><div class="ping"></div><div class="hand">${Uy}</div><div class="say"></div>`,document.body.appendChild(this.el),this.dim=this.el.querySelector(".dim"),this.hand=this.el.querySelector(".hand"),this.ping=this.el.querySelector(".ping"),this.sayEl=this.el.querySelector(".say"),this.v=new N,this.target=null}show(t,e){this.sayEl.textContent=zy[t]||"",this.target=e,this.el.classList.add("on")}hide(){this.el.classList.remove("on"),this.target=null}place(t,e,i){if(!this.target)return;let n=this.target();if(!n)return;let s,o;n.sx!==void 0?(s=n.sx,o=n.sy):(this.v.copy(n).project(t),s=(this.v.x*.5+.5)*e,o=(-this.v.y*.5+.5)*i);let a=Math.max(60,Math.min(e,i)*.13);this.dim.style.background=`radial-gradient(circle at ${s.toFixed(0)}px ${o.toFixed(0)}px, rgba(30,20,10,0) ${a.toFixed(0)}px, rgba(30,20,10,.42) ${(a+40).toFixed(0)}px)`,this.ping.style.transform=`translate(${s.toFixed(1)}px, ${o.toFixed(1)}px)`;let l=this.hand.offsetWidth||64;this.hand.style.left=`${(s-l*.44).toFixed(1)}px`,this.hand.style.top=`${(o-l*.07-10).toFixed(1)}px`}};var Oy=1.5,By=6,Hy=20,Vy=[1,.8,.65,.5,.4,.3],Gy=.2,Wy=.8,Xy=[1,.55,.35,.2,.1,.05],qy=.08,Ef={little:{reaction:1.6,margin:[1.9,1.05],minD:.8,cruise:[3.2,4],walk:[1.3,1.7],walkChance:.35,toggle:1.8,rubber:.85,win:.08,loss:.18,mercy:1.5,spot:[.6,.35]},big:{reaction:.7,margin:[1.9,.62],minD:.3,cruise:[4,5.6],walk:[1.7,2.2],walkChance:.5,toggle:1.1,rubber:0,win:.12,loss:.15,mercy:.5,spot:[.28,.18]}},_l=class{constructor({scene:t,world:e,grid:i,kid:n,audio:s,hud:o,fx:a}){this.scene=t,this.world=e,this.grid=i,this.kid=n,this.audio=s,this.hud=o,this.fx=a,this.mode="little",this.d=.3,this.beach=0,this.n=0,this.run=1,this.visit=0,this.onLevel=null,this.gulls=[],this.item={m:null,pos:new N,state:"none",t:0,shape:0},this.kidScore=0,this.streak=0,this.phase="idle",this.wait=0,this.lastSpot=null,this.hints=[],this.tapped=!1,this.running=!1,this.coach=new xl,this.tut={active:!1,done:new Set,step:null,round:0},this.poop=new Yr(t,e,s,a),this.tier=Th(0),this.assist=0,this.help=new ul(this)}get paused(){return!!this.tut.step}get waitsForToggle(){return!!this.wantToggle}get wantToggle(){let t=this.tut.step&&this.tut.step.id;return t==="umbrella"||t==="shield"||t==="diveShield"?"umbrella":t==="bridge"||t==="gate"?t:null}nextIntro(){let t=this.level,e=this.tut.done,i=this.world,n=(l,c,h=.8)=>{let d=new N(l,Math.max(i.heightAt(l,c),0)+h,c);return()=>d},s=l=>t.things.find(c=>c.t===l),o=l=>i.toggles.find(c=>c.kind===l&&!c.on),a=[];if(s("castle")){let l=s("castle");a.push(["castle",n(l.x,l.z)])}if(t.stream&&o("bridge")){let l=o("bridge");a.push(["bridge",n(l.tapX??l.x,l.tapZ??l.z,l.tapY||.3)])}if(t.fence&&o("gate")){let l=o("gate");a.push(["gate",n(l.x,l.z,l.tapY||.4)])}if(s("palm")){let l=s("palm");a.push(["palm",n(l.x,l.z,1.6)])}if(s("lifeguard")){let l=s("lifeguard");a.push(["lifeguard",n(l.x,l.z,1.4)])}if(t.pools){let l=t.pools[0];a.push(["pool",n(l.x,l.z,.1)])}if(t.mud){let l=t.mud[0];a.push(["mud",n(l.x,l.z,.1)])}if(t.shallows){let l=t.shallows[0];a.push(["wade",n(l.x,l.z,.05)])}if(t.walks){let l=t.walks[0].pts,c=l[0],h=l[1];a.push(["boardwalk",n((c[0]+h[0])/2,(c[1]+h[1])/2,.15)])}if(t.soft){let l=t.soft[0];a.push(["dune",n(l.x,l.z,.2)])}t.wind&&a.push(["wind",()=>this.gulls[0]?this.gulls[0].pos:null]);for(let l of this.help.unlocked(this.n))a.push([l,()=>this.help.screenOf(l)]);return a.find(([l])=>!e.has(l))}get waitsForGull(){return!!this.tut.step&&this.tut.step.id==="shoo"}get tipFresh(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)<Oy}teach(t,e,i=!1){return!(this.tut.active||i)||this.tut.done.has(t)||this.tut.step||i&&!this.running||this.phase==="beachEnd"||this.endKind?!1:(this.tut.step={id:t,target:e},this.tut.shown=0,this.coach.show(t,e),this.audio.tap(),!0)}learned(...t){let e=this.tut.step;!e||!t.includes(e.id)||(this.tut.done.add(e.id),this.tut.step=null,this.coach.hide())}get tipStale(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)>=By}skipTip(){let t=this.tut.step;t&&this.learned(t.id)}recover(){this.tut.step=null,this.coach.hide()}onWalk(){this.learned("walk","item","mine","walker","poop","blocker","castle","palm","lifeguard","pool","wind","mud","wade","boardwalk","dune","dive","diveShield")}replayTips(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}resetHowTo(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}get M(){return Ef[this.mode]}get level(){return this.L||hi[this.beach]}setMode(t){Ef[t]&&(this.mode=t)}newRun(t=Math.floor(Math.random()*2**31)){this.run=t>>>0||1,this.d=.3,this.assist=0,this.resetHowTo(),this.L=null}loadBeach(t){t=Math.max(0,Math.floor(t)),this.visit=t===this.n&&this.L?this.visit+1:0,this.n=t,this.beach=Math.min(t,hi.length-1);let e=this.mode==="little",i=t===0&&["walk","item","mine","umbrella","walker"].some(l=>!this.tut.done.has(l)),n,s=null;t<Ci?n=hf(hi[t],{beach:t,lap:0,little:e,teaching:i,coast:(l,c,h)=>ci.prototype.coast.call({flip:h},l,c)}):(s=this.pre&&this.pre.take(t,this.run,this.visit,e)||_f(t,{run:this.run,visit:this.visit,little:e}),n=s.L),this.L=n,this.made=s,this.tier=Th(t,!e),this.poop.clear(),this.world.load(n),this.help.reset(t),s&&this.grid.adopt(s.grid),this.grid.rebuild(),this.kid.place(n.kid.x,n.kid.z);for(let l of this.gulls)l.dispose(this.scene);let o=n.mirrored?Eh.map(l=>({x:l.z,z:l.x})):Eh,a=n.gulls.concat(o).slice(0,Math.max(3,this.tier.gulls));this.gulls=a.map((l,c)=>new gl(this.scene,c,{x:l.x*.82,z:l.z*.82},this.audio,this.grid)),this.gulls.forEach(l=>this.nextPoop(l,!0)),this.tut.step=null,this.coach.hide(),this.tut.active=i,this.tut.round=0,this.clearItem(),this.kidScore=0,this.streak=0,this.hud.score(0,0),this.hud.level(t+1),this.audio.setWind(!!n.wind),this.makeHints(),this.phase="after",this.wait=1.2,this.onLevel&&this.onLevel(t),this.prefetch()}prefetch(){if(this.pre===void 0&&(this.pre=typeof Worker>"u"?null:new pl),!this.pre)return;let t=this.mode==="little";this.n+1>=Ci&&this.pre.ask(this.n+1,this.run,0,t),this.n>=Ci&&this.pre.ask(this.n,this.run,this.visit+1,t)}clearItem(){let t=this.item;t.m&&(this.scene.remove(t.m.root),this.scene.remove(t.m.shadow),t.m.dispose()),t.m=null,t.state="none"}pickSpot(){let t=this.level,e=t.spawn,i=this.kid.pos,n=this.grid,s=this.world,o=this.mode==="big"&&this.tier.n>=1,a=this.terrain&&!this.tut.active&&Math.random()<(o?.92:.8)?o?9:6:1,l=[],c=n.flood(i.x,i.z,n.best),h=null;for(let u=0;u<160&&l.length<a;u++){let f=(Math.random()*2-1)*6.4,g=(Math.random()*2-1)*6.4;if(!n.free(f,g,n.best)||s.coast(f,g)<.9||e.prefer&&Math.random()<(e.preferChance||0)&&!e.prefer(f,g)&&u<120)continue;let x=Math.hypot(f-i.x,g-i.z);if(x<e.near||x>e.far||this.lastSpot&&Math.hypot(f-this.lastSpot[0],g-this.lastSpot[1])<2||u<130&&this.gulls.some(T=>Math.hypot(f-T.pos.x,g-T.pos.z)<2.6)||s.toggles.some(T=>T.kind==="umbrella"&&Math.hypot(f-T.x,g-T.z)<1.6)||s.speedAt(f,g)<.95&&u<140)continue;let m=n.routeFrom(c,f,g);if(!m)continue;let p=m[m.length-1];if(Math.hypot(p[0]-f,p[1]-g)>.2)continue;let M=0;a>1&&(h=h||n.flood(i.x,i.z,n.best,!0),M=n.pathTime(i.x,i.z,m)-n.pathTime(i.x,i.z,n.routeFrom(h,f,g))),l.push({x:f,z:g,gap:M})}if(l.length){let u=l.reduce((f,g)=>g.gap>f.gap?g:f);return u.gap>(o?.4:.6)?[u.x,u.z]:[l[0].x,l[0].z]}return n.nearestFree(0,0,n.best)||[0,0]}luckSpot(){let t=this.mode,e=this.level.spawn,i=this.kid.pos,n=this.grid,s=this.world;if(t!=="big"||this.tut.active||this.tier.n<2||this.streak>=2||this.lastLuck||Math.random()>qy)return null;let o=this.gulls.filter(l=>l.state==="roam"&&l.spinT<=0&&!l.carrying&&s.coast(l.pos.x,l.pos.z)>.8&&(l.walking||l.pos.y-s.groundAt(l.pos.x,l.pos.z)<2.5));if(!o.length)return null;let a=o[Math.floor(Math.random()*o.length)];for(let l=0;l<40;l++){let c=Math.random()*Math.PI*2,h=.8+Math.random()*.7,d=a.pos.x+Math.cos(c)*h,u=a.pos.z+Math.sin(c)*h;if(!(!n.free(d,u,n.best)||s.coast(d,u)<.9||s.speedAt(d,u)<.95)&&!(Math.hypot(d-i.x,u-i.z)<e.near)&&!s.toggles.some(f=>f.kind==="umbrella"&&Math.hypot(d-f.x,u-f.z)<1.6))return{x:d,z:u,g:a}}return null}get slack(){if(this.tut.active)return 1;let t=this.mode==="big",e=this.n<Ci?(t?Xy:Vy)[this.n]:t?Math.max(0,.15-.0125*(this.n-Ci+1)):Gy;return t||(e=Math.max(e,Wy)),this.streak===2&&(e=Math.min(1,e+(t?.15:.3))),e}get terrain(){let t=this.level;return!!(t.mud||t.shallows||t.soft||t.walks)}spawn(){this.clearItem();let t=this.item,e=this.luckSpot();this.luck=e?e.g:null,this.lastLuck=!!e;let[i,n]=e?[e.x,e.z]:this.pickSpot();this.lastSpot=[i,n],t.shape=(t.shape+1+Math.floor(Math.random()*(vh-1)))%vh,t.m=$d(t.shape),t.m.mat.color.setHSL(Math.random(),.85,.62),t.m.mat.emissive.copy(t.m.mat.color).multiplyScalar(.35),this.scene.add(t.m.root),this.scene.add(t.m.shadow),t.ground=this.world.groundAt(i,n),t.pos.set(i,t.ground+.35,n),t.state="pop",t.t=0,t.m.root.scale.setScalar(.01),t.m.root.position.copy(t.pos),t.m.shadow.position.set(i,t.ground+.014,n),this.audio.pop(),this.fx.ring(i,t.ground+.03,n);let s=this.M,o=this.d,a=this.grid,l=this.kid.pos,c=L=>L&&Math.hypot(L[L.length-1][0]-i,L[L.length-1][1]-n)<.3,h=this.world.toggles.filter(L=>(L.kind==="bridge"||L.kind==="gate")&&!L.on).length||1,d,u=0,f,g=a.path(l.x,l.z,i,n);if(c(g))d=a.length(l.x,l.z,g),f=a.pathTime(l.x,l.z,g)/gi;else{let L=a.path(l.x,l.z,i,n,a.best);d=a.length(l.x,l.z,L),u=h,f=a.pathTime(l.x,l.z,L)/gi+s.toggle*u}let x=f;if(this.terrain){let L=a.fastPath(l.x,l.z,i,n);if(c(L)&&(x=Math.min(x,a.pathTime(l.x,l.z,L)/gi)),this.world.toggles.some(U=>(U.kind==="bridge"||U.kind==="gate")&&!U.on)){let U=a.fastPath(l.x,l.z,i,n,a.best);c(U)&&(x=Math.min(x,a.pathTime(l.x,l.z,U)/gi+s.toggle*h))}}let m=this.slack,p=s.reaction+x+(f-x)*m,M=1+(this.tier.speed-1)*(this.mode==="little"?.5:1);this.cruise=te.lerp(s.cruise[0],s.cruise[1],o)*M;let T=te.lerp(s.walk[0],s.walk[1],o)*M,y=this.tut.active?++this.tut.round:0,w=y>=3&&!this.tut.done.has("walker");this.planGulls(i,n,T,y,w);let b=te.lerp(s.margin[0],s.margin[1],o)*(this.mode==="big"?1-Math.min(.18,.03*this.tier.n):1),A=p*b,_=y?null:this.pickBlocker(i,n,g||a.path(l.x,l.z,i,n,a.best));_&&(A+=.4),this.streak===2&&(A+=s.mercy),A+=this.assist,y===1?A+=6:y===2?A+=1.5:w&&(A+=2.5);let S=this.gulls.map(L=>L===_?99:L.timeLeft(t,this.cruise)+.6);this.spotAt=S.map((L,U)=>this.gulls[U]===this.luck?0:te.clamp(A-L,s.minD,9));for(let L of this.gulls)L.flyScale=1,L.walkScale=1,L.fixedSpot=!1;y>=2&&this.teachingGull(A,S,w,T);let R=this.spotAt.map((L,U)=>U).sort((L,U)=>this.spotAt[L]-this.spotAt[U]),C=this.mode==="big"?Math.max(.35,1-.12*this.tier.n):1;R.forEach((L,U)=>{U&&this.gulls[L]!==this.luck&&(this.spotAt[L]+=U*(.3+Math.random()*.5)*C)}),this.arriveAt=this.spotAt.map((L,U)=>L+S[U]);let k=this.gulls.map((L,U)=>U).sort((L,U)=>this.arriveAt[L]-this.arriveAt[U]);this.reactAt=[],k.forEach((L,U)=>{this.reactAt[L]=s.spot[0]+Math.random()*.15+U*(s.spot[1]+Math.random()*.2)}),this.luck&&(this.reactAt[this.gulls.indexOf(this.luck)]=.25),this.gulls.forEach(L=>{L.keepOff=Math.hypot(L.pos.x-i,L.pos.z-n),L.wp&&Math.hypot(L.wp.x-i,L.wp.z-n)<Math.max(2.5,L.keepOff)&&(L.wp=null)});let D=Math.min(...this.spotAt),P=Math.min(...S);this.roundT=0,this.phase="round";for(let L of this.gulls)L.hoverT=0;this.debug={kidETA:+p.toFixed(2),gullETA:+P.toFixed(2),D:+D.toFixed(2),d:+o.toFixed(2),toggles:u,naive:+f.toFixed(2),quick:+x.toFixed(2),slack:m,luck:!!this.luck,walkers:this.gulls.filter(L=>L.plan.walk).length,gulls:this.gulls.length,tier:this.tier.n,blocker:!!_}}pickBlocker(t,e,i){let n=this.tier.block*(this.mode==="little"?.6:1);if(!n||Math.random()>n||!i||i.length<3||this.gulls.length<4)return null;let s=this.kid.pos,o=this.grid.length(s.x,s.z,i);if(o<3.5)return null;let a=0,l=s.x,c=s.z,h=null,d=o*(.4+Math.random()*.15);for(let x of i)if(a+=Math.hypot(x[0]-l,x[1]-c),l=x[0],c=x[1],a>=d){h=x;break}if(!h||!this.grid.free(h[0],h[1]))return null;let u=a/gi+this.M.reaction*.5,f=null,g=1e9;for(let x of this.gulls){if(x.spinT>0||x.state!=="roam"||x===this.luck)continue;let m=Math.hypot(h[0]-x.pos.x,h[1]-x.pos.z)/(this.cruise*.9)+.8;m<u-.4&&m<g&&(g=m,f=x)}return f&&(f.plan={walk:!1},f.blockAt(h[0],h[1],this.world)),f}nextPoop(t,e=!1){let i=this.tier.poop*(this.mode==="little"?.55:1);t.poopT=i?60/i*(e?.3+Math.random():.6+Math.random()*.8):1e9,t.aimNext=Math.random()<this.tier.aim*(this.mode==="little"?.5:1),t.aimWait=0,t.bomb=!1,t.poopArmed=!1}poopTick(t,e){if(!this.tier.poop||this.tut.active)return;let i=!t.walking&&(t.state==="roam"||t.state==="chase")&&!t.carrying;if(t.spinT>0||!i){t.poopArmed&&this.nextPoop(t);return}if(t.poopArmed){if(t.windT>0)return;this.poop.drop(t.pos.x,t.pos.y-.15,t.pos.z,t.vx*.6,t.vz*.6,t.pan||0),this.nextPoop(t);return}if(t.poopT-=e,t.poopT>0)return;let n=t.pos.y-Math.max(this.world.heightAt(t.pos.x,t.pos.z),0);if(n<1)return;let s=Yr.fallTime(n),o=.45,a=s+o,l=t.pos.x+t.vx*o+t.vx*.6*s,c=t.pos.z+t.vz*o+t.vz*.6*s,h=this.kid,d=h.moving?h.speed:0,u=h.pos.x+Math.sin(h.heading)*d*a,f=h.pos.z+Math.cos(h.heading)*d*a,g=this.item,x=!1;t.aimNext?Math.hypot(l-u,c-f)<.45?x=!0:(t.aimWait+=e,t.state==="roam"&&!t.bomb&&this.tier.n>=3&&t.aimWait>.5&&(t.bomb=!0,t.wp=null),t.aimWait>6&&this.nextPoop(t)):this.world.heightAt(l,c)>.05&&Math.hypot(l-u,c-f)>1&&Math.hypot(l-h.pos.x,c-h.pos.z)>1&&!(g.m&&Math.hypot(l-g.pos.x,c-g.pos.z)<.8)?x=!0:t.poopT=.3,x&&(t.poopArmed=!0,t.windT=o,this.audio.hmm(t.pan||0))}delayGull(t,e){let i=this.gulls.indexOf(t);i<0||this.phase!=="round"||!this.arriveAt||(this.arriveAt[i]+=e)}setback(t){if(this.phase!=="round"||!this.arriveAt)return;let e=this.mode==="little"?1:.5;this.gulls.forEach((i,n)=>{(i.state==="roam"||i.state==="chase"&&i.paced&&!i.diving)&&(this.arriveAt[n]+=t*e)})}get canShoo(){return this.tier.shoo||this.waitsForGull}gullAt(t,e,i,n,s,o){let a=null,l=o,c=new N;for(let h of this.gulls){if(h.state==="away"||h.state==="cheer")continue;c.set(h.pos.x,h.pos.y+.1,h.pos.z).project(i);let d=Math.hypot((c.x*.5+.5)*n-t,(-c.y*.5+.5)*s-e);d<l&&(l=d,a=h)}return a}shoo(t){if(!this.canShoo||t.shooAt&&this.clock-t.shooAt<2.5||this.paused&&!this.waitsForGull)return!1;t.shooAt=this.clock;let e=t.pos.x-this.kid.pos.x,i=t.pos.z-this.kid.pos.z;return Math.hypot(e,i)<.1&&(e=Math.random()-.5,i=Math.random()-.5),t.state==="block"&&(t.state="roam",t.roamWalkT=.5),t.spinOut(e,i,"shoo")?(this.audio.tap(),this.learned("shoo","blocker"),!0):!1}contacts(){let t=this.kid;for(let e of this.gulls){if(e.spinT>0||e.carrying||e.state==="away"||e.state==="cheer"||e.pos.y-this.world.groundAt(e.pos.x,e.pos.z)>1)continue;let i=e.pos.x-t.pos.x,n=e.pos.z-t.pos.z,s=Math.hypot(i,n);if(s<.4){let o=s>.001?i/s:1,a=s>.001?n/s:0,l=t.pos.x+o*.45,c=t.pos.z+a*.45;(!e.walking||this.grid.free(l,c))&&(e.pos.x=l,e.pos.z=c),e.state==="block"&&(e.state="roam",e.roamWalkT=.8),e.spinOut(o,a,"bump"),this.audio.bonk(e.pan||0)}}for(let e=0;e<this.gulls.length;e++)for(let i=e+1;i<this.gulls.length;i++){let n=this.gulls[e],s=this.gulls[i];if(n.carrying||s.carrying||Math.abs(n.pos.y-s.pos.y)>.35)continue;let o=s.pos.x-n.pos.x,a=s.pos.z-n.pos.z,l=Math.hypot(o,a);if(l>=.38)continue;let c=l>.001?o/l:1,h=l>.001?a/l:0,d=(.4-l)/2,u=(g,x)=>{let m=g.pos.x+c*d*x,p=g.pos.z+h*d*x;(!g.walking||this.grid.free(m,p))&&(g.pos.x=m,g.pos.z=p)};u(n,-1),u(s,1),(Math.hypot(n.vx-s.vx,n.vz-s.vz)>1||n.state==="chase"||s.state==="chase")&&n.spinOut(-c,-h,"bump")|s.spinOut(c,h,"bump")&&this.audio.bonk(((n.pan||0)+(s.pan||0))/2)}}teachingGull(t,e,i,n){let s=i?this.gulls.findIndex(c=>c.plan.walk):-1;if(s<0&&!this.tut.done.has("mine")&&(s=e.indexOf(Math.min(...e))),s<0)return;let o=this.gulls[s],a=o.plan,l=.3;if(this.spotAt[s]=l,o.fixedSpot=!0,a.walk&&a.fromGround)o.walkScale=te.clamp(a.walkLen/Math.max(.5,t-l)/n,.35,1);else if(a.walk){o.flyScale=1.5;let c=Math.hypot(a.land[0]-o.pos.x,a.land[1]-o.pos.z)/(this.cruise*1.5)+.6,h=Math.max(.5,t-l-c);o.walkScale=te.clamp(a.walkLen/h/n,.35,1)}else{let c=Math.hypot(this.item.pos.x-o.pos.x,this.item.pos.z-o.pos.z)/this.cruise;o.flyScale=te.clamp(c/Math.max(.5,t-l),.35,1)}}planGulls(t,e,i,n,s){let o=this.M;this.toItem=this.grid.flood(t,e);let a=this.gulls.map(h=>h.walking&&this.groundPlan(h,t,e,i)||this.walkPlan(h,t,e,i));this.toItem=null;for(let h of this.gulls)h.plan={walk:!1};if(n===1||n===2)return;let l=this.gulls.map((h,d)=>d).sort(()=>Math.random()-.5);if(s){let h=l.find(d=>a[d]);h!==void 0&&(this.gulls[h].plan=a[h]);return}for(let h of l)a[h]&&Math.random()<(a[h].fromGround?.75:o.walkChance)&&(this.gulls[h].plan=a[h]);let c=(this.tier.dive||0)*(this.mode==="little"?.6:1);for(let h of this.gulls)!h.plan.walk&&!h.walking&&Math.random()<c&&(h.plan.dive=!0)}groundPlan(t,e,i,n){let s=this.toItem?this.grid.routeTo(this.toItem,t.pos.x,t.pos.z):this.grid.path(t.pos.x,t.pos.z,e,i);if(!s||!s.length)return null;let o=s[s.length-1];if(Math.hypot(o[0]-e,o[1]-i)>.3)return null;let a=this.grid.length(t.pos.x,t.pos.z,s);return a>7?null:{walk:!0,fromGround:!0,path:s,walkLen:a,straight:Math.hypot(e-t.pos.x,i-t.pos.z),walkSpeed:n}}walkPlan(t,e,i,n){let s=this.grid,o=this.world,a=Math.hypot(t.pos.x-e,t.pos.z-i),l=(t.pos.x-e)/a,c=(t.pos.z-i)/a;for(let h of[4,3.5,4.5,3,5,2.5,5.5])for(let d of[0,.35,-.35]){let u=Math.cos(d),f=Math.sin(d),g=e+(l*u-c*f)*h,x=i+(c*u+l*f)*h;if(!s.free(g,x)||o.coast(g,x)<.5||o.gullBlocks.some(T=>T.on()&&Math.hypot(g-T.x,x-T.z)<T.r+.3))continue;let m=this.toItem?s.routeTo(this.toItem,g,x):s.path(g,x,e,i);if(!m||!m.length)continue;let p=m[m.length-1];if(Math.hypot(p[0]-e,p[1]-i)>.3)continue;let M=s.length(g,x,m);if(!(M>8))return{walk:!0,land:[g,x],path:m,walkLen:M,walkSpeed:n}}return null}grab(t){if(this.item.state!=="ready")return;let e=this.item;e.state="taken",t.carrying=e.m.root,e.m.shadow.visible=!1,t.takeOff(),t.state="away",t.say("MINE!"),setTimeout(()=>this.audio.laugh(t.voice,t.pan||0,t.i),450);for(let n of this.gulls)n!==t&&(n.state==="chase"||n.state==="roam"||n.state==="block")&&n.goHome();this.kid.stop();let i=!!this.luck;this.kid.setMood(i?"shrug":"wave",1.6),i||(this.streak++,this.d=Math.max(0,this.d-this.M.loss)),this.hud.score(this.kidScore,this.streak),this.phase="after",this.streak>=3?(this.wait=3.2,this.endKind="lost",setTimeout(()=>this.audio.beachLost(),900)):this.wait=2.4}caught(){let t=this.item;t.state="held",t.m.shadow.visible=!1,this.kid.stop(),this.kid.holding=t.m.root,this.kid.setMood("cheer",1.3),this.audio.catchIt(),this.fx.burst(t.pos.x,t.pos.y+.6,t.pos.z,26);for(let e of this.gulls)(e.state==="chase"||e.state==="roam"||e.state==="block")&&e.state==="chase"&&(e.goHome(),Math.random()<.5&&setTimeout(()=>this.audio.gullCall(e.voice*.9,e.pan||0,.5,e.i),300));if(this.kidScore++,this.streak=0,this.d=Math.min(1,this.d+this.M.win),this.hud.score(this.kidScore,0),this.phase="after",this.kidScore>=3){this.wait=3.6,this.endKind="won",setTimeout(()=>{this.audio.beachWon(),this.kid.setMood("dance",2.4),this.fx.burst(this.kid.pos.x,this.kid.pos.y+1,this.kid.pos.z,60)},1200);for(let e of this.gulls)setTimeout(()=>{e.takeOff(),e.state="cheer"},1400)}else this.wait=2}toggleAt(t){let e=null,i=1e9,n=new N;for(let s of this.world.toggles){let o=s.tapR;if((s.kind==="bridge"||s.kind==="gate")&&s.on)continue;s.kind==="umbrella"&&!s.on&&(o=.75),n.set(s.tapX??s.x,s.y+(s.kind==="umbrella"?s.on?2.3:1.4:s.tapY),s.tapZ??s.z);let a=t.distanceToPoint(n);a<o&&a<i&&(i=a,e=s)}return e}flip(t){this.tipFresh||t.kind==="gate"&&this.kid&&Math.hypot(this.kid.pos.x-t.x,this.kid.pos.z-t.z)<.6||this.waitsForGull||this.waitsForToggle&&t.kind!==this.wantToggle||(this.paused&&!this.waitsForToggle&&this.onWalk(),t.on=!t.on,t.settled=!1,this.audio.toggle(t.kind,t.on),this.tapped=!0,t.kind==="umbrella"&&this.learned("umbrella","shield","dive","diveShield"),(t.kind==="bridge"||t.kind==="gate")&&this.learned(t.kind),t.hint&&(t.hint.visible=!1),t.kind==="umbrella"&&this.fx.burst(t.x,t.y+2.2,t.z,8))}makeHints(){for(let e of this.hints)this.scene.remove(e),e.material.dispose();this.hints=[];let t=this.hintGeo||(this.hintGeo=new ln(.55,.68,40).rotateX(-Math.PI/2));for(let e of this.world.toggles){let i=new Kt(t,new Re({color:16774864,transparent:!0,opacity:0,depthWrite:!1})),n=e.tapX??e.x,s=e.tapZ??e.z;i.position.set(n,Math.max(this.world.heightAt(n,s),0)+.04,s),e.kind==="umbrella"&&i.scale.setScalar(1.2),i.renderOrder=3,e.hint=i,this.scene.add(i),this.hints.push(i)}}update(t,e,{playing:i,ending:n}){let s=this.item;if(this.tut.active&&this.phase!=="beachEnd"&&!this.tut.round&&!this.kid.moving&&this.teach("walk",()=>new N(this.kid.pos.x-1.3,this.kid.pos.y,this.kid.pos.z-1.3)),this.tut.step&&(this.tut.shown=(this.tut.shown||0)+t,this.tut.shown>Hy&&this.tut.step.id!=="walk"&&this.skipTip()),this.paused)return;this.clock=(this.clock||0)+t,this.help.update(t,e),this.kid.avoid=this.gulls.filter(a=>a.spinT<=0&&!a.carrying&&(a.walking||a.pos.y-this.world.groundAt(a.pos.x,a.pos.z)<1)).map(a=>a.pos);let o={world:this.world,item:s,kid:this.kid,gulls:this.gulls,wind:this.level.wind,cruise:this.cruise||3.5,speedScale:1,center:this.kid.pos,grab:a=>this.grab(a)};for(let a of this.gulls){if(o.speedScale=1,a.state==="chase"&&this.M.rubber&&this.kid.moving&&s.state==="ready"){let l=this.kid.remaining()/gi+.2,c=a.timeLeft(s,o.cruise);c<l*this.M.rubber&&(o.speedScale=te.clamp(c/(l*this.M.rubber),.55,1))}if(a.update(t,e,o),this.running&&this.poopTick(a,t),a.spun&&(this.fx.burst(a.pos.x,a.pos.y+.1,a.pos.z,a.spun==="shoo"?8:12,16513780),a.spun=null),a.walking&&a.spinT<=0&&(a.vx||a.vz)){let l=this.poop.splatAt(a.pos.x,a.pos.z,.22);l&&(this.poop.smear(l),a.spinOut(a.vx,a.vz,"slip"),this.audio.slip())}a.state==="block"&&a.walking&&this.phase==="round"&&this.teach("blocker",()=>a.pos,!0)}this.contacts();for(let a of this.poop.update(t,this.kid))if(a.kind==="kid")(!this.kid.mood||this.kid.mood==="wipe")&&this.kid.setMood("wipe",1),setTimeout(()=>this.audio.yuck(),150),this.setback(1.2);else if(a.kind==="splat"){let l=this.poop.splats[this.poop.splats.length-1];l&&this.teach("poop",()=>new N(l.x,l.y,l.z),!0)}if(!this.kid.busy&&this.kid.moving&&this.kid.speed>.5){let a=this.poop.splatAt(this.kid.pos.x,this.kid.pos.z,.3);a&&(this.poop.smear(a),this.kid.slip(),this.audio.slip(),this.setback(1))}if(s.m){if(s.t+=t,s.state==="pop"){let a=Math.min(1,s.t/.45);s.m.root.scale.setScalar(a<.7?a/.7*1.25:1.25-(a-.7)/.3*.25),a>=1&&(s.state="ready")}if((s.state==="pop"||s.state==="ready")&&(s.pos.y=s.ground+.38+Math.sin(e*3)*.06,s.m.root.position.copy(s.pos),s.m.spin.rotation.y+=t*1.8,s.m.spin.rotation.x=Math.sin(e*1.3)*.3,s.m.mat.emissiveIntensity=.8+.4*Math.sin(e*5)),s.state==="held"&&(s.m.spin.rotation.y+=t*6,!this.kid.mood)){let a=s.m.root.scale.x-t*3;a<=.02?this.clearItem():s.m.root.scale.setScalar(a)}s.state==="taken"&&(s.m.spin.rotation.y+=t*3)}for(let a of this.world.toggles)if(a.hint&&a.hint.visible){let l=(Math.sin(e*3)+1)/2;a.hint.material.opacity=this.tapped?0:.15+.4*l,a.hint.scale.setScalar((a.kind==="umbrella"?1.2:1)*(.9+.15*l))}if(this.running){if(this.phase==="round")this.roundT+=t,s.state==="ready"&&this.tut.round===1&&this.teach("item",()=>s.pos),this.gulls.forEach((a,l)=>{let c=a.fixedSpot?this.spotAt[l]:Math.min(this.reactAt[l],Math.max(this.M.minD,this.arriveAt[l]-(a.timeLeft(s,this.cruise)+.6)));if(a.state==="roam"&&this.roundT>=c&&s.state==="ready"&&(a.fixedSpot||a.pace(this.arriveAt[l]-this.roundT-.6,s,this.cruise),a.spot(s),this.tut.round>=2&&this.teach("mine",()=>a.pos),this.tier.shoo&&this.teach("shoo",()=>a.pos,!0),a.plan.walk&&this.teach("walker",()=>a.pos)),a.state==="chase"&&a.paced&&!a.diving&&!a.walking&&s.state==="ready"){let h=this.arriveAt[l]-this.roundT-(a.timeLeftNoSpin(s,this.cruise*a.flyScale)+.55);h<=0?(a.circleT=0,a.diving=!0):a.circleT=h}if(a.landedNow&&(a.landedNow=!1,this.teach("walker",()=>a.pos)),a.diveSeen){a.diveSeen=!1;let h=this.world.toggles.find(d=>d.kind==="umbrella");this.tut.done.has("dive")?h&&this.teach("diveShield",()=>new N(h.x,h.y+1.4,h.z),!0):this.teach("dive",()=>a.pos,!0)}}),s.state==="ready"&&Math.hypot(this.kid.pos.x-s.pos.x,this.kid.pos.z-s.pos.z)<.55&&this.caught();else if(this.phase==="after"&&(this.wait-=t,this.wait<=0)){if(this.endKind){let a=this.endKind;this.endKind=null,this.assist=a==="lost"?Math.min(3,this.assist+(this.mode==="big"?1:.7)):Math.max(0,this.assist-.5),this.phase="beachEnd",this.hud.fade(()=>this.loadBeach(a==="won"?this.n+1:this.n))}else if(!i||n)this.phase="over";else{for(let a of this.gulls)a.state==="block"&&a.goHome();if(this.afterT=(this.afterT||0)+t,this.afterT>5)for(let a of this.gulls)a.state!=="roam"&&!a.carrying&&a.spinT<=0&&a.goHome()}if(this.phase==="after"&&!this.endKind&&i&&!n&&this.wait<=0&&this.gulls.every(a=>a.state==="roam")){let a=this.tut.active&&this.tut.round===2&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on),l=null,c=this.tier.aim&&!this.tut.done.has("shield")&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on);a&&this.teach("umbrella",()=>new N(a.x,a.y+1.4,a.z))||c&&this.teach("shield",()=>new N(c.x,c.y+1.4,c.z),!0)||!this.tut.active&&(l=this.nextIntro())&&this.teach(l[0],l[1],!0)||(this.afterT=0,this.spawn())}}if(n&&this.phase==="round"&&s.state==="ready"){this.clearItem();for(let a of this.gulls)a.goHome();this.phase="over"}}}placeBubbles(t,e,i){for(let n of this.gulls)n.placeBubble(t,e,i);this.coach.place(t,e,i)}};var yl=64,Af=.3,Uh={sand:16774864,wood:16769899,soft:15980442,water:3114696,mud:5913118},vl=class{constructor(t,e){this.world=e;let i=new Mr(.06,10).rotateX(-Math.PI/2);this.mat=new Re({transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new Mn(i,this.mat,yl),this.mesh.count=0,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1;for(let n=0;n<yl;n++)this.mesh.setColorAt(n,new bt(Uh.sand));t.add(this.mesh),this.dist=new Float32Array(yl),this.total=0,this.t=9,this.m4=new Ot,this.c=new bt}show(t,e,i){let n=this.world,s=0,o=0,a=t,l=e,c=Af*.8;for(let h of i){let d=h[0]-a,u=h[1]-l,f=Math.hypot(d,u);for(;c<=o+f&&s<yl;){let g=(c-o)/f,x=a+d*g,m=l+u*g,p=n.speedAt(x,m)<.9?1.35:1;this.m4.makeScale(p,1,p).setPosition(x,Math.max(n.groundAt(x,m),0)+.035,m),this.mesh.setMatrixAt(s,this.m4),this.mesh.setColorAt(s,this.c.setHex(Uh[n.groundKind(x,m)]||Uh.sand)),this.dist[s++]=c,c+=Af}o+=f,a=h[0],l=h[1]}this.mesh.count=s,this.total=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.t=0}hide(){this.mesh.count=0,this.t=9}update(t,e,i){if(!this.mesh.count)return;this.t+=t;let n=this.total-e,s=0;for(;s<this.mesh.count&&this.dist[s]<n+.15;)s++;if(s&&i){let a=this.mesh.count-s;for(let l=0;l<a;l++)this.mesh.getMatrixAt(l+s,this.m4),this.mesh.setMatrixAt(l,this.m4),this.mesh.getColorAt(l+s,this.c),this.mesh.setColorAt(l,this.c),this.dist[l]=this.dist[l+s];this.mesh.count=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let o=this.t<.25?this.t/.25*.9:Math.max(.55,.9-(this.t-.25)*.3);this.mat.opacity=i?o:Math.max(0,this.mat.opacity-t*2.5),!i&&this.mat.opacity<=0&&this.hide()}};var Yy={squawk:7,"step-sand":5,"step-wood":5,waves:0,catch:0,"beach-won":0,"beach-lost":0,"item-pop":0,tap:0,"umbrella-open":0,"umbrella-fold":0,gate:0,"bridge-thump":0},Zr=[[0,1],[2,5],[3,4,6]],Zy={"item-pop":.25,tap:.09,catch:.5,"beach-won":2,"beach-lost":2,"umbrella-open":.15,"umbrella-fold":.15,gate:.2,"bridge-thump":.3,squawk:.25,"step-sand":.07,"step-wood":.07},$y={squawk:3,"step-sand":3,"step-wood":2},Ml=class{constructor(){this.ctx=null,this.volume=.55,this.buf={},this.turn=0,this.turns=[0,0,0],this.lastFlap=0,this.lastStep=-1,this.bags={},this.lastTake={},this.lastAt={},this.playing={},this.toneAt=new Map}gate(t,e,i=2,n=.3){let s=this.ctx.currentTime;if(s-(this.lastAt[t]??-9)<e)return!1;let o=(this.live||(this.live={}))[t]=(this.live[t]||[]).filter(a=>a>s);return o.length>=i?!1:(o.push(s+n),this.lastAt[t]=s,!0)}take(t,e){let i=this.bags[t];return(!i||!i.length)&&(i=this.bags[t]=[...Array(e).keys()].sort(()=>Math.random()-.5),e>1&&i[i.length-1]===this.lastTake[t]&&i.unshift(i.pop())),this.lastTake[t]=i.pop()}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.build(),this.load()}this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx}suspend(){try{this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}catch{}}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.2)}build(){let t=this.ctx;this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-16,this.limiter.knee.value=10,this.limiter.ratio.value=8,this.limiter.attack.value=.005,this.limiter.release.value=.25,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(this.limiter).connect(t.destination),this.master.gain.setTargetAtTime(this.volume*.8,t.currentTime,.3);let e=t.sampleRate*2,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let o=0;o<e;o++)n[o]=Math.random()*2-1;this.noise=i,this.seaG=t.createGain(),this.seaG.gain.value=0,this.seaG.connect(this.master);let s=t.createBufferSource();s.buffer=i,s.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=t.createGain(),this.windG.gain.value=0,s.connect(this.windF).connect(this.windG).connect(this.master),s.start()}load(){let t=new URL("sfx/",document.baseURI);for(let[e,i]of Object.entries(Yy)){let n=i?Array.from({length:i},(s,o)=>`${e}-${o+1}`):[e];for(let s of n)fetch(new URL(s+".mp3",t)).then(o=>o.ok?o.arrayBuffer():Promise.reject(o.status)).then(o=>new Promise((a,l)=>this.ctx.decodeAudioData(o,a,l))).then(o=>{(this.buf[e]=this.buf[e]||[]).push(o),e==="waves"&&this.startSea()}).catch(()=>{})}}startSea(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.buf.waves[0],e.loop=!0,e.connect(this.seaG),e.start(),this.seaG.gain.setTargetAtTime(.5,t.currentTime,2)}setWind(t){this.ctx&&this.windG.gain.setTargetAtTime(t?.05:0,this.ctx.currentTime,1.2)}windTick(t){this.ctx&&this.windG.gain.value>.001&&this.windF.frequency.setTargetAtTime(380+260*Math.sin(t*.37)+120*Math.sin(t*1.3),this.ctx.currentTime,.3)}play(t,{vol:e=1,rate:i=1,pan:n=0,pick:s=-1,lp:o=0,key:a=t}={}){if(!this.ctx||this.ctx.state!=="running")return!0;let l=this.buf[t];if(!l||!l.length)return!1;let c=this.ctx,h=c.currentTime;if(h-(this.lastAt[a]??-9)<(Zy[t]??.05))return!0;let d=this.playing[t]=(this.playing[t]||[]).filter(m=>m>h);if(d.length>=($y[t]??2))return!0;this.lastAt[a]=h;let u=s>=0?s%l.length:this.take(t,l.length);s>=0&&(this.lastTake[t]=u);let f=c.createBufferSource();f.buffer=l[u],f.playbackRate.value=i*(.97+Math.random()*.06);let g=c.createGain();g.gain.value=e*(.88+Math.random()*.12),d.push(h+(l[u].duration||1)/f.playbackRate.value);let x=f;if(o){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=o,x.connect(m),x=m}if(c.createStereoPanner){let m=c.createStereoPanner();m.pan.value=n,x.connect(m),x=m}return x.connect(g).connect(this.master),f.start(),!0}voiceOf(t){return Zr[(t%Zr.length+Zr.length)%Zr.length]}nextSquawk(t){let e=this.voiceOf(t),i=t%Zr.length;return e[this.turns[i]++%e.length]}mine(t=1,e=0,i=0){if(!this.ctx)return;let n=this.nextSquawk(i);this.play("squawk",{vol:.9,rate:t*(.97+Math.random()*.06),pan:e,pick:n,key:"squawk"+i})||this.synthMine(t,e)}gullCall(t=1,e=0,i=.35,n=0){if(!this.ctx)return;let s=this.voiceOf(n);this.play("squawk",{vol:i*.6,rate:t*(.92+Math.random()*.1),pan:e,lp:2600,pick:this.nextSquawk(n),key:"squawk"+n})}laugh(t=1,e=0,i=0){this.ctx&&(this.play("squawk",{vol:.75,rate:t*1.12,pan:e,pick:this.nextSquawk(i),key:"squawk"+i})||this.synthMine(t*1.2,e))}flap(t=.3,e=0){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx,n=i.currentTime;if(n-this.lastFlap<.07)return;this.lastFlap=n;let s=i.createBufferSource();s.buffer=this.noise;let o=i.createBiquadFilter();o.type="bandpass",o.frequency.value=420+Math.random()*180,o.Q.value=.9;let a=i.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.12*t+1e-4,n+.03),a.gain.exponentialRampToValueAtTime(1e-4,n+.14);let l=s.connect(o);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=e,l=l.connect(c)}l.connect(a).connect(this.master),s.start(n,Math.random()*1.5,.16)}synthMine(t=1,e=0){let i=this.ctx,n=i.currentTime+.01,s=.55,o=i.createOscillator();o.type="sawtooth";let a=[[0,620],[.15,820],[.35,760],[s,560]];o.frequency.setValueAtTime(a[0][1]*t,n);for(let[u,f]of a.slice(1))o.frequency.linearRampToValueAtTime(f*t,n+u);let l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.25,n+.05),l.gain.linearRampToValueAtTime(1,n+.12),l.gain.setValueAtTime(1,n+.34),l.gain.linearRampToValueAtTime(.4,n+.42),l.gain.linearRampToValueAtTime(1e-4,n+s);let c=i.createGain();c.gain.value=.22;let h=[{q:8,g:1,pts:[[0,280],[.07,280],[.16,850],[.28,850],[.38,380],[.5,300]]},{q:10,g:.6,pts:[[0,1100],[.16,1300],[.36,2300],[.5,1800]]},{q:12,g:.3,pts:[[0,2500],[.2,2700],[.45,3e3]]}];o.connect(l);for(let u of h){let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=u.q,f.frequency.setValueAtTime(u.pts[0][1],n);for(let[x,m]of u.pts.slice(1))f.frequency.linearRampToValueAtTime(m,n+x);let g=i.createGain();g.gain.value=u.g,l.connect(f).connect(g).connect(c)}let d=c;if(i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=e,d.connect(u),d=u}d.connect(this.master),o.start(n),o.stop(n+s+.05)}step(t="sand"){if(!this.ctx)return;t===!0&&(t="wood");let e=t==="wood",i=Math.random();if(t==="mud"){this.play("step-sand",{vol:.3,rate:.62+i*.08}),this.wet(380,.16,.22);return}if(t==="water"){this.wet(1600,.2,.16,"highpass"),this.tone(500+i*200,.08,.025,"sine",900);return}let n=e?.45:t==="soft"?.3:.4,s=(t==="soft"?.8:.95)+i*.12;this.play(e?"step-wood":"step-sand",{vol:n,rate:s})||this.tone(e?180:120,.05,.04,"triangle")}wet(t,e,i,n="lowpass"){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("wet"+n,.08,2,e))return;t*=.85+Math.random()*.3;let s=this.ctx,o=s.currentTime,a=s.createBufferSource();a.buffer=this.noise;let l=s.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(t,o),n==="lowpass"&&l.frequency.exponentialRampToValueAtTime(t*.4,o+e);let c=s.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(i,o+.015),c.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l).connect(c).connect(this.master),a.start(o,Math.random()),a.stop(o+e+.02)}patter(t=0){this.ctx&&!this.play("step-sand",{vol:.16,rate:1.7+Math.random()*.2,pan:t})&&this.tone(240,.03,.02,"triangle")}pop(){this.ctx&&!this.play("item-pop",{vol:.7,rate:1.1})&&this.tone(660,.12,.12,"sine",990)}tap(){this.ctx&&!this.play("tap",{vol:.35})&&this.tone(520,.06,.06)}catchIt(){this.ctx&&!this.play("catch",{vol:.8})&&this.arp([523,659,784],.1)}beachWon(){this.ctx&&!this.play("beach-won",{vol:.85})&&this.arp([523,659,784,1046],.13)}beachLost(){this.ctx&&!this.play("beach-lost",{vol:.6})&&this.arp([523,440,392],.16)}toggle(t,e){if(!this.ctx)return;if(t==="bridge"){this.play("tap",{vol:.5,rate:.75})||this.tone(300,.1,.08);return}let i=t==="umbrella"?e?"umbrella-open":"umbrella-fold":t==="gate"?"gate":"bridge-thump";this.play(i,{vol:.6})||this.tone(e?440:330,.12,.1)}poopWhistle(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("whistle",.2,2,t))return;let i=this.ctx,n=i.currentTime,s=i.createOscillator(),o=i.createGain();s.type="sine",s.frequency.setValueAtTime(1500,n),s.frequency.exponentialRampToValueAtTime(420,n+t),o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.07,n+.05),o.gain.setValueAtTime(.07,n+t*.8),o.gain.exponentialRampToValueAtTime(1e-4,n+t);let a=s.connect(o);if(i.createStereoPanner){let l=i.createStereoPanner();l.pan.value=e,a=a.connect(l)}a.connect(this.master),s.start(n),s.stop(n+t+.05)}splat(t=0,e=1){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("splat",.1,2,.2))return;let i=this.ctx,n=i.currentTime,s=i.createBufferSource();s.buffer=this.noise;let o=i.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(1800,n),o.frequency.exponentialRampToValueAtTime(300,n+.14);let a=i.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.35*e,n+.01),a.gain.exponentialRampToValueAtTime(1e-4,n+.18);let l=s.connect(o).connect(a);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=t,l=l.connect(c)}l.connect(this.master),s.start(n,Math.random()),s.stop(n+.2),this.tone(240,.12,.12*e,"sine",90)}diveWarn(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("divewarn",.3,2,.5))return;let e=this.ctx,i=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="sine",n.frequency.setValueAtTime(700,i),n.frequency.exponentialRampToValueAtTime(1700,i+.45),s.gain.setValueAtTime(1e-4,i),s.gain.exponentialRampToValueAtTime(.06,i+.05),s.gain.exponentialRampToValueAtTime(1e-4,i+.5);let o=n.connect(s);if(e.createStereoPanner){let a=e.createStereoPanner();a.pan.value=t,o=o.connect(a)}o.connect(this.master),n.start(i),n.stop(i+.55)}diveDrop(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("divedrop",.3,2,.6))return;let e=this.ctx,i=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let s=e.createBiquadFilter();s.type="bandpass",s.Q.value=1.2,s.frequency.setValueAtTime(2400,i),s.frequency.exponentialRampToValueAtTime(500,i+.55);let o=e.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.16,i+.12),o.gain.exponentialRampToValueAtTime(1e-4,i+.6);let a=n.connect(s).connect(o);if(e.createStereoPanner){let l=e.createStereoPanner();l.pan.value=t,a=a.connect(l)}a.connect(this.master),n.start(i,Math.random()),n.stop(i+.65)}plip(){this.tone(900,.08,.06,"sine",1400)}slip(){this.splat(0,.7),this.tone(330,.5,.08,"triangle",990)}yuck(){!this.ctx||!this.gate("yuck",1.2,1,.5)||(this.tone(520,.18,.07,"triangle",300),setTimeout(()=>this.tone(440,.28,.06,"triangle",220),180))}bonk(t=0){this.tone(300,.12,.1,"sine",160),this.flap(.5,t)}hmm(t=0){!this.ctx||!this.gate("hmm",.35,1,.2)||(this.tone(1200,.07,.035,"triangle",1500),setTimeout(()=>this.tone(1500,.07,.035,"triangle",1700),90))}tone(t,e,i=.1,n="sine",s=0){if(!this.ctx||this.ctx.state!=="running")return;let o=this.ctx,a=o.currentTime,l=Math.round(t/20)+n+Math.round(s/40);if(a-(this.toneAt.get(l)??-9)<.06)return;this.toneAt.set(l,a),this.toneAt.size>200&&this.toneAt.clear(),t*=.98+Math.random()*.04,s&&(s*=.98+Math.random()*.04);let c=o.createOscillator(),h=o.createGain();c.type=n,c.frequency.setValueAtTime(t,a),s&&c.frequency.exponentialRampToValueAtTime(s,a+e),h.gain.setValueAtTime(1e-4,a),h.gain.exponentialRampToValueAtTime(i,a+.01),h.gain.exponentialRampToValueAtTime(1e-4,a+e),c.connect(h).connect(this.master),c.start(a),c.stop(a+e+.02)}arp(t,e){t.forEach((i,n)=>setTimeout(()=>this.tone(i,.25,.12,"triangle"),n*e*1e3))}};var Jy='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>',Ky='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',Rf='<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',jy=`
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
`,bl=class{constructor(){let t=document.createElement("style");t.textContent=jy,document.head.appendChild(t);let e=document.createElement("div");e.id="hud",e.innerHTML=`<div class="lvl" aria-label="Level 1">1</div><div class="side"><div class="face">${Ky}</div>${('<div class="slot kid">'+Jy+"</div>").repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">'+Rf+"</div>").repeat(3)}<div class="face">${Rf}</div></div>`,document.body.appendChild(e),this.kidSlots=[...e.querySelectorAll(".slot.kid")],this.gullSlots=[...e.querySelectorAll(".slot.gull")],this.lvl=e.querySelector(".lvl"),this.lvlN=1,this.fadeEl=document.createElement("div"),this.fadeEl.id="fade",document.body.appendChild(this.fadeEl)}score(t,e){this.kidSlots.forEach((i,n)=>i.classList.toggle("on",n<t)),this.gullSlots.forEach((i,n)=>i.classList.toggle("on",n<e))}level(t){let e=t>this.lvlN;this.lvlN=t,this.lvl&&(this.lvl.textContent=String(t),this.lvl.setAttribute("aria-label","Level "+t),this.lvl.classList.toggle("wide",t>=10&&t<100),this.lvl.classList.toggle("wider",t>=100),e&&(this.lvl.classList.remove("pop"),this.lvl.offsetWidth,this.lvl.classList.add("pop")))}fade(t){this.fadeEl.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>this.fadeEl.classList.remove("on"),120)},600)}},Sl=class{constructor(t){this.scene=t,this.rings=[],this.parts=[];let e=300;this.N=e,this.geo=new ae,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.geo.setAttribute("position",new ue(this.p,3)),this.geo.setAttribute("color",new ue(this.c,3)),this.points=new xr(this.geo,new Us({size:9,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.next=0;for(let i=0;i<e;i++)this.p[i*3+1]=-99;this.colors=[16765503,16740193,6273264,8376719,11967728,16747069].map(i=>new bt(i))}setSize(t){this.points.material.size=t}ring(t,e,i){this.ringGeo||(this.ringGeo=new ln(.3,.42,40).rotateX(-Math.PI/2));let n=new Kt(this.ringGeo,new Re({color:16776168,transparent:!0,opacity:.9,depthWrite:!1}));n.position.set(t,e,i),n.renderOrder=3,this.scene.add(n),this.rings.push({m:n,t:0})}burst(t,e,i,n,s=null){for(let o=0;o<n;o++){let a=this.next++%this.N,l=Math.random()*Math.PI*2,c=1.2+Math.random()*2.2;this.p[a*3]=t,this.p[a*3+1]=e,this.p[a*3+2]=i,this.v[a*3]=Math.cos(l)*c*.6,this.v[a*3+1]=2.5+Math.random()*2.5,this.v[a*3+2]=Math.sin(l)*c*.6;let h=s!==null?(this._c||(this._c=new bt)).set(s):this.colors[o%this.colors.length];this.c[a*3]=h.r,this.c[a*3+1]=h.g,this.c[a*3+2]=h.b,this.life[a]=1.1+Math.random()*.6}}update(t){for(let i=this.rings.length-1;i>=0;i--){let n=this.rings[i];n.t+=t;let s=1+n.t*5;n.m.scale.set(s,1,s),n.m.material.opacity=Math.max(0,.9-n.t*1.3),n.t>.7&&(this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(i,1))}let e=!1;for(let i=0;i<this.N;i++)this.life[i]<=0||(e=!0,this.life[i]-=t,this.v[i*3+1]-=7*t,this.p[i*3]+=this.v[i*3]*t,this.p[i*3+1]+=this.v[i*3+1]*t,this.p[i*3+2]+=this.v[i*3+2]*t,this.life[i]<=0&&(this.p[i*3+1]=-99));(e||this.wasAny)&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0),this.wasAny=e}};var qi={day:{sun:"#fff3df",sunI:2.2,elev:55,sky:"#dfeeff",ground:"#c9b48a",hemiI:1.4,bg:"#bfe3f5",tint:"#ffffff"},golden:{sun:"#ffc46b",sunI:2,elev:25,sky:"#ffd9a8",ground:"#b08060",hemiI:1.1,bg:"#f6c98f",tint:"#fff0d8"},dusk:{sun:"#ff7a4a",sunI:.6,elev:6,sky:"#5a5f9a",ground:"#3a2f3a",hemiI:.9,bg:"#4a4f7e",tint:"#b9b2d8"}};for(let r of Object.values(qi))for(let t of["sun","sky","ground","bg","tint"])r[t]=new bt(r[t]);var Fh=120,$r=25,wl=class{constructor(t,e){this.scene=t,this.size=e,this.hemi=new Rr(14675711,13218954,1.4),t.add(this.hemi),this.sun=new Ir(16774111,2.2),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.bias=-6e-4,i.normalBias=.02;let n=i.camera;n.left=-10,n.right=10,n.top=10,n.bottom=-10,n.near=.5,n.far=60,t.add(this.sun),t.add(this.sun.target),this.bg=new bt,this.tint=new bt(1,1,1),this.focus=new N,this.sessionLength=600,this.reset()}reset(){this.elapsed=0,this.running=!1,this.over=!1,this.sunrise=1,this.mix=0}start(){this.running=!0}setFocus(t,e){this.focus.set(t,0,e)}update(t){this.running&&!this.over&&!this.paused&&(this.elapsed+=t),this.sunrise<1&&(this.sunrise=Math.min(1,this.sunrise+t/4));let e=this.sessionLength-this.elapsed,i,n,s;e>Fh?(i=qi.day,n=qi.day,s=0):e>$r?(i=qi.day,n=qi.golden,s=1-(e-$r)/(Fh-$r),s=s*s*(3-2*s)):(i=qi.golden,n=qi.dusk,s=1-Math.max(0,e)/$r,s=s*s*(3-2*s)),e<=0&&!this.over&&(this.over=!0,this.justEnded=!0),this.mix=e>Fh?0:e>$r?.5*s:.5+.5*s;let o=x=>i[x].clone().lerp(n[x],s),a=x=>i[x]+(n[x]-i[x])*s,l=this.sunrise,c=(x,m)=>l<1?qi.dusk[m].clone().lerp(x,l):x,h=(x,m)=>l<1?qi.dusk[m]+(x-qi.dusk[m])*l:x;this.sun.color.copy(c(o("sun"),"sun")),this.sun.intensity=h(a("sunI"),"sunI"),this.hemi.color.copy(c(o("sky"),"sky")),this.hemi.groundColor.copy(c(o("ground"),"ground")),this.hemi.intensity=h(a("hemiI"),"hemiI"),this.bg.copy(c(o("bg"),"bg")),this.tint.copy(c(o("tint"),"tint"));let d=te.degToRad(h(a("elev"),"elev")),u=te.degToRad(-35+40*this.mix),f=25,g=this.focus;return this.sun.position.set(g.x+Math.cos(d)*Math.sin(u)*f,Math.sin(d)*f,g.z+Math.cos(d)*Math.cos(u)*f),this.sun.target.position.copy(g),this.sun.target.updateMatrixWorld(),this.mix>0&&!this.over||l<1}};var Qy=`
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
`,tv=`<svg viewBox="0 0 300 300" aria-hidden="true">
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
</svg>`,Tl=class{constructor(){let t=document.createElement("style");t.textContent=Qy,document.head.appendChild(t);let e=this.el=document.createElement("div");e.className="goodnight",e.hidden=!0,e.setAttribute("role","img"),e.setAttribute("aria-label","All done for today. Time to stop."),e.innerHTML='<div class="glow"></div>'+tv,document.body.appendChild(e),this.timer=null}show(t=1500){clearTimeout(this.timer),this.el.hidden=!1,this.timer=setTimeout(()=>this.el.classList.add("on"),t)}hide(){clearTimeout(this.timer),this.el.classList.remove("on"),this.timer=setTimeout(()=>{this.el.hidden=!0},2500)}};var Cf="mine.v1",El=class{constructor(){this.data={minutes:10,volume:.55,mode:"little"};try{let t=localStorage.getItem(Cf);t&&Object.assign(this.data,JSON.parse(t))}catch{}}save(){try{localStorage.setItem(Cf,JSON.stringify(this.data))}catch{}}},ev=`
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
`,Al=class{constructor(t,e){this.store=t,this.actions=e;let i=document.createElement("style");i.textContent=ev,document.head.appendChild(i);let n=this.el=document.createElement("div");n.id="parent",n.innerHTML=`<div class="card" role="dialog" aria-label="Grown-up settings">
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
    </div>`,document.body.appendChild(n);for(let s of["pointerdown","touchstart","wheel"])n.addEventListener(s,o=>o.stopPropagation(),{passive:!0});n.addEventListener("pointerdown",s=>{s.target===n&&this.close()}),n.querySelectorAll(".seg").forEach(s=>s.addEventListener("click",o=>{let a=o.target.closest("button");if(!a)return;let l=s.dataset.k,c=a.dataset.v;l!=="mode"&&(c=Number(c)),this.store.data[l]=c,this.store.save(),this.actions.setting(l,c),this.refresh()})),n.querySelectorAll("[data-a]").forEach(s=>s.addEventListener("click",()=>{let o=s.dataset.a;o!=="close"&&this.actions[o](),this.close()}))}refresh(){this.el.querySelectorAll(".seg").forEach(e=>{let i=String(this.store.data[e.dataset.k]);e.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.v===i))});let t=this.actions.info?this.actions.info():"";this.el.querySelector(".dbg").textContent=t}get isOpen(){return this.el.classList.contains("open")}open(){this.refresh(),this.el.classList.add("open")}close(){this.el.classList.remove("open")}};var If="mine.save.v1",Rl=class{constructor(){this.data={};try{let t=localStorage.getItem(If);t&&(this.data=JSON.parse(t)||{})}catch{this.data={}}for(let t of Object.keys(this.data))iv(this.data[t])||delete this.data[t]}get(t){return this.data[t]||null}put(t,e){this.data[t]={n:e.n|0,run:e.run>>>0,d:+(+e.d).toFixed(3),assist:+(+e.assist||0).toFixed(2),tips:[...e.tips||[]],at:Date.now()},this.write()}clear(t){delete this.data[t],this.write()}write(){try{localStorage.setItem(If,JSON.stringify(this.data))}catch{}}};function iv(r){return r&&Number.isInteger(r.n)&&r.n>=0&&r.n<1e4&&Number.isFinite(r.run)&&Number.isFinite(r.d)&&Array.isArray(r.tips)}var nv=`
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
`,sv='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" fill="#fff8ec"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z" fill="#fff8ec"/><path d="M7 21h10"/></svg>',rv='<svg viewBox="0 0 24 24"><path d="M8 4.8v14.4c0 .9 1 1.4 1.7.9l10.6-7.2c.6-.4.6-1.4 0-1.8L9.7 3.9C9 3.4 8 3.9 8 4.8z" fill="#fff8ec" stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round"/></svg>',ov='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',av='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',Cl=class{constructor(t){this.acts=t;let e=document.createElement("style");e.textContent=nv,document.head.appendChild(e);let i=this.el=document.createElement("div");i.id="menu",i.innerHTML=`<div class="logo" aria-label="MINE!"><span style="--c:#ffc21a;--r:-3deg">M</span><span style="--c:#ff6f61;--r:2deg">I</span><span style="--c:#5fb8f0;--r:-2deg">N</span><span style="--c:#7fd18f;--r:3deg">E</span><span style="--c:#ff8a3d;--r:4deg">!</span></div>
      <div class="row">
        <button class="big new" aria-label="New game"><span class="disc">${sv}</span><span class="word">New</span></button>
        <button class="big load" aria-label="Load saved game"><span class="disc">${rv}</span><span class="badge">1</span><span class="word">Load</span></button>
      </div>
      <div class="who" role="group" aria-label="Who is playing"><button data-m="little">Little</button><button data-m="big">Big</button></div>
      <div class="ask" role="dialog" aria-label="Start over?"><p>Start over from level 1?<br><span class="was"></span></p>
        <div class="yn"><button class="yes" aria-label="Yes, start over">${ov}</button><button class="no" aria-label="No, keep my game">${av}</button></div></div>`,document.body.appendChild(i);for(let n of["pointerdown","touchstart","wheel"])i.addEventListener(n,s=>s.stopPropagation(),{passive:!0});this.loadBtn=i.querySelector(".load"),this.badge=i.querySelector(".badge"),i.querySelector(".new").addEventListener("click",()=>{let n=this.acts.saved(this.acts.mode());if(n&&n.n>0){i.querySelector(".was").textContent=`(the saved game is on level ${n.n+1})`,i.classList.add("asking");return}this.go("newGame")}),i.querySelector(".yes").addEventListener("click",()=>{i.classList.remove("asking"),this.go("newGame")}),i.querySelector(".no").addEventListener("click",()=>i.classList.remove("asking")),this.loadBtn.addEventListener("click",()=>this.go("load")),i.querySelectorAll(".who button").forEach(n=>n.addEventListener("click",()=>{this.acts.setMode(n.dataset.m),this.refresh()}))}get isOpen(){return this.el.classList.contains("open")}go(t){this.close(),this.acts[t]()}open(){this.refresh(),this.el.classList.remove("asking"),this.el.classList.add("open")}close(){this.el.classList.remove("open","asking")}refresh(){let t=this.acts.mode(),e=this.acts.saved(t);this.loadBtn.hidden=!e,e&&(this.badge.textContent=String(e.n+1),this.loadBtn.setAttribute("aria-label",`Load saved game, level ${e.n+1}`)),this.el.querySelectorAll(".who button").forEach(i=>i.classList.toggle("on",i.dataset.m===t))}};var lv=`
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
`,cv=`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
</svg>`,Il=class r{constructor(t){let e=document.createElement("style");e.textContent=lv,document.head.appendChild(e);let i=document.querySelector?document.querySelector(".turnme"):null;i||(i=document.createElement("div"),i.className="turnme",i.innerHTML=cv+"<p>Turn sideways to play</p>",document.body.appendChild(i)),i.classList.remove("early"),this.el=i;for(let s of["pointerdown","touchstart","wheel"])i.addEventListener(s,o=>o.stopPropagation(),{passive:!0});this.on=!1;let n=()=>this.check();window.addEventListener("resize",n),window.addEventListener("orientationchange",()=>setTimeout(n,250)),this.check(),this.onChange=t}static wants(t,e){return(typeof matchMedia!="function"||matchMedia("(pointer: coarse)").matches)&&e>t*1.1&&Math.min(t,e)<600}check(){let t=r.wants(window.innerWidth,window.innerHeight);t!==this.on&&(this.on=t,this.el.classList.toggle("on",t),this.onChange&&this.onChange(t))}};var hv=`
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
`,uv=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12V5h7M27 12V5h-7M5 20v7h7M27 20v7h-7"/></svg>`,dv=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v7H5M20 5v7h7M12 27v-7H5M20 27v-7h7"/></svg>`,Ce=document,fv=()=>Ce.fullscreenElement||Ce.webkitFullscreenElement||null,Lf=()=>{let r=Ce.documentElement;return!!(r&&(r.requestFullscreen||r.webkitRequestFullscreen))},Pf=()=>Lf()&&Ce.fullscreenEnabled!==!1&&Ce.webkitFullscreenEnabled!==!1,pv=()=>{try{return window.top!==window.self}catch{return!0}},Pl=class{constructor(){let t=Ce.createElement("style");t.textContent=hv,Ce.head.appendChild(t);let e=this.btn=Ce.createElement("button");e.id="fsBtn",e.setAttribute("aria-label","Full screen");let i=this.pop=Ce.createElement("div");i.id="fsPop",i.setAttribute("role","status"),Ce.body.appendChild(e),Ce.body.appendChild(i),this.count=0,this.timer=null,this.popTimer=null,this.away=!Pf()&&Lf()&&pv(),!Pf()&&!this.away&&e.classList.add("hide");for(let n of["pointerdown","touchstart","wheel"])e.addEventListener(n,s=>s.stopPropagation(),{passive:!0});e.addEventListener("click",n=>{n.preventDefault(),this.tap()});for(let n of["fullscreenchange","webkitfullscreenchange"])Ce.addEventListener(n,()=>this.refresh());this.refresh()}get isFull(){return!!fv()}refresh(){let t=this.isFull;t&&!this.wasFull&&this.say("Full screen. Grown-ups: tap this button 5 times to leave.",0,!1),this.wasFull=t,this.btn.innerHTML=t?dv:uv,this.btn.classList.toggle("in",t),this.btn.setAttribute("aria-label",t?"Leave full screen (tap 5 times)":"Full screen"),t||(this.count=0,clearTimeout(this.timer))}tap(){if(!this.isFull){this.enter();return}if(this.count++,clearTimeout(this.timer),this.count>=5){this.count=0,this.say("Leaving full screen",0,!1),this.exit();return}let t=5-this.count;this.say(`Grown-ups: tap ${t} more ${t===1?"time":"times"} to leave full screen`,this.count,!0),this.timer=setTimeout(()=>{this.count=0},2500)}enter(){let t=Ce.documentElement;if(this.away){let e=null;try{e=window.open(location.href,"_blank")}catch{e=null}this.say(e?"Opened the game on its own page. Tap this button there for full screen.":"Full screen works when the game is on its own page. Open its own link, then tap here.",0,!1);return}try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen();e&&e.then&&e.then(()=>{try{let i=screen.orientation;i&&i.lock&&i.lock("landscape").catch(()=>{})}catch{}}),e&&e.catch&&e.catch(()=>this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1))}catch{this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1)}}exit(){try{let t=Ce.exitFullscreen?Ce.exitFullscreen():Ce.webkitExitFullscreen&&Ce.webkitExitFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}say(t,e,i){this.pop.innerHTML="";let n=Ce.createElement("div");if(n.textContent=t,this.pop.appendChild(n),i){let s=Ce.createElement("div");s.className="dots";for(let o=0;o<5;o++){let a=Ce.createElement("i");o<e&&(a.className="on"),s.appendChild(a)}this.pop.appendChild(s)}this.pop.classList.add("on"),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>this.pop.classList.remove("on"),i?2500:3500)}};var zl=r=>{window.__loadStep&&window.__loadStep(r)};zl(.78);var $i=Math.PI/4,Js=te.degToRad(40),Li=new El,Ji=document.getElementById("game"),_i=new tl({canvas:Ji,antialias:!0,powerPreference:"high-performance"});_i.shadowMap.enabled=!0;_i.shadowMap.type=Zn;_i.shadowMap.autoUpdate=!1;_i.shadowMap.needsUpdate=!0;_i.outputColorSpace=We;var mv=42e5,Bf=()=>Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(mv/(window.innerWidth*window.innerHeight)))),Hf="mine-quality-v1",un=0;try{un=Math.min(1,Math.max(0,+localStorage.getItem(Hf)||0))}catch{}var Qr=Math.max(1,Bf()-un);_i.setPixelRatio(Qr);var Ki=new fr,ui=new Rn(-1,1,1,-1,.1,260),Ie=new wl(Ki,16);Ie.sessionLength=Li.data.minutes*60;var Qe=new Ml;Qe.setVolume(Li.data.volume);var yi=new ci(Ki),Ol=new Zs(yi),Ye=new cl(Ki,yi,Ol,Qe),os=new bl,Vh=new Sl(Ki),ot=new _l({scene:Ki,world:yi,grid:Ol,kid:Ye,audio:Qe,hud:os,fx:Vh}),Vf=new vl(Ki,yi);ot.setMode(Li.data.mode);zl(.85);var Ks=new Rl;function Gh(r){return r?(ot.run=r.run,ot.d=r.d,ot.assist=r.assist||0,ot.tut.done=new Set(r.tips),ot.tut.step=null,r.n):(ot.newRun(),0)}function Wh(){ot.running&&Ks.put(ot.mode,{n:ot.n,run:ot.run,d:ot.d,assist:ot.assist,tips:ot.tut.done})}ot.onLevel=Wh;ot.loadBeach(Gh(Ks.get(Li.data.mode)));zl(.95);var gv=new N(Math.cos($i),0,-Math.sin($i)),xv=new N(-Math.sin(Js)*Math.sin($i),Math.cos(Js),-Math.sin(Js)*Math.cos($i)),hn={x0:0,x1:0,y0:0,y1:0};(function(){let t=[];for(let o=0;o<Math.PI*2;o+=.05){let a=4;for(;yi.coast(Math.cos(o)*a,Math.sin(o)*a)>-.2&&a<12;)a+=.05;t.push(new N(Math.cos(o)*a,0,Math.sin(o)*a))}for(let o of hi)for(let a of o.gulls)t.push(new N(a.x*.82,3.2,a.z*.82));t.push(new N(5.5,1.1,5.5));let e=1e9,i=-1e9,n=1e9,s=-1e9;for(let o of t){let a=o.dot(gv),l=o.dot(xv);e=Math.min(e,a),i=Math.max(i,a),n=Math.min(n,l),s=Math.max(s,l)}Object.assign(hn,{x0:e-.4,x1:i+.4,y0:n-.3,y1:s+.9})})();var Yi=1,Zi=1,Kr=40;function Fn(){Yi=window.innerWidth,Zi=window.innerHeight;let r=Math.max(1,Bf()-un);Math.abs(r-Qr)>.001&&(Qr=r,_i.setPixelRatio(Qr)),_i.setSize(Yi,Zi,!1),Ji.style.width=Yi+"px",Ji.style.height=Zi+"px";let t=hn.x1-hn.x0,e=hn.y1-hn.y0;Kr=Math.min(Yi/t,Zi/(e*(Yi/Zi>1.9?.86:1)));let i=(hn.x0+hn.x1)/2,n=(hn.y0+hn.y1)/2-(Yi/Zi>1.9?e*.05:0),s=Yi/2/Kr,o=Zi/2/Kr;ui.left=i-s,ui.right=i+s,ui.top=n+o,ui.bottom=n-o,ui.updateProjectionMatrix();let a=60;ui.position.set(Math.sin($i)*Math.cos(Js)*a,Math.sin(Js)*a,Math.cos($i)*Math.cos(Js)*a),ui.lookAt(0,0,0),ui.updateMatrixWorld();let l=Ie.sun.shadow.camera;l.left=-13,l.right=13,l.top=13,l.bottom=-13,l.far=80,l.updateProjectionMatrix(),Ie.setFocus(0,0),_i.shadowMap.needsUpdate=!0,Vh.setSize(Math.max(6,Math.min(12,Kr*.2)))}Fn();window.addEventListener("resize",Fn);window.addEventListener("orientationchange",()=>setTimeout(Fn,200));for(let r of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(r,()=>{Fn(),setTimeout(Fn,250)});window.visualViewport&&window.visualViewport.addEventListener("resize",Fn);var Gf=new Tl,Ul=new Il(r=>{Ie.paused=r});Ie.paused=Ul.on;new Pl;var eo=!1;function to(){Qe.unlock(),eo||(eo=!0,Ie.start()),ot.running=!0}function Wf(r){if(r===ot.mode&&Li.data.mode===r)return;Wh(),Li.data.mode=r,Li.save(),Un.refresh(),ot.setMode(r);let t=Gh(Ks.get(r));os.fade(()=>ot.loadBeach(t))}var as=new Cl({mode:()=>ot.mode,saved:r=>Ks.get(r),setMode:Wf,newGame(){Qe.unlock(),os.fade(()=>{ot.newRun(),to(),ot.loadBeach(0)})},load(){Qe.unlock();let r=Ks.get(ot.mode);if(r){if(r.n===ot.n&&r.run===ot.run){to();return}os.fade(()=>{let t=Gh(r);to(),ot.loadBeach(t)})}}});as.open();var Un=new Al(Li,{setting(r,t){if(r==="minutes"&&(Ie.sessionLength=t*60),r==="volume"&&Qe.setVolume(t),r==="mode"){let e=ot.mode;Li.data.mode=e,t!==e&&(Wf(t),as.open())}},mainScreen(){as.open()},nextBeach(){os.fade(()=>ot.loadBeach(ot.n+1))},replayBeach(){os.fade(()=>ot.loadBeach(ot.n))},replayTips(){ot.replayTips(),os.fade(()=>ot.loadBeach(ot.n))},newSession(){Ie.reset(),Ie.sunrise=0,Ie.sessionLength=Li.data.minutes*60,Gf.hide(),eo=!1,ot.running=!1,as.open()},info(){let r=ot.debug,t=ot.level.check;return`Level ${ot.n+1}: ${ot.level.name}${ot.n<hi.length?` (hand-made beach ${ot.n+1} of ${hi.length})`:""}. ${ot.gulls.length} gulls. Difficulty ${ot.d.toFixed(2)}.`+(t?`
Made up by the game: ${t.fails.length?"missed "+t.fails.join(", "):"passed all 10 design checks"} (hardness ${t.hard}, wanted ${t.band[0]} to ${t.band[1]}; ${t.tries} ${t.tries===1?"try":"tries"}).`:"")+(r?`
Last item: kid about ${r.kidETA}s, gulls about ${r.gullETA}s, gull head start ${r.D}s.`:"")}}),Df=new Pr,kf=new Ut;function Xf(r){return kf.set(r.clientX/Yi*2-1,-(r.clientY/Zi)*2+1),Df.setFromCamera(kf,ui),Df}function zh(r){let t=r.ray.origin,e=r.ray.direction,i=(.1-t.y)/e.y;for(let n=0;n<6;n++){let s=t.x+e.x*i,o=t.z+e.z*i;i=(Math.max(yi.heightAt(s,o),-.1)-t.y)/e.y}return[t.x+e.x*i,t.z+e.z*i]}var ls=new Map,js=null,Oh=0,Bh=null,io=new Kt(new ln(.16,.26,28).rotateX(-Math.PI/2),new Re({color:2760984,transparent:!0,opacity:0,depthWrite:!1}));io.renderOrder=3;Ki.add(io);var jr=9;function qf(r,t){if(ot.paused&&!ot.waitsForToggle&&!ot.waitsForGull&&ot.onWalk(),!(Ye.mood==="cheer"||Ye.mood==="dance"||ot.waitsForToggle||ot.waitsForGull)){if(!Ye.walkTo(r,t)){ot.paused&&ot.onWalk();return}{ot.onWalk(),Vf.show(Ye.pos.x,Ye.pos.z,Ye.path);let e=Ye.goal;io.position.set(e[0],yi.groundAt(e[0],e[1])+.03,e[1]),jr=0}}}Ji.addEventListener("pointerdown",r=>{if(r.preventDefault(),to(),ls.set(r.pointerId,{x:r.clientX,y:r.clientY}),[...ls.values()].filter(o=>o.x<120&&o.y<120).length>=2){clearTimeout(Bh),Bh=setTimeout(()=>Un.open(),2e3);return}if(ls.size>1||Un.isOpen||Ul.on)return;if(ot.tipFresh){js=null;return}ot.tipStale&&ot.skipTip();let e=Xf(r);if(ot.help.armed&&!ot.paused){let[o,a]=zh(e);if(ot.help.throwAt(o,a))return}if(ot.canShoo){let o=ot.gullAt(r.clientX,r.clientY,ui,Yi,Zi,Math.max(36,Kr*.6));if(o&&ot.shoo(o))return}if(ot.waitsForGull)return;let i=ot.toggleAt(e.ray);if(i){ot.flip(i);return}if(ot.waitsForToggle)return;let[n,s]=zh(e);Qe.tap(),qf(n,s),js=r.pointerId,Oh=0,Ji.setPointerCapture&&Ji.setPointerCapture(r.pointerId)});Ji.addEventListener("pointermove",r=>{if(ls.has(r.pointerId)&&ls.set(r.pointerId,{x:r.clientX,y:r.clientY}),r.pointerId!==js)return;if(ot.paused){js=null;return}let t=performance.now();if(t-Oh<120)return;Oh=t;let[e,i]=zh(Xf(r));qf(e,i)});var Yf=r=>{ls.delete(r.pointerId),r.pointerId===js&&(js=null),ls.size<2&&clearTimeout(Bh)};Ji.addEventListener("pointerup",Yf);Ji.addEventListener("pointercancel",Yf);Ji.addEventListener("contextmenu",r=>r.preventDefault());window.addEventListener("pointerup",()=>{eo&&Qe.unlock()});window.addEventListener("click",()=>{eo&&Qe.unlock()});var Pi=new Set;window.addEventListener("keydown",r=>{let t=r.key.toLowerCase();if(t==="p"){Un.isOpen?Un.close():Un.open();return}as.isOpen||Un.isOpen||["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(t)&&(Pi.add(t),to(),r.preventDefault())});window.addEventListener("keyup",r=>Pi.delete(r.key.toLowerCase()));function _v(){if(!Pi.size)return;let r=0,t=0;if((Pi.has("arrowup")||Pi.has("w"))&&(t+=1),(Pi.has("arrowdown")||Pi.has("s"))&&(t-=1),(Pi.has("arrowleft")||Pi.has("a"))&&(r-=1),(Pi.has("arrowright")||Pi.has("d"))&&(r+=1),!r&&!t||ot.tipFresh)return;ot.tipStale&&ot.skipTip();let e=r*Math.cos($i)-t*Math.sin($i),i=-r*Math.sin($i)-t*Math.cos($i),n=Math.hypot(e,i);!ot.waitsForToggle&&!ot.waitsForGull&&Ye.walkTo(Ye.pos.x+e/n*.8,Ye.pos.z+i/n*.8)&&ot.onWalk()}var Fl=performance.now(),rs=0,Jr=16,Ll=0,Dl=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(Qe.suspend(),Wh()):(Qe.resume(),Fl=performance.now())});var Zf=0,kl=1;function $f(r){requestAnimationFrame($f);let t=Math.min(.05,(r-Fl)/1e3);Fl=r;try{yv(t)}catch(e){Zf++<5&&console.error("MINE! frame error",e);try{ot.recover(),Hh()}catch{}}}function yv(r){if(Un.isOpen||Ul.on||as.isOpen){kl+=r,kl>.25&&(kl=0,Hh());return}kl=1,rs+=r,_v(),Ie.paused=Ul.on||ot.paused,Ie.update(r);let t=Ie.over;Ie.justEnded&&(Ie.justEnded=!1),t&&!Dl&&ot.phase!=="round"?(Dl=!0,Gf.show()):!t&&Dl&&(Dl=!1);let e=!1;yi.update(r,rs,Ie.tint)&&(_i.shadowMap.needsUpdate=!0);for(let i of yi.toggles)i.settled&&(i.settled=!1,(i.kind==="bridge"||i.kind==="gate")&&(e=!0,i.kind==="bridge"&&Qe.toggle("bridge-land",!0)));e&&(Ol.rebuild(),Ye.replan()),ot.paused||Ye.update(r,rs),ot.update(r,rs,{playing:ot.running,ending:t}),Vh.update(r),Vf.update(r,Ye.remaining(),Ye.moving),Qe.windTick(rs),jr+=r,io.material.opacity=jr<.6?.5*(1-jr/.6):0,io.scale.setScalar(1+jr*.8),Ki.background=Ie.bg,Hh(),ot.placeBubbles(ui,Yi,Zi),vv(r)}var Nf=new N,Uf={v:null};function Hh(){(Nf.distanceToSquared(Ie.sun.position)>.01||Uf.v!==yi.level)&&(Nf.copy(Ie.sun.position),Uf.v=yi.level,_i.shadowMap.needsUpdate=!0),ml(Ki).sync(),_i.render(Ki,ui)}var Nl=0,Ff=!1,zf=-1e9;function vv(r){document.hidden||!ot.running||(Jr+=(r*1e3-Jr)*.05,Jr>22&&Qr>1?(Nl=0,++Ll>120&&(rs-zf<20&&(Ff=!0),un=Math.min(1,un+.25),Fn(),Ll=0,Jr=16,Of())):Jr<17.5&&un>0&&!Ff?(Ll=0,++Nl>480&&(un=Math.max(0,un-.25),zf=rs,Fn(),Nl=0,Of())):(Ll=0,Nl=0))}function Of(){try{localStorage.setItem(Hf,String(un))}catch{}}requestAnimationFrame(r=>{Fl=r,$f(r)});zl(1);document.body.classList.add("ready");try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}window.mine={game:ot,world:yi,grid:Ol,kid:Ye,audio:Qe,daylight:Ie,camera:ui,store:Li,saves:Ks,menu:as,frameErrors:()=>Zf};
/*! For license information please see mine.js.LEGAL.txt */
