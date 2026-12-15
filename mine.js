var Sd=0,ih=1,wd=2;var rs=1,Td=2,js=3,Yi=0,De=1,Me=2,Zi=0,Qs=1,nh=2,sh=3,rh=4,Ed=5;var as=100,Ad=101,Rd=102,Cd=103,Id=104,Pd=200,Ld=201,kd=202,Dd=203,ah=204,oh=205,Nd=206,Ud=207,Fd=208,zd=209,Od=210,Bd=211,Hd=212,Vd=213,Gd=214,io=0,no=1,so=2,Os=3,ro=4,ao=5,oo=6,lo=7,lh=0,Wd=1,Xd=2,Pi=0,ch=1,hh=2,uh=3,dh=4,fh=5,ph=6,mh=7;var gh=300,Un=301,os=302,Oo=303,Bo=304,ta=306,Sr=1e3,Vi=1001,co=1002,Ce=1003,qd=1004;var ea=1005;var ke=1006,Ho=1007;var Fn=1008;var ai=1009,xh=1010,_h=1011,tr=1012,Vo=1013,Li=1014,yi=1015,ki=1016,Go=1017,Wo=1018,er=1020,yh=35902,vh=35899,Mh=1021,bh=1022,Ze=1023,Gi=1026,zn=1027,Xo=1028,qo=1029,On=1030,Yo=1031;var Zo=1033,ia=33776,na=33777,sa=33778,ra=33779,$o=35840,Jo=35841,Ko=35842,jo=35843,Qo=36196,tl=37492,el=37496,il=37488,nl=37489,aa=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,xl=37820,_l=37821,yl=36492,vl=36494,Ml=36495,bl=36283,Sl=36284,oa=36285,wl=36286;var wr=2300,ho=2301,to=2302,Wc=2303,Xc=2400,qc=2401,Yc=2402;var Yd=3200;var Tl=0,Zd=1,fn="",Ye="srgb",Tr="srgb-linear",Er="linear",oe="srgb";var eo=7680;var $d=519,Jd=512,Kd=513,jd=514,El=515,Qd=516,tf=517,Al=518,ef=519,nf=35044,Bn=35048;var Sh="300 es",Ri=2e3,Bs=2001;function rm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function am(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ar(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sf(){let s=Ar("canvas");return s.style.display="block",s}var Vu={},Hs=null;function wh(...s){let t="THREE."+s.shift();Hs?Hs("log",t,...s):console.log(t,...s)}function rf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=rf(s);let t="THREE."+s.shift();if(Hs)Hs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=rf(s);let t="THREE."+s.shift();if(Hs)Hs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Kn(...s){let t=s.join(" ");t in Vu||(Vu[t]=!0,kt(...s))}function af(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var of={[io]:no,[so]:oo,[ro]:lo,[Os]:ao,[no]:io,[oo]:so,[lo]:ro,[ao]:Os},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gu=1234567,yr=Math.PI/180,Vs=180/Math.PI;function ls(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xe[s&255]+Xe[s>>8&255]+Xe[s>>16&255]+Xe[s>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function Th(s,t){return(s%t+t)%t}function om(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function lm(s,t,e){return s!==t?(e-s)/(t-s):0}function vr(s,t,e){return(1-e)*s+e*t}function cm(s,t,e,i){return vr(s,t,1-Math.exp(-e*i))}function hm(s,t=1){return t-Math.abs(Th(s,t*2)-t)}function um(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function dm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function fm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function pm(s,t){return s+Math.random()*(t-s)}function mm(s){return s*(.5-Math.random())}function gm(s){s!==void 0&&(Gu=s);let t=Gu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xm(s){return s*yr}function _m(s){return s*Vs}function ym(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function vm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Mm(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function bm(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:kt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Us(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ke(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var ee={DEG2RAD:yr,RAD2DEG:Vs,generateUUID:ls,clamp:qt,euclideanModulo:Th,mapLinear:om,inverseLerp:lm,lerp:vr,damp:cm,pingpong:hm,smoothstep:um,smootherstep:dm,randInt:fm,randFloat:pm,randFloatSpread:mm,seededRandom:gm,degToRad:xm,radToDeg:_m,isPowerOfTwo:ym,ceilPowerOfTwo:vm,floorPowerOfTwo:Mm,setQuaternionFromProperEuler:bm,normalize:Ke,denormalize:Us},Ph=class Ph{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ph.prototype.isVector2=!0;var _t=Ph,si=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==u||c!==f||h!==p){let m=l*u+c*f+h*p+d*x;m<0&&(u=-u,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),b=Math.sin(v);g=Math.sin(g*v)/b,o=Math.sin(o*v)/b,l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+p*o,d=d*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*d+l*f-c*u,t[e+1]=l*p+h*u+c*d-o*f,t[e+2]=c*p+h*f+o*u-l*d,t[e+3]=h*p-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d+u*f*p;break;case"YZX":this._x=u*h*d+c*f*p,this._y=c*f*d+u*h*p,this._z=c*h*p-u*f*d,this._w=c*h*d-u*f*p;break;case"XZY":this._x=u*h*d-c*f*p,this._y=c*f*d-u*h*p,this._z=c*h*p+u*f*d,this._w=c*h*d+u*f*p;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Lh=class Lh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Wu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Wu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return vc.copy(this).projectOnVector(t),this.sub(vc)}reflect(t){return this.sub(vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lh.prototype.isVector3=!0;var D=Lh,vc=new D,Wu=new si,kh=class kh{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],b=n[4],y=n[7],T=n[2],S=n[5],A=n[8];return r[0]=a*x+o*v+l*T,r[3]=a*m+o*b+l*S,r[6]=a*g+o*y+l*A,r[1]=c*x+h*v+d*T,r[4]=c*m+h*b+d*S,r[7]=c*g+h*y+d*A,r[2]=u*x+f*v+p*T,r[5]=u*m+f*b+p*S,r[8]=u*g+f*y+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,p=e*d+i*u+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=u*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kh.prototype.isMatrix3=!0;var Nt=kh,Mc=new Nt,Xu=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sm(){let s={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(n.r=ln(n.r),n.g=ln(n.g),n.b=ln(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(n.r=Fs(n.r),n.g=Fs(n.g),n.b=Fs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===fn?Er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return Kn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return Kn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Tr]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:i,transfer:oe,toXYZ:Xu,fromXYZ:qu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),s}var Kt=Sm();function ln(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Fs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var bs,uo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{bs===void 0&&(bs=Ar("canvas")),bs.width=t.width,bs.height=t.height;let n=bs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=bs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ar("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=ln(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ln(e[i]/255)*255):e[i]=ln(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wm=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(bc(n[a].image)):r.push(bc(n[a]))}else r=bc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function bc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?uo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var Tm=0,Sc=new D,je=class s extends Wi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Vi,n=Vi,r=ke,a=Fn,o=Ze,l=ai,c=s.DEFAULT_ANISOTROPY,h=fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=ls(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Sc).x}get height(){return this.source.getSize(Sc).y}get depth(){return this.source.getSize(Sc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=gh;je.DEFAULT_ANISOTROPY=1;var Dh=class Dh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,T=(g+1)/2,S=(h+u)/4,A=(d+x)/4,_=(p+m)/4;return b>y&&b>T?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=S/i,r=A/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=_/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=A/r,n=_/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-x)/v,this.z=(u-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dh.prototype.isVector4=!0;var ve=Dh,fo=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ke,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new je(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ke,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends fo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Rr=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var po=class extends je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var zo=class zo{constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),a=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+p*c,e[5]=u-x*c,e[9]=-o*l,e[2]=x-u*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,p=c*h,x=c*d;e[0]=u-x*o,e[4]=-a*d,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,p=o*h,x=o*d;e[0]=l*h,e[4]=p*c-f,e[8]=u*c+x,e[1]=l*d,e[5]=x*c+u,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-u*d,e[8]=p*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+p,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+x,e[5]=a*h,e[9]=f*d-p,e[2]=p*d-f,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Em,t,Am)}lookAt(t,e,i){let n=this.elements;return oi.subVectors(t,e),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Mn.crossVectors(i,oi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Mn.crossVectors(i,oi)),Mn.normalize(),Ia.crossVectors(oi,Mn),n[0]=Mn.x,n[4]=Ia.x,n[8]=oi.x,n[1]=Mn.y,n[5]=Ia.y,n[9]=oi.y,n[2]=Mn.z,n[6]=Ia.z,n[10]=oi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],b=i[7],y=i[11],T=i[15],S=n[0],A=n[4],_=n[8],w=n[12],R=n[1],C=n[5],N=n[9],k=n[13],P=n[2],L=n[6],U=n[10],V=n[14],Z=n[3],F=n[7],G=n[11],$=n[15];return r[0]=a*S+o*R+l*P+c*Z,r[4]=a*A+o*C+l*L+c*F,r[8]=a*_+o*N+l*U+c*G,r[12]=a*w+o*k+l*V+c*$,r[1]=h*S+d*R+u*P+f*Z,r[5]=h*A+d*C+u*L+f*F,r[9]=h*_+d*N+u*U+f*G,r[13]=h*w+d*k+u*V+f*$,r[2]=p*S+x*R+m*P+g*Z,r[6]=p*A+x*C+m*L+g*F,r[10]=p*_+x*N+m*U+g*G,r[14]=p*w+x*k+m*V+g*$,r[3]=v*S+b*R+y*P+T*Z,r[7]=v*A+b*C+y*L+T*F,r[11]=v*_+b*N+y*U+T*G,r[15]=v*w+b*k+y*V+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*u,b=o*f-c*d,y=o*u-l*d,T=a*f-c*h,S=a*u-l*h,A=a*d-o*h;return e*(x*v-m*b+g*y)-i*(p*v-m*T+g*S)+n*(p*b-x*T+g*A)-r*(p*y-x*S+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,b=e*l-n*a,y=e*c-r*a,T=i*l-n*o,S=i*c-r*o,A=n*c-r*l,_=h*x-d*p,w=h*m-u*p,R=h*g-f*p,C=d*m-u*x,N=d*g-f*x,k=u*g-f*m,P=v*k-b*N+y*C+T*R-S*w+A*_;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/P;return t[0]=(o*k-l*N+c*C)*L,t[1]=(n*N-i*k-r*C)*L,t[2]=(x*A-m*S+g*T)*L,t[3]=(u*S-d*A-f*T)*L,t[4]=(l*R-a*k-c*w)*L,t[5]=(e*k-n*R+r*w)*L,t[6]=(m*y-p*A-g*b)*L,t[7]=(h*A-u*y+f*b)*L,t[8]=(a*N-o*R+c*_)*L,t[9]=(i*R-e*N-r*_)*L,t[10]=(p*S-x*y+g*v)*L,t[11]=(d*y-h*S-f*v)*L,t[12]=(o*w-a*C-l*_)*L,t[13]=(e*C-i*w+n*_)*L,t[14]=(x*b-p*T-m*v)*L,t[15]=(h*T-d*b+u*v)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,p=r*d,x=a*h,m=a*d,g=o*d,v=l*c,b=l*h,y=l*d,T=i.x,S=i.y,A=i.z;return n[0]=(1-(x+g))*T,n[1]=(f+y)*T,n[2]=(p-b)*T,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(u+g))*S,n[6]=(m+v)*S,n[7]=0,n[8]=(p+b)*A,n[9]=(m-v)*A,n[10]=(1-(u+x))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Ss.set(n[0],n[1],n[2]).length(),o=Ss.set(n[4],n[5],n[6]).length(),l=Ss.set(n[8],n[9],n[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,d=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=d,wi.elements[9]*=d,wi.elements[10]*=d,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Ri)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Bs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ri,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Ri)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Bs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};zo.prototype.isMatrix4=!0;var Ft=zo,Ss=new D,wi=new Ft,Em=new D(0,0,0),Am=new D(1,1,1),Mn=new D,Ia=new D,oi=new D,Yu=new Ft,Zu=new si,_i=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zu.setFromEuler(this),this.setFromQuaternion(Zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rm=0,$u=new D,ws=new si,nn=new Ft,Pa=new D,dr=new D,Cm=new D,Im=new si,Ju=new D(1,0,0),Ku=new D(0,1,0),ju=new D(0,0,1),Qu={type:"added"},Pm={type:"removed"},Ts={type:"childadded",child:null},wc={type:"childremoved",child:null},Oe=class s extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new _i,i=new si,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ft},normalMatrix:{value:new Nt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Ju,t)}rotateY(t){return this.rotateOnAxis(Ku,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return $u.copy(t).applyQuaternion(this.quaternion),this.position.add($u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ju,t)}translateY(t){return this.translateOnAxis(Ku,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Pa.copy(t):Pa.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(dr,Pa,this.up):nn.lookAt(Pa,dr,this.up),this.quaternion.setFromRotationMatrix(nn),n&&(nn.extractRotation(n.matrixWorld),ws.setFromRotationMatrix(nn),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pm),wc.child=t,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qu),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,t,Cm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(dr,Im,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Oe.DEFAULT_UP=new D(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zt=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lm={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bn={h:0,s:0,l:0},La={h:0,s:0,l:0};function Tc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Kt.workingColorSpace){if(t=Th(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Tc(a,r,t+1/3),this.g=Tc(a,r,t),this.b=Tc(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=lf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ln(t.r),this.g=ln(t.g),this.b=ln(t.b),this}copyLinearToSRGB(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Kt.workingToColorSpace(qe.copy(this),t),Math.round(qt(qe.r*255,0,255))*65536+Math.round(qt(qe.g*255,0,255))*256+Math.round(qt(qe.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(qe.copy(this),e);let i=qe.r,n=qe.g,r=qe.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Ye){Kt.workingToColorSpace(qe.copy(this),t);let e=qe.r,i=qe.g,n=qe.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(bn),this.setHSL(bn.h+t,bn.s+e,bn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bn),t.getHSL(La);let i=vr(bn.h,La.h,e),n=vr(bn.s,La.s,e),r=vr(bn.l,La.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new yt;yt.NAMES=lf;var Cr=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ti=new D,sn=new D,Ec=new D,rn=new D,Es=new D,As=new D,td=new D,Ac=new D,Rc=new D,Cc=new D,Ic=new ve,Pc=new ve,Lc=new ve,En=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ti.subVectors(n,e),sn.subVectors(i,e),Ec.subVectors(t,e);let a=Ti.dot(Ti),o=Ti.dot(sn),l=Ti.dot(Ec),c=sn.dot(sn),h=sn.dot(Ec),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,rn.x),l.addScaledVector(a,rn.y),l.addScaledVector(o,rn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ic.setScalar(0),Pc.setScalar(0),Lc.setScalar(0),Ic.fromBufferAttribute(t,e),Pc.fromBufferAttribute(t,i),Lc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ic,r.x),a.addScaledVector(Pc,r.y),a.addScaledVector(Lc,r.z),a}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),sn.subVectors(t,e),Ti.cross(sn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),Ti.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Es.subVectors(n,i),As.subVectors(r,i),Ac.subVectors(t,i);let l=Es.dot(Ac),c=As.dot(Ac);if(l<=0&&c<=0)return e.copy(i);Rc.subVectors(t,n);let h=Es.dot(Rc),d=As.dot(Rc);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Es,a);Cc.subVectors(t,r);let f=Es.dot(Cc),p=As.dot(Cc);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(As,o);let m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return td.subVectors(r,n),o=(d-h)/(d-h+(f-p)),e.copy(n).addScaledVector(td,o);let g=1/(m+x+u);return a=x*g,o=u*g,e.copy(i).addScaledVector(Es,a).addScaledVector(As,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fr),Da.subVectors(this.max,fr),Rs.subVectors(t.a,fr),Cs.subVectors(t.b,fr),Is.subVectors(t.c,fr),Sn.subVectors(Cs,Rs),wn.subVectors(Is,Cs),Yn.subVectors(Rs,Is);let e=[0,-Sn.z,Sn.y,0,-wn.z,wn.y,0,-Yn.z,Yn.y,Sn.z,0,-Sn.x,wn.z,0,-wn.x,Yn.z,0,-Yn.x,-Sn.y,Sn.x,0,-wn.y,wn.x,0,-Yn.y,Yn.x,0];return!kc(e,Rs,Cs,Is,Da)||(e=[1,0,0,0,1,0,0,0,1],!kc(e,Rs,Cs,Is,Da))?!1:(Na.crossVectors(Sn,wn),e=[Na.x,Na.y,Na.z],kc(e,Rs,Cs,Is,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(an[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),an[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),an[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),an[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),an[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),an[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),an[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),an[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(an),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},an=[new D,new D,new D,new D,new D,new D,new D,new D],Ei=new D,ka=new Xi,Rs=new D,Cs=new D,Is=new D,Sn=new D,wn=new D,Yn=new D,fr=new D,Da=new D,Na=new D,Zn=new D;function kc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Zn.fromArray(s,r);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=e.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Re=new D,Ua=new _t,km=0,de=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=nf,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Us(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ke(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Us(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Us(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Us(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Us(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),i=Ke(i,this.array),n=Ke(n,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var Ir=class extends de{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pr=class extends de{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ot=class extends de{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dm=new Xi,pr=new D,Dc=new D,cn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(pr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(Dc)),this.expandByPoint(pr.copy(t.center).sub(Dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Nm=0,xi=new Ft,Nc=new Oe,Ps=new D,li=new Xi,mr=new Xi,ze=new D,ne=class s extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nm++}),this.uuid=ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rm(t)?Pr:Ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xi.makeRotationFromQuaternion(t),this.applyMatrix4(xi),this}rotateX(t){return xi.makeRotationX(t),this.applyMatrix4(xi),this}rotateY(t){return xi.makeRotationY(t),this.applyMatrix4(xi),this}rotateZ(t){return xi.makeRotationZ(t),this.applyMatrix4(xi),this}translate(t,e,i){return xi.makeTranslation(t,e,i),this.applyMatrix4(xi),this}scale(t,e,i){return xi.makeScale(t,e,i),this.applyMatrix4(xi),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(li.min,mr.min),li.expandByPoint(ze),ze.addVectors(li.max,mr.max),li.expandByPoint(ze)):(li.expandByPoint(mr.min),li.expandByPoint(mr.max))}li.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ze.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ze));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ze.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(t,c),ze.add(Ps)),n=Math.max(n,i.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new de(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let _=0;_<i.count;_++)o[_]=new D,l[_]=new D;let c=new D,h=new D,d=new D,u=new _t,f=new _t,p=new _t,x=new D,m=new D;function g(_,w,R){c.fromBufferAttribute(i,_),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,_),f.fromBufferAttribute(r,w),p.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let C=1/(f.x*p.y-p.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),o[_].add(x),o[w].add(x),o[R].add(x),l[_].add(m),l[w].add(m),l[R].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let _=0,w=v.length;_<w;++_){let R=v[_],C=R.start,N=R.count;for(let k=C,P=C+N;k<P;k+=3)g(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let b=new D,y=new D,T=new D,S=new D;function A(_){T.fromBufferAttribute(n,_),S.copy(T);let w=o[_];b.copy(w),b.sub(T.multiplyScalar(T.dot(w))).normalize(),y.crossVectors(S,w);let C=y.dot(l[_])<0?-1:1;a.setXYZW(_,b.x,b.y,b.z,C)}for(let _=0,w=v.length;_<w;++_){let R=v[_],C=R.start,N=R.count;for(let k=C,P=C+N;k<P;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let p=t.getX(u+0),x=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)u[p++]=c[f++]}return new de(u,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new D,Um=new D,Fm=new Nt,Ai=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Uc.subVectors(i,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Uc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fm.getNormalMatrix(t),n=this.coplanarPoint(Uc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zm=0,hn=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=ls(),this.name="",this.type="Material",this.blending=Qs,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ah,this.blendDst=oh,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ai().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var on=new D,Fc=new D,Fa=new D,za=new D,qs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,on)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=on.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(on.copy(this.origin).addScaledVector(this.direction,e),on.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Fc.copy(t).add(e).multiplyScalar(.5),Fa.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Fa),o=za.dot(this.direction),l=-za.dot(Fa),c=za.lengthSq(),h=Math.abs(1-a*a),d,u,f,p;if(h>0)if(d=a*l-o,u=a*o-l,p=r*h,d>=0)if(u>=-p)if(u<=p){let x=1/h;d*=x,u*=x,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Fc).addScaledVector(Fa,u),f}intersectSphere(t,e){if(t.radius<0)return null;on.subVectors(t.center,this.origin);let i=on.dot(this.direction),n=on.dot(on)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,on)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,b=i.z-a.z,y=Math.abs(l),T=Math.abs(c),S=Math.abs(h),A,_,w,R,C,N,k,P,L,U,V,Z;if(y>=T&&y>=S?(w=l,N=d,L=p,Z=g,l>=0?(A=c,_=h,R=u,C=f,k=x,P=m,U=v,V=b):(A=h,_=c,R=f,C=u,k=m,P=x,U=b,V=v)):T>=S?(w=c,N=u,L=x,Z=v,c>=0?(A=h,_=l,R=f,C=d,k=m,P=p,U=b,V=g):(A=l,_=h,R=d,C=f,k=p,P=m,U=g,V=b)):(w=h,N=f,L=m,Z=b,h>=0?(A=l,_=c,R=d,C=u,k=p,P=x,U=g,V=v):(A=c,_=l,R=u,C=d,k=x,P=p,U=v,V=g)),w===0)return null;let F=A/w,G=_/w,$=1/w,at=R-F*N,ot=C-G*N,Gt=k-F*L,Wt=P-G*L,Qt=U-F*Z,K=V-G*Z,et=Qt*Wt-K*Gt,St=at*K-ot*Qt,Ut=Gt*ot-Wt*at;if(n){if(et<0||St<0||Ut<0)return null}else if((et<0||St<0||Ut<0)&&(et>0||St>0||Ut>0))return null;let Mt=et+St+Ut;if(Mt===0)return null;let Xt=$*(et*N+St*L+Ut*Z);return(Mt>0?Xt<0:Xt>0)?null:this.at(Xt/Mt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends hn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ed=new Ft,$n=new qs,Oa=new cn,id=new D,Ba=new D,Ha=new D,Va=new D,zc=new D,Ga=new D,nd=new D,Wa=new D,Yt=class extends Oe{constructor(t=new ne,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(zc.fromBufferAttribute(d,t),a?Ga.addScaledVector(zc,h):Ga.addScaledVector(zc.sub(e),h))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oa.copy(i.boundingSphere),Oa.applyMatrix4(r),$n.copy(t.ray).recast(t.near),!(Oa.containsPoint($n.origin)===!1&&($n.intersectSphere(Oa,id)===null||$n.origin.distanceToSquared(id)>(t.far-t.near)**2))&&(ed.copy(r).invert(),$n.copy(t.ray).applyMatrix4(ed),!(i.boundingBox!==null&&$n.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let S=o.getX(y),A=o.getX(y+1),_=o.getX(y+2);n=Xa(this,g,t,i,c,h,d,S,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);n=Xa(this,a,t,i,c,h,d,v,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=u.length;p<x;p++){let m=u[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,T=b;y<T;y+=3){let S=y,A=y+1,_=y+2;n=Xa(this,g,t,i,c,h,d,S,A,_),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,b=m+1,y=m+2;n=Xa(this,a,t,i,c,h,d,v,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function Om(s,t,e,i,n,r,a,o){let l;if(t.side===De?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Yi,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:s}}function Xa(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,Ba),s.getVertexPosition(l,Ha),s.getVertexPosition(c,Va);let h=Om(s,t,e,i,Ba,Ha,Va,nd);if(h){let d=new D;En.getBarycoord(nd,Ba,Ha,Va,d),n&&(h.uv=En.getInterpolatedAttribute(n,o,l,c,d,new _t)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,l,c,d,new _t)),a&&(h.normal=En.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};En.getNormal(Ba,Ha,Va,u.normal),h.face=u,h.barycoord=d}return h}var un=class extends je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ce,h=Ce,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jn=class extends de{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ls=new Ft,sd=new Ft,qa=[],rd=new Xi,Bm=new Ft,gr=new Yt,xr=new cn,Ci=class extends Yt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new jn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Bm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),rd.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ls),xr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Ls),sd.multiplyMatrices(i,Ls),gr.matrixWorld=sd,gr.raycast(t,qa);for(let a=0,o=qa.length;a<o;a++){let l=qa[a];l.instanceId=r,l.object=this,e.push(l)}qa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new jn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new un(new Float32Array(n*this.count),n,this.count,Xo,yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jn=new cn,Hm=new _t(.5,.5),Ya=new D,Ys=class{constructor(t=new Ai,e=new Ai,i=new Ai,n=new Ai,r=new Ai,a=new Ai){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],b=r[13],y=r[14],T=r[15];if(n[0].setComponents(c-a,f-h,g-p,T-v).normalize(),n[1].setComponents(c+a,f+h,g+p,T+v).normalize(),n[2].setComponents(c+o,f+d,g+x,T+b).normalize(),n[3].setComponents(c-o,f-d,g-x,T-b).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,f-u,g-m,T-y).normalize();else if(n[4].setComponents(c-l,f-u,g-m,T-y).normalize(),e===Ri)n[5].setComponents(c+l,f+u,g+m,T+y).normalize();else if(e===Bs)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let e=Hm.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ya.x=n.normal.x>0?t.max.x:t.min.x,Ya.y=n.normal.y>0?t.max.y:t.min.y,Ya.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends hn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ad=new Ft,Zc=new qs,Za=new cn,$a=new D,Lr=class extends Oe{constructor(t=new ne,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(n),Za.radius+=r,t.ray.intersectsSphere(Za)===!1)return;ad.copy(n).invert(),Zc.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,x=f;p<x;p++){let m=c.getX(p);$a.fromBufferAttribute(d,m),od($a,m,l,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=u,x=f;p<x;p++)$a.fromBufferAttribute(d,p),od($a,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(s,t,e,i,n,r,a){let o=Zc.distanceSqToPoint(s);if(o<e){let l=new D;Zc.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends je{constructor(t=[],e=Un,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},An=class extends je{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rn=class extends je{constructor(t,e,i=Li,n,r,a,o=Ce,l=Ce,c,h=Gi,d=1){if(h!==Gi&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends Rn{constructor(t,e=Li,i=Un,n,r,a=Ce,o=Ce,l,c=Gi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class s extends ne{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2));function p(x,m,g,v,b,y,T,S,A,_,w){let R=y/A,C=T/_,N=y/2,k=T/2,P=S/2,L=A+1,U=_+1,V=0,Z=0,F=new D;for(let G=0;G<U;G++){let $=G*C-k;for(let at=0;at<L;at++){let ot=at*R-N;F[x]=ot*v,F[m]=$*b,F[g]=P,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[g]=S>0?1:-1,h.push(F.x,F.y,F.z),d.push(at/A),d.push(1-G/_),V+=1}}for(let G=0;G<_;G++)for(let $=0;$<A;$++){let at=u+$+L*G,ot=u+$+L*(G+1),Gt=u+($+1)+L*(G+1),Wt=u+($+1)+L*G;l.push(at,ot,Wt),l.push(ot,Gt,Wt),Z+=6}o.addGroup(f,Z,w),f+=Z,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Nr=class s extends ne{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,p=i*2+r,x=n+1,m=new D,g=new D;for(let v=0;v<=p;v++){let b=0,y=0,T=0,S=0;if(v<=i){let w=v/i,R=w*Math.PI/2;y=-h-t*Math.cos(R),T=t*Math.sin(R),S=-t*Math.cos(R),b=w*d}else if(v<=i+r){let w=(v-i)/r;y=-h+w*e,T=t,S=0,b=d+w*u}else{let w=(v-i-r)/i,R=w*Math.PI/2;y=h+t*Math.sin(R),T=t*Math.cos(R),S=t*Math.sin(R),b=d+u+w*d}let A=Math.max(0,Math.min(1,b/f)),_=0;v===0?_=.5/n:v===p&&(_=-.5/n);for(let w=0;w<=n;w++){let R=w/n,C=R*Math.PI*2,N=Math.sin(C),k=Math.cos(C);g.x=-T*k,g.y=y,g.z=T*N,o.push(g.x,g.y,g.z),m.set(-T*k,S,T*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+_,A)}if(v>0){let w=(v-1)*x;for(let R=0;R<n;R++){let C=w+R,N=w+R+1,k=v*x+R,P=v*x+R+1;a.push(C,N,k),a.push(N,P,k)}}}this.setIndex(a),this.setAttribute("position",new Ot(o,3)),this.setAttribute("normal",new Ot(l,3)),this.setAttribute("uv",new Ot(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Qn=class s extends ne{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(o,3)),this.setAttribute("uv",new Ot(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ts=class s extends ne{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Ot(d,3)),this.setAttribute("normal",new Ot(u,3)),this.setAttribute("uv",new Ot(f,2));function v(){let y=new D,T=new D,S=0,A=(e-t)/i;for(let _=0;_<=r;_++){let w=[],R=_/r,C=R*(e-t)+t;for(let N=0;N<=n;N++){let k=N/n,P=k*l+o,L=Math.sin(P),U=Math.cos(P);T.x=C*L,T.y=-R*i+m,T.z=C*U,d.push(T.x,T.y,T.z),y.set(L,A,U).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-R),w.push(p++)}x.push(w)}for(let _=0;_<n;_++)for(let w=0;w<r;w++){let R=x[w][_],C=x[w+1][_],N=x[w+1][_+1],k=x[w][_+1];(t>0||w!==0)&&(h.push(R,C,k),S+=3),(e>0||w!==r-1)&&(h.push(C,N,k),S+=3)}c.addGroup(g,S,0),g+=S}function b(y){let T=p,S=new _t,A=new D,_=0,w=y===!0?t:e,R=y===!0?1:-1;for(let N=1;N<=n;N++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;let C=p;for(let N=0;N<=n;N++){let P=N/n*l+o,L=Math.cos(P),U=Math.sin(P);A.x=w*U,A.y=m*R,A.z=w*L,d.push(A.x,A.y,A.z),u.push(0,R,0),S.x=L*.5+.5,S.y=U*.5*R+.5,f.push(S.x,S.y),p++}for(let N=0;N<n;N++){let k=T+N,P=C+N;y===!0?h.push(P,P+1,k):h.push(P+1,P,k),_+=3}c.addGroup(g,_,y===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},In=class s extends ts{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},es=class s extends ne{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let b=new D,y=new D,T=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],y),f(e[S+2],T),l(b,y,T,v)}function l(v,b,y,T){let S=T+1,A=[];for(let _=0;_<=S;_++){A[_]=[];let w=v.clone().lerp(y,_/S),R=b.clone().lerp(y,_/S),C=S-_;for(let N=0;N<=C;N++)N===0&&_===S?A[_][N]=w:A[_][N]=w.clone().lerp(R,N/C)}for(let _=0;_<S;_++)for(let w=0;w<2*(S-_)-1;w++){let R=Math.floor(w/2);w%2===0?(u(A[_][R+1]),u(A[_+1][R]),u(A[_][R])):(u(A[_][R+1]),u(A[_+1][R+1]),u(A[_+1][R]))}}function c(v){let b=new D;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(v),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let v=new D;for(let b=0;b<r.length;b+=3){v.x=r[b+0],v.y=r[b+1],v.z=r[b+2];let y=m(v)/2/Math.PI+.5,T=g(v)/Math.PI+.5;a.push(y,1-T)}p(),d()}function d(){for(let v=0;v<a.length;v+=6){let b=a[v+0],y=a[v+2],T=a[v+4],S=Math.max(b,y,T),A=Math.min(b,y,T);S>.9&&A<.1&&(b<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),T<.2&&(a[v+4]+=1))}}function u(v){r.push(v.x,v.y,v.z)}function f(v,b){let y=v*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function p(){let v=new D,b=new D,y=new D,T=new D,S=new _t,A=new _t,_=new _t;for(let w=0,R=0;w<r.length;w+=9,R+=6){v.set(r[w+0],r[w+1],r[w+2]),b.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),S.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),_.set(a[R+4],a[R+5]),T.copy(v).add(b).add(y).divideScalar(3);let C=m(T);x(S,R+0,v,C),x(A,R+2,b,C),x(_,R+4,y,C)}}function x(v,b,y,T){T<0&&v.x===1&&(a[b]=v.x-1),y.x===0&&y.z===0&&(a[b]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},is=class s extends es{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){kt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],u=i[n+1]-h,f=(a-h)/u;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new _t:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new D,n=[],r=[],a=[],o=new D,l=new Ft;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),u=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},$s=class extends ci{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},go=class extends $s{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,n(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var ld=new D,cd=new D,Oc=new Eh,Bc=new Eh,Hc=new Eh,xo=class extends ci{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new D){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(cd.subVectors(n[0],n[1]).add(n[0]),c=cd);let d=n[o%r],u=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(ld.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Oc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,x,m),Bc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,x,m),Hc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Bc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Hc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(Oc.calc(l),Bc.calc(l),Hc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new D().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function Vm(s,t){let e=1-s;return e*e*t}function Gm(s,t){return 2*(1-s)*s*t}function Wm(s,t){return s*s*t}function Mr(s,t,e,i){return Vm(s,t)+Gm(s,e)+Wm(s,i)}function Xm(s,t){let e=1-s;return e*e*e*t}function qm(s,t){let e=1-s;return 3*e*e*s*t}function Ym(s,t){return 3*(1-s)*s*s*t}function Zm(s,t){return s*s*s*t}function br(s,t,e,i,n){return Xm(s,t)+qm(s,e)+Ym(s,i)+Zm(s,n)}var Ur=class extends ci{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(t,n.x,r.x,a.x,o.x),br(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends ci{constructor(t=new D,e=new D,i=new D,n=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(br(t,n.x,r.x,a.x,o.x),br(t,n.y,r.y,a.y,o.y),br(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fr=class extends ci{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends ci{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zr=class extends ci{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,n.x,r.x,a.x),Mr(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends ci{constructor(t=new D,e=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new D){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(Mr(t,n.x,r.x,a.x),Mr(t,n.y,r.y,a.y),Mr(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Or=class extends ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],d=n[a>n.length-3?n.length-1:a+2];return i.set(hd(o,l.x,c.x,h.x,d.x),hd(o,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},ud=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:xo,CubicBezierCurve:Ur,CubicBezierCurve3:_o,EllipseCurve:$s,LineCurve:Fr,LineCurve3:yo,QuadraticBezierCurve:zr,QuadraticBezierCurve3:vo,SplineCurve:Or}),Mo=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ud[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new ud[n.type]().fromJSON(n))}return this}},Br=class extends Mo{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fr(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new zr(this.currentPoint.clone(),new _t(t,e),new _t(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Ur(this.currentPoint.clone(),new _t(t,e),new _t(i,n),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Or(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new $s(t,e,i,n,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dn=class extends Br{constructor(t){super(t),this.uuid=ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Br().fromJSON(n))}return this}};function $m(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=cf(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=t0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,d=l;for(let u=e;u<n;u+=e){let f=s[u],p=s[u+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>d&&(d=p)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Hr(r,a,e,o,l,c,0),a}function cf(s,t,e,i,n){let r;if(n===u0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=dd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=dd(a/i|0,s[a],s[a+1],r);return r&&Js(r,r.next)&&(Gr(r),r=r.next),r}function ns(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Js(e,e.next)||Se(e.prev,e,e.next)===0)){if(Gr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Hr(s,t,e,i,n,r,a){if(!s)return;!a&&r&&r0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Km(s,i,n,r):Jm(s)){t.push(l.i,s.i,c.i),Gr(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=jm(ns(s),t),Hr(s,t,e,i,n,r,2)):a===2&&Qm(s,t,e,i,n,r):Hr(ns(s),t,e,i,n,r,1);break}}}function Jm(s){let t=s.prev,e=s,i=s.next;if(Se(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),d=Math.min(o,l,c),u=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&_r(n,o,r,l,a,c,p.x,p.y)&&Se(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Km(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Se(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),x=Math.max(o,l,c),m=Math.max(h,d,u),g=$c(f,p,t,e,i),v=$c(x,m,t,e,i),b=s.prevZ,y=s.nextZ;for(;b&&b.z>=g&&y&&y.z<=v;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&_r(o,h,l,d,c,u,b.x,b.y)&&Se(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&_r(o,h,l,d,c,u,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=x&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&_r(o,h,l,d,c,u,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==n&&y!==a&&_r(o,h,l,d,c,u,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function jm(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Js(i,n)&&uf(i,e,e.next,n)&&Vr(i,n)&&Vr(n,i)&&(t.push(i.i,e.i,n.i),Gr(e),Gr(e.next),e=s=n),e=e.next}while(e!==s);return ns(e)}function Qm(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&l0(a,o)){let l=df(a,o);a=ns(a,a.next),l=ns(l,l.next),Hr(a,t,e,i,n,r,0),Hr(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function t0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=cf(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(o0(c))}n.sort(e0);for(let r=0;r<n.length;r++)e=i0(n[r],e);return e}function e0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function i0(s,t){let e=n0(s,t);if(!e)return t;let i=df(e,s);return ns(i,i.next),ns(e,e.next)}function n0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Js(s,e))return e;do{if(Js(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let d=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&hf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let d=Math.abs(n-e.y)/(i-e.x);Vr(e,s)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&s0(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function s0(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function r0(s,t,e,i){let n=s;do n.z===0&&(n.z=$c(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,a0(n)}function a0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function $c(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function o0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function hf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function _r(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&hf(s,t,e,i,n,r,a,o)}function l0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!c0(s,t)&&(Vr(s,t)&&Vr(t,s)&&h0(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Js(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Js(s,t){return s.x===t.x&&s.y===t.y}function uf(s,t,e,i){let n=Ka(Se(s,t,e)),r=Ka(Se(s,t,i)),a=Ka(Se(e,i,s)),o=Ka(Se(e,i,t));return!!(n!==r&&a!==o||n===0&&Ja(s,e,t)||r===0&&Ja(s,i,t)||a===0&&Ja(e,s,i)||o===0&&Ja(e,t,i))}function Ja(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ka(s){return s>0?1:s<0?-1:0}function c0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&uf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Vr(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function h0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function df(s,t){let e=Jc(s.i,s.x,s.y),i=Jc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dd(s,t,e,i){let n=Jc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Gr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Jc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function u0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Kc=class{static triangulate(t,e,i=2){return $m(t,e,i)}},zs=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];fd(t),pd(i,t);let a=t.length;e.forEach(fd);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,pd(i,e[l]);let o=Kc.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function fd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function pd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Pn=class s extends es{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Wr=class s extends es{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Qe=class s extends ne{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*u-a;for(let b=0;b<c;b++){let y=b*d-r;p.push(y,-v,0),x.push(0,0,1),m.push(b/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let b=v+c*g,y=v+c*(g+1),T=v+1+c*(g+1),S=v+1+c*g;f.push(b,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Ii=class s extends ne{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new D,p=new _t;for(let x=0;x<=n;x++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}d+=u}for(let x=0;x<n;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,b=v,y=v+i+1,T=v+i+2,S=v+1;o.push(b,y,S),o.push(y,T,S)}}this.setIndex(o),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ss=class s extends ne{constructor(t=new dn([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],n=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ot(n,3)),this.setAttribute("normal",new Ot(r,3)),this.setAttribute("uv",new Ot(a,2));function c(h){let d=n.length/3,u=h.extractPoints(e),f=u.shape,p=u.holes;zs.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];zs.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=zs.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];n.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],b=v[0]+d,y=v[1]+d,T=v[2]+d;i.push(b,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return d0(e,t)}static fromJSON(t,e){let i=[];for(let n=0,r=t.shapes.length;n<r;n++){let a=e[t.shapes[n]];i.push(a)}return new s(i,t.curveSegments)}};function d0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,i=s.length;e<i;e++){let n=s[e];t.shapes.push(n.uuid)}else t.shapes.push(s.uuid);return t}var Xr=class s extends ne{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],b=g/i,y=a+b*o,T=t*Math.cos(y),S=Math.sqrt(t*t-T*T),A=0;g===0&&a===0?A=.5/e:g===i&&l===Math.PI&&(A=-.5/e);for(let _=0;_<=e;_++){let w=_/e,R=n+w*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),m.push(w+A,1-b),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let b=h[g][v+1],y=h[g][v],T=h[g+1][v],S=h[g+1][v+1];(g!==0||a>0)&&f.push(b,y,S),(g!==i-1||l<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new Ot(p,3)),this.setAttribute("normal",new Ot(x,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qr=class s extends es{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},qi=class s extends ne{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new D,f=new D,p=new D;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/n),d.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,b=(n+1)*(x-1)+m,y=(n+1)*x+m;l.push(g,v,y),l.push(v,b,y)}this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Yr=class s extends ne{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new D,u=new D,f=new D,p=new D,x=new D,m=new D,g=new D;for(let b=0;b<=i;++b){let y=b/i*r*Math.PI*2;v(y,r,a,t,f),v(y+.01,r,a,t,p),m.subVectors(p,f),g.addVectors(p,f),x.crossVectors(m,g),g.crossVectors(x,m),x.normalize(),g.normalize();for(let T=0;T<=n;++T){let S=T/n*Math.PI*2,A=-e*Math.cos(S),_=e*Math.sin(S);d.x=f.x+(A*g.x+_*x.x),d.y=f.y+(A*g.y+_*x.y),d.z=f.z+(A*g.z+_*x.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(b/i),h.push(T/n)}}for(let b=1;b<=i;b++)for(let y=1;y<=n;y++){let T=(n+1)*(b-1)+(y-1),S=(n+1)*b+(y-1),A=(n+1)*b+y,_=(n+1)*(b-1)+y;o.push(T,S,_),o.push(S,A,_)}this.setIndex(o),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(h,2));function v(b,y,T,S,A){let _=Math.cos(b),w=Math.sin(b),R=T/y*b,C=Math.cos(R);A.x=S*(2+C)*.5*_,A.y=S*(2+C)*w*.5,A.z=S*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function cs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(md(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(md(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let i=cs(s[e]);for(let n in i)t[n]=i[n]}return t}function md(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function f0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ah(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var ff={clone:cs,merge:$e},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ti=class extends hn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=f0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new yt().setHex(n.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ve().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ft().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bo=class extends ti{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ks=class extends hn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new yt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tl,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var So=class extends hn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wo=class extends hn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Vc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ln=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},To=class extends Ln{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case qc:r=t,o=2*e-i;break;case Yc:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qc:a=t,l=2*i-e;break;case Yc:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-u*m+2*u*x-u*p,v=(1+u)*m+(-1.5-2*u)*x+(-.5+u)*p+1,b=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let T=0;T!==o;++T)r[T]=g*a[h+T]+v*a[c+T]+b*a[l+T]+y*a[d+T];return r}},Eo=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ao=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ro=class extends Ln{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let u=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*u+p*2,v=d[g],b=d[g+1],y=t*u+p*2,T=h[y],S=h[y+1],A=x0(i,e,v,T,n);r[p]=pf(A,x,b,S,m)}return r}};function pf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function g0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function x0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=pf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=g0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Vc(t.settings)&&(i.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ro(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case ho:e=this.InterpolantFactoryMethodLinear;break;case to:e=this.InterpolantFactoryMethodSmooth;break;case Wc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Wc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Vc(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&am(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===to,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[u+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Vc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function gd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=ho;var kn=class extends hi{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="bool";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=wr;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends hi{constructor(t,e,i,n){super(t,e,i,n)}};Co.prototype.ValueTypeName="color";var Io=class extends hi{constructor(t,e,i,n){super(t,e,i,n)}};Io.prototype.ValueTypeName="number";var Po=class extends Ln{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)si.slerpFlat(r,0,a,c-o,a,c,l);return r}},Zr=class extends hi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Po(this.times,this.values,this.getValueSize(),t)}};Zr.prototype.ValueTypeName="quaternion";Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends hi{constructor(t,e,i){super(t,e,i)}};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=wr;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var Lo=class extends hi{constructor(t,e,i,n){super(t,e,i,n)}};Lo.prototype.ValueTypeName="vector";var ko=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],p=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new ko,Do=class{constructor(t){this.manager=t!==void 0?t:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var $r=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends $r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Ft,xd=new D,_d=new D,No=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;xd.setFromMatrixPosition(t.matrixWorld),e.position.copy(xd),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Bs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ja=new D,Qa=new si,Hi=new D,Kr=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,Qa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ja,Qa,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Qa,Hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tn=new D,yd=new _t,vd=new _t,ni=class extends Kr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z),Tn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tn.x,Tn.y).multiplyScalar(-t/Tn.z)}getViewSize(t,e){return this.getViewBounds(t,yd,vd),e.subVectors(vd,yd)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(yr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Nn=class extends Kr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jc=class extends No{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jr=class extends $r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ds=-90,Ns=1,Uo=class extends Oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ni(Ds,Ns,t,e);n.layers=this.layers,this.add(n);let r=new ni(Ds,Ns,t,e);r.layers=this.layers,this.add(r);let a=new ni(Ds,Ns,t,e);a.layers=this.layers,this.add(a);let o=new ni(Ds,Ns,t,e);o.layers=this.layers,this.add(o);let l=new ni(Ds,Ns,t,e);l.layers=this.layers,this.add(l);let c=new ni(Ds,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fo=class extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Rh="\\[\\]\\.:\\/",_0=new RegExp("["+Rh+"]","g"),Ch="[^"+Rh+"]",y0="[^"+Rh.replace("\\.","")+"]",v0=/((?:WC+[\/:])*)/.source.replace("WC",Ch),M0=/(WCOD+)?/.source.replace("WCOD",y0),b0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ch),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ch),w0=new RegExp("^"+v0+M0+b0+S0+"$"),T0=["material","materials","bones","map"],Qc=class{constructor(t,e,i){let n=i||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},xe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_0,"")}static parseTrackName(t){let e=w0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);T0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=Qc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=new Float32Array(1);var Md=new Ft,Qr=class{constructor(t,e,i=0,n=1/0){this.ray=new qs(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(t,e=!0,i=[]){return th(t,this,i,e),i.sort(bd),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)th(t[n],this,i,e);return i.sort(bd),i}};function bd(s,t){return s.distance-t.distance}function th(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)th(r[a],t,e,!0)}}var Nh=class Nh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Nh.prototype.isMatrix2=!0;var eh=Nh;function Ih(s,t,e,i){let n=E0(i);switch(e){case Mh:return s*t;case Xo:return s*t/n.components*n.byteLength;case qo:return s*t/n.components*n.byteLength;case On:return s*t*2/n.components*n.byteLength;case Yo:return s*t*2/n.components*n.byteLength;case bh:return s*t*3/n.components*n.byteLength;case Ze:return s*t*4/n.components*n.byteLength;case Zo:return s*t*4/n.components*n.byteLength;case ia:case na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case sa:case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:case jo:return Math.max(s,16)*Math.max(t,8)/4;case $o:case Ko:return Math.max(s,8)*Math.max(t,8)/2;case Qo:case tl:case il:case nl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case el:case aa:case sl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case al:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ol:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ll:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ul:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case dl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case fl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case pl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case gl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _l:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case yl:case vl:case Ml:return Math.ceil(s/4)*Math.ceil(t/4)*16;case bl:case Sl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case oa:case wl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function E0(s){switch(s){case ai:case xh:return{byteLength:1,components:1};case tr:case _h:case ki:return{byteLength:2,components:1};case Go:case Wo:return{byteLength:2,components:4};case Li:case Vo:case yi:return{byteLength:4,components:1};case yh:case vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function Ff(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function R0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){let p=d[u],x=d[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++u,d[u]=x)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){let x=d[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var C0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I0=`#ifdef USE_ALPHAHASH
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
#endif`,P0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N0=`#ifdef USE_AOMAP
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
#endif`,U0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F0=`#ifdef USE_BATCHING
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
#endif`,z0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,H0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,V0=`#ifdef USE_IRIDESCENCE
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
#endif`,G0=`#ifdef USE_BUMPMAP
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
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,J0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,K0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,j0=`#define PI 3.141592653589793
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
} // validated`,Q0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tg=`vec3 transformedNormal = objectNormal;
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
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ag=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gg=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ENVMAP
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
#endif`,bg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eg=`PhysicalMaterial material;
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
#endif`,Ag=`uniform sampler2D dfgLUT;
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
}`,Rg=`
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
#endif`,Cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ig=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Og=`#if defined( USE_POINTS_UV )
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
#endif`,Bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xg=`#ifdef USE_MORPHTARGETS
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
#endif`,qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,jg=`#ifdef USE_NORMALMAP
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
#endif`,Qg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ex=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ix=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ax=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ox=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,px=`float getShadowMask() {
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
}`,mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gx=`#ifdef USE_SKINNING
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
#endif`,xx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,yx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sx=`#ifdef USE_TRANSMISSION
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
#endif`,wx=`#ifdef USE_TRANSMISSION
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
#endif`,Tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ix=`uniform sampler2D t2D;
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nx=`#include <common>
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
}`,Ux=`#if DEPTH_PACKING == 3200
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
}`,Fx=`#define DISTANCE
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
}`,zx=`#define DISTANCE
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Gx=`#include <common>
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#define LAMBERT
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
}`,qx=`#define LAMBERT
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
}`,Yx=`#define MATCAP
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
}`,Zx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,Jx=`#define NORMAL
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
}`,Kx=`#define PHONG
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
}`,jx=`#define PHONG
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
}`,Qx=`#define STANDARD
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
}`,t_=`#define STANDARD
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
}`,e_=`#define TOON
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
}`,i_=`#define TOON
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
}`,n_=`uniform float size;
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
}`,s_=`uniform vec3 diffuse;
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
}`,r_=`#include <common>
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
}`,a_=`uniform vec3 color;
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
}`,o_=`uniform float rotation;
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
}`,l_=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:C0,alphahash_pars_fragment:I0,alphamap_fragment:P0,alphamap_pars_fragment:L0,alphatest_fragment:k0,alphatest_pars_fragment:D0,aomap_fragment:N0,aomap_pars_fragment:U0,batching_pars_vertex:F0,batching_vertex:z0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:H0,iridescence_fragment:V0,bumpmap_pars_fragment:G0,clipping_planes_fragment:W0,clipping_planes_pars_fragment:X0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:Y0,color_fragment:Z0,color_pars_fragment:$0,color_pars_vertex:J0,color_vertex:K0,common:j0,cube_uv_reflection_fragment:Q0,defaultnormal_vertex:tg,displacementmap_pars_vertex:eg,displacementmap_vertex:ig,emissivemap_fragment:ng,emissivemap_pars_fragment:sg,colorspace_fragment:rg,colorspace_pars_fragment:ag,envmap_fragment:og,envmap_common_pars_fragment:lg,envmap_pars_fragment:cg,envmap_pars_vertex:hg,envmap_physical_pars_fragment:Mg,envmap_vertex:ug,fog_vertex:dg,fog_pars_vertex:fg,fog_fragment:pg,fog_pars_fragment:mg,gradientmap_pars_fragment:gg,lightmap_pars_fragment:xg,lights_lambert_fragment:_g,lights_lambert_pars_fragment:yg,lights_pars_begin:vg,lights_toon_fragment:bg,lights_toon_pars_fragment:Sg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Eg,lights_physical_pars_fragment:Ag,lights_fragment_begin:Rg,lights_fragment_maps:Cg,lights_fragment_end:Ig,lightprobes_pars_fragment:Pg,logdepthbuf_fragment:Lg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Dg,logdepthbuf_vertex:Ng,map_fragment:Ug,map_pars_fragment:Fg,map_particle_fragment:zg,map_particle_pars_fragment:Og,metalnessmap_fragment:Bg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Vg,morphcolor_vertex:Gg,morphnormal_vertex:Wg,morphtarget_pars_vertex:Xg,morphtarget_vertex:qg,normal_fragment_begin:Yg,normal_fragment_maps:Zg,normal_pars_fragment:$g,normal_pars_vertex:Jg,normal_vertex:Kg,normalmap_pars_fragment:jg,clearcoat_normal_fragment_begin:Qg,clearcoat_normal_fragment_maps:tx,clearcoat_pars_fragment:ex,iridescence_pars_fragment:ix,opaque_fragment:nx,packing:sx,premultiplied_alpha_fragment:rx,project_vertex:ax,dithering_fragment:ox,dithering_pars_fragment:lx,roughnessmap_fragment:cx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:ux,shadowmap_pars_vertex:dx,shadowmap_vertex:fx,shadowmask_pars_fragment:px,skinbase_vertex:mx,skinning_pars_vertex:gx,skinning_vertex:xx,skinnormal_vertex:_x,specularmap_fragment:yx,specularmap_pars_fragment:vx,tonemapping_fragment:Mx,tonemapping_pars_fragment:bx,transmission_fragment:Sx,transmission_pars_fragment:wx,uv_pars_fragment:Tx,uv_pars_vertex:Ex,uv_vertex:Ax,worldpos_vertex:Rx,background_vert:Cx,background_frag:Ix,backgroundCube_vert:Px,backgroundCube_frag:Lx,cube_vert:kx,cube_frag:Dx,depth_vert:Nx,depth_frag:Ux,distance_vert:Fx,distance_frag:zx,equirect_vert:Ox,equirect_frag:Bx,linedashed_vert:Hx,linedashed_frag:Vx,meshbasic_vert:Gx,meshbasic_frag:Wx,meshlambert_vert:Xx,meshlambert_frag:qx,meshmatcap_vert:Yx,meshmatcap_frag:Zx,meshnormal_vert:$x,meshnormal_frag:Jx,meshphong_vert:Kx,meshphong_frag:jx,meshphysical_vert:Qx,meshphysical_frag:t_,meshtoon_vert:e_,meshtoon_frag:i_,points_vert:n_,points_frag:s_,shadow_vert:r_,shadow_frag:a_,sprite_vert:o_,sprite_frag:l_},pt={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Ji={basic:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new yt(0)},envMapIntensity:{value:1}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:$e([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:$e([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:$e([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new yt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:$e([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:$e([pt.points,pt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:$e([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:$e([pt.common,pt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:$e([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:$e([pt.sprite,pt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distance:{uniforms:$e([pt.common,pt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distance_vert,fragmentShader:Vt.distance_frag},shadow:{uniforms:$e([pt.lights,pt.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Ji.physical={uniforms:$e([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Rl={r:0,b:0,g:0},c_=new Ft,zf=new Nt;zf.set(-1,0,0,0,1,0,0,0,1);function h_(s,t,e,i,n,r){let a=new yt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){let y=v.backgroundBlurriness>0;b=t.get(b,y)}return b}function p(v){let b=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,b){let y=f(b);y&&(y.isCubeTexture||y.mapping===ta)?(c===void 0&&(c=new Yt(new Cn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:cs(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(c_.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zf),c.material.toneMapped=Kt.getTransfer(y.colorSpace)!==oe,(h!==y||d!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Yt(new Qe(2,2),new ti({name:"BackgroundMaterial",uniforms:cs(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(y.colorSpace)!==oe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Rl,Ah(s)),e.buffers.color.setClear(Rl.r,Rl.g,Rl.b,b,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function u_(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(C,N,k,P,L){let U=!1,V=d(C,P,k,N);r!==V&&(r=V,c(r.object)),U=f(C,P,k,L),U&&p(C,P,k,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(C,N,k,P),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function d(C,N,k,P){let L=P.wireframe===!0,U=i[N.id];U===void 0&&(U={},i[N.id]=U);let V=C.isInstancedMesh===!0?C.id:0,Z=U[V];Z===void 0&&(Z={},U[V]=Z);let F=Z[k.id];F===void 0&&(F={},Z[k.id]=F);let G=F[L];return G===void 0&&(G=u(l()),F[L]=G),G}function u(C){let N=[],k=[],P=[];for(let L=0;L<e;L++)N[L]=0,k[L]=0,P[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:k,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,N,k,P){let L=r.attributes,U=N.attributes,V=0,Z=k.getAttributes();for(let F in Z)if(Z[F].location>=0){let $=L[F],at=U[F];if(at===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&(at=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&(at=C.instanceColor)),$===void 0||$.attribute!==at||at&&$.data!==at.data)return!0;V++}return r.attributesNum!==V||r.index!==P}function p(C,N,k,P){let L={},U=N.attributes,V=0,Z=k.getAttributes();for(let F in Z)if(Z[F].location>=0){let $=U[F];$===void 0&&(F==="instanceMatrix"&&C.instanceMatrix&&($=C.instanceMatrix),F==="instanceColor"&&C.instanceColor&&($=C.instanceColor));let at={};at.attribute=$,$&&$.data&&(at.data=$.data),L[F]=at,V++}r.attributes=L,r.attributesNum=V,r.index=P}function x(){let C=r.newAttributes;for(let N=0,k=C.length;N<k;N++)C[N]=0}function m(C){g(C,0)}function g(C,N){let k=r.newAttributes,P=r.enabledAttributes,L=r.attributeDivisors;k[C]=1,P[C]===0&&(s.enableVertexAttribArray(C),P[C]=1),L[C]!==N&&(s.vertexAttribDivisor(C,N),L[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let k=0,P=N.length;k<P;k++)N[k]!==C[k]&&(s.disableVertexAttribArray(k),N[k]=0)}function b(C,N,k,P,L,U,V){V===!0?s.vertexAttribIPointer(C,N,k,L,U):s.vertexAttribPointer(C,N,k,P,L,U)}function y(C,N,k,P){x();let L=P.attributes,U=k.getAttributes(),V=N.defaultAttributeValues;for(let Z in U){let F=U[Z];if(F.location>=0){let G=L[Z];if(G===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(G=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(G=C.instanceColor)),G!==void 0){let $=G.normalized,at=G.itemSize,ot=t.get(G);if(ot===void 0)continue;let Gt=ot.buffer,Wt=ot.type,Qt=ot.bytesPerElement,K=Wt===s.INT||Wt===s.UNSIGNED_INT||G.gpuType===Vo;if(G.isInterleavedBufferAttribute){let et=G.data,St=et.stride,Ut=G.offset;if(et.isInstancedInterleavedBuffer){for(let Mt=0;Mt<F.locationSize;Mt++)g(F.location+Mt,et.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Mt=0;Mt<F.locationSize;Mt++)m(F.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let Mt=0;Mt<F.locationSize;Mt++)b(F.location+Mt,at/F.locationSize,Wt,$,St*Qt,(Ut+at/F.locationSize*Mt)*Qt,K)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<F.locationSize;et++)g(F.location+et,G.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<F.locationSize;et++)m(F.location+et);s.bindBuffer(s.ARRAY_BUFFER,Gt);for(let et=0;et<F.locationSize;et++)b(F.location+et,at/F.locationSize,Wt,$,at*Qt,at/F.locationSize*et*Qt,K)}}else if(V!==void 0){let $=V[Z];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(F.location,$);break;case 3:s.vertexAttrib3fv(F.location,$);break;case 4:s.vertexAttrib4fv(F.location,$);break;default:s.vertexAttrib1fv(F.location,$)}}}}v()}function T(){w();for(let C in i){let N=i[C];for(let k in N){let P=N[k];for(let L in P){let U=P[L];for(let V in U)h(U[V].object),delete U[V];delete P[L]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let N=i[C.id];for(let k in N){let P=N[k];for(let L in P){let U=P[L];for(let V in U)h(U[V].object),delete U[V];delete P[L]}}delete i[C.id]}function A(C){for(let N in i){let k=i[N];for(let P in k){let L=k[P];if(L[C.id]===void 0)continue;let U=L[C.id];for(let V in U)h(U[V].object),delete U[V];delete L[C.id]}}}function _(C){for(let N in i){let k=i[N],P=C.isInstancedMesh===!0?C.id:0,L=k[P];if(L!==void 0){for(let U in L){let V=L[U];for(let Z in V)h(V[Z].object),delete V[Z];delete L[U]}delete k[P],Object.keys(k).length===0&&delete i[N]}}}function w(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function d_(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function f_(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==Ze&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let _=A===ki&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ai&&A!==yi&&!_&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:T,samples:S}}function p_(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Ai,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let p=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,b=v*4,y=g.clippingState||null;l.value=y,y=h(p,u,b,f);for(let T=0;T!==b;++T)y[T]=e[T];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,y=f;b!==x;++b,y+=4)a.copy(d[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var nr=4,m_=6,g_=20,x_=256,la=new Nn,gf=new yt,Uh=null,Fh=0,zh=0,Oh=!1,__=new D,hs=new D,Il=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=__}=r;Uh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Uh,Fh,zh),this._renderer.xr.enabled=Oh,t.scissorTest=!1,ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Un||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Uh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Oh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ke,minFilter:ke,generateMipmaps:!1,type:ki,format:Ze,colorSpace:Tr,depthBuffer:!1},n=xf(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xf(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=y_(r)),this._blurMaterial=M_(r,t,e),this._ggxMaterial=v_(r,t,e)}return n}_compileMaterial(t){let e=new Yt(new ne,t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,i,n,r){let l=new ni(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(gf),d.toneMapping=Pi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Yt(new Cn,new we({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1})));let x=this._backgroundBox,m=x.material,g=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,g=!0):(m.color.copy(gf),g=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let T=this._cubeSize;ir(n,y*T,b>2?T:0,T,T),d.setRenderTarget(n),g&&d.render(x,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Un||t.mapping===os;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=_f());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ir(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,la)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:p}=this,x=this._sizeLods[i],m=3*x*(i>p-nr?i-p+nr:0),g=4*(this._cubeSize-x);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=p-e,ir(r,m,g,3*x,2*x),n.setRenderTarget(r),n.render(o,la),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=p-i,ir(t,m,g,3*x,2*x),n.setRenderTarget(t),n.render(o,la)}_blur(t,e,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-nr?n-this._lodMax+nr:0),u=4*(this._cubeSize-h);ir(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,la)}};function y_(s){let t=[],e=[],i=s,n=s-nr+1+m_;for(let r=0;r<n;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,p=new Float32Array(f*u*d),x=new Float32Array(f*u*d);for(let g=0;g<d;g++){let v=g%3*2/3-1,b=g>2?0:-1,y=[v,b,0,v+2/3,b,0,v+2/3,b+1,0,v,b,0,v+2/3,b+1,0,v,b+1,0];p.set(y,f*u*g);for(let T=0;T<u;T++){let S=h[T*2]*2-1,A=h[T*2+1]*2-1;g===0?hs.set(1,A,S):g===1?hs.set(-S,1,-A):g===2?hs.set(-S,A,1):g===3?hs.set(-1,A,-S):g===4?hs.set(-S,-1,A):hs.set(S,A,-1),hs.toArray(x,(g*u+T)*f)}}let m=new ne;m.setAttribute("position",new de(p,f)),m.setAttribute("outputDirection",new de(x,f)),e.push(new Yt(m,null)),i>nr&&i--}return{lodMeshes:e,sizeLods:t}}function xf(s,t,e){let i=new ri(s,t,e);return i.texture.mapping=ta,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ir(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function v_(s,t,e){return new ti({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:x_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function M_(s,t,e){return new ti({name:"SphericalGaussianBlur",defines:{SAMPLES:g_,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function _f(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function yf(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function kl(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Pl=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new kr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Cn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:De,blending:Zi});r.uniforms.tEquirect.value=e;let a=new Yt(n,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=ke),new Uo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}};function b_(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Oo||f===Bo)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let x=new Pl(p.height);return x.fromEquirectangularTexture(s,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,p=f===Oo||f===Bo,x=f===Un||f===os;if(p||x){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Il(s)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let v=u.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Il(s)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Oo?u.mapping=Un:f===Bo&&(u.mapping=os),u}function l(u){let f=0,p=6;for(let x=0;x<p;x++)u[x]!==void 0&&f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function S_(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Kn("WebGLRenderer: "+i+" extension not supported."),n}}}function w_(s,t,e,i){let n={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",a),delete n[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,p=d.attributes.position,x=0;if(p===void 0)return;if(f!==null){let v=f.array;x=f.version;for(let b=0,y=v.length;b<y;b+=3){let T=v[b+0],S=v[b+1],A=v[b+2];u.push(T,S,S,A,A,T)}}else{let v=p.array;x=p.version;for(let b=0,y=v.length/3-1;b<y;b+=3){let T=b+0,S=b+1,A=b+2;u.push(T,S,S,A,A,T)}}let m=new(p.count>=65535?Pr:Ir)(u,1);m.version=x;let g=r.get(d);g&&t.remove(g),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function T_(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let x=0;for(let m=0;m<f;m++)x+=u[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function A_(s,t,e){let i=new WeakMap,n=new ve;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let w=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;f===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let y=o.attributes.position.count*b,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*T*4*d),A=new Rr(S,y,T,d);A.type=yi,A.needsUpdate=!0;let _=b*4;for(let R=0;R<d;R++){let C=m[R],N=g[R],k=v[R],P=y*T*4*R;for(let L=0;L<C.count;L++){let U=L*_;f===!0&&(n.fromBufferAttribute(C,L),S[P+U+0]=n.x,S[P+U+1]=n.y,S[P+U+2]=n.z,S[P+U+3]=0),p===!0&&(n.fromBufferAttribute(N,L),S[P+U+4]=n.x,S[P+U+5]=n.y,S[P+U+6]=n.z,S[P+U+7]=0),x===!0&&(n.fromBufferAttribute(k,L),S[P+U+8]=n.x,S[P+U+9]=n.y,S[P+U+10]=n.z,S[P+U+11]=k.itemSize===4?n.w:1)}}u={count:d,texture:A,size:new _t(y,T)},i.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function R_(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var C_={[ch]:"LINEAR_TONE_MAPPING",[hh]:"REINHARD_TONE_MAPPING",[uh]:"CINEON_TONE_MAPPING",[dh]:"ACES_FILMIC_TONE_MAPPING",[ph]:"AGX_TONE_MAPPING",[mh]:"NEUTRAL_TONE_MAPPING",[fh]:"CUSTOM_TONE_MAPPING"};function I_(s,t,e,i,n,r){let a=new ri(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new ne;c.setAttribute("position",new Ot([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ot([0,2,0,0,2,0],2));let h=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Yt(c,h),u=new Nn(-1,1,1,-1,0,1),f=null,p=null,x=!1,m,g=null,v=[],b=!1;this.setSize=function(y,T){a.setSize(y,T),o!==null&&o.setSize(y,T),l!==null&&l.setSize(y,T);for(let S=0;S<v.length;S++){let A=v[S];A.setSize&&A.setSize(y,T)}},this.setEffects=function(y){v=y,b=v.length>0&&v[0].isRenderPass===!0;let T=a.width,S=a.height;v.length>0&&o===null&&(o=new ri(T,S,{type:ki,depthBuffer:!1,stencilBuffer:!1}),l=new ri(T,S,{type:ki,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<v.length;A++){let _=v[A];_.setSize&&_.setSize(T,S)}},this.begin=function(y,T){if(x||y.toneMapping===Pi&&v.length===0)return!1;if(g=T,T!==null){let S=T.width,A=T.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return b===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Pi,!0},this.hasRenderPass=function(){return b},this.end=function(y,T){y.toneMapping=m,x=!0;let S=a,A=o;for(let _=0;_<v.length;_++){let w=v[_];w.enabled!==!1&&(w.render(y,A,S,T),w.needsSwap!==!1&&(S=A,A=A===o?l:o))}if(f!==y.outputColorSpace||p!==y.toneMapping){f=y.outputColorSpace,p=y.toneMapping,h.defines={},Kt.getTransfer(f)===oe&&(h.defines.SRGB_TRANSFER="");let _=C_[p];_&&(h.defines[_]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(g),y.render(d,u),g=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var Of=new je,Vh=new Rn(1,1),Bf=new Rr,Hf=new po,Vf=new kr,vf=[],Mf=[],bf=new Float32Array(16),Sf=new Float32Array(9),wf=new Float32Array(4);function rr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=vf[n];if(r===void 0&&(r=new Float32Array(n),vf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Dl(s,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function P_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function L_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function k_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function D_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function N_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;wf.set(i),s.uniformMatrix2fv(this.addr,!1,wf),Ue(e,i)}}function U_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;Sf.set(i),s.uniformMatrix3fv(this.addr,!1,Sf),Ue(e,i)}}function F_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,i))return;bf.set(i),s.uniformMatrix4fv(this.addr,!1,bf),Ue(e,i)}}function z_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function O_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function B_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function V_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function W_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function X_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function q_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Vh.compareFunction=e.isReversedDepthBuffer()?Al:El,r=Vh):r=Of,e.setTexture2D(t||r,n)}function Y_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Hf,n)}function Z_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Vf,n)}function $_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Bf,n)}function J_(s){switch(s){case 5126:return P_;case 35664:return L_;case 35665:return k_;case 35666:return D_;case 35674:return N_;case 35675:return U_;case 35676:return F_;case 5124:case 35670:return z_;case 35667:case 35671:return O_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return $_}}function K_(s,t){s.uniform1fv(this.addr,t)}function j_(s,t){let e=rr(t,this.size,2);s.uniform2fv(this.addr,e)}function Q_(s,t){let e=rr(t,this.size,3);s.uniform3fv(this.addr,e)}function ty(s,t){let e=rr(t,this.size,4);s.uniform4fv(this.addr,e)}function ey(s,t){let e=rr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function iy(s,t){let e=rr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ny(s,t){let e=rr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function sy(s,t){s.uniform1iv(this.addr,t)}function ry(s,t){s.uniform2iv(this.addr,t)}function ay(s,t){s.uniform3iv(this.addr,t)}function oy(s,t){s.uniform4iv(this.addr,t)}function ly(s,t){s.uniform1uiv(this.addr,t)}function cy(s,t){s.uniform2uiv(this.addr,t)}function hy(s,t){s.uniform3uiv(this.addr,t)}function uy(s,t){s.uniform4uiv(this.addr,t)}function dy(s,t,e){let i=this.cache,n=t.length,r=Dl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Vh:a=Of;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function fy(s,t,e){let i=this.cache,n=t.length,r=Dl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Hf,r[a])}function py(s,t,e){let i=this.cache,n=t.length,r=Dl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Vf,r[a])}function my(s,t,e){let i=this.cache,n=t.length,r=Dl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Ue(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function gy(s){switch(s){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return ty;case 35674:return ey;case 35675:return iy;case 35676:return ny;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}var Gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=J_(e.type)}},Wh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gy(e.type)}},Xh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Tf(s,t){s.seq.push(t),s.map[t.id]=t}function xy(s,t,e){let i=s.name,n=i.length;for(Bh.lastIndex=0;;){let r=Bh.exec(i),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Tf(e,c===void 0?new Gh(o,s,t):new Wh(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Xh(o),Tf(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);xy(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Ef(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var _y=37297,yy=0;function vy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Af=new Nt;function My(s){Kt._getMatrix(Af,Kt.workingColorSpace,s);let t=`mat3( ${Af.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(s)){case Er:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Rf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vy(s.getShaderSource(t),o)}else return r}function by(s,t){let e=My(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var Sy={[ch]:"Linear",[hh]:"Reinhard",[uh]:"Cineon",[dh]:"ACESFilmic",[ph]:"AgX",[mh]:"Neutral",[fh]:"Custom"};function wy(s,t){let e=Sy[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Cl=new D;function Ty(){Kt.getLuminanceCoefficients(Cl);let s=Cl.x.toFixed(4),t=Cl.y.toFixed(4),e=Cl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ey(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ha).join(`
`)}function Ay(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ry(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ha(s){return s!==""}function Cf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function If(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Cy=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(s){return s.replace(Cy,Py)}var Iy=new Map;function Py(s,t){let e=Vt[t];if(e===void 0){let i=Iy.get(t);if(i!==void 0)e=Vt[i],kt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return qh(e)}var Ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pf(s){return s.replace(Ly,ky)}function ky(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Lf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Dy={[rs]:"SHADOWMAP_TYPE_PCF",[js]:"SHADOWMAP_TYPE_VSM"};function Ny(s){return Dy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Uy={[Un]:"ENVMAP_TYPE_CUBE",[os]:"ENVMAP_TYPE_CUBE",[ta]:"ENVMAP_TYPE_CUBE_UV"};function Fy(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Uy[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var zy={[os]:"ENVMAP_MODE_REFRACTION"};function Oy(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":zy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var By={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function Hy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":By[s.combine]||"ENVMAP_BLENDING_NONE"}function Vy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Gy(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ny(e),c=Fy(e),h=Oy(e),d=Hy(e),u=Vy(e),f=Ey(e),p=Ay(r),x=n.createProgram(),m,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ha).join(`
`),g.length>0&&(g+=`
`)):(m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ha).join(`
`),g=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Pi?"#define TONE_MAPPING":"",e.toneMapping!==Pi?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Pi?wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,by("linearToOutputTexel",e.outputColorSpace),Ty(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ha).join(`
`)),a=qh(a),a=Cf(a,e),a=If(a,e),o=qh(o),o=Cf(o,e),o=If(o,e),a=Pf(a),o=Pf(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===Sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let b=v+m+a,y=v+g+o,T=Ef(n,n.VERTEX_SHADER,b),S=Ef(n,n.FRAGMENT_SHADER,y);n.attachShader(x,T),n.attachShader(x,S),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function A(C){if(s.debug.checkShaderErrors){let N=n.getProgramInfoLog(x)||"",k=n.getShaderInfoLog(T)||"",P=n.getShaderInfoLog(S)||"",L=N.trim(),U=k.trim(),V=P.trim(),Z=!0,F=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,T,S);else{let G=Rf(n,T,"vertex"),$=Rf(n,S,"fragment");Dt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+$)}else L!==""?kt("WebGLProgram: Program Info Log:",L):(U===""||V==="")&&(F=!1);F&&(C.diagnostics={runnable:Z,programLog:L,vertexShader:{log:U,prefix:m},fragmentShader:{log:V,prefix:g}})}n.deleteShader(T),n.deleteShader(S),_=new sr(n,x),w=Ry(n,x)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(x,_y)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var Wy=0,Yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Zh(t),e.set(t,i)),i}},Zh=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(s){return s===On||s===aa||s===oa}function qy(s,t,e,i,n,r){let a=new Ws,o=new Yh,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function x(_,w,R,C,N,k){let P=C.fog,L=N.geometry,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,V=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=t.get(_.envMap||U,V),F=Z&&Z.mapping===ta?Z.image.height:null,G=f[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&kt("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));let $=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=$!==void 0?$.length:0,ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let Gt,Wt,Qt,K;if(G){let pe=Ji[G];Gt=pe.vertexShader,Wt=pe.fragmentShader}else{Gt=_.vertexShader,Wt=_.fragmentShader;let pe=o.getVertexShaderStage(_),re=o.getFragmentShaderStage(_);o.update(_,pe,re),Qt=pe.id,K=re.id}let et=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Ut=N.isInstancedMesh===!0,Mt=N.isBatchedMesh===!0,Xt=!!_.map,Le=!!_.matcap,Zt=!!Z,ie=!!_.aoMap,fe=!!_.lightMap,Jt=!!_.bumpMap&&_.wireframe===!1,ye=!!_.normalMap,Fe=!!_.displacementMap,ii=!!_.emissiveMap,be=!!_.metalnessMap,Ee=!!_.roughnessMap,B=_.anisotropy>0,Ge=_.clearcoat>0,le=_.dispersion>0,I=_.retroreflectivity>0,M=_.iridescence>0,H=_.sheen>0,q=_.transmission>0,J=B&&!!_.anisotropyMap,st=Ge&&!!_.clearcoatMap,lt=Ge&&!!_.clearcoatNormalMap,j=Ge&&!!_.clearcoatRoughnessMap,tt=M&&!!_.iridescenceMap,ct=M&&!!_.iridescenceThicknessMap,Ct=H&&!!_.sheenColorMap,ft=H&&!!_.sheenRoughnessMap,ht=!!_.specularMap,It=!!_.specularColorMap,Lt=!!_.specularIntensityMap,Bt=q&&!!_.transmissionMap,O=q&&!!_.thicknessMap,ut=!!_.gradientMap,Q=!!_.alphaMap,dt=_.alphaTest>0,xt=!!_.alphaHash,it=!!_.extensions,Pt=Pi;_.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Pt=s.toneMapping);let Et={shaderID:G,shaderType:_.type,shaderName:_.name,vertexShader:Gt,fragmentShader:Wt,defines:_.defines,customVertexShaderID:Qt,customFragmentShaderID:K,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&N._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&N.instanceColor!==null,instancingMorph:Ut&&N.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Xt,matcap:Le,envMap:Zt,envMapMode:Zt&&Z.mapping,envMapCubeUVHeight:F,aoMap:ie,lightMap:fe,bumpMap:Jt,normalMap:ye,displacementMap:Fe,emissiveMap:ii,normalMapObjectSpace:ye&&_.normalMapType===Zd,normalMapTangentSpace:ye&&_.normalMapType===Tl,packedNormalMap:ye&&_.normalMapType===Tl&&Xy(_.normalMap.format),metalnessMap:be,roughnessMap:Ee,anisotropy:B,anisotropyMap:J,clearcoat:Ge,clearcoatMap:st,clearcoatNormalMap:lt,clearcoatRoughnessMap:j,dispersion:le,retroreflection:I,iridescence:M,iridescenceMap:tt,iridescenceThicknessMap:ct,sheen:H,sheenColorMap:Ct,sheenRoughnessMap:ft,specularMap:ht,specularColorMap:It,specularIntensityMap:Lt,transmission:q,transmissionMap:Bt,thicknessMap:O,gradientMap:ut,opaque:_.transparent===!1&&_.blending===Qs&&_.alphaToCoverage===!1,alphaMap:Q,alphaTest:dt,alphaHash:xt,combine:_.combine,mapUv:Xt&&p(_.map.channel),aoMapUv:ie&&p(_.aoMap.channel),lightMapUv:fe&&p(_.lightMap.channel),bumpMapUv:Jt&&p(_.bumpMap.channel),normalMapUv:ye&&p(_.normalMap.channel),displacementMapUv:Fe&&p(_.displacementMap.channel),emissiveMapUv:ii&&p(_.emissiveMap.channel),metalnessMapUv:be&&p(_.metalnessMap.channel),roughnessMapUv:Ee&&p(_.roughnessMap.channel),anisotropyMapUv:J&&p(_.anisotropyMap.channel),clearcoatMapUv:st&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:lt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&p(_.sheenRoughnessMap.channel),specularMapUv:ht&&p(_.specularMap.channel),specularColorMapUv:It&&p(_.specularColorMap.channel),specularIntensityMapUv:Lt&&p(_.specularIntensityMap.channel),transmissionMapUv:Bt&&p(_.transmissionMap.channel),thicknessMapUv:O&&p(_.thicknessMap.channel),alphaMapUv:Q&&p(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ye||B),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!L.attributes.uv&&(Xt||Q),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ye===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:St,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:ot,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:Xt&&_.map.isVideoTexture===!0&&Kt.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:ii&&_.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Me,flipSided:_.side===De,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:it&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&_.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function m(_){let w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)w.push(R),w.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(w,_),v(w,_),w.push(s.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function g(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numSunLights),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numSunLightShadows),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function v(_,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let w=f[_.type],R;if(w){let C=Ji[w];R=ff.clone(C.uniforms)}else R=_.uniforms;return R}function y(_,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Gy(s,w,_,n),c.push(R),h.set(w,R)),R}function T(_){if(--_.usedTimes===0){let w=c.indexOf(_);c[w]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function S(_){o.remove(_)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:b,acquireProgram:y,releaseProgram:T,releaseShaderCache:S,programs:c,dispose:A}}function Yy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Zy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function kf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Df(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:m,group:g},s[t]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=x,v.renderOrder=u.renderOrder,v.z=m,v.group=g),t++,v}function l(u,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let b=o(u,f,p,x,m,g);p.transmission>0?i.push(b):p.transparent===!0?n.push(b):e.push(b)}function c(u,f,p,x,m,g){let v=o(u,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(u,f){e.length>1&&e.sort(u||Zy),i.length>1&&i.sort(f||kf),n.length>1&&n.sort(f||kf)}function d(){for(let u=t,f=s.length;u<f;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function $y(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Df,s.set(i,[a])):n>=r.length?(a=new Df,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Jy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new yt};break;case"SpotLight":e={position:new D,direction:new D,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":e={color:new yt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Ky(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var jy=0;function Qy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tv(s){let t=new Jy,e=Ky(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,r=new Ft,a=new Ft;function o(c){let h=0,d=0,u=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,b=0,y=0,T=0,S=0,A=0,_=0,w=0,R=0;c.sort(Qy);for(let N=0,k=c.length;N<k;N++){let P=c[N],L=P.color,U=P.intensity,V=P.distance,Z=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===On?Z=P.shadow.map.texture:Z=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=L.r*U,d+=L.g*U,u+=L.b*U;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],U);R++}else if(P.isSunLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=Z;let at=G.getViewportCount();for(let ot=0;ot<at;ot++)i.sunShadowMatrix[x+ot]=G.getMatrix(ot),i.sunShadowCascade[x+ot]=G._cascadeData[ot];x+=at,p++}i.sun[f]=F,f++}else if(P.isDirectionalLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=Z,i.directionalShadowMatrix[m]=P.shadow.matrix,T++}i.directional[m]=F,m++}else if(P.isSpotLight){let F=t.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(L).multiplyScalar(U),F.distance=V,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[v]=F;let G=P.shadow;if(P.map&&(i.spotLightMap[_]=P.map,_++,G.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=G.matrix,P.castShadow){let $=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,i.spotShadow[v]=$,i.spotShadowMap[v]=Z,A++}v++}else if(P.isRectAreaLight){let F=t.get(P);F.color.copy(L).multiplyScalar(U),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=F,b++}else if(P.isPointLight){let F=t.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){let G=P.shadow,$=e.get(P);$.shadowIntensity=G.intensity,$.shadowBias=G.bias,$.shadowNormalBias=G.normalBias,$.shadowRadius=G.radius,$.shadowMapSize=G.mapSize,$.shadowCameraNear=G.camera.near,$.shadowCameraFar=G.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=F,g++}else if(P.isHemisphereLight){let F=t.get(P);F.skyColor.copy(P.color).multiplyScalar(U),F.groundColor.copy(P.groundColor).multiplyScalar(U),i.hemi[y]=F,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==b||C.hemiLength!==y||C.numSunShadows!==p||C.numDirectionalShadows!==T||C.numPointShadows!==S||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=g,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=v,C.rectAreaLength=b,C.hemiLength=y,C.numSunShadows=p,C.numDirectionalShadows=T,C.numPointShadows=S,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=R,i.version=jy++)}function l(c,h){let d=0,u=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),u++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=i.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Nf(s){let t=new tv(s),e=[],i=[],n=[];function r(u){d.camera=u,e.length=0,i.length=0,n.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){n.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function ev(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Nf(s),t.set(n,[o])):r>=a.length?(o=new Nf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`,sv=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],rv=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Uf=new Ft,ca=new D,Hh=new D;function av(s,t,e){let i=new Ys,n=new _t,r=new _t,a=new ve,o=new So,l=new wo,c={},h=e.maxTextureSize,d={[Yi]:De,[De]:Yi,[Me]:Me},u=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:iv,fragmentShader:nv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new ne;p.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Yt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rs;let g=this.type;this.render=function(S,A,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Td&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rs);let w=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),N=s.state;N.setBlending(Zi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let k=g!==this.type;k&&A.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(L=>L.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,L=S.length;P<L;P++){let U=S[P],V=U.shadow;if(V===void 0){kt("WebGLShadowMap:",U,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let Z=V.getFrameExtents();n.multiply(Z),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Z.x),n.x=r.x*Z.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Z.y),n.y=r.y*Z.y,V.mapSize.y=r.y));let F=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=F,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===js){if(U.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new ri(n.x,n.y,{format:On,type:ki,minFilter:ke,magFilter:ke,generateMipmaps:!1}),V.map.texture.name=U.name+".shadowMap",V.map.depthTexture=new Rn(n.x,n.y,yi),V.map.depthTexture.name=U.name+".shadowMapDepth",V.map.depthTexture.format=Gi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce}else U.isPointLight?(V.map=new Pl(n.x),V.map.depthTexture=new mo(n.x,Li)):(V.map=new ri(n.x,n.y),V.map.depthTexture=new Rn(n.x,n.y,Li)),V.map.depthTexture.name=U.name+".shadowMap",V.map.depthTexture.format=Gi,this.type===rs?(V.map.depthTexture.compareFunction=F?Al:El,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Ce,V.map.depthTexture.magFilter=Ce);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let G=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();U.isPointLight!==!0&&V.updateMatrices(U,_);for(let $=0;$<G;$++){let at=V.getCamera($);if(U.isPointLight){let ot=V.camera,Gt=V.matrix,Wt=U.distance||ot.far;Wt!==ot.far&&(ot.far=Wt,ot.updateProjectionMatrix()),ca.setFromMatrixPosition(U.matrixWorld),ot.position.copy(ca),Hh.copy(ot.position),Hh.add(sv[$]),ot.up.copy(rv[$]),ot.lookAt(Hh),ot.updateMatrixWorld(),Gt.makeTranslation(-ca.x,-ca.y,-ca.z),Uf.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Uf,ot.coordinateSystem,ot.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,$),s.clear();else{$===0&&(s.setRenderTarget(V.map),s.clear());let ot=V.getViewport($);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),N.viewport(a)}i=V.getFrustum($),y(A,_,at,U,this.type)}V.isPointLightShadow!==!0&&this.type===js&&v(V,_),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(w,R,C)};function v(S,A){let _=t.update(x);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ri(n.x,n.y,{format:On,type:ki}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,_,u,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,_,f,x,null)}function b(S,A,_,w){let R=null,C=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=_.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let N=R.uuid,k=A.uuid,P=c[N];P===void 0&&(P={},c[N]=P);let L=P[k];L===void 0&&(L=R.clone(),P[k]=L,A.addEventListener("dispose",T)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,w===js?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,_.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=_}return R}function y(S,A,_,w,R){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===js)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let k=t.update(S),P=S.material;if(Array.isArray(P)){let L=k.groups;for(let U=0,V=L.length;U<V;U++){let Z=L[U],F=P[Z.materialIndex];if(F&&F.visible){let G=b(S,F,w,R);S.onBeforeShadow(s,S,A,_,k,G,Z),s.renderBufferDirect(_,null,k,G,S,Z),S.onAfterShadow(s,S,A,_,k,G,Z)}}}else if(P.visible){let L=b(S,P,w,R);S.onBeforeShadow(s,S,A,_,k,L,null),s.renderBufferDirect(_,null,k,L,S,null),S.onAfterShadow(s,S,A,_,k,L,null)}}let N=S.children;for(let k=0,P=N.length;k<P;k++)y(N[k],A,_,w,R)}function T(S){S.target.removeEventListener("dispose",T);for(let _ in c){let w=c[_],R=S.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function ov(s,t){function e(){let O=!1,ut=new ve,Q=null,dt=new ve(0,0,0,0);return{setMask:function(xt){Q!==xt&&!O&&(s.colorMask(xt,xt,xt,xt),Q=xt)},setLocked:function(xt){O=xt},setClear:function(xt,it,Pt,Et,pe){pe===!0&&(xt*=Et,it*=Et,Pt*=Et),ut.set(xt,it,Pt,Et),dt.equals(ut)===!1&&(s.clearColor(xt,it,Pt,Et),dt.copy(ut))},reset:function(){O=!1,Q=null,dt.set(-1,0,0,0)}}}function i(){let O=!1,ut=!1,Q=null,dt=null,xt=null;return{setReversed:function(it){if(ut!==it){let Pt=t.get("EXT_clip_control");it?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),ut=it;let Et=xt;xt=null,this.setClear(Et)}},getReversed:function(){return ut},setTest:function(it){it?et(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(it){Q!==it&&!O&&(s.depthMask(it),Q=it)},setFunc:function(it){if(ut&&(it=of[it]),dt!==it){switch(it){case io:s.depthFunc(s.NEVER);break;case no:s.depthFunc(s.ALWAYS);break;case so:s.depthFunc(s.LESS);break;case Os:s.depthFunc(s.LEQUAL);break;case ro:s.depthFunc(s.EQUAL);break;case ao:s.depthFunc(s.GEQUAL);break;case oo:s.depthFunc(s.GREATER);break;case lo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=it}},setLocked:function(it){O=it},setClear:function(it){xt!==it&&(xt=it,ut&&(it=1-it),s.clearDepth(it))},reset:function(){O=!1,Q=null,dt=null,xt=null,ut=!1}}}function n(){let O=!1,ut=null,Q=null,dt=null,xt=null,it=null,Pt=null,Et=null,pe=null;return{setTest:function(re){O||(re?et(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(re){ut!==re&&!O&&(s.stencilMask(re),ut=re)},setFunc:function(re,Si,Oi){(Q!==re||dt!==Si||xt!==Oi)&&(s.stencilFunc(re,Si,Oi),Q=re,dt=Si,xt=Oi)},setOp:function(re,Si,Oi){(it!==re||Pt!==Si||Et!==Oi)&&(s.stencilOp(re,Si,Oi),it=re,Pt=Si,Et=Oi)},setLocked:function(re){O=re},setClear:function(re){pe!==re&&(s.clearStencil(re),pe=re)},reset:function(){O=!1,ut=null,Q=null,dt=null,xt=null,it=null,Pt=null,Et=null,pe=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,T=null,S=null,A=null,_=new yt(0,0,0),w=0,R=!1,C=null,N=null,k=null,P=null,L=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,F=s.getParameter(s.VERSION);F.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(F)[1]),V=Z>=1):F.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),V=Z>=2);let G=null,$={},at=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),Gt=new ve().fromArray(at),Wt=new ve().fromArray(ot);function Qt(O,ut,Q,dt){let xt=new Uint8Array(4),it=s.createTexture();s.bindTexture(O,it),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<Q;Pt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,xt):s.texImage2D(ut+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,xt);return it}let K={};K[s.TEXTURE_2D]=Qt(s.TEXTURE_2D,s.TEXTURE_2D,1),K[s.TEXTURE_CUBE_MAP]=Qt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[s.TEXTURE_2D_ARRAY]=Qt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),K[s.TEXTURE_3D]=Qt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(Os),Jt(!1),ye(ih),et(s.CULL_FACE),ie(Zi);function et(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function St(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Ut(O,ut){return u[O]!==ut?(s.bindFramebuffer(O,ut),u[O]=ut,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ut),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function Mt(O,ut){let Q=p,dt=!1;if(O){Q=f.get(ut),Q===void 0&&(Q=[],f.set(ut,Q));let xt=O.textures;if(Q.length!==xt.length||Q[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Pt=xt.length;it<Pt;it++)Q[it]=s.COLOR_ATTACHMENT0+it;Q.length=xt.length,dt=!0}}else Q[0]!==s.BACK&&(Q[0]=s.BACK,dt=!0);dt&&s.drawBuffers(Q)}function Xt(O){return x!==O?(s.useProgram(O),x=O,!0):!1}let Le={[as]:s.FUNC_ADD,[Ad]:s.FUNC_SUBTRACT,[Rd]:s.FUNC_REVERSE_SUBTRACT};Le[Cd]=s.MIN,Le[Id]=s.MAX;let Zt={[Pd]:s.ZERO,[Ld]:s.ONE,[kd]:s.SRC_COLOR,[ah]:s.SRC_ALPHA,[Od]:s.SRC_ALPHA_SATURATE,[Fd]:s.DST_COLOR,[Nd]:s.DST_ALPHA,[Dd]:s.ONE_MINUS_SRC_COLOR,[oh]:s.ONE_MINUS_SRC_ALPHA,[zd]:s.ONE_MINUS_DST_COLOR,[Ud]:s.ONE_MINUS_DST_ALPHA,[Bd]:s.CONSTANT_COLOR,[Hd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Gd]:s.ONE_MINUS_CONSTANT_ALPHA};function ie(O,ut,Q,dt,xt,it,Pt,Et,pe,re){if(O===Zi){m===!0&&(St(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),O!==Ed){if(O!==g||re!==R){if((v!==as||T!==as)&&(s.blendEquation(s.FUNC_ADD),v=as,T=as),re)switch(O){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nh:s.blendFunc(s.ONE,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",O);break}else switch(O){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nh:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",O);break}b=null,y=null,S=null,A=null,_.set(0,0,0),w=0,g=O,R=re}return}xt=xt||ut,it=it||Q,Pt=Pt||dt,(ut!==v||xt!==T)&&(s.blendEquationSeparate(Le[ut],Le[xt]),v=ut,T=xt),(Q!==b||dt!==y||it!==S||Pt!==A)&&(s.blendFuncSeparate(Zt[Q],Zt[dt],Zt[it],Zt[Pt]),b=Q,y=dt,S=it,A=Pt),(Et.equals(_)===!1||pe!==w)&&(s.blendColor(Et.r,Et.g,Et.b,pe),_.copy(Et),w=pe),g=O,R=!1}function fe(O,ut){O.side===Me?St(s.CULL_FACE):et(s.CULL_FACE);let Q=O.side===De;ut&&(Q=!Q),Jt(Q),O.blending===Qs&&O.transparent===!1?ie(Zi):ie(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let dt=O.stencilWrite;o.setTest(dt),dt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ii(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(O){C!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),C=O)}function ye(O){O!==Sd?(et(s.CULL_FACE),O!==N&&(O===ih?s.cullFace(s.BACK):O===wd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),N=O}function Fe(O){O!==k&&(V&&s.lineWidth(O),k=O)}function ii(O,ut,Q){O?(et(s.POLYGON_OFFSET_FILL),(P!==ut||L!==Q)&&(P=ut,L=Q,a.getReversed()&&(ut=-ut),s.polygonOffset(ut,Q))):St(s.POLYGON_OFFSET_FILL)}function be(O){O?et(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function Ee(O){O===void 0&&(O=s.TEXTURE0+U-1),G!==O&&(s.activeTexture(O),G=O)}function B(O,ut,Q){Q===void 0&&(G===null?Q=s.TEXTURE0+U-1:Q=G);let dt=$[Q];dt===void 0&&(dt={type:void 0,texture:void 0},$[Q]=dt),(dt.type!==O||dt.texture!==ut)&&(G!==Q&&(s.activeTexture(Q),G=Q),s.bindTexture(O,ut||K[O]),dt.type=O,dt.texture=ut)}function Ge(){let O=$[G];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function I(){try{s.compressedTexImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function M(){try{s.texSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function H(){try{s.texSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function q(){try{s.compressedTexSubImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function J(){try{s.compressedTexSubImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function st(){try{s.texStorage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function lt(){try{s.texStorage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function j(){try{s.texImage2D(...arguments)}catch(O){Dt("WebGLState:",O)}}function tt(){try{s.texImage3D(...arguments)}catch(O){Dt("WebGLState:",O)}}function ct(O){return d[O]!==void 0?d[O]:s.getParameter(O)}function Ct(O,ut){d[O]!==ut&&(s.pixelStorei(O,ut),d[O]=ut)}function ft(O){Gt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Gt.copy(O))}function ht(O){Wt.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Wt.copy(O))}function It(O,ut){let Q=c.get(ut);Q===void 0&&(Q=new WeakMap,c.set(ut,Q));let dt=Q.get(O);dt===void 0&&(dt=s.getUniformBlockIndex(ut,O.name),Q.set(O,dt))}function Lt(O,ut){let dt=c.get(ut).get(O);l.get(ut)!==dt&&(s.uniformBlockBinding(ut,dt,O.__bindingPointIndex),l.set(ut,dt))}function Bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,$={},u={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,b=null,y=null,T=null,S=null,A=null,_=new yt(0,0,0),w=0,R=!1,C=null,N=null,k=null,P=null,L=null,Gt.set(0,0,s.canvas.width,s.canvas.height),Wt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:St,bindFramebuffer:Ut,drawBuffers:Mt,useProgram:Xt,setBlending:ie,setMaterial:fe,setFlipSided:Jt,setCullFace:ye,setLineWidth:Fe,setPolygonOffset:ii,setScissorTest:be,activeTexture:Ee,bindTexture:B,unbindTexture:Ge,compressedTexImage2D:le,compressedTexImage3D:I,texImage2D:j,texImage3D:tt,pixelStorei:Ct,getParameter:ct,updateUBOMapping:It,uniformBlockBinding:Lt,texStorage2D:st,texStorage3D:lt,texSubImage2D:M,texSubImage3D:H,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:ft,viewport:ht,reset:Bt}}function lv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,M){return p?new OffscreenCanvas(I,M):Ar("canvas")}function m(I,M,H){let q=1,J=le(I);if((J.width>H||J.height>H)&&(q=H/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let st=Math.floor(q*J.width),lt=Math.floor(q*J.height);u===void 0&&(u=x(st,lt));let j=M?x(st,lt):u;return j.width=st,j.height=lt,j.getContext("2d").drawImage(I,0,0,st,lt),kt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+st+"x"+lt+")."),j}else return"data"in I&&kt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),I;return I}function g(I){return I.generateMipmaps}function v(I){s.generateMipmap(I)}function b(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(I,M,H,q,J,st=!1){if(I!==null){if(s[I]!==void 0)return s[I];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let lt;q&&(lt=t.get("EXT_texture_norm16"),lt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=M;if(M===s.RED&&(H===s.FLOAT&&(j=s.R32F),H===s.HALF_FLOAT&&(j=s.R16F),H===s.UNSIGNED_BYTE&&(j=s.R8),H===s.UNSIGNED_SHORT&&lt&&(j=lt.R16_EXT),H===s.SHORT&&lt&&(j=lt.R16_SNORM_EXT)),M===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.R8UI),H===s.UNSIGNED_SHORT&&(j=s.R16UI),H===s.UNSIGNED_INT&&(j=s.R32UI),H===s.BYTE&&(j=s.R8I),H===s.SHORT&&(j=s.R16I),H===s.INT&&(j=s.R32I)),M===s.RG&&(H===s.FLOAT&&(j=s.RG32F),H===s.HALF_FLOAT&&(j=s.RG16F),H===s.UNSIGNED_BYTE&&(j=s.RG8),H===s.UNSIGNED_SHORT&&lt&&(j=lt.RG16_EXT),H===s.SHORT&&lt&&(j=lt.RG16_SNORM_EXT)),M===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RG8UI),H===s.UNSIGNED_SHORT&&(j=s.RG16UI),H===s.UNSIGNED_INT&&(j=s.RG32UI),H===s.BYTE&&(j=s.RG8I),H===s.SHORT&&(j=s.RG16I),H===s.INT&&(j=s.RG32I)),M===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGB8UI),H===s.UNSIGNED_SHORT&&(j=s.RGB16UI),H===s.UNSIGNED_INT&&(j=s.RGB32UI),H===s.BYTE&&(j=s.RGB8I),H===s.SHORT&&(j=s.RGB16I),H===s.INT&&(j=s.RGB32I)),M===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),H===s.UNSIGNED_INT&&(j=s.RGBA32UI),H===s.BYTE&&(j=s.RGBA8I),H===s.SHORT&&(j=s.RGBA16I),H===s.INT&&(j=s.RGBA32I)),M===s.RGB&&(H===s.UNSIGNED_SHORT&&lt&&(j=lt.RGB16_EXT),H===s.SHORT&&lt&&(j=lt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),M===s.RGBA){let tt=st?Er:Kt.getTransfer(J);H===s.FLOAT&&(j=s.RGBA32F),H===s.HALF_FLOAT&&(j=s.RGBA16F),H===s.UNSIGNED_BYTE&&(j=tt===oe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&lt&&(j=lt.RGBA16_EXT),H===s.SHORT&&lt&&(j=lt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function T(I,M){let H;return I?M===null||M===Li||M===er?H=s.DEPTH24_STENCIL8:M===yi?H=s.DEPTH32F_STENCIL8:M===tr&&(H=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Li||M===er?H=s.DEPTH_COMPONENT24:M===yi?H=s.DEPTH_COMPONENT32F:M===tr&&(H=s.DEPTH_COMPONENT16),H}function S(I,M){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ce&&I.minFilter!==ke?Math.log2(Math.max(M.width,M.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?M.mipmaps.length:1}function A(I){let M=I.target;M.removeEventListener("dispose",A),w(M),M.isVideoTexture&&h.delete(M),M.isHTMLTexture&&d.delete(M)}function _(I){let M=I.target;M.removeEventListener("dispose",_),C(M)}function w(I){let M=i.get(I);if(M.__webglInit===void 0)return;let H=I.source,q=f.get(H);if(q){let J=q[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&R(I),Object.keys(q).length===0&&f.delete(H)}i.remove(I)}function R(I){let M=i.get(I);s.deleteTexture(M.__webglTexture);let H=I.source,q=f.get(H);delete q[M.__cacheKey],a.memory.textures--}function C(I){let M=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let J=0;J<M.__webglFramebuffer[q].length;J++)s.deleteFramebuffer(M.__webglFramebuffer[q][J]);else s.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)s.deleteFramebuffer(M.__webglFramebuffer[q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let H=I.textures;for(let q=0,J=H.length;q<J;q++){let st=i.get(H[q]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(H[q])}i.remove(I)}let N=0;function k(){N=0}function P(){return N}function L(I){N=I}function U(){let I=N;return I>=n.maxTextures&&kt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),N+=1,I}function V(I){let M=[];return M.push(I.wrapS),M.push(I.wrapT),M.push(I.wrapR||0),M.push(I.magFilter),M.push(I.minFilter),M.push(I.anisotropy),M.push(I.internalFormat),M.push(I.format),M.push(I.type),M.push(I.generateMipmaps),M.push(I.premultiplyAlpha),M.push(I.flipY),M.push(I.unpackAlignment),M.push(I.colorSpace),M.join()}function Z(I,M){let H=i.get(I);if(I.isVideoTexture&&B(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&H.__version!==I.version){let q=I.image;if(q===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{St(H,I,M);return}}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+M)}function F(I,M){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){St(H,I,M);return}else I.isExternalTexture&&(H.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+M)}function G(I,M){let H=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&H.__version!==I.version){St(H,I,M);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+M)}function $(I,M){let H=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&H.__version!==I.version){Ut(H,I,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+M)}let at={[Sr]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[co]:s.MIRRORED_REPEAT},ot={[Ce]:s.NEAREST,[qd]:s.NEAREST_MIPMAP_NEAREST,[ea]:s.NEAREST_MIPMAP_LINEAR,[ke]:s.LINEAR,[Ho]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},Gt={[Jd]:s.NEVER,[ef]:s.ALWAYS,[Kd]:s.LESS,[El]:s.LEQUAL,[jd]:s.EQUAL,[Al]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function Wt(I,M){if(M.type===yi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ke||M.magFilter===Ho||M.magFilter===ea||M.magFilter===Fn||M.minFilter===ke||M.minFilter===Ho||M.minFilter===ea||M.minFilter===Fn)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,at[M.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,at[M.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,at[M.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ot[M.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Gt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ce||M.minFilter!==ea&&M.minFilter!==Fn||M.type===yi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(I,M){let H=!1;I.__webglInit===void 0&&(I.__webglInit=!0,M.addEventListener("dispose",A));let q=M.source,J=f.get(q);J===void 0&&(J={},f.set(q,J));let st=V(M);if(st!==I.__cacheKey){J[st]===void 0&&(J[st]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),J[st].usedTimes++;let lt=J[I.__cacheKey];lt!==void 0&&(J[I.__cacheKey].usedTimes--,lt.usedTimes===0&&R(M)),I.__cacheKey=st,I.__webglTexture=J[st].texture}return H}function K(I,M,H){return Math.floor(Math.floor(I/H)/M)}function et(I,M,H,q){let st=I.updateRanges;if(st.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,H,q,M.data);else{st.sort((Ct,ft)=>Ct.start-ft.start);let lt=0;for(let Ct=1;Ct<st.length;Ct++){let ft=st[lt],ht=st[Ct],It=ft.start+ft.count,Lt=K(ht.start,M.width,4),Bt=K(ft.start,M.width,4);ht.start<=It+1&&Lt===Bt&&K(ht.start+ht.count-1,M.width,4)===Lt?ft.count=Math.max(ft.count,ht.start+ht.count-ft.start):(++lt,st[lt]=ht)}st.length=lt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ct=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let Ct=0,ft=st.length;Ct<ft;Ct++){let ht=st[Ct],It=Math.floor(ht.start/4),Lt=Math.ceil(ht.count/4),Bt=It%M.width,O=Math.floor(It/M.width),ut=Lt,Q=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Bt),e.pixelStorei(s.UNPACK_SKIP_ROWS,O),e.texSubImage2D(s.TEXTURE_2D,0,Bt,O,ut,Q,H,q,M.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ct)}}function St(I,M,H){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);let J=Qt(I,M),st=M.source;e.bindTexture(q,I.__webglTexture,s.TEXTURE0+H);let lt=i.get(st);if(st.version!==lt.__version||J===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Q=Kt.getPrimaries(Kt.workingColorSpace),dt=M.colorSpace===fn?null:Kt.getPrimaries(M.colorSpace),xt=M.colorSpace===fn||Q===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment);let tt=m(M.image,!1,n.maxTextureSize);tt=Ge(M,tt);let ct=r.convert(M.format,M.colorSpace),Ct=r.convert(M.type),ft=y(M.internalFormat,ct,Ct,M.normalized,M.colorSpace,M.isVideoTexture);Wt(q,M);let ht,It=M.mipmaps,Lt=M.isVideoTexture!==!0,Bt=lt.__version===void 0||J===!0,O=st.dataReady,ut=S(M,tt);if(M.isDepthTexture)ft=T(M.format===zn,M.type),Bt&&(Lt?e.texStorage2D(s.TEXTURE_2D,1,ft,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,ft,tt.width,tt.height,0,ct,Ct,null));else if(M.isDataTexture)if(It.length>0){Lt&&Bt&&e.texStorage2D(s.TEXTURE_2D,ut,ft,It[0].width,It[0].height);for(let Q=0,dt=It.length;Q<dt;Q++)ht=It[Q],Lt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,Ct,ht.data):e.texImage2D(s.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ct,Ct,ht.data);M.generateMipmaps=!1}else Lt?(Bt&&e.texStorage2D(s.TEXTURE_2D,ut,ft,tt.width,tt.height),O&&et(M,tt,ct,Ct)):e.texImage2D(s.TEXTURE_2D,0,ft,tt.width,tt.height,0,ct,Ct,tt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Lt&&Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,ft,It[0].width,It[0].height,tt.depth);for(let Q=0,dt=It.length;Q<dt;Q++)if(ht=It[Q],M.format!==Ze)if(ct!==null)if(Lt){if(O)if(M.layerUpdates.size>0){let xt=Ih(ht.width,ht.height,M.format,M.type);for(let it of M.layerUpdates){let Pt=ht.data.subarray(it*xt/ht.data.BYTES_PER_ELEMENT,(it+1)*xt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,it,ht.width,ht.height,1,ct,Pt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,tt.depth,ct,ht.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,ft,ht.width,ht.height,tt.depth,0,ht.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ht.width,ht.height,tt.depth,ct,Ct,ht.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Q,ft,ht.width,ht.height,tt.depth,0,ct,Ct,ht.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Lt&&Bt&&e.texStorage2D(s.TEXTURE_2D,ut,ft,It[0].width,It[0].height);for(let Q=0,dt=It.length;Q<dt;Q++)ht=It[Q],M.format!==Ze?ct!==null?Lt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,ht.data):e.compressedTexImage2D(s.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ht.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ht.width,ht.height,ct,Ct,ht.data):e.texImage2D(s.TEXTURE_2D,Q,ft,ht.width,ht.height,0,ct,Ct,ht.data)}else if(M.isDataArrayTexture)if(Lt){if(Bt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,ft,tt.width,tt.height,tt.depth),O)if(M.layerUpdates.size>0){let Q=Ih(tt.width,tt.height,M.format,M.type);for(let dt of M.layerUpdates){let xt=tt.data.subarray(dt*Q/tt.data.BYTES_PER_ELEMENT,(dt+1)*Q/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,dt,tt.width,tt.height,1,ct,Ct,xt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ct,Ct,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ft,tt.width,tt.height,tt.depth,0,ct,Ct,tt.data);else if(M.isData3DTexture)Lt?(Bt&&e.texStorage3D(s.TEXTURE_3D,ut,ft,tt.width,tt.height,tt.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ct,Ct,tt.data)):e.texImage3D(s.TEXTURE_3D,0,ft,tt.width,tt.height,tt.depth,0,ct,Ct,tt.data);else if(M.isFramebufferTexture){if(Bt)if(Lt)e.texStorage2D(s.TEXTURE_2D,ut,ft,tt.width,tt.height);else{let Q=tt.width,dt=tt.height;for(let xt=0;xt<ut;xt++)e.texImage2D(s.TEXTURE_2D,xt,ft,Q,dt,0,ct,Ct,null),Q>>=1,dt>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in s){let Q=s.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),tt.parentNode!==Q){Q.appendChild(tt),d.add(M),Q.onpaint=dt=>{let xt=dt.changedElements;for(let it of d)xt.includes(it.image)&&(it.needsUpdate=!0)},Q.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let xt=s.RGBA,it=s.RGBA,Pt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,xt,it,Pt,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(It.length>0){if(Lt&&Bt){let Q=le(It[0]);e.texStorage2D(s.TEXTURE_2D,ut,ft,Q.width,Q.height)}for(let Q=0,dt=It.length;Q<dt;Q++)ht=It[Q],Lt?O&&e.texSubImage2D(s.TEXTURE_2D,Q,0,0,ct,Ct,ht):e.texImage2D(s.TEXTURE_2D,Q,ft,ct,Ct,ht);M.generateMipmaps=!1}else if(Lt){if(Bt){let Q=le(tt);e.texStorage2D(s.TEXTURE_2D,ut,ft,Q.width,Q.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ct,Ct,tt)}else e.texImage2D(s.TEXTURE_2D,0,ft,ct,Ct,tt);g(M)&&v(q),lt.__version=st.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Ut(I,M,H){if(M.image.length!==6)return;let q=Qt(I,M),J=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+H);let st=i.get(J);if(J.version!==st.__version||q===!0){e.activeTexture(s.TEXTURE0+H);let lt=Kt.getPrimaries(Kt.workingColorSpace),j=M.colorSpace===fn?null:Kt.getPrimaries(M.colorSpace),tt=M.colorSpace===fn||lt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ct=M.isCompressedTexture||M.image[0].isCompressedTexture,Ct=M.image[0]&&M.image[0].isDataTexture,ft=[];for(let it=0;it<6;it++)!ct&&!Ct?ft[it]=m(M.image[it],!0,n.maxCubemapSize):ft[it]=Ct?M.image[it].image:M.image[it],ft[it]=Ge(M,ft[it]);let ht=ft[0],It=r.convert(M.format,M.colorSpace),Lt=r.convert(M.type),Bt=y(M.internalFormat,It,Lt,M.normalized,M.colorSpace),O=M.isVideoTexture!==!0,ut=st.__version===void 0||q===!0,Q=J.dataReady,dt=S(M,ht);Wt(s.TEXTURE_CUBE_MAP,M);let xt;if(ct){O&&ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Bt,ht.width,ht.height);for(let it=0;it<6;it++){xt=ft[it].mipmaps;for(let Pt=0;Pt<xt.length;Pt++){let Et=xt[Pt];M.format!==Ze?It!==null?O?Q&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Et.width,Et.height,It,Et.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Bt,Et.width,Et.height,0,Et.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,0,0,Et.width,Et.height,It,Lt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt,Bt,Et.width,Et.height,0,It,Lt,Et.data)}}}else{if(xt=M.mipmaps,O&&ut){xt.length>0&&dt++;let it=le(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,dt,Bt,it.width,it.height)}for(let it=0;it<6;it++)if(Ct){O?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ft[it].width,ft[it].height,It,Lt,ft[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,ft[it].width,ft[it].height,0,It,Lt,ft[it].data);for(let Pt=0;Pt<xt.length;Pt++){let pe=xt[Pt].image[it].image;O?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,pe.width,pe.height,It,Lt,pe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Bt,pe.width,pe.height,0,It,Lt,pe.data)}}else{O?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,It,Lt,ft[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Bt,It,Lt,ft[it]);for(let Pt=0;Pt<xt.length;Pt++){let Et=xt[Pt];O?Q&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,0,0,It,Lt,Et.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Pt+1,Bt,It,Lt,Et.image[it])}}}g(M)&&v(s.TEXTURE_CUBE_MAP),st.__version=J.version,M.onUpdate&&M.onUpdate(M)}I.__version=M.version}function Mt(I,M,H,q,J,st){let lt=r.convert(H.format,H.colorSpace),j=r.convert(H.type),tt=y(H.internalFormat,lt,j,H.normalized,H.colorSpace),ct=i.get(M),Ct=i.get(H);if(Ct.__renderTarget=M,!ct.__hasExternalTextures){let ft=Math.max(1,M.width>>st),ht=Math.max(1,M.height>>st);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,st,tt,ft,ht,M.depth,0,lt,j,null):e.texImage2D(J,st,tt,ft,ht,0,lt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,J,Ct.__webglTexture,0,be(M)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,J,Ct.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(I,M,H){if(s.bindRenderbuffer(s.RENDERBUFFER,I),M.depthBuffer){let q=M.depthTexture,J=q&&q.isDepthTexture?q.type:null,st=T(M.stencilBuffer,J),lt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;Ee(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(M),st,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(M),st,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,st,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,lt,s.RENDERBUFFER,I)}else{let q=M.textures;for(let J=0;J<q.length;J++){let st=q[J],lt=r.convert(st.format,st.colorSpace),j=r.convert(st.type),tt=y(st.internalFormat,lt,j,st.normalized,st.colorSpace);Ee(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be(M),tt,M.width,M.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,be(M),tt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,tt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(I,M,H){let q=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);if(J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),q){if(J.__webglInit===void 0&&(J.__webglInit=!0,M.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,M.depthTexture);let ct=r.convert(M.depthTexture.format),Ct=r.convert(M.depthTexture.type),ft;M.depthTexture.format===Gi?ft=s.DEPTH_COMPONENT24:M.depthTexture.format===zn&&(ft=s.DEPTH24_STENCIL8);for(let ht=0;ht<6;ht++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,ft,M.width,M.height,0,ct,Ct,null)}}else Z(M.depthTexture,0);let st=J.__webglTexture,lt=be(M),j=q?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,tt=M.depthTexture.format===zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(M.depthTexture.format===Gi)Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,st,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,st,0);else if(M.depthTexture.format===zn)Ee(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,st,0,lt):s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,st,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(I){let M=i.get(I),H=I.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==I.depthTexture){let q=I.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=q}if(I.depthTexture&&!M.__autoAllocateDepthBuffer)if(H)for(let q=0;q<6;q++)Le(M.__webglFramebuffer[q],I,q);else{let q=I.texture.mipmaps;q&&q.length>0?Le(M.__webglFramebuffer[0],I,0):Le(M.__webglFramebuffer,I,0)}else if(H){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=s.createRenderbuffer(),Xt(M.__webglDepthbuffer[q],I,!1);else{let J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}}else{let q=I.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),Xt(M.__webglDepthbuffer,I,!1);else{let J=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,st)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ie(I,M,H){let q=i.get(I);M!==void 0&&Mt(q.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Zt(I)}function fe(I){let M=I.texture,H=i.get(I),q=i.get(M);I.addEventListener("dispose",_);let J=I.textures,st=I.isWebGLCubeRenderTarget===!0,lt=J.length>1;if(lt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,a.memory.textures++),st){H.__webglFramebuffer=[];for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[j]=[];for(let tt=0;tt<M.mipmaps.length;tt++)H.__webglFramebuffer[j][tt]=s.createFramebuffer()}else H.__webglFramebuffer[j]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[j]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(lt)for(let j=0,tt=J.length;j<tt;j++){let ct=i.get(J[j]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&Ee(I)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let j=0;j<J.length;j++){let tt=J[j];H.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[j]);let ct=r.convert(tt.format,tt.colorSpace),Ct=r.convert(tt.type),ft=y(tt.internalFormat,ct,Ct,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),ht=be(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,ft,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,H.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Xt(H.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,M);for(let j=0;j<6;j++)if(M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Mt(H.__webglFramebuffer[j][tt],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,tt);else Mt(H.__webglFramebuffer[j],I,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);g(M)&&v(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){for(let j=0,tt=J.length;j<tt;j++){let ct=J[j],Ct=i.get(ct),ft=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ft=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ft,Ct.__webglTexture),Wt(ft,ct),Mt(H.__webglFramebuffer,I,ct,s.COLOR_ATTACHMENT0+j,ft,0),g(ct)&&v(ft)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,q.__webglTexture),Wt(j,M),M.mipmaps&&M.mipmaps.length>0)for(let tt=0;tt<M.mipmaps.length;tt++)Mt(H.__webglFramebuffer[tt],I,M,s.COLOR_ATTACHMENT0,j,tt);else Mt(H.__webglFramebuffer,I,M,s.COLOR_ATTACHMENT0,j,0);g(M)&&v(j),e.unbindTexture()}I.depthBuffer&&Zt(I)}function Jt(I){let M=I.textures;for(let H=0,q=M.length;H<q;H++){let J=M[H];if(g(J)){let st=b(I),lt=i.get(J).__webglTexture;e.bindTexture(st,lt),v(st),e.unbindTexture()}}}let ye=[],Fe=[];function ii(I){if(I.samples>0){if(Ee(I)===!1){let M=I.textures,H=I.width,q=I.height,J=s.COLOR_BUFFER_BIT,st=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=i.get(I),j=M.length>1;if(j)for(let ct=0;ct<M.length;ct++)e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer);let tt=I.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let ct=0;ct<M.length;ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ct=i.get(M[ct]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ct,0)}s.blitFramebuffer(0,0,H,q,0,0,H,q,J,s.NEAREST),l===!0&&(ye.length=0,Fe.length=0,ye.push(s.COLOR_ATTACHMENT0+ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(ye.push(st),Fe.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Fe)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ye))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ct=0;ct<M.length;ct++){e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.RENDERBUFFER,lt.__webglColorRenderbuffer[ct]);let Ct=i.get(M[ct]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,lt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ct,s.TEXTURE_2D,Ct,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let M=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function be(I){return Math.min(n.maxSamples,I.samples)}function Ee(I){let M=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function B(I){let M=a.render.frame;h.get(I)!==M&&(h.set(I,M),I.update())}function Ge(I,M){let H=I.colorSpace,q=I.format,J=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||H!==Tr&&H!==fn&&(Kt.getTransfer(H)===oe?(q!==Ze||J!==ai)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",H)),M}function le(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.getTextureUnits=P,this.setTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=$,this.rebindTextures=ie,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ii,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=Ee,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function cv(s,t){function e(i,n=fn){let r,a=Kt.getTransfer(n);if(i===ai)return s.UNSIGNED_BYTE;if(i===Go)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===yh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===vh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return s.BYTE;if(i===_h)return s.SHORT;if(i===tr)return s.UNSIGNED_SHORT;if(i===Vo)return s.INT;if(i===Li)return s.UNSIGNED_INT;if(i===yi)return s.FLOAT;if(i===ki)return s.HALF_FLOAT;if(i===Mh)return s.ALPHA;if(i===bh)return s.RGB;if(i===Ze)return s.RGBA;if(i===Gi)return s.DEPTH_COMPONENT;if(i===zn)return s.DEPTH_STENCIL;if(i===Xo)return s.RED;if(i===qo)return s.RED_INTEGER;if(i===On)return s.RG;if(i===Yo)return s.RG_INTEGER;if(i===Zo)return s.RGBA_INTEGER;if(i===ia||i===na||i===sa||i===ra)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$o||i===Jo||i===Ko||i===jo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===tl||i===el||i===il||i===nl||i===aa||i===sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qo||i===tl)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===el)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===il)return r.COMPRESSED_R11_EAC;if(i===nl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===aa)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===_l)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xl)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_l)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===yl||i===vl||i===Ml)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===yl)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bl||i===Sl||i===oa||i===wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===bl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===er?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uv=`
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

}`,$h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ti({vertexShader:hv,fragmentShader:uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new Qe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jh=class extends Wi{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new $h,g={},v=e.getContextAttributes(),b=null,y=null,T=[],S=[],A=new _t,_=null,w=null,R=new ni;R.viewport=new ve;let C=new ni;C.viewport=new ve;let N=[R,C],k=new Fo,P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let et=T[K];return et===void 0&&(et=new Xs,T[K]=et),et.getTargetRaySpace()},this.getControllerGrip=function(K){let et=T[K];return et===void 0&&(et=new Xs,T[K]=et),et.getGripSpace()},this.getHand=function(K){let et=T[K];return et===void 0&&(et=new Xs,T[K]=et),et.getHandSpace()};function U(K){let et=S.indexOf(K.inputSource);if(et===-1)return;let St=T[et];St!==void 0&&(St.update(K.inputSource,K.frame,c||a),St.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",Z);for(let K=0;K<T.length;K++){let et=S[K];et!==null&&(S[K]=null,T[K].disconnect(et))}P=null,L=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(b),f=null,u=null,d=null,n=null,y=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(_),t.setSize(A.width,A.height,!1),w!==null){let K=w.camera;K.fov=w.fov,K.zoom=w.zoom,K.updateProjectionMatrix(),w=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(K){if(n=K,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",V),n.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Ut=null,Mt=null;v.depth&&(Mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=v.stencil?zn:Gi,Ut=v.stencil?er:Li);let Xt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Xt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ri(u.textureWidth,u.textureHeight,{format:Ze,type:ai,depthTexture:new Rn(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let St={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,St),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ri(f.framebufferWidth,f.framebufferHeight,{format:Ze,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Qt.setContext(n),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(K){for(let et=0;et<K.removed.length;et++){let St=K.removed[et],Ut=S.indexOf(St);Ut>=0&&(S[Ut]=null,T[Ut].disconnect(St))}for(let et=0;et<K.added.length;et++){let St=K.added[et],Ut=S.indexOf(St);if(Ut===-1){for(let Xt=0;Xt<T.length;Xt++)if(Xt>=S.length){S.push(St),Ut=Xt;break}else if(S[Xt]===null){S[Xt]=St,Ut=Xt;break}if(Ut===-1)break}let Mt=T[Ut];Mt&&Mt.connect(St)}}let F=new D,G=new D;function $(K,et,St){F.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(St.matrixWorld);let Ut=F.distanceTo(G),Mt=et.projectionMatrix.elements,Xt=St.projectionMatrix.elements,Le=Mt[14]/(Mt[10]-1),Zt=Mt[14]/(Mt[10]+1),ie=(Mt[9]+1)/Mt[5],fe=(Mt[9]-1)/Mt[5],Jt=(Mt[8]-1)/Mt[0],ye=(Xt[8]+1)/Xt[0],Fe=Le*Jt,ii=Le*ye,be=Ut/(-Jt+ye),Ee=be*-Jt;if(et.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ee),K.translateZ(be),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Mt[10]===-1)K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let B=Le+be,Ge=Zt+be,le=Fe-Ee,I=ii+(Ut-Ee),M=ie*Zt/Ge*B,H=fe*Zt/Ge*B;K.projectionMatrix.makePerspective(le,I,M,H,B,Ge),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function at(K,et){et===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(et.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(n===null)return;let et=K.near,St=K.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(St=m.depthFar)),k.near=C.near=R.near=et,k.far=C.far=R.far=St,(P!==k.near||L!==k.far)&&(n.updateRenderState({depthNear:k.near,depthFar:k.far}),P=k.near,L=k.far),k.layers.mask=K.layers.mask|6,R.layers.mask=k.layers.mask&-5,C.layers.mask=k.layers.mask&-3;let Ut=K.parent,Mt=k.cameras;at(k,Ut);for(let Xt=0;Xt<Mt.length;Xt++)at(Mt[Xt],Ut);Mt.length===2?$(k,R,C):k.projectionMatrix.copy(R.projectionMatrix),w===null&&K.isPerspectiveCamera&&(w={camera:K,fov:K.fov,zoom:K.zoom}),ot(K,k,Ut)};function ot(K,et,St){St===null?K.matrix.copy(et.matrixWorld):(K.matrix.copy(St.matrixWorld),K.matrix.invert(),K.matrix.multiply(et.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(et.projectionMatrix),K.projectionMatrixInverse.copy(et.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Vs*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(K){return g[K]};let Gt=null;function Wt(K,et){if(h=et.getViewerPose(c||a),p=et,h!==null){let St=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;St.length!==k.cameras.length&&(k.cameras.length=0,Ut=!0);for(let Zt=0;Zt<St.length;Zt++){let ie=St[Zt],fe=null;if(f!==null)fe=f.getViewport(ie);else{let ye=d.getViewSubImage(u,ie);fe=ye.viewport,Zt===0&&(t.setRenderTargetTextures(y,ye.colorTexture,ye.depthStencilTexture),t.setRenderTarget(y))}let Jt=N[Zt];Jt===void 0&&(Jt=new ni,Jt.layers.enable(Zt),Jt.viewport=new ve,N[Zt]=Jt),Jt.matrix.fromArray(ie.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(ie.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(fe.x,fe.y,fe.width,fe.height),Zt===0&&(k.matrix.copy(Jt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ut===!0&&k.cameras.push(Jt)}let Mt=n.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Zt=d.getDepthInformation(St[0]);Zt&&Zt.isValid&&Zt.texture&&m.init(Zt,n.renderState)}if(Mt&&Mt.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Zt=0;Zt<St.length;Zt++){let ie=St[Zt].camera;if(ie){let fe=g[ie];fe||(fe=new Dr,g[ie]=fe);let Jt=d.getCameraImage(ie);fe.sourceTexture=Jt}}}}for(let St=0;St<T.length;St++){let Ut=S[St],Mt=T[St];Ut!==null&&Mt!==void 0&&Mt.update(Ut,et,c||a)}Gt&&Gt(K,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),p=null}let Qt=new Ff;Qt.setAnimationLoop(Wt),this.setAnimationLoop=function(K){Gt=K},this.dispose=function(){}}},dv=new Ft,Gf=new Nt;Gf.set(-1,0,0,0,1,0,0,0,1);function fv(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Ah(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,b,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,b):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===De&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===De&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),b=v.envMap,y=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(dv.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=b*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===De&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function pv(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,T){let S=T.program;i.uniformBlockBinding(y,S)}function c(y,T){let S=n[y.id];S===void 0&&(m(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",v));let A=T.program;i.updateUBOMapping(y,A);let _=t.render.frame;r[y.id]!==_&&(u(y),r[y.id]=_)}function h(y){let T=d();y.__bindingPointIndex=T;let S=s.createBuffer(),A=y.__size,_=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,A,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Dt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let T=n[y.id],S=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let _=0,w=S.length;_<w;_++){let R=S[_];if(Array.isArray(R))for(let C=0,N=R.length;C<N;C++)f(R[C],_,C,A);else f(R,_,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,T,S,A){if(x(y,T,S,A)===!0){let _=y.__offset,w=y.value;if(Array.isArray(w)){let R=0;for(let C=0;C<w.length;C++){let N=w[C],k=g(N);p(N,y.__data,R),typeof N!="number"&&typeof N!="boolean"&&!N.isMatrix3&&!ArrayBuffer.isView(N)&&(R+=k.storage/Float32Array.BYTES_PER_ELEMENT)}}else p(w,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,_,y.__data)}}function p(y,T,S){typeof y=="number"||typeof y=="boolean"?T[0]=y:y.isMatrix3?(T[0]=y.elements[0],T[1]=y.elements[1],T[2]=y.elements[2],T[3]=0,T[4]=y.elements[3],T[5]=y.elements[4],T[6]=y.elements[5],T[7]=0,T[8]=y.elements[6],T[9]=y.elements[7],T[10]=y.elements[8],T[11]=0):ArrayBuffer.isView(y)?T.set(new y.constructor(y.buffer,y.byteOffset,T.length)):y.toArray(T,S)}function x(y,T,S,A){let _=y.value,w=T+"_"+S;if(A[w]===void 0)return typeof _=="number"||typeof _=="boolean"?A[w]=_:ArrayBuffer.isView(_)?A[w]=_.slice():A[w]=_.clone(),!0;{let R=A[w];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return A[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(y){let T=y.uniforms,S=0,A=16;for(let w=0,R=T.length;w<R;w++){let C=Array.isArray(T[w])?T[w]:[T[w]];for(let N=0,k=C.length;N<k;N++){let P=C[N],L=Array.isArray(P.value)?P.value:[P.value];for(let U=0,V=L.length;U<V;U++){let Z=L[U],F=g(Z),G=S%A,$=G%F.boundary,at=G+$;S+=$,at!==0&&A-at<F.storage&&(S+=A-at),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=S,S+=F.storage}}}let _=S%A;return _>0&&(S+=A-_),y.__size=S,y.__cache={},this}function g(y){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(T.boundary=16,T.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),T}function v(y){let T=y.target;T.removeEventListener("dispose",v);let S=a.indexOf(T.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function b(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:b}}var mv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function gv(){return $i===null&&($i=new un(mv,16,16,On,ki),$i.name="DFG_LUT",$i.minFilter=ke,$i.magFilter=ke,$i.wrapS=Vi,$i.wrapT=Vi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Ll=class{constructor(t={}){let{canvas:e=sf(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ai}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Zo,Yo,qo]),g=new Set([ai,Li,tr,er,Go,Wo]),v=new Uint32Array(4),b=new Int32Array(4),y=new D,T=null,S=null,A=[],_=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,N=null,k=null,P=null,L=null;this._outputColorSpace=Ye;let U=0,V=0,Z=null,F=-1,G=null,$=new ve,at=new ve,ot=null,Gt=new yt(0),Wt=0,Qt=e.width,K=e.height,et=1,St=null,Ut=null,Mt=new ve(0,0,Qt,K),Xt=new ve(0,0,Qt,K),Le=!1,Zt=new Ys,ie=!1,fe=!1,Jt=new Ft,ye=new D,Fe=new ve,ii={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Ee(){return Z===null?et:1}let B=i;function Ge(E,z){return e.getContext(E,z)}let le,I,M,H,q,J,st,lt,j,tt,ct,Ct,ft,ht,It,Lt,Bt,O,ut,Q,dt,xt,it;try{let E={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",pe,!1),e.addEventListener("webglcontextrestored",re,!1),e.addEventListener("webglcontextcreationerror",Si,!1),B===null){let z="webgl2";if(B=Ge(z,E),B===null)throw Ge(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(E){throw e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Si,!1),Dt("WebGLRenderer: "+E.message),E}function Pt(){le=new S_(B),le.init(),dt=new cv(B,le),I=new f_(B,le,t,dt),M=new ov(B,le),I.reversedDepthBuffer&&u&&M.buffers.depth.setReversed(!0),k=B.createFramebuffer(),P=B.createFramebuffer(),L=B.createFramebuffer(),H=new E_(B),q=new Yy,J=new lv(B,le,M,q,I,dt,H),st=new b_(R),lt=new R0(B),xt=new u_(B,lt),j=new w_(B,lt,H,xt),tt=new R_(B,j,lt,xt,H),O=new A_(B,I,J),It=new p_(q),ct=new qy(R,st,le,I,xt,It),Ct=new fv(R,q),ft=new $y,ht=new ev(le),Bt=new h_(R,st,M,tt,p,l),Lt=new av(R,tt,I),it=new pv(B,H,I,M),ut=new d_(B,le,H),Q=new T_(B,le,H),H.programs=ct.programs,R.capabilities=I,R.extensions=le,R.properties=q,R.renderLists=ft,R.shadowMap=Lt,R.state=M,R.info=H}x!==ai&&(w=new I_(x,e.width,e.height,o,n,r));let Et=new Jh(R,B);this.xr=Et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let E=le.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=le.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(Qt,K,!1))},this.getSize=function(E){return E.set(Qt,K)},this.setSize=function(E,z,Y=!0){if(Et.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Qt=E,K=z,e.width=Math.floor(E*et),e.height=Math.floor(z*et),Y===!0&&(e.style.width=E+"px",e.style.height=z+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Qt*et,K*et).floor()},this.setDrawingBufferSize=function(E,z,Y){Qt=E,K=z,et=Y,e.width=Math.floor(E*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(x===ai){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Mt)},this.setViewport=function(E,z,Y,W){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,z,Y,W),M.viewport($.copy(Mt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(Xt)},this.setScissor=function(E,z,Y,W){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,z,Y,W),M.scissor(at.copy(Xt).multiplyScalar(et).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(E){M.setScissorTest(Le=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Ut=E},this.getClearColor=function(E){return E.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Y=!0){let W=0;if(E){let X=!1;if(Z!==null){let gt=Z.texture.format;X=m.has(gt)}if(X){let gt=Z.texture.type,bt=g.has(gt),mt=Bt.getClearColor(),wt=Bt.getClearAlpha(),Rt=mt.r,Ht=mt.g,$t=mt.b;bt?(v[0]=Rt,v[1]=Ht,v[2]=$t,v[3]=wt,B.clearBufferuiv(B.COLOR,0,v)):(b[0]=Rt,b[1]=Ht,b[2]=$t,b[3]=wt,B.clearBufferiv(B.COLOR,0,b))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){e.removeEventListener("webglcontextlost",pe,!1),e.removeEventListener("webglcontextrestored",re,!1),e.removeEventListener("webglcontextcreationerror",Si,!1),Bt.dispose(),ft.dispose(),ht.dispose(),q.dispose(),st.dispose(),tt.dispose(),xt.dispose(),it.dispose(),ct.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",ku),Et.removeEventListener("sessionend",Du),qn.stop()};function pe(E){E.preventDefault(),wh("WebGLRenderer: Context Lost."),C=!0}function re(){wh("WebGLRenderer: Context Restored."),C=!1;let E=H.autoReset,z=Lt.enabled,Y=Lt.autoUpdate,W=Lt.needsUpdate,X=Lt.type;Pt(),H.autoReset=E,Lt.enabled=z,Lt.autoUpdate=Y,Lt.needsUpdate=W,Lt.type=X}function Si(E){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Oi(E){let z=E.target;z.removeEventListener("dispose",Oi),jp(z)}function jp(E){Qp(E),q.remove(E)}function Qp(E){let z=q.get(E).programs;z!==void 0&&(z.forEach(function(Y){ct.releaseProgram(Y)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Y,W,X,gt){z===null&&(z=ii);let bt=X.isMesh&&X.matrixWorld.determinantAffine()<0,mt=im(E,z,Y,W,X);M.setMaterial(W,bt);let wt=Y.index,Rt=1;if(W.wireframe===!0){if(wt=j.getWireframeAttribute(Y),wt===void 0)return;Rt=2}let Ht=Y.drawRange,$t=Y.attributes.position,Tt=Ht.start*Rt,ae=(Ht.start+Ht.count)*Rt;gt!==null&&(Tt=Math.max(Tt,gt.start*Rt),ae=Math.min(ae,(gt.start+gt.count)*Rt)),wt!==null?(Tt=Math.max(Tt,0),ae=Math.min(ae,wt.count)):$t!=null&&(Tt=Math.max(Tt,0),ae=Math.min(ae,$t.count));let Ae=ae-Tt;if(Ae<0||Ae===1/0)return;xt.setup(X,W,mt,Y,wt);let ge,ue=ut;if(wt!==null&&(ge=lt.get(wt),ue=Q,ue.setIndex(ge)),X.isMesh)W.wireframe===!0?(M.setLineWidth(W.wireframeLinewidth*Ee()),ue.setMode(B.LINES)):ue.setMode(B.TRIANGLES);else if(X.isLine){let We=W.linewidth;We===void 0&&(We=1),M.setLineWidth(We*Ee()),X.isLineSegments?ue.setMode(B.LINES):X.isLineLoop?ue.setMode(B.LINE_LOOP):ue.setMode(B.LINE_STRIP)}else X.isPoints?ue.setMode(B.POINTS):X.isSprite&&ue.setMode(B.TRIANGLES);if(X.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ue.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,vt=X._multiDrawCounts,Je=X._multiDrawCount,te=wt?lt.get(wt).bytesPerElement:1,gi=q.get(W).currentProgram.getUniforms();for(let Bi=0;Bi<Je;Bi++)gi.setValue(B,"_gl_DrawID",Bi),ue.render(We[Bi]/te,vt[Bi])}else if(X.isInstancedMesh)ue.renderInstances(Tt,Ae,X.count);else if(Y.isInstancedBufferGeometry){let We=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,vt=Math.min(Y.instanceCount,We);ue.renderInstances(Tt,Ae,vt)}else ue.render(Tt,Ae)};function Lu(E,z,Y,W){N!==null&&E.isNodeMaterial&&N.setObject(W,E),ie===!0&&It.setState(E,Y,!1),E.transparent===!0&&E.side===Me&&E.forceSinglePass===!1?(E.side=De,E.needsUpdate=!0,Ca(E,z,W),E.side=Yi,E.needsUpdate=!0,Ca(E,z,W),E.side=Me):Ca(E,z,W)}this.compile=function(E,z,Y=null){Y===null&&(Y=E),N!==null&&N.renderStart(E,z,Y),S=ht.get(Y),S.init(z),_.push(S),Y.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(S.pushLight(X),X.castShadow&&S.pushShadow(X))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),fe=this.localClippingEnabled,ie=It.init(this.clippingPlanes,fe),ie===!0&&It.setGlobalState(this.clippingPlanes,z),N!==null&&Lt.render(S.state.shadowsArray,Y,z);let W=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let gt=X.material;if(gt)if(Array.isArray(gt))for(let bt=0;bt<gt.length;bt++){let mt=gt[bt];Lu(mt,Y,z,X),W.add(mt)}else Lu(gt,Y,z,X),W.add(gt)}),S=_.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(E,z,Y=null){let W=this.compile(E,z,Y);return new Promise(X=>{function gt(){if(W.forEach(function(bt){let wt=q.get(bt).currentProgram;(wt===void 0||wt.isReady())&&W.delete(bt)}),W.size===0){X(E);return}setTimeout(gt,10)}le.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let _c=null;function tm(E){_c&&_c(E)}function ku(){qn.stop()}function Du(){qn.start()}let qn=new Ff;qn.setAnimationLoop(tm),typeof self<"u"&&qn.setContext(self),this.setAnimationLoop=function(E){_c=E,Et.setAnimationLoop(E),E===null?qn.stop():qn.start()},Et.addEventListener("sessionstart",ku),Et.addEventListener("sessionend",Du),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(E,z);let Y=Et.enabled===!0&&Et.isPresenting===!0,W=w!==null&&(Z===null||Y)&&w.begin(R,Z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(z),z=Et.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,Z),S=ht.get(E,_.length),S.init(z),S.state.textureUnits=J.getTextureUnits(),_.push(S),Jt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Zt.setFromProjectionMatrix(Jt,Ri,z.reversedDepth),fe=this.localClippingEnabled,ie=It.init(this.clippingPlanes,fe),T=ft.get(E,A.length),T.init(),A.push(T),Et.enabled===!0&&Et.isPresenting===!0){let bt=R.xr.getDepthSensingMesh();bt!==null&&yc(bt,z,-1/0,R.sortObjects)}yc(E,z,0,R.sortObjects),T.finish(),N!==null&&N.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(St,Ut),be=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,be&&Bt.addToRenderList(T,E),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ie===!0&&It.beginShadows();let X=S.state.shadowsArray;if(Lt.render(X,E,z),ie===!0&&It.endShadows(),(W&&w.hasRenderPass())===!1){let bt=T.opaque,mt=T.transmissive;if(S.setupLights(),z.isArrayCamera){let wt=z.cameras;if(mt.length>0)for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt];Uu(bt,mt,E,$t)}be&&Bt.render(E);for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt];Nu(T,E,$t,$t.viewport)}}else mt.length>0&&Uu(bt,mt,E,z),be&&Bt.render(E),Nu(T,E,z)}Z!==null&&V===0&&(J.updateMultisampleRenderTarget(Z),J.updateRenderTargetMipmap(Z)),W&&w.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),xt.resetDefaultState(),F=-1,G=null,_.pop(),_.length>0?(S=_[_.length-1],J.setTextureUnits(S.state.textureUnits),ie===!0&&It.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?T=A[A.length-1]:T=null,N!==null&&N.renderEnd()};function yc(E,z,Y,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLightProbeGrid)S.pushLightProbeGrid(E);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||E.intersectsFrustum(Zt)){W&&Fe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Jt);let bt=tt.update(E),mt=E.material;mt.visible&&T.push(E,bt,mt,Y,Fe.z,null,z)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||E.intersectsFrustum(Zt))){let bt=tt.update(E),mt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Fe.copy(E.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Fe.copy(bt.boundingSphere.center)),Fe.applyMatrix4(E.matrixWorld).applyMatrix4(Jt)),Array.isArray(mt)){let wt=bt.groups;for(let Rt=0,Ht=wt.length;Rt<Ht;Rt++){let $t=wt[Rt],Tt=mt[$t.materialIndex];Tt&&Tt.visible&&T.push(E,bt,Tt,Y,Fe.z,$t,z)}}else mt.visible&&T.push(E,bt,mt,Y,Fe.z,null,z)}}let gt=E.children;for(let bt=0,mt=gt.length;bt<mt;bt++)yc(gt[bt],z,Y,W)}function Nu(E,z,Y,W){let{opaque:X,transmissive:gt,transparent:bt}=E;S.setupLightsView(Y),ie===!0&&It.setGlobalState(R.clippingPlanes,Y),W&&M.viewport($.copy(W)),X.length>0&&Ra(X,z,Y),gt.length>0&&Ra(gt,z,Y),bt.length>0&&Ra(bt,z,Y),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function Uu(E,z,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Tt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new ri(1,1,{generateMipmaps:!0,type:Tt?ki:ai,minFilter:Fn,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let gt=S.state.transmissionRenderTarget[W.id],bt=W.viewport||$;gt.setSize(bt.z*R.transmissionResolutionScale,bt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),wt=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Gt),Wt=R.getClearAlpha(),Wt<1&&R.setClearColor(16777215,.5),R.clear(),be&&Bt.render(Y);let Ht=R.toneMapping;R.toneMapping=Pi;let $t=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),ie===!0&&It.setGlobalState(R.clippingPlanes,W),Ra(E,Y,W),J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt),le.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ae=0,Ae=z.length;ae<Ae;ae++){let ge=z[ae],{object:ue,geometry:We,material:vt,group:Je}=ge;if(vt.side===Me&&ue.layers.test(W.layers)){let te=vt.side;vt.side=De,vt.needsUpdate=!0,Fu(ue,Y,W,We,vt,Je),vt.side=te,vt.needsUpdate=!0,Tt=!0}}Tt===!0&&(J.updateMultisampleRenderTarget(gt),J.updateRenderTargetMipmap(gt))}R.setRenderTarget(mt,wt,Rt),R.setClearColor(Gt,Wt),$t!==void 0&&(W.viewport=$t),R.toneMapping=Ht}function Ra(E,z,Y){let W=z.isScene===!0?z.overrideMaterial:null;for(let X=0,gt=E.length;X<gt;X++){let bt=E[X],{object:mt,geometry:wt,group:Rt}=bt,Ht=bt.material;Ht.allowOverride===!0&&W!==null&&(Ht=W),mt.layers.test(Y.layers)&&Fu(mt,z,Y,wt,Ht,Rt)}}function Fu(E,z,Y,W,X,gt){N!==null&&X.isNodeMaterial&&N.setObject(E,X),E.onBeforeRender(R,z,Y,W,X,gt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(R,z,Y,W,E,gt),X.transparent===!0&&X.side===Me&&X.forceSinglePass===!1?(X.side=De,X.needsUpdate=!0,R.renderBufferDirect(Y,z,W,X,E,gt),X.side=Yi,X.needsUpdate=!0,R.renderBufferDirect(Y,z,W,X,E,gt),X.side=Me):R.renderBufferDirect(Y,z,W,X,E,gt),E.onAfterRender(R,z,Y,W,X,gt)}function Ca(E,z,Y){z.isScene!==!0&&(z=ii);let W=q.get(E),X=S.state.lights,gt=S.state.shadowsArray,bt=X.state.version,mt=ct.getParameters(E,X.state,gt,z,Y,S.state.lightProbeGridArray),wt=ct.getProgramCacheKey(mt),Rt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Ht=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=st.get(E.envMap||W.environment,Ht),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",Oi),Rt=new Map,W.programs=Rt);let $t=Rt.get(wt);if($t!==void 0){if(W.currentProgram===$t&&W.lightsStateVersion===bt)return Ou(E,mt),$t}else mt.uniforms=ct.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,Y,mt),E.onBeforeCompile(mt,R),$t=ct.acquireProgram(mt,wt),Rt.set(wt,$t),W.uniforms=mt.uniforms;let Tt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=It.uniform),Ou(E,mt),W.needsLights=sm(E),W.lightsStateVersion=bt,W.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.lightProbe.value=X.state.probe,Tt.sunLights.value=X.state.sun,Tt.sunLightShadows.value=X.state.sunShadow,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.sunShadowMatrix.value=X.state.sunShadowMatrix,Tt.sunShadowCascade.value=X.state.sunShadowCascade,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),W.lightProbeGrid=S.state.lightProbeGridArray.length>0,W.currentProgram=$t,W.uniformsList=null,$t}function zu(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=sr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ou(E,z){let Y=q.get(E);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function em(E,z){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let Y=0,W=E.length;Y<W;Y++){let X=E[Y];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function im(E,z,Y,W,X){z.isScene!==!0&&(z=ii),J.resetTextureUnits();let gt=z.fog,bt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,mt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Kt.workingColorSpace,wt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Rt=st.get(W.envMap||bt,wt),Ht=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$t=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Tt=!!Y.morphAttributes.position,ae=!!Y.morphAttributes.normal,Ae=!!Y.morphAttributes.color,ge=Pi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ge=R.toneMapping);let ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,We=ue!==void 0?ue.length:0,vt=q.get(W),Je=S.state.lights;if(ie===!0&&(fe===!0||E!==G)){let me=E===G&&W.id===F;It.setState(W,E,me)}let te=!1;W.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Je.state.version||vt.outputColorSpace!==mt||X.isBatchedMesh&&vt.batching===!1||!X.isBatchedMesh&&vt.batching===!0||X.isBatchedMesh&&vt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&vt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&vt.instancing===!1||!X.isInstancedMesh&&vt.instancing===!0||X.isSkinnedMesh&&vt.skinning===!1||!X.isSkinnedMesh&&vt.skinning===!0||X.isInstancedMesh&&vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&vt.instancingMorph===!1&&X.morphTexture!==null||vt.envMap!==Rt||W.fog===!0&&vt.fog!==gt||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==It.numPlanes||vt.numIntersection!==It.numIntersection)||vt.vertexAlphas!==Ht||vt.vertexTangents!==$t||vt.morphTargets!==Tt||vt.morphNormals!==ae||vt.morphColors!==Ae||vt.toneMapping!==ge||vt.morphTargetsCount!==We||!!vt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(te=!0):(te=!0,vt.__version=W.version);let gi=vt.currentProgram;te===!0&&(gi=Ca(W,z,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,gi,vt));let Bi=!1,_n=!1,vs=!1,he=gi.getUniforms(),Te=vt.uniforms;if(M.useProgram(gi.program)&&(Bi=!0,_n=!0,vs=!0),W.id!==F&&(F=W.id,_n=!0),vt.needsLights){let me=em(S.state.lightProbeGridArray,X);vt.lightProbeGrid!==me&&(vt.lightProbeGrid=me,_n=!0)}if(Bi||G!==E){M.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),he.setValue(B,"projectionMatrix",E.projectionMatrix),he.setValue(B,"viewMatrix",E.matrixWorldInverse);let vn=he.map.cameraPosition;vn!==void 0&&vn.setValue(B,ye.setFromMatrixPosition(E.matrixWorld)),I.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&he.setValue(B,"isOrthographic",E.isOrthographicCamera===!0),G!==E&&(G=E,_n=!0,vs=!0)}if(vt.needsLights&&(Je.state.sunShadowMap.length>0&&he.setValue(B,"sunShadowMap",Je.state.sunShadowMap,J),Je.state.directionalShadowMap.length>0&&he.setValue(B,"directionalShadowMap",Je.state.directionalShadowMap,J),Je.state.spotShadowMap.length>0&&he.setValue(B,"spotShadowMap",Je.state.spotShadowMap,J),Je.state.pointShadowMap.length>0&&he.setValue(B,"pointShadowMap",Je.state.pointShadowMap,J)),X.isSkinnedMesh){he.setOptional(B,X,"bindMatrix"),he.setOptional(B,X,"bindMatrixInverse");let me=X.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),he.setValue(B,"boneTexture",me.boneTexture,J))}X.isBatchedMesh&&(he.setOptional(B,X,"batchingTexture"),he.setValue(B,"batchingTexture",X._matricesTexture,J),he.setOptional(B,X,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",X._indirectTexture,J),he.setOptional(B,X,"batchingColorTexture"),X._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",X._colorsTexture,J));let yn=Y.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&O.update(X,Y,gi),(_n||vt.receiveShadow!==X.receiveShadow)&&(vt.receiveShadow=X.receiveShadow,he.setValue(B,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(Te.envMapIntensity.value=z.environmentIntensity),Te.dfgLUT!==void 0&&(Te.dfgLUT.value=gv()),_n){if(he.setValue(B,"toneMappingExposure",R.toneMappingExposure),vt.needsLights&&nm(Te,vs),gt&&W.fog===!0&&Ct.refreshFogUniforms(Te,gt),Ct.refreshMaterialUniforms(Te,W,et,K,S.state.transmissionRenderTarget[E.id]),vt.needsLights&&vt.lightProbeGrid){let me=vt.lightProbeGrid;Te.probesSH.value=me.texture,Te.probesMin.value.copy(me.boundingBox.min),Te.probesMax.value.copy(me.boundingBox.max),Te.probesResolution.value.copy(me.resolution)}sr.upload(B,zu(vt),Te,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sr.upload(B,zu(vt),Te,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&he.setValue(B,"center",X.center),he.setValue(B,"modelViewMatrix",X.modelViewMatrix),he.setValue(B,"normalMatrix",X.normalMatrix),he.setValue(B,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let me=W.uniformsGroups;for(let vn=0,Ms=me.length;vn<Ms;vn++){let Hu=me[vn];it.update(Hu,gi),it.bind(Hu,gi)}}return gi}function nm(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function sm(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(E,z,Y){let W=q.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(E.texture).__webglTexture=z,q.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let Y=q.get(E);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Y=0){Z=E,U=z,V=Y;let W=null,X=!1,gt=!1;if(E){let mt=q.get(E);if(mt.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),$.copy(E.viewport),at.copy(E.scissor),ot=E.scissorTest,M.viewport($),M.scissor(at),M.setScissorTest(ot),F=-1;return}else if(mt.__webglFramebuffer===void 0)J.setupRenderTarget(E);else if(mt.__hasExternalTextures)J.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ht=E.depthTexture;if(mt.__boundDepthTexture!==Ht){if(Ht!==null&&q.has(Ht)&&(E.width!==Ht.image.width||E.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(E)}}let wt=E.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(gt=!0);let Rt=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Rt[z])?W=Rt[z][Y]:W=Rt[z],X=!0):E.samples>0&&J.useMultisampledRTT(E)===!1?W=q.get(E).__webglMultisampledFramebuffer:Array.isArray(Rt)?W=Rt[Y]:W=Rt,$.copy(E.viewport),at.copy(E.scissor),ot=E.scissorTest}else $.copy(Mt).multiplyScalar(et).floor(),at.copy(Xt).multiplyScalar(et).floor(),ot=Le;if(Y!==0&&(W=k),M.bindFramebuffer(B.FRAMEBUFFER,W)&&M.drawBuffers(E,W),M.viewport($),M.scissor(at),M.setScissorTest(ot),X){let mt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,mt.__webglTexture,Y)}else if(gt){let mt=z;for(let wt=0;wt<E.textures.length;wt++){let Rt=q.get(E.textures[wt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+wt,Rt.__webglTexture,Y,mt)}}else if(E!==null&&Y!==0){let mt=q.get(E.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,Y)}F=-1};function Bu(E){let z=q.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=I.textureFormatReadable(E.format),z.__typeReadable=I.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Y,W,X,gt,bt,mt=0){if(!(E&&E.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt]),wt){M.bindFramebuffer(B.FRAMEBUFFER,wt);try{let Rt=E.textures[mt],Ht=Rt.format,$t=Rt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Tt=Bu(Rt);if(Tt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-X&&B.readPixels(z,Y,W,X,dt.convert(Ht),dt.convert($t),gt)}finally{let Rt=Z!==null?q.get(Z).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,z,Y,W,X,gt,bt,mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&bt!==void 0&&(wt=wt[bt]),wt)if(z>=0&&z<=E.width-W&&Y>=0&&Y<=E.height-X){M.bindFramebuffer(B.FRAMEBUFFER,wt);let Rt=E.textures[mt],Ht=Rt.format,$t=Rt.type;E.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Tt=Bu(Rt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ae),B.bufferData(B.PIXEL_PACK_BUFFER,gt.byteLength,B.STREAM_READ),B.readPixels(z,Y,W,X,dt.convert(Ht),dt.convert($t),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ae=Z!==null?q.get(Z).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,Ae);let ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await af(B,ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ae),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,gt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(ae),B.deleteSync(ge),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Y=0){let W=Math.pow(2,-Y),X=Math.floor(E.image.width*W),gt=Math.floor(E.image.height*W),bt=z!==null?z.x:0,mt=z!==null?z.y:0;J.setTexture2D(E,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,bt,mt,X,gt),M.unbindTexture()},this.copyTextureToTexture=function(E,z,Y=null,W=null,X=0,gt=0){let bt,mt,wt,Rt,Ht,$t,Tt,ae,Ae,ge=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Y!==null)bt=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,Ht=Y.min.y,$t=Y.isBox3?Y.min.z:0;else{let Te=Math.pow(2,-X);bt=Math.floor(ge.width*Te),mt=Math.floor(ge.height*Te),E.isDataArrayTexture?wt=ge.depth:E.isData3DTexture?wt=Math.floor(ge.depth*Te):wt=1,Rt=0,Ht=0,$t=0}W!==null?(Tt=W.x,ae=W.y,Ae=W.z):(Tt=0,ae=0,Ae=0);let ue=dt.convert(z.format),We=dt.convert(z.type),vt;z.isData3DTexture?(J.setTexture3D(z,0),vt=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(J.setTexture2DArray(z,0),vt=B.TEXTURE_2D_ARRAY):(J.setTexture2D(z,0),vt=B.TEXTURE_2D),M.activeTexture(B.TEXTURE0),M.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),M.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),M.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Je=M.getParameter(B.UNPACK_ROW_LENGTH),te=M.getParameter(B.UNPACK_IMAGE_HEIGHT),gi=M.getParameter(B.UNPACK_SKIP_PIXELS),Bi=M.getParameter(B.UNPACK_SKIP_ROWS),_n=M.getParameter(B.UNPACK_SKIP_IMAGES);M.pixelStorei(B.UNPACK_ROW_LENGTH,ge.width),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge.height),M.pixelStorei(B.UNPACK_SKIP_PIXELS,Rt),M.pixelStorei(B.UNPACK_SKIP_ROWS,Ht),M.pixelStorei(B.UNPACK_SKIP_IMAGES,$t);let vs=E.isDataArrayTexture||E.isData3DTexture,he=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Te=q.get(E),yn=q.get(z),me=q.get(Te.__renderTarget),vn=q.get(yn.__renderTarget);M.bindFramebuffer(B.READ_FRAMEBUFFER,me.__webglFramebuffer),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,vn.__webglFramebuffer);for(let Ms=0;Ms<wt;Ms++)vs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(E).__webglTexture,X,$t+Ms),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(z).__webglTexture,gt,Ae+Ms)),B.blitFramebuffer(Rt,Ht,bt,mt,Tt,ae,bt,mt,B.DEPTH_BUFFER_BIT,B.NEAREST);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||q.has(E)){let Te=q.get(E),yn=q.get(z);M.bindFramebuffer(B.READ_FRAMEBUFFER,P),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let me=0;me<wt;me++)vs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Te.__webglTexture,X,$t+me):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Te.__webglTexture,X),he?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yn.__webglTexture,gt,Ae+me):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yn.__webglTexture,gt),X!==0?B.blitFramebuffer(Rt,Ht,bt,mt,Tt,ae,bt,mt,B.COLOR_BUFFER_BIT,B.NEAREST):he?B.copyTexSubImage3D(vt,gt,Tt,ae,Ae+me,Rt,Ht,bt,mt):B.copyTexSubImage2D(vt,gt,Tt,ae,Rt,Ht,bt,mt);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else he?E.isDataTexture||E.isData3DTexture?B.texSubImage3D(vt,gt,Tt,ae,Ae,bt,mt,wt,ue,We,ge.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(vt,gt,Tt,ae,Ae,bt,mt,wt,ue,ge.data):B.texSubImage3D(vt,gt,Tt,ae,Ae,bt,mt,wt,ue,We,ge):E.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,gt,Tt,ae,bt,mt,ue,We,ge.data):E.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,gt,Tt,ae,ge.width,ge.height,ue,ge.data):B.texSubImage2D(B.TEXTURE_2D,gt,Tt,ae,bt,mt,ue,We,ge);M.pixelStorei(B.UNPACK_ROW_LENGTH,Je),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,te),M.pixelStorei(B.UNPACK_SKIP_PIXELS,gi),M.pixelStorei(B.UNPACK_SKIP_ROWS,Bi),M.pixelStorei(B.UNPACK_SKIP_IMAGES,_n),gt===0&&z.generateMipmaps&&B.generateMipmap(vt),M.unbindTexture()},this.initRenderTarget=function(E){q.get(E).__webglFramebuffer===void 0&&J.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?J.setTextureCube(E,0):E.isData3DTexture?J.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?J.setTexture2DArray(E,0):J.setTexture2D(E,0),M.unbindTexture()},this.resetState=function(){U=0,V=0,Z=null,M.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var xv=2760984,Hn;function Wf(){if(Hn)return Hn;let s=new Uint8Array([105,105,105,255,175,175,175,255,235,235,235,255,255,255,255,255]);return Hn=new un(s,4,1,Ze),Hn.minFilter=Hn.magFilter=Ce,Hn.generateMipmaps=!1,Hn.needsUpdate=!0,Hn}function At(s,t={}){return new Ks({color:s,gradientMap:Wf(),...t})}var Kh=new Map;function _v(s=.03,t=xv){let e=s+":"+t;if(Kh.has(e))return Kh.get(e);let i=new we({color:t,side:De});return i.onBeforeCompile=n=>{n.uniforms.uThick={value:s},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute vec3 oNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += oNormal * uThick;`)},i.customProgramCacheKey=()=>"outline"+e,Kh.set(e,i),i}function yv(s){let t=s.attributes.position,e=s.attributes.normal,i=new Map,n=a=>`${Math.round(t.getX(a)*1e3)},${Math.round(t.getY(a)*1e3)},${Math.round(t.getZ(a)*1e3)}`;for(let a=0;a<t.count;a++){let o=n(a),l=i.get(o);l||i.set(o,l=[0,0,0]),l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(n(a)),l=Math.hypot(o[0],o[1],o[2])||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}return s.setAttribute("oNormal",new de(r,3)),s}function tu(s){return s&&s.isMeshToonMaterial&&!s.map&&!s.vertexColors&&!s.transparent&&(!s.emissive||s.emissive.getHex()===0)&&!s.userData.live}var jh=new Map;function Vn(s=Yi){return jh.has(s)||jh.set(s,new Ks({color:16777215,vertexColors:!0,gradientMap:Wf(),side:s})),jh.get(s)}function ua(s){let t=s.map(([a,o])=>[a,Qh(o)]),e=da(t.map(a=>a[1])),i=e.attributes.position.count,n=new Float32Array(i*3),r=0;for(let[a,o]of t){let l=o.attributes.position.count;for(let c=0;c<l;c++)n[(r+c)*3]=a.color.r,n[(r+c)*3+1]=a.color.g,n[(r+c)*3+2]=a.color.b;r+=l,o.dispose()}return e.setAttribute("color",new de(n,3)),e}function da(s){let t=new ne,e=Object.keys(s[0].attributes).filter(i=>s.every(n=>n.attributes[i]));for(let i of e){let n=s[0].attributes[i].itemSize,r=0;for(let l of s)r+=l.attributes[i].count;let a=new Float32Array(r*n),o=0;for(let l of s)a.set(l.attributes[i].array,o),o+=l.attributes[i].array.length;t.setAttribute(i,new de(a,n))}return t.computeBoundingSphere(),t}function Qh(s){let t=0,e=s.map(({geo:l,matrix:c})=>{let h=l.index?l.toNonIndexed():l.clone();return h.attributes.normal||h.computeVertexNormals(),c&&h.applyMatrix4(c),t+=h.attributes.position.count,h}),i=new Float32Array(t*3),n=new Float32Array(t*3),r=new Float32Array(t*2),a=0;for(let l of e)i.set(l.attributes.position.array,a*3),n.set(l.attributes.normal.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2),a+=l.attributes.position.count,l.dispose();let o=new ne;return o.setAttribute("position",new de(i,3)),o.setAttribute("normal",new de(n,3)),o.setAttribute("uv",new de(r,2)),o.computeBoundingSphere(),o}var us=class{constructor(){this.byMat=new Map,this.all=[]}add(t,e,i=0,n=0,r=0,a=0,o=0,l=0,c=!0){let h=new Ft().compose(new D(i,n,r),new si().setFromEuler(new _i(a,o,l,"YXZ")),new D(1,1,1));return this.addM(t,e,h,c)}addM(t,e,i,n=!0){return this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push({geo:t,matrix:i}),n&&this.all.push({geo:t,matrix:i}),this}build(t,{thickness:e=.022,shadows:i=!0}={}){let n=new Map,r=new Map;for(let[a,o]of this.byMat)if(tu(a)){let l=a.side;n.has(l)||n.set(l,[]),n.get(l).push([a,o])}else r.set(a,o);for(let[a,o]of n){let l=new Yt(ua(o),Vn(a));l.castShadow=i,l.receiveShadow=i,t.add(l)}for(let[a,o]of r){let l=new Yt(Qh(o),a);l.castShadow=i,l.receiveShadow=i,t.add(l)}if(this.all.length&&e>0){let a=yv(Qh(this.all)),o=new Yt(a,_v(e));o.renderOrder=-1,t.add(o)}return t}};var Nl=null;function Fl(){return Nl||(Nl={skin:At(15843738),cheek:At(16752266),hair:At(8014370),hat:At(16763904),hatBand:At(16740193),suit:At(16747069),suitDot:At(16774084),black:At(2760984),white:At(16513780),offwhite:At(15659250),orange:At(16747039),red:At(15289148),gullWing:At(12174284),gullBack:At(10990268),gullTip:At(3422268),beak:At(16761370),beakSpot:At(14832954),rockGrey:At(10725291),rockDark:At(8752017),rockTan:At(13218703),castle:At(14266995),castleDark:At(11831888),flag:At(15289148,{side:Me}),stick:At(15391668),wood:At(13209426),woodDark:At(9067056),rope:At(15258530),pole:At(16184302),umbA:At(16740193,{side:Me}),umbB:At(16774102,{side:Me}),umbC:At(6273264,{side:Me}),umbD:At(16761370,{side:Me}),bark:At(10119740),barkDark:At(8213040),leaf:At(7520332,{side:Me}),leafDark:At(5216821,{side:Me}),coco:At(7031338),fence:At(16183264),fenceDark:At(14208180),chair:At(15289148),chairWhite:At(16513780),shell:At(16767176),shellDark:At(15246990),star:At(16751178),weed:At(6199882),bucket:At(6273264),spade:At(16761370)},Nl)}var jt=(s,t=1,e=1,i=1,n=14,r=10)=>new Xr(s,n,r).scale(t,e,i),se=(s,t,e)=>new Cn(s,t,e),_e=(s,t,e,i=12)=>new ts(s,t,e,i),Ul=(s,t,e=12)=>new In(s,t,e),ds=(s,t=1,e=1,i=1,n=22,r=16)=>{let a=s*Math.max(t,e,i);return jt(s,t,e,i,Math.max(n,Math.round(a*120+8)),Math.max(r,Math.round(a*90+6)))},vv=(s,t)=>ce(s,t);function Mv(s,t=.018){let e=new zt;return e.userData.part={fn:s,thick:t},e}function ce(s,t=.018){let e=new us;return s(e,Fl()),e.build(new zt,{thickness:t})}var eu=null,iu=new Map;function fs(s=.4,t=.28){if(!eu){let i=document.createElement("canvas");i.width=i.height=64;let n=i.getContext("2d"),r=n.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(60,40,20,1)"),r.addColorStop(.55,"rgba(60,40,20,0.6)"),r.addColorStop(1,"rgba(60,40,20,0)"),n.fillStyle=r,n.fillRect(0,0,64,64),eu=new An(i)}iu.has(s)||iu.set(s,new Qe(s*2,s*2).rotateX(-Math.PI/2));let e=new Yt(iu.get(s),new we({map:eu,transparent:!0,opacity:t,depthWrite:!1}));return e.renderOrder=1,e}function Yf(){let s=new zt,t=new zt;s.add(t),t.add(ce((c,h)=>{c.add(ds(1,.2,.22,.17,30,22),h.suit,0,.42,0),c.add(new qi(.092,.014,6,24).rotateX(Math.PI/2).scale(1,1,.86),h.suitDot,0,.615,0,0,0,0,!1),c.add(jt(.035),h.suitDot,-.07,.48,.15,0,0,0,!1),c.add(jt(.03),h.suitDot,.08,.38,.155,0,0,0,!1),c.add(jt(.028),h.suitDot,.02,.56,.12,0,0,0,!1)}));let e=new zt;e.position.set(0,.74,0),t.add(e),e.add(ce((c,h)=>{c.add(ds(.2,1,.95,1),h.skin,0,0,0),c.add(jt(.05,1.1,.8,.8),h.skin,0,-.02,.19,0,0,0,!1);for(let d of[-1,1])c.add(jt(.032,.9,1.2,.7),h.black,d*.075,.03,.175,0,0,0,!1),c.add(jt(.01),h.white,d*.075+.01,.045,.2,0,0,0,!1),c.add(jt(.04,1,.6,.4),h.cheek,d*.12,-.04,.15,0,0,0,!1),c.add(jt(.045,.6,1,.8),h.skin,d*.2,0,0,0,0,0,!1);c.add(new qi(.045,.012,6,12,Math.PI).rotateZ(Math.PI),h.black,0,-.07,.17,0,0,0,!1),c.add(ds(.18,1.08,.6,1.05),h.hair,0,.05,-.05,0,0,0,!1);for(let d=0;d<7;d++){let u=Math.PI*(.35+d*.217);c.add(jt(.038,1,1,1,10,8),h.hair,Math.cos(u)*.175,.02-d%2*.025,-Math.sin(u)*.17,0,0,0,!1)}}));let i=ce((c,h)=>{c.add(_e(.34,.34,.03,20),h.hat,0,0,0),c.add(ds(.2,1,.75,1,16,8),h.hat,0,.06,0),c.add(_e(.205,.205,.05,20),h.hatBand,0,.04,0,0,0,0,!1)});i.position.set(0,.12,-.01),i.rotation.x=-.12,e.add(i);let n=[],r=[],a=[],o=[];for(let c of[-1,1]){let h=new zt;h.position.set(c*.165,.565,0),t.add(h),h.add(ce((p,x)=>{p.add(jt(.058,1,1,1,16,12),x.skin,0,0,0),p.add(_e(.048,.044,.12,14),x.skin,0,-.06,0)},.014));let d=new zt;d.position.set(0,-.12,0),h.add(d),d.add(ce((p,x)=>{p.add(jt(.046,1,1,1,14,10),x.skin,0,0,0),p.add(_e(.044,.04,.1,14),x.skin,0,-.05,0),p.add(jt(1,.056,.062,.046,18,12),x.skin,0,-.125,.004),p.add(jt(.022,1,1.2,1,10,8),x.skin,-c*.03,-.11,.032,0,0,0,!1)},.014)),h.rotation.z=c*.35,n.push(h),a.push(d);let u=new zt;u.position.set(c*.085,.28,0),t.add(u),u.add(ce((p,x)=>{p.add(jt(.068,1,.9,1,16,12),x.suit,0,.005,0),p.add(new qi(.058,.012,6,18).rotateX(Math.PI/2),x.suitDot,0,-.035,0,0,0,0,!1),p.add(_e(.058,.053,.11,14),x.skin,0,-.06,0)},.014));let f=new zt;f.position.set(0,-.115,0),u.add(f),f.add(ce((p,x)=>{p.add(jt(.054,1,1,1,14,10),x.skin,0,0,0),p.add(_e(.052,.046,.1,14),x.skin,0,-.05,0),p.add(jt(1,.062,.042,.088,18,12),x.skin,0,-.112,.03),p.add(jt(1,.07,.022,.1,18,10),x.hatBand,0,-.142,.032),p.add(new qi(.05,.01,5,14,Math.PI).rotateX(-.35),x.hatBand,0,-.125,.045,0,0,0,!1)},.014)),r.push(u),o.push(f)}let l=fs(.32,.3);return l.position.y=.012,s.add(l),{root:s,body:t,head:e,hat:i,arms:n,legs:r,elbows:a,knees:o,shadow:l}}function zl(s=!1){let t=s?Mv:vv,e=new zt,i=new zt;e.add(i),i.add(t((h,d)=>{h.add(ds(1,.17,.16,.36),d.white,0,0,0),h.add(ds(1,.15,.08,.3),d.gullBack,0,.07,-.04),h.add(se(.2,.03,.18),d.gullWing,0,.02,-.38,-.12,0,0),h.add(se(.14,.032,.08),d.gullTip,0,.02,-.46,-.12,0,0,!1)}));let n=new zt;n.position.set(0,.13,.28),i.add(n),n.add(t((h,d)=>{h.add(ds(.12,1,.95,1.05),d.white,0,0,0);for(let u of[-1,1])h.add(jt(.026),d.black,u*.075,.035,.06,0,0,0,!1),h.add(jt(.008),d.white,u*.08,.045,.08,0,0,0,!1),h.add(se(.05,.012,.012),d.black,u*.07,.07,.06,0,0,u*-.35,!1)}));let r=t((h,d)=>{h.add(Ul(.035,.17,8).rotateX(Math.PI/2).scale(1,.7,1),d.beak,0,0,.08)},.012),a=t((h,d)=>{h.add(Ul(.03,.14,8).rotateX(Math.PI/2).scale(1,.5,1),d.beak,0,0,.07),h.add(jt(.016),d.beakSpot,0,-.008,.11,0,0,0,!1)},.012);r.position.set(0,.005,.09),a.position.set(0,-.022,.09),n.add(r,a);let o=[];for(let h of[-1,1]){let d=new zt;d.position.set(h*.13,.05,.04),i.add(d),d.add(t((f,p)=>{f.add(se(.36,.03,.24),p.gullWing,h*.18,0,0)}));let u=new zt;u.position.set(h*.36,0,0),d.add(u),u.add(t((f,p)=>{f.add(se(.3,.026,.19),p.gullWing,h*.15,0,-.02),f.add(se(.13,.028,.15),p.gullTip,h*.32,0,-.04)})),o.push({inner:d,outer:u,s:h})}let l=t((h,d)=>{for(let u of[-1,1])h.add(_e(.016,.016,.2,5),d.orange,u*.06,-.2,0,0,0,0,!1),h.add(se(.08,.014,.09),d.orange,u*.06,-.3,.03,0,0,0,!1)});i.add(l);let c=fs(.42,.22);return{root:e,body:i,head:n,beakTop:r,beakBot:a,wings:o,legs:l,shadow:c}}var su=[()=>new Pn(.22,2),()=>new Yr(.13,.05,96,12,2,3),()=>new Wr(.24,0).scale(1,1.35,1),()=>new is(.22,0),()=>new qi(.15,.07,14,32),()=>new Nr(.1,.18,6,12).rotateZ(.6),()=>{let s=new Pn(.22,2),t=s.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),n=t.getY(e),r=t.getZ(e),a=1+.22*Math.sin(i*19+n*7)*Math.cos(r*15-n*5);t.setXYZ(e,i*a,n*a,r*a)}return s.computeVertexNormals(),s},()=>new qr(.26,0)],ru=su.length,nu=new Map;function Zf(s=0){let t=s%su.length;if(!nu.has(t)){let a=new us;a.add(su[t](),At(16767322,{emissive:6965776}),0,0,0);let o=a.build(new zt,{thickness:.02,shadows:!1});nu.set(t,o.children.map(l=>[l.geometry,l.material.isMeshToonMaterial?null:l.material,l.renderOrder]))}let e=At(16767322,{emissive:6965776}),i=new zt,n=new zt;i.add(n);for(let[a,o,l]of nu.get(t)){let c=new Yt(a,o||e);c.renderOrder=l,n.add(c)}let r=fs(.3,.3);return{root:i,spin:n,mat:e,shadow:r,dispose(){e.dispose(),r.material.dispose()}}}function $f(s=.5,t=1){let e=t*9301+49297,i=()=>(e=(e*9301+49297)%233280)/233280;return ce((n,r)=>{let a=new is(s,0).scale(1,.62,.9+i()*.2);n.add(a,i()<.5?r.rockGrey:r.rockTan,0,s*.32,0,0,i()*6,0),n.add(new is(s*.45,0).scale(1,.7,1),r.rockDark,s*.62,s*.18,s*.25,0,i()*6,0)},.022)}function Jf(s=1){return ce((t,e)=>{t.add(_e(.42,.5,.38,14),e.castle,0,.19,0),t.add(_e(.3,.34,.26,12),e.castle,0,.5,0);for(let i=0;i<6;i++){let n=i/6*Math.PI*2;t.add(se(.08,.08,.08),e.castle,Math.cos(n)*.27,.67,Math.sin(n)*.27,0,-n,0)}t.add(_e(.01,.01,.42,4),e.stick,0,.82,0,0,0,0,!1),t.add(new Qe(.17,.11).translate(.085,0,0),e.flag,.01,.97,0,0,0,0,!1),t.add(se(.12,.16,.05),e.castleDark,0,.1,.47,0,0,0,!1)},.02*s)}function Ol(s=0){let t=new zt;t.add(ce((x,m)=>{x.add(_e(.035,.035,2.5,8),m.pole,0,1.25,0),x.add(jt(.05),m.pole,0,2.52,0)},.016));let e=new zt;e.position.y=2.35,t.add(e);let i=Fl(),n=[[i.umbA,i.umbB],[i.umbC,i.umbB],[i.umbD,i.umbA],[i.umbC,i.umbD]][s%4],r=8,a=1.35,o=Math.PI/r,l=[],c=[];for(let x=0;x<r;x++){let m=new ne,g=[0,0,0,Math.sin(-o)*a,0,Math.cos(-o)*a,Math.sin(o)*a,0,Math.cos(o)*a];m.setAttribute("position",new Ot(g,3)),m.computeVertexNormals(),l.push(ua([[n[x%2],[{geo:m,matrix:null}]]])),c.push(new ts(.018,.018,2*Math.sin(o)*a,5).rotateZ(Math.PI/2).translate(0,0,Math.cos(o)*a).toNonIndexed())}let h=qf(l,Vn(Me));h.castShadow=!0,h.receiveShadow=!0;let d=qf(c,bv());e.add(h,d);let u=[],f=new Ft,p=new Ft;for(let x=0;x<r;x++)u.push(new Ft);return{root:t,canopy:e,set(x){let m=ee.lerp(1.45,.38,x);f.makeRotationX(m);for(let g=0;g<r;g++)u[g].multiplyMatrices(p.makeRotationY(g/r*Math.PI*2),f);h.pose(u),d.pose(u),e.position.y=ee.lerp(2,2.35,x)}}}var Xf=null,bv=()=>Xf||(Xf=new we({color:2760984}));function qf(s,t){let e=da(s),i=s.map(r=>({p:r.attributes.position.array.slice(),n:r.attributes.normal.array.slice()}));for(let r of s)r.dispose();let n=new Yt(e,t);return n.pose=r=>{let a=e.attributes.position.array,o=e.attributes.normal.array,l=0;for(let c=0;c<i.length;c++){let h=r[c].elements,d=i[c].p,u=i[c].n;for(let f=0;f<d.length;f+=3){let p=d[f],x=d[f+1],m=d[f+2];a[l+f]=h[0]*p+h[4]*x+h[8]*m+h[12],a[l+f+1]=h[1]*p+h[5]*x+h[9]*m+h[13],a[l+f+2]=h[2]*p+h[6]*x+h[10]*m+h[14];let g=u[f],v=u[f+1],b=u[f+2];o[l+f]=h[0]*g+h[4]*v+h[8]*b,o[l+f+1]=h[1]*g+h[5]*v+h[9]*b,o[l+f+2]=h[2]*g+h[6]*v+h[10]*b}l+=d.length}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()},n}function Kf(s=0){let t=new zt,e=.18+s%3*.06;return t.add(ce((i,n)=>{for(let o=0;o<9;o++){let l=o/9;i.add(_e(.13-l*.04,.15-l*.04,.36,9),o%2?n.bark:n.barkDark,Math.sin(l*1.2)*e*2.4,.18+o*.33,0,0,0,-l*e)}let r=Math.sin(1.2)*e*2.4,a=3.1;for(let o=0;o<3;o++)i.add(jt(.09),n.coco,r+Math.cos(o*2.1)*.1,a-.08,Math.sin(o*2.1)*.1);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+s,c=new Qe(.42,1.4,1,4),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)+.7;h.setX(d,h.getX(d)*(1-u/1.6)),h.setZ(d,-u*u*.28)}c.rotateX(-Math.PI/2+.25).translate(0,0,.7),i.add(c,o%2?n.leaf:n.leafDark,r,a,0,0,l,0,!1)}},.02)),t}function jf(s=2.6,t=1){let e=new zt;e.add(ce((n,r)=>{for(let a of[-1,1])n.add(_e(.06,.07,.9,8),r.woodDark,a*(t/2+.08),.3,0),n.add(_e(.06,.07,.6,8),r.woodDark,a*(t/2+.08),.15,s);n.add(_e(.025,.025,t+.2,6).rotateZ(Math.PI/2),r.rope,0,.7,0)}));let i=new zt;return e.add(i),i.add(ce((n,r)=>{for(let o=0;o<7;o++)n.add(se(t,.07,s/7-.04),o%2?r.wood:r.woodDark,0,.12,(o+.5)*s/7,0,0,(o%3-1)*.015);for(let o of[-1,1])n.add(se(.07,.09,s),r.woodDark,o*(t/2-.05),.07,s/2)})),{root:e,deck:i,set(n){i.rotation.x=ee.lerp(-1.25,0,n)}}}function Qf(s){return ce((t,e)=>{let i=Math.max(2,Math.round(s/.32));for(let n=0;n<=i;n++){let r=-s/2+n/i*s;t.add(se(.1,.62,.06),e.fence,r,.31,0),t.add(Ul(.072,.1,4).rotateY(Math.PI/4),e.fence,r,.66,0,0,0,0,!1)}t.add(se(s,.07,.05),e.fenceDark,0,.22,-.05),t.add(se(s,.07,.05),e.fenceDark,0,.48,-.05)},.016)}function tp(s){let t=new zt;t.add(ce((i,n)=>{for(let r of[-1,1])i.add(se(.14,.8,.14),n.fenceDark,r*s/2,.4,0),i.add(jt(.09),n.red,r*s/2,.86,0)}));let e=new zt;return e.position.x=-s/2+.08,t.add(e),e.add(ce((i,n)=>{let r=s-.16,a=4;for(let o=0;o<=a;o++)i.add(se(.09,.58,.05),n.fence,o/a*r,.33,0);i.add(se(r,.07,.05),n.fenceDark,r/2,.2,-.04),i.add(se(r,.07,.05),n.fenceDark,r/2,.5,-.04),i.add(se(Math.hypot(r,.3),.06,.04),n.fenceDark,r/2,.35,-.06,0,0,Math.atan2(.3,r)),i.add(_e(.04,.04,.1,8).rotateX(Math.PI/2),n.red,r-.06,.4,.06,0,0,0,!1)})),{root:t,leaf:e,set(i){e.rotation.y=-i*1.7}}}function ep(){return ce((s,t)=>{for(let e of[-1,1])for(let i of[-1,1])s.add(se(.1,2,.1),t.chairWhite,e*.45,1,i*.45,i*.08,0,-e*.08);s.add(se(1,.1,.9),t.chair,0,1.95,0),s.add(se(1,.7,.1),t.chair,0,2.35,-.42);for(let e=0;e<4;e++)s.add(se(.8,.06,.08),t.chairWhite,0,.35+e*.4,.5);s.add(_e(.025,.025,1.2,6),t.chairWhite,.45,2.9,-.4),s.add(new Qe(.4,.26).translate(.2,0,0),t.flag,.47,3.35,-.4,0,0,0,!1)},.02)}function ip(s,t=0){return ce((e,i)=>{if(s==="shell"){e.add(jt(1,.12,.05,.1),i.shell,0,.02,0,0,t,0);for(let n=-2;n<=2;n++)e.add(se(.012,.055,.16),i.shellDark,n*.04,.03,0,0,t+n*.25,0,!1)}else if(s==="star"){for(let n=0;n<5;n++){let r=n/5*Math.PI*2+t;e.add(Ul(.05,.2,5).rotateZ(-Math.PI/2).translate(.1,0,0).scale(1,.5,1),i.star,0,.025,0,0,r,0)}e.add(jt(.06,1,.5,1),i.star,0,.025,0)}else if(s==="weed")for(let n=0;n<4;n++)e.add(se(.04,.02,.3),i.weed,0,.01,0,0,t+n*.9,0,!1);else s==="bucket"&&(e.add(_e(.15,.11,.24,14),i.bucket,0,.12,0),e.add(new qi(.15,.012,5,14,Math.PI),i.black,0,.24,0,0,t,0,!1),e.add(se(.06,.02,.45),i.spade,.25,.04,.05,0,.5,0),e.add(se(.14,.02,.16),i.spade,.35,.04,.24,0,.5,0))},.012)}function np(s,t=.8){return ce((e,i)=>{s.forEach((n,r)=>{if(e.add(se(t,.06,.2),r%2?i.wood:i.woodDark,n.x,n.y,n.z,0,n.a,(r%3-1)*.012),r%6===0||r===s.length-1)for(let a of[-1,1]){let o=Math.cos(n.a)*a*(t/2+.04),l=-Math.sin(n.a)*a*(t/2+.04);e.add(_e(.045,.05,.22,7),i.woodDark,n.x+o,n.y+.02,n.z+l)}})},.014)}var Sv=0,Bl=.26,ps={wood:1.6,sand:1,soft:.62,water:.45,mud:.36},au=-.09,ms=11,ou=-.62,ui=(s,t,e)=>{let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)};function lu(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l?((s-e)*a+(t-i)*o)/l:0;c=Math.max(0,Math.min(1,c));let h=e+a*c,d=i+o*c;return{d:Math.hypot(s-h,t-d),t:c,x:h,z:d}}var di=class s{constructor(t){this.scene=t,this.group=new zt,t.add(this.group),this.level=null,this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.sandMat=At(16777215,{vertexColors:!0}),this.water=this.makeWater(),t.add(this.water)}coast(t,e){if(this.flip){let r=t;t=e,e=r}let i=Math.pow(t**4+e**4,.25),n=Math.atan2(e,t);return 7.05+.32*Math.sin(3*n+1)+.18*Math.sin(5*n+2.3)-i}baseHeight(t,e){let i=this.coast(t,e);if(this.flip){let r=t;t=e,e=r}let n=.035*Math.sin(t*1.3+e*.4)*Math.cos(e*1.1-t*.3)+.02*Math.sin(t*3.1+1)*Math.sin(e*2.7);return-.9+1.06*ui(-1.6,.6,i)+n*ui(-.5,1,i)}heightAt(t,e){let i=this.baseHeight(t,e),n=this.level,r=i<=-.9+1e-9;if(n&&n.stream&&!r){let a=this.streamDist(t,e).d,o=n.stream.w;i=Math.min(i,-.38+(i+.38)*ui(o*.42,o*1.08,a))}if(n&&n.pools&&!r)for(let a of n.pools){let o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);i=Math.min(i,-.3+(i+.3)*ui(.55,1.15,o))}if(n&&n.soft&&(i+=.16*(1-ui(.25,1.15,this.patch(n.soft,t,e)))),n&&n.mud&&(i-=.025*(1-ui(.7,1.05,this.patch(n.mud,t,e)))),n&&n.shallows){let a=ui(.8,1.2,this.patch(n.shallows,t,e));i=au+(i-au)*a}return i}patch(t,e,i){let n=9;for(let r of t){let a=r.a||0,o=Math.cos(a),l=Math.sin(a),c=e-r.x,h=i-r.z,d=(c*o+h*l)/r.rx,u=(-c*l+h*o)/r.rz,f=Math.min(n,1.3)/.89;if(d*d+u*u>=f*f)continue;let p=Math.hypot(d,u)*(1+.07*Math.sin(3*Math.atan2(u,d)+r.x*2.1)+.04*Math.sin(5*Math.atan2(u,d)+r.z));p<n&&(n=p)}return n}onWalk(t,e,i=0){let n=this.level;if(!n||!n.walks)return!1;for(let r of n.walks)for(let a=0;a<r.pts.length-1;a++)if(lu(t,e,r.pts[a][0],r.pts[a][1],r.pts[a+1][0],r.pts[a+1][1]).d<(r.w||.8)/2+i)return!0;return!1}wading(t,e){let i=this.level;return!!(i&&i.shallows)&&this.patch(i.shallows,t,e)<1.12&&this.heightAt(t,e)>au-.07}groundKind(t,e){for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return"wood";let i=this.level;return i?this.onWalk(t,e)?"wood":i.shallows&&this.patch(i.shallows,t,e)<1&&this.heightAt(t,e)<.02?"water":i.mud&&this.patch(i.mud,t,e)<1?"mud":i.soft&&this.patch(i.soft,t,e)<.95?"soft":"sand":"sand"}speedAt(t,e){for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return 1;return this.speedBase(t,e)}groundAt(t,e){let i=this.heightAt(t,e);for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return Math.max(i,n.y+.16);return this.level&&this.level.walks&&this.onWalk(t,e,.05)?Math.max(i,.02)+.07:i}streamDist(t,e){let i=this.level.stream.pts,n={d:1e9};for(let r=0;r<i.length-1;r++){let a=lu(t,e,i[r][0],i[r][1],i[r+1][0],i[r+1][1]);a.d<n.d&&(n=a,n.i=r)}return n}onDeck(t,e,i,n){let r=e-t.x,a=i-t.z,o=r*t.dir[0]+a*t.dir[1],l=r*-t.dir[1]+a*t.dir[0];return o>-.2-n&&o<t.len+.2+n&&Math.abs(l)<t.width/2+n}inside(t,e,i=0){return this.coast(t,e)>i}walkable(t,e){return this.onBridge(t,e)?!0:this.walkableBase(t,e)&&this.passFence(t,e)}onBridge(t,e,i=!1){for(let n of this.toggles)if(n.kind==="bridge"&&(i||n.v>.98)&&this.onDeck(n,t,e,-.12))return!0;return!1}walkableBase(t,e){if(this.coast(t,e)<.25)return!1;let i=Bl*.7,n=this.level,r=(a,o,l)=>this.heightAt(a,o)<l&&!(n.shallows&&this.wading(a,o));if(!(n.walks&&this.onWalk(t,e,-.1))&&(r(t,e,.045)||r(t+i,e,.03)||r(t-i,e,.03)||r(t,e+i,.03)||r(t,e-i,.03)))return!1;for(let a of this.kidBlocks)if((t-a.x)**2+(e-a.z)**2<(a.r+Bl)**2)return!1;return!0}passFence(t,e,i=!1){let n=this.fence;if(!n)return!0;let r=lu(t,e,n.a[0],n.a[1],n.b[0],n.b[1]);return r.d>=.1+Bl?!0:Math.abs(r.t-n.gate)*n.len<n.gw/2-.12-Bl*.4&&(i||this.gate.v>.9)}speedBase(t,e){let i=this.level;if(!i)return 1;if(i.walks&&this.onWalk(t,e))return ps.wood;let n=1;return i.shallows&&(n=Math.min(n,ps.water+(1-ps.water)*ui(.85,1.12,this.patch(i.shallows,t,e)))),i.mud&&(n=Math.min(n,ps.mud+(1-ps.mud)*ui(.9,1.08,this.patch(i.mud,t,e)))),i.soft&&(n=Math.min(n,ps.soft+(1-ps.soft)*ui(.8,1.05,this.patch(i.soft,t,e)))),n}load(t){this.level=t,this.flip=!!t.mirrored;for(let e of[...this.group.children])this.group.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()});this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.fence=null,this.gate=null,this.group.add(this.makeSand()),this.updateHeightTexture();for(let e of t.things)this.addThing(e);if(t.fence&&this.addFence(t.fence),t.walks)for(let e of t.walks)this.addWalk(e);this.addTufts(),this.addGrit(),this.batchStatics()}batchStatics(){let t=new Set;for(let l of this.toggles)(l.obj.root||l.obj).traverse(c=>t.add(c));this.group.updateMatrixWorld(!0);let e=new Ft().copy(this.group.matrixWorld).invert(),i=new Map,n=[],r=new Ft,a=new Nt,o=new D;this.group.traverse(l=>{if(!l.isMesh||t.has(l)||l.isInstancedMesh)return;let c=l.material,h,d,u;if(c===Vn(c.side))u="color",d=c;else if(tu(c))u="plain",d=Vn(c.side);else if(c.side===De&&l.geometry.attributes.oNormal)u="outline",d=c;else return;h=(u==="outline"?"o":"c")+d.uuid,i.has(h)||i.set(h,{target:d,outline:u==="outline",geos:[],cast:!1,recv:!1});let f=i.get(h);r.multiplyMatrices(e,l.matrixWorld);let p=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();if(u==="plain"&&(p=ua([[c,[{geo:p,matrix:null}]]])),p.applyMatrix4(r),u==="outline"){a.getNormalMatrix(r);let x=p.attributes.oNormal;for(let m=0;m<x.count;m++)o.fromBufferAttribute(x,m).applyMatrix3(a).normalize(),x.setXYZ(m,o.x,o.y,o.z)}for(let x of Object.keys(p.attributes))["position","normal","color","oNormal"].includes(x)||p.deleteAttribute(x);f.geos.push(p),f.cast=f.cast||l.castShadow,f.recv=f.recv||l.receiveShadow||u!=="outline",n.push(l)});for(let l of n)l.parent.remove(l),l.geometry.dispose();for(let l of i.values()){let c=da(l.geos);for(let d of l.geos)d.dispose();let h=new Yt(c,l.target);h.castShadow=l.cast,h.receiveShadow=!l.outline&&l.recv,l.outline&&(h.renderOrder=-1),h.name="statics",this.group.add(h)}}static footprint(t){switch(t.t){case"rock":return t.r*.95;case"castle":return .48;case"palm":return .2;case"lifeguard":return .7;case"umbrella":return .08;case"deco":return t.k==="bucket"?.18:0;default:return 0}}bridgeAt(t){let e=this.streamDist(t.x,t.z),i=this.level.stream.pts,n=e.i,r=i[n+1][0]-i[n][0],a=i[n+1][1]-i[n][1],o=Math.hypot(r,a);r/=o,a/=o;let l=-a,c=r;l+c>0&&(l=-l,c=-c);let h=t.len||2.6,d=1,u=e.x-l*h/2,f=e.z-c*h/2,p=Math.max(this.heightAt(u,f),this.heightAt(u+l*h,f+c*h),.06)-.02;return{kind:"bridge",x:u,z:f,y:p,dir:[l,c],len:h,width:d,on:!!t.down,v:t.down?1:0,tapR:1.4,tapY:.3,tapX:e.x,tapZ:e.z}}fenceAt(t){let[e,i]=t.a,[n,r]=t.b,a=Math.hypot(n-e,r-i),o=(n-e)/a,l=(r-i)/a;this.fence={a:t.a,b:t.b,gate:t.gate,gw:t.gw,len:a};let c=e+o*t.gate*a,h=i+l*t.gate*a;return this.gate={kind:"gate",x:c,z:h,y:this.heightAt(c,h),on:!1,v:0,tapR:1.1,tapY:.4},this.toggles.push(this.gate),{len:a,dx:o,dz:l,ang:Math.atan2(-l,o)}}addThing(t){let e=this.heightAt(t.x,t.z),i=s.footprint(t);i&&this.kidBlocks.push({x:t.x,z:t.z,r:i});let n=null;switch(t.t){case"rock":n=$f(t.r,Math.round(t.x*7+t.z*3));break;case"castle":n=Jf(),n.rotation.y=Math.atan2(1,1);break;case"palm":{n=Kf(t.seed||0);let r=(t.seed||0)*1.7+.8;n.rotation.y=r;let a=.18+(t.seed||0)%3*.06,o=Math.sin(1.2)*a*2.4,l=t.x+Math.cos(r)*o,c=t.z-Math.sin(r)*o;this.gullBlocks.push({x:l,z:c,r:1.15,h:3.4,on:()=>!0});break}case"lifeguard":n=ep(),n.rotation.y=Math.PI/4,this.gullBlocks.push({x:t.x,z:t.z,r:.9,h:3.5,on:()=>!0});break;case"deco":n=ip(t.k,t.x*3+t.z);break;case"umbrella":{let r=Ol(t.c||0);n=r.root;let a={kind:"umbrella",x:t.x,z:t.z,y:e,obj:r,on:!!t.open,v:t.open?1:0,tapR:1.1,tapY:1.6};r.set(a.v),this.toggles.push(a),this.gullBlocks.push({x:t.x,z:t.z,r:1.35,h:2.7,on:()=>a.v>.5,soft:()=>a.v});break}case"bridge":{let r=this.bridgeAt(t),a=jf(r.len,r.width);r.obj=a,n=a.root,n.position.set(r.x,r.y,r.z),n.rotation.y=Math.atan2(r.dir[0],r.dir[1]),a.set(r.v),this.toggles.push(r),this.group.add(n);return}}n&&(n.position.set(t.x,e,t.z),this.group.add(n))}addFence(t){let[e,i]=t.a,{len:n,dx:r,dz:a,ang:o}=this.fenceAt(t),l=t.gate*n-t.gw/2,c=t.gate*n+t.gw/2;for(let[u,f]of[[0,l],[c,n]]){if(f-u<.2)continue;let p=(u+f)/2,x=Qf(f-u),m=e+r*p,g=i+a*p;x.position.set(m,this.heightAt(m,g),g),x.rotation.y=o,this.group.add(x)}let h=this.gate,d=h.obj=tp(t.gw);d.root.position.set(h.x,h.y,h.z),d.root.rotation.y=o,this.group.add(d.root),d.set(0)}addWalk(t){let e=[];for(let n=0;n<t.pts.length-1;n++){let[r,a]=t.pts[n],[o,l]=t.pts[n+1],c=Math.hypot(o-r,l-a),h=Math.max(1,Math.round(c/.24)),d=Math.atan2(o-r,l-a);for(let u=n?1:0;u<=h;u++){let f=r+(o-r)*u/h,p=a+(l-a)*u/h;e.push({x:f,z:p,a:d,y:Math.max(this.heightAt(f,p),.02)+.04})}}let i=np(e,t.w||.8);i.traverse(n=>{n.isMesh&&(n.castShadow=!1)}),this.group.add(i)}addTufts(){let t=At(9225829,{side:Me}),e=At(6199882,{side:Me}),i=new In(.05,.4,3).translate(0,.2,0),n=11,r=()=>(n=n*16807%2147483647)/2147483647,a=[],o=[];for(let l=0;l<60;l++){let c=r()*Math.PI*2,h=Math.cos(c)*6.3,d=Math.sin(c)*6.3;if(h+d>1)continue;let u=0;for(;this.coast(h*(1+u),d*(1+u))>.9&&u<.4;)u+=.02;let f=h*(1+u),p=d*(1+u);if(!(this.heightAt(f,p)<.1))for(let x=0;x<4;x++){let m=i.clone().rotateZ((r()-.5)*.7).rotateY(r()*6).translate(f+(r()-.5)*.25,this.heightAt(f,p)-.02,p+(r()-.5)*.25);(x%2?a:o).push(m)}}for(let[l,c]of[[a,t],[o,e]]){if(!l.length)continue;let h=wv(l),d=new Yt(h,c);d.castShadow=!0,this.group.add(d)}}addGrit(){let t=this.level;cu||(cu=[At(12169638),At(13612172),At(16769748),At(10261900)]);let e=new Pn(.03,0),i=new In(.035,.018,6),n=0;for(let r=0;r<90&&n<34;r++){let a=Math.random()*Math.PI*2,o=Math.sqrt(Math.random())*6.6,l=Math.cos(a)*o,c=Math.sin(a)*o;if(this.groundKind(l,c)!=="sand"||this.coast(l,c)<.3)continue;let h=this.heightAt(l,c);if(h<.03||h>.4||Math.hypot(l-t.kid.x,c-t.kid.z)<1.2||this.kidBlocks.some(x=>Math.hypot(l-x.x,c-x.z)<x.r+.3)||t.walks&&this.onWalk(l,c,.3))continue;let d=n%4,u=.6+Math.random()*.7,f=(d===2?i:e).clone().scale(u*(1+Math.random()*.4),u*(d===2?1:.55),u),p=new Yt(f,cu[d]);p.position.set(l,h+(d===2?.004:.008),c),p.rotation.set((Math.random()-.5)*.3,Math.random()*6.28,(Math.random()-.5)*.3),p.receiveShadow=!0,this.group.add(p),n++}}makeSand(){let e=new Qe(ms*2,ms*2,176,176).rotateX(-Math.PI/2),i=e.attributes.position,n=new Float32Array(i.count*3),r=new yt(15323030),a=new yt(13808762),o=new yt(12162654),l=new yt(13217914),c=new yt,h=new yt,d=new yt(7228462),u=new yt(9924680),f=new yt(9139552),p=new yt(16180148),x=new yt(14862220);for(let b=0;b<i.count;b++){let y=i.getX(b),T=i.getZ(b),S=this.heightAt(y,T);i.setY(b,S),S>.16?c.copy(r):S>.05?c.copy(a).lerp(r,(S-.05)/.11):S>0?c.copy(o).lerp(a,S/.05):c.copy(l).lerp(o,Math.max(0,1+S/.25));let A=this.level;if(A.soft){let R=1-ui(.7,1.05,this.patch(A.soft,y,T));R>0&&(h.copy(p).lerp(x,Math.sin(y*7+T*5+Math.sin(T*3)*1.5)>.55?1:0),c.lerp(h,R))}if(A.mud){let R=this.patch(A.mud,y,T);if(R<1.06){h.copy(u).lerp(d,ui(.95,.55,R));let C=Math.sin(y*4.1+1.3)*Math.sin(T*3.7-.4);R<.8&&C>.72&&h.copy(f),c.lerp(h,1-ui(.97,1.06,R))}}let _=Math.sin(y*12.9898+T*78.233)*43758.5453,w=1-(_-Math.floor(_))*.05;n[b*3]=c.r*w,n[b*3+1]=c.g*w,n[b*3+2]=c.b*w}e.setAttribute("color",new de(n,3)),e.computeVertexNormals();let m=e.index.array,g=[];for(let b=0;b<m.length;b+=3){let y=m[b],T=m[b+1],S=m[b+2];(i.getY(y)>ou||i.getY(T)>ou||i.getY(S)>ou)&&g.push(y,T,S)}e.setIndex(g);let v=new Yt(e,this.sandMat);return v.receiveShadow=!0,v}makeWater(){this.hData=new Uint8Array(256*256*4),this.hTex=new un(this.hData,256,256,Ze),this.hTex.magFilter=this.hTex.minFilter=ke,this.hTex.needsUpdate=!0,this.waterUniforms={uTime:{value:0},uH:{value:this.hTex},uExt:{value:ms},uTint:{value:new yt(1,1,1)},uDeep:{value:new yt(4169680)},uShallow:{value:new yt(8378086)},uFoam:{value:new yt(16645366)}};let e=new ti({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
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
        }`}),i=new Yt(new Qe(400,400).rotateX(-Math.PI/2),e);return i.position.y=Sv,i.renderOrder=2,i}updateHeightTexture(){let e=this.hData;for(let i=0;i<256;i++)for(let n=0;n<256;n++){let r=-ms+(n+.5)/256*2*ms,a=-ms+(i+.5)/256*2*ms,o=this.heightAt(r,a),l=Math.max(0,Math.min(255,Math.round((o+1.1)/1.6*255))),c=(i*256+n)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}this.hTex.needsUpdate=!0}update(t,e,i){this.waterUniforms.uTime.value=e,this.waterUniforms.uTint.value.copy(i);let n=!1;for(let r of this.toggles){let a=r.on?1:0;if(Math.abs(r.v-a)>.001){let o=r.kind==="umbrella"?r.on?3.2:2.2:r.kind==="bridge"?1.6:2.2;r.v+=Math.sign(a-r.v)*Math.min(Math.abs(a-r.v),t*o);let l=r.v;r.kind==="umbrella"&&r.on&&(l=Math.min(1.08,l*1.08-(l>.9?(l-.9)*.8:0))),r.obj.set(l),n=!0,Math.abs(r.v-a)<=.001&&(r.v=a,r.obj.set(a),r.settled=!0)}}return n}},cu=null;function wv(s){let t=0;for(let a of s)t+=(a.index?a.toNonIndexed():a).attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),n=0;for(let a of s)a.index&&(a=a.toNonIndexed()),a.computeVertexNormals(),e.set(a.attributes.position.array,n*3),i.set(a.attributes.normal.array,n*3),n+=a.attributes.position.count;let r=new ne;return r.setAttribute("position",new de(e,3)),r.setAttribute("normal",new de(i,3)),r}function sp(s){let t=Object.create(di.prototype);t.level=s,t.flip=!!s.mirrored,t.toggles=[],t.kidBlocks=[],t.gullBlocks=[],t.fence=null,t.gate=null;for(let e of s.things){let i=di.footprint(e);i&&t.kidBlocks.push({x:e.x,z:e.z,r:i}),e.t==="bridge"&&t.toggles.push(t.bridgeAt(e))}return s.fence&&t.fenceAt(s.fence),t}var nt=Math.round(75),ar=class{constructor(t){this.world=t,this.n=nt,this.open=new Uint8Array(nt*nt),this.best=new Uint8Array(nt*nt),this.cost=new Float32Array(nt*nt).fill(1),this.minC=1,this.g=new Float32Array(nt*nt),this.from=new Int32Array(nt*nt),this.seen=new Uint32Array(nt*nt),this.done=new Uint32Array(nt*nt),this.gen=0,this.heap=new hu}fresh(){return++this.gen>=4294967280&&(this.seen.fill(0),this.done.fill(0),this.gen=1),this.heap.clear(),this.gen}cx(t){return Math.floor((t- -7.5)/.2)}wx(t){return-7.5+(t+.5)*.2}rebuild(){let t=this.world;if(this.baseFor!==t.level){this.base=this.base||new Uint8Array(nt*nt),this.baseCost=this.baseCost||new Float32Array(nt*nt);for(let r=0;r<nt;r++){let a=this.wx(r);for(let o=0;o<nt;o++){let l=this.wx(o),c=r*nt+o;this.base[c]=t.walkableBase(l,a)?1:0,this.baseCost[c]=1/t.speedBase(l,a)}}this.touch=[];let i=t.fence,n=t.toggles.filter(r=>r.kind==="bridge");for(let r=0;r<nt*nt;r++){let a=this.wx(r%nt),o=this.wx(r/nt|0);(n.some(l=>t.onDeck(l,a,o,.05))||i&&!t.passFence(a,o,!0)||i&&!t.passFence(a,o))&&this.touch.push(r)}this.baseFor=t.level}this.cost.set(this.baseCost),this.open.set(this.base),this.best.set(this.base);for(let i of this.touch){let n=this.wx(i%nt),r=this.wx(i/nt|0),a=t.onBridge(n,r),o=t.onBridge(n,r,!0);this.open[i]=a||this.base[i]&&t.passFence(n,r)?1:0,this.best[i]=o||this.base[i]&&t.passFence(n,r,!0)?1:0;for(let l of t.toggles)if(l.kind==="bridge"&&l.v>.98&&t.onDeck(l,n,r,0)){this.cost[i]=1;break}}let e=1;for(let i=0;i<this.cost.length;i++)this.cost[i]<e&&(e=this.cost[i]);this.minC=e}adopt(t){!t||t.baseFor!==this.world.level||(this.base=new Uint8Array(t.base),this.baseCost=new Float32Array(t.baseCost),this.touch=t.touch,this.baseFor=t.baseFor)}fill(t){let e=this.world;for(let i=0;i<nt;i++)for(let n=0;n<nt;n++)t[i*nt+n]=e.walkable(this.wx(n),this.wx(i))?1:0}free(t,e,i=this.open){let n=this.cx(t),r=this.cx(e);return n<0||r<0||n>=nt||r>=nt?!1:i[r*nt+n]===1}nearestFree(t,e,i=this.open,n=18){let r=this.cx(t),a=this.cx(e),o=null,l=1e9;for(let c=0;c<=n;c++){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){if(Math.max(Math.abs(d),Math.abs(h))!==c)continue;let u=r+d,f=a+h;if(u<0||f<0||u>=nt||f>=nt||i[f*nt+u]!==1)continue;let p=d*d+h*h;p<l&&(l=p,o=[this.wx(u),this.wx(f)])}if(o)return o}return null}clear(t,e,i,n,r=this.open){let a=this.cx(t),o=this.cx(e),l=this.cx(i),c=this.cx(n),h=(y,T)=>y>=0&&T>=0&&y<nt&&T<nt&&r[T*nt+y]===1;if(!h(a,o))return!1;let d=i-t,u=n-e,f=d>0?1:-1,p=u>0?1:-1,x=d?Math.abs(.2/d):1/0,m=u?Math.abs(.2/u):1/0,g=d?(d>0?-7.5+(a+1)*.2-t:t-(-7.5+a*.2))/Math.abs(d):1/0,v=u?(u>0?-7.5+(o+1)*.2-e:e-(-7.5+o*.2))/Math.abs(u):1/0,b=Math.abs(l-a)+Math.abs(c-o)+2;for(;(a!==l||o!==c)&&b-- >0;){if(Math.abs(g-v)<1e-9){if(!h(a+f,o)||!h(a,o+p))return!1;a+=f,o+=p,g+=x,v+=m}else g<v?(a+=f,g+=x):(o+=p,v+=m);if(!h(a,o))return!1}return!0}path(t,e,i,n,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[i,n];if(!this.free(i,n,r)&&(o=this.nearestFree(i,n,r),!o))return null;if(this.clear(a[0],a[1],o[0],o[1],r))return[o];let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*nt+l,f=d*nt+h,p=this.g,x=this.from,m=this.seen,g=this.done,v=this.fresh(),b=this.heap,y=C=>{let N=C%nt,k=C/nt|0,P=Math.abs(N-h),L=Math.abs(k-d);return Math.max(P,L)+.4142*Math.min(P,L)};p[u]=0,x[u]=-1,m[u]=v,b.push(u,y(u));let T=!1;for(;b.size;){let C=b.pop();if(g[C]===v)continue;if(C===f){T=!0;break}g[C]=v;let N=C%nt,k=C/nt|0;for(let P=-1;P<=1;P++)for(let L=-1;L<=1;L++){if(!L&&!P)continue;let U=N+L,V=k+P;if(U<0||V<0||U>=nt||V>=nt)continue;let Z=V*nt+U;if(r[Z]!==1||g[Z]===v||L&&P&&(r[k*nt+U]!==1||r[V*nt+N]!==1))continue;let F=p[C]+(L&&P?1.4142:1);(m[Z]!==v||F<p[Z])&&(m[Z]=v,p[Z]=F,x[Z]=C,b.push(Z,F+y(Z)))}}if(!T)return null;let S=[];for(let C=f;C!==-1&&C!==u;C=x[C])S.push([this.wx(C%nt),this.wx(C/nt|0)]);S.reverse(),S[S.length-1]=o;let A=[],_=a[0],w=a[1],R=0;for(;R<S.length;){let C=R;for(let N=S.length-1;N>R;N--)if(this.clear(_,w,S[N][0],S[N][1],r)){C=N;break}A.push(S[C]),_=S[C][0],w=S[C][1],R=C+1}return A}costAt(t,e){let i=Math.min(nt-1,Math.max(0,this.cx(t))),n=Math.min(nt-1,Math.max(0,this.cx(e)));return this.cost[n*nt+i]}segTime(t,e,i,n){let r=Math.hypot(i-t,n-e);if(r<1e-6)return 0;let a=Math.max(1,Math.ceil(r/(.2*.5))),o=0;for(let l=0;l<a;l++){let c=(l+.5)/a;o+=this.costAt(t+(i-t)*c,e+(n-e)*c)}return o*r/a}pathTime(t,e,i){if(!i)return 1/0;let n=0,r=t,a=e;for(let o of i)n+=this.segTime(r,a,o[0],o[1]),r=o[0],a=o[1];return n}fastPath(t,e,i,n,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[i,n];if(!this.free(i,n,r)&&(o=this.nearestFree(i,n,r),!o))return null;let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*nt+l,f=d*nt+h,p=this.cost,x=this.minC,m=this.g,g=this.from,v=this.seen,b=this.done,y=this.fresh(),T=this.heap,S=k=>{let P=k%nt,L=k/nt|0,U=Math.abs(P-h),V=Math.abs(L-d);return(Math.max(U,V)+.4142*Math.min(U,V))*x};m[u]=0,g[u]=-1,v[u]=y,T.push(u,S(u));let A=!1;for(;T.size;){let k=T.pop();if(b[k]===y)continue;if(k===f){A=!0;break}b[k]=y;let P=k%nt,L=k/nt|0;for(let U=-1;U<=1;U++)for(let V=-1;V<=1;V++){if(!V&&!U)continue;let Z=P+V,F=L+U;if(Z<0||F<0||Z>=nt||F>=nt)continue;let G=F*nt+Z;if(r[G]!==1||b[G]===y||V&&U&&(r[L*nt+Z]!==1||r[F*nt+P]!==1))continue;let $=m[k]+(V&&U?1.4142:1)*(p[k]+p[G])*.5;(v[G]!==y||$<m[G])&&(v[G]=y,m[G]=$,g[G]=k,T.push(G,$+S(G)))}}if(!A)return null;let _=[a],w=[];for(let k=f;k!==-1&&k!==u;k=g[k])w.push([this.wx(k%nt),this.wx(k/nt|0)]);w.reverse(),w.length?w[w.length-1]=o:w.push(o),_.push(...w);let R=[0];for(let k=1;k<_.length;k++)R.push(R[k-1]+this.segTime(_[k-1][0],_[k-1][1],_[k][0],_[k][1]));let C=[],N=0;for(;N<_.length-1;){let k=_.length-1;for(;k>N+1&&!(this.clear(_[N][0],_[N][1],_[k][0],_[k][1],r)&&this.segTime(_[N][0],_[N][1],_[k][0],_[k][1])<=R[k]-R[N]+.02);k--);C.push(_[k]),N=k}return C}flood(t,e,i=this.open,n=!1){let r=[t,e];if(!this.free(t,e,i)&&(r=this.nearestFree(t,e,i,6),!r))return null;let a=this.cx(r[1])*nt+this.cx(r[0]),o=this.cost,l=new Float32Array(nt*nt).fill(1e9),c=new Int32Array(nt*nt).fill(-1),h=new Uint8Array(nt*nt),d=this.heap;for(d.clear(),l[a]=0,d.push(a,0);d.size;){let u=d.pop();if(h[u])continue;h[u]=1;let f=u%nt,p=u/nt|0;for(let x=-1;x<=1;x++)for(let m=-1;m<=1;m++){if(!m&&!x)continue;let g=f+m,v=p+x;if(g<0||v<0||g>=nt||v>=nt)continue;let b=v*nt+g;if(i[b]!==1||h[b]||m&&x&&(i[p*nt+g]!==1||i[v*nt+f]!==1))continue;let y=m&&x?1.4142:1;n&&(y*=(o[u]+o[b])*.5);let T=l[u]+y;T<l[b]&&(l[b]=T,c[b]=u,d.push(b,T))}}return{start:r,S:a,g:l,from:c,arr:i,weighted:n}}routeFrom(t,e,i){if(!t)return null;let n=t.arr,r=[e,i];if(!this.free(e,i,n)&&(r=this.nearestFree(e,i,n),!r))return null;let a=this.cx(r[1])*nt+this.cx(r[0]);if(t.g[a]>=1e9)return null;if(!t.weighted&&this.clear(t.start[0],t.start[1],r[0],r[1],n))return[r];let o=[];for(let l=a;l!==-1&&l!==t.S;l=t.from[l])o.push([this.wx(l%nt),this.wx(l/nt|0)]);return o.reverse(),o.length?o[o.length-1]=r:o.push(r),t.weighted?this.pullFast([t.start,...o],n):this.pull(t.start,o,n)}routeTo(t,e,i){if(!t)return null;let n=t.arr,r=[e,i];if(!this.free(e,i,n)&&(r=this.nearestFree(e,i,n,6),!r))return null;let a=this.cx(r[1])*nt+this.cx(r[0]);if(t.g[a]>=1e9)return null;let o=t.start;if(!t.weighted&&this.clear(r[0],r[1],o[0],o[1],n))return[o];let l=[];for(let c=t.from[a];c!==-1&&c!==t.S;c=t.from[c])l.push([this.wx(c%nt),this.wx(c/nt|0)]);return l.push(o),t.weighted?this.pullFast([r,...l],n):this.pull(r,l,n)}pull(t,e,i){let n=[],r=t[0],a=t[1],o=0;for(;o<e.length;){let l=o;for(let c=e.length-1;c>o;c--)if(this.clear(r,a,e[c][0],e[c][1],i)){l=c;break}n.push(e[l]),r=e[l][0],a=e[l][1],o=l+1}return n}pullFast(t,e){let i=[0];for(let a=1;a<t.length;a++)i.push(i[a-1]+this.segTime(t[a-1][0],t[a-1][1],t[a][0],t[a][1]));let n=[],r=0;for(;r<t.length-1;){let a=t.length-1;for(;a>r+1&&!(this.clear(t[r][0],t[r][1],t[a][0],t[a][1],e)&&this.segTime(t[r][0],t[r][1],t[a][0],t[a][1])<=i[a]-i[r]+.02);a--);n.push(t[a]),r=a}return n}length(t,e,i){if(!i)return 1/0;let n=0,r=t,a=e;for(let o of i)n+=Math.hypot(o[0]-r,o[1]-a),r=o[0],a=o[1];return n}},hu=class{constructor(){this.k=[],this.p=[]}clear(){this.k.length=0,this.p.length=0}get size(){return this.k.length}push(t,e){let i=this.k,n=this.p,r=i.length;for(i.push(t),n.push(e);r>0;){let a=r-1>>1;if(n[a]<=e)break;i[r]=i[a],n[r]=n[a],r=a}i[r]=t,n[r]=e}pop(){let t=this.k,e=this.p,i=t[0],n=t.pop(),r=e.pop();if(t.length){let a=0;for(;;){let o=2*a+1,l=o+1,c=a,h=r;if(o<t.length&&e[o]<h&&(c=o,h=e[o]),l<t.length&&e[l]<h&&(c=l,h=e[l]),c===a)break;t[a]=t[c],e[a]=e[c],a=c}t[a]=n,e[a]=r}return i}};var vi=2.4,Tv=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Hl=class{constructor(t,e,i,n){this.world=e,this.grid=i,this.audio=n,this.m=Yf(),this.root=this.m.root,this.root.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(this.root),this.pos=new D,this.heading=Math.PI*1.25,this.speed=0,this.path=[],this.goal=null,this.phase=0,this.lastStep=0,this.mood=null,this.moodT=0,this.holding=null,this.slipT=0,this.avoid=[],this.ground="sand"}get busy(){return this.slipT>0||this.mood==="wipe"}slip(){if(this.slipT>0)return;this.slipT=.85;let t=Math.max(this.speed,1.2)*1.25;this.slideX=Math.sin(this.heading)*t,this.slideZ=Math.cos(this.heading)*t,this.mood=null}place(t,e){let i=this.grid.nearestFree(t,e)||[t,e];this.pos.set(i[0],this.world.groundAt(i[0],i[1]),i[1]),this.path=[],this.goal=null,this.speed=0,this.heading=Math.atan2(-1,-1),this.mood=null,this.sync()}walkTo(t,e){let i=this.grid.path(this.pos.x,this.pos.z,t,e);return!i||!i.length?!1:(this.path=i,this.goal=i[i.length-1],!0)}stop(){this.path=[],this.goal=null}get moving(){return this.path.length>0}remaining(){return this.path.length?this.grid.length(this.pos.x,this.pos.z,this.path):0}replan(){if(this.goal){let t=this.goal;this.walkTo(t[0],t[1])||this.stop()}}setMood(t,e=1.6){this.mood=t,this.moodT=e}update(t,e){if(this.slipT>0)return this.slipping(t,e);let i=0,n=0,r=0;if(this.path.length&&!this.mood){let p=this.path[0],x=p[0]-this.pos.x,m=p[1]-this.pos.z,g=Math.hypot(x,m);for(let v of this.avoid){let b=v.x-this.pos.x,y=v.z-this.pos.z,T=Math.hypot(b,y);if(T>.85||T<.001||(b*x+y*m)/Math.max(g,.001)<-.15)continue;let A=Math.sign(b*m-y*x)||1,_=(.85-T)/.85*1.6;n+=m/Math.max(g,.001)*A*_-b/T*_*.6,r+=-x/Math.max(g,.001)*A*_-y/T*_*.6}if(g<(n||r?.22:.06))this.path.shift(),this.path.length||(this.goal=null);else{i=vi*this.world.speedAt(this.pos.x,this.pos.z)*Math.min(1,.35+g*1.2+(this.path.length>1?1:0));let b=Math.atan2(x,m)-this.heading;for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;this.heading+=b*Math.min(1,t*12),i*=1-Math.min(.7,Math.abs(b)/Math.PI)}}if(this.speed+=(i-this.speed)*Math.min(1,t*10),this.speed>.01&&this.path.length){let p=this.path[0],x=p[0]-this.pos.x,m=p[1]-this.pos.z,g=Math.hypot(x,m);if(n||r){x=x/g+n,m=m/g+r;let S=Math.hypot(x,m)||1;x/=S,m/=S,g=Math.max(g,.3)}else x/=g,m/=g;let v=Math.min(g,this.speed*t),b=this.pos.x+x*v,y=this.pos.z+m*v;(n||r)&&(this.heading+=Tv(Math.atan2(x,m)-this.heading)*Math.min(1,t*8));let T=this.grid;T.free(b,y)||!T.free(this.pos.x,this.pos.z)?(this.pos.x=b,this.pos.z=y,this.blocked=0):T.free(b,this.pos.z)?this.pos.x=b:T.free(this.pos.x,y)?this.pos.z=y:++this.blocked>3?(this.blocked=0,this.stop()):this.replan()}else this.path.length||(this.speed*=.8);let a=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(a-this.pos.y)*Math.min(1,t*14);let o=Math.min(1,this.speed/vi),l=this.ground==="mud"||this.ground==="water";this.phase+=t*(4+7*o)*(o>.05?1:0);let c=Math.sin(this.phase*1.5)*.65*(l&&o>.05?Math.min(1,o*2.2):o),h=this.m,d=!1;h.legs[0].rotation.x=c,h.legs[1].rotation.x=-c;let u=l&&o>.05?.75:.45;h.knees[0].rotation.x=(Math.max(0,c)*1.1+.08)*u*2*Math.min(1,o*2),h.knees[1].rotation.x=(Math.max(0,-c)*1.1+.08)*u*2*Math.min(1,o*2),h.elbows[0].rotation.x=h.elbows[1].rotation.x=-.15-.45*o,h.arms[0].rotation.x=-c*.8,h.arms[1].rotation.x=c*.8,h.arms[0].rotation.z=-.35,h.arms[1].rotation.z=.35,h.body.position.y=Math.abs(Math.cos(this.phase*1.5))*.05*o,h.body.rotation.z=Math.sin(this.phase*1.5)*.05*o,h.head.rotation.y=0,h.head.rotation.x=0;let f=Math.floor(this.phase*1.5/Math.PI);if(o>.25&&f!==this.lastStep&&(this.lastStep=f,this.ground=this.world.groundKind(this.pos.x,this.pos.z),this.audio.step(this.ground)),o<.05&&!this.mood&&(h.body.position.y=Math.sin(e*2.2)*.008,h.head.rotation.y=Math.sin(e*.7)*.25),this.mood){this.moodT-=t;let p=e*9;if(this.mood==="cheer"){let x=Math.abs(Math.sin(p*.7));h.body.position.y=x*.16,d=!0,h.arms[0].rotation.z=-2.7,h.arms[1].rotation.z=2.7,h.arms[0].rotation.x=h.arms[1].rotation.x=0,h.elbows[0].rotation.x=h.elbows[1].rotation.x=-.1,h.legs[0].rotation.x=h.legs[1].rotation.x=-.35*x,h.knees[0].rotation.x=h.knees[1].rotation.x=.75*x,this.holding&&this.holding.position.set(this.pos.x,this.pos.y+1.25+h.body.position.y,this.pos.z)}else if(this.mood==="wave")h.arms[1].rotation.z=2.4+Math.sin(p)*.45,h.elbows[1].rotation.x=-.3+Math.sin(p)*.25,h.head.rotation.x=-.25;else if(this.mood==="shrug"){let x=Math.sin(Math.min(1,(1.6-this.moodT)*2)*Math.PI);h.arms[0].rotation.z=-.35-x*.9,h.arms[1].rotation.z=.35+x*.9,h.body.position.y=-x*.03,h.head.rotation.z=x*.15}else if(this.mood==="wipe")h.arms[0].rotation.x=h.arms[1].rotation.x=-1.5+Math.sin(p*1.3)*.2,h.elbows[0].rotation.x=h.elbows[1].rotation.x=-1.2+Math.sin(p*1.3)*.2,h.arms[0].rotation.z=-.5,h.arms[1].rotation.z=.5,h.head.rotation.y=Math.sin(p*.9)*.35,h.legs[0].rotation.x=h.legs[1].rotation.x=0,h.knees[0].rotation.x=h.knees[1].rotation.x=0;else if(this.mood==="throw"){let x=1-Math.max(0,this.moodT)/.45;h.arms[1].rotation.x=-2.8+x*3.2,h.arms[1].rotation.z=.3,h.elbows[1].rotation.x=-.9*(1-x)}else if(this.mood==="dance"){let x=Math.abs(Math.sin(p*.6));h.body.rotation.z=Math.sin(p*.6)*.22,h.body.position.y=x*.12,d=!0,h.knees[0].rotation.x=h.knees[1].rotation.x=.5*x,h.legs[0].rotation.x=h.legs[1].rotation.x=-.25*x,h.arms[0].rotation.z=-1.6-Math.sin(p*.6)*.8,h.arms[1].rotation.z=1.6-Math.sin(p*.6)*.8,this.heading+=t*3}this.moodT<=0&&(this.mood=null,h.head.rotation.z=0,h.body.rotation.z=0)}return this.plant(d),this.sync(),!0}slipping(t,e){this.slipT-=t;let i=Math.max(0,this.slipT/.85),n=this.pos.x+this.slideX*i*t,r=this.pos.z+this.slideZ*i*t;this.grid.free(n,r)&&(this.pos.x=n,this.pos.z=r),this.heading+=t*13*i+t*2,this.speed=0;let o=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,t*14);let l=this.m;return l.arms[0].rotation.z=-1.5,l.arms[1].rotation.z=1.5,l.arms[0].rotation.x=l.arms[1].rotation.x=0,l.legs[0].rotation.x=.4,l.legs[1].rotation.x=-.4,l.body.rotation.z=Math.sin(e*20)*.18*i,l.body.position.y=0,l.knees[0].rotation.x=.3,l.knees[1].rotation.x=.1,l.elbows[0].rotation.x=l.elbows[1].rotation.x=-.2,this.slipT<=0&&(this.slipT=0,l.body.rotation.z=0,this.replan()),this.plant(!1),this.sync(),!0}plant(t){let e=this.m,i=t?.28:.28-e.body.position.y;e.legs[0].position.y=e.legs[1].position.y=i}sync(){this.root.position.copy(this.pos),this.root.rotation.y=this.heading}};var Vl=(s=0)=>(t,e)=>t+e<s,fi=[{name:"First Beach",kid:{x:4.2,z:4.2},gulls:[{x:-9.5,z:-5},{x:-8.2,z:-8.2},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-1.4,z:-2.2,open:!1,c:0},{t:"rock",x:.2,z:1.6,r:.55},{t:"rock",x:-2.6,z:-.6,r:.45},{t:"rock",x:2.2,z:-3.1,r:.5},{t:"deco",k:"bucket",x:3.2,z:1.2},{t:"deco",k:"star",x:-1.2,z:3.6},{t:"deco",k:"shell",x:-4.2,z:1.8},{t:"deco",k:"shell",x:1.4,z:-1},{t:"deco",k:"weed",x:-3.6,z:-4}],spawn:{near:3.5,far:8}},{name:"Castles",kid:{x:4.4,z:4},gulls:[{x:-9.6,z:-5.6},{x:-8.5,z:-9},{x:-5.4,z:-9.8}],things:[{t:"castle",x:-5,z:3.6},{t:"castle",x:-4,z:2.7},{t:"castle",x:-3,z:1.8},{t:"castle",x:-.6,z:-.4},{t:"castle",x:.4,z:-1.3},{t:"castle",x:1.4,z:-2.2},{t:"castle",x:3.8,z:-4.4},{t:"castle",x:4.8,z:-5.3},{t:"palm",x:-2.2,z:-2.8},{t:"palm",x:2.6,z:2.4,seed:2},{t:"rock",x:-4.6,z:-1.4,r:.5},{t:"rock",x:.8,z:-5,r:.45},{t:"deco",k:"star",x:1.8,z:4.4},{t:"deco",k:"shell",x:-3.4,z:-4.6},{t:"deco",k:"bucket",x:-1,z:2}],mud:[{x:-1.75,z:.75,rx:1.5,rz:1,a:.83},{x:2,z:.5,rx:1.4,rz:.95,a:.4},{x:-3.6,z:-2.6,rx:1.2,rz:.85,a:-.5}],mudAlt:[{from:0,to:{x:2.6,z:-3.3}}],spawn:{near:4,far:9,prefer:Vl(-.5),preferChance:.75}},{name:"The Stream",kid:{x:4,z:4.4},gulls:[{x:-9.5,z:-6.5},{x:-7.6,z:-9.2},{x:-4.6,z:-9.8}],stream:{pts:[[-9,8.5],[-4.5,4.6],[-1.6,1.4],[1.4,-1],[4.4,-4.6],[9,-8.5]],w:.95},things:[{t:"bridge",x:.1,z:.25,len:2.7},{t:"rock",x:2.6,z:1.6,r:.5},{t:"rock",x:-3.6,z:-2.4,r:.55},{t:"rock",x:-.8,z:-4.6,r:.45},{t:"palm",x:4.6,z:.6,seed:1},{t:"deco",k:"weed",x:-2,z:3},{t:"deco",k:"star",x:-4.6,z:-.6},{t:"deco",k:"shell",x:2,z:-4.4}],shallows:[{x:2.95,z:-2.8,rx:1.45,rz:.62,a:.69}],shallowsAlt:[{from:0,to:{x:-3.05,z:3}}],mud:[{x:-2.6,z:-1.2,rx:1.4,rz:.95,a:.7},{x:1.6,z:2.4,rx:1,rz:.75,a:-.8}],spawn:{near:4,far:9.5,prefer:Vl(-1.6),preferChance:.8}},{name:"Umbrellas",kid:{x:4.4,z:4.4},gulls:[{x:-9.5,z:-5},{x:-7.6,z:-7.6},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-2,z:.4,open:!1,c:0},{t:"umbrella",x:.6,z:-2.4,open:!1,c:1},{t:"umbrella",x:-3.4,z:-3.6,open:!1,c:2},{t:"rock",x:1.6,z:1.8,r:.5},{t:"castle",x:-.6,z:3.2},{t:"castle",x:3,z:-.8},{t:"deco",k:"bucket",x:-.7,z:-2.9},{t:"deco",k:"star",x:2.6,z:-3.6},{t:"deco",k:"shell",x:-4.4,z:1.2}],walks:[{pts:[[3.7,2.3],[.6,-.2],[-3.2,-1.6]],w:.8}],soft:[{x:-2.8,z:2.2,rx:1.6,rz:1,a:-.6},{x:1.8,z:-3.9,rx:1.5,rz:.95,a:-.7}],spawn:{near:4,far:9}},{name:"Garden Gate",kid:{x:4.6,z:4.6},gulls:[{x:-9.5,z:-4.5},{x:-7.4,z:-7.4},{x:-4.5,z:-9.5}],stream:{pts:[[-9,12.2],[-3.4,6.4],[.6,2.6],[3.8,-.4],[6.4,-3],[12,-8.5]],w:.85},fence:{a:[-7.2,3.4],b:[3.4,-7.2],gate:.5,gw:1.5},things:[{t:"bridge",x:1.95,z:1.3,len:2.5},{t:"lifeguard",x:-4.2,z:-4.4},{t:"palm",x:-.4,z:4.6,seed:2},{t:"rock",x:.4,z:-.6,r:.45},{t:"rock",x:-1.6,z:-3.8,r:.5},{t:"deco",k:"shell",x:4.8,z:1.4},{t:"deco",k:"star",x:-2.6,z:-1.6},{t:"deco",k:"weed",x:1.6,z:-4.4}],walks:[{pts:[[.7,.2],[-1.4,-1.4]],w:.8}],mud:[{x:-1.9,z:1,rx:1.3,rz:.95,a:.8},{x:1,z:-1.9,rx:1.3,rz:.95,a:.8}],soft:[{x:-1.2,z:-5.6,rx:1.7,rz:1,a:.3},{x:-5.6,z:-1.4,rx:1,rz:1.6,a:.2}],spawn:{near:4,far:10,prefer:Vl(-4.4),preferChance:.7}},{name:"Windy Day",kid:{x:4.2,z:4.4},gulls:[{x:-9.5,z:-7.5},{x:-7.5,z:-9.5},{x:-10,z:-2.5}],wind:{x:.9,z:-.9,strength:1.5,gust:.8},stream:{pts:[[-9,8.2],[-4.2,4],[-1.2,1.4],[1.6,-1.6],[4.6,-4.2],[9,-8.6]],w:.9},pools:[{x:-3.8,z:-1.8,rx:.9,rz:.7}],things:[{t:"bridge",x:.35,z:-.05,len:2.7},{t:"umbrella",x:-1.8,z:-2.6,open:!1,c:3},{t:"umbrella",x:-4.2,z:.6,open:!1,c:0},{t:"umbrella",x:.8,z:-4.6,open:!1,c:1},{t:"palm",x:3.6,z:.6},{t:"rock",x:1.6,z:3.2,r:.5},{t:"castle",x:-2.6,z:-5},{t:"deco",k:"star",x:3,z:-2},{t:"deco",k:"shell",x:-5,z:-3.8},{t:"deco",k:"bucket",x:2.6,z:2}],shallows:[{x:-2.7,z:2.7,rx:1.4,rz:.6,a:.86}],mud:[{x:-.3,z:-2.7,rx:1.3,rz:.9,a:.5},{x:2.6,z:-4.4,rx:1.2,rz:.8,a:-.6},{x:-5,z:.9,rx:1,rz:.75,a:.9}],soft:[{x:-4.8,z:-3.4,rx:1.3,rz:.9,a:.5}],spawn:{near:4,far:10,prefer:Vl(-1.8),preferChance:.75}}],Ev=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:3,speed:1.03,poop:4,aim:0,block:0,shoo:!1,dive:.25},{gulls:4,speed:1.06,poop:4,aim:0,block:0,shoo:!0,dive:.3},{gulls:4,speed:1.09,poop:5,aim:.45,block:0,shoo:!0,dive:.35},{gulls:5,speed:1.12,poop:5,aim:.5,block:.5,shoo:!0,dive:.4},{gulls:5,speed:1.15,poop:6,aim:.6,block:.6,shoo:!0,dive:.45}],Av=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:4,speed:1.07,poop:5,aim:0,block:0,shoo:!1,dive:.35},{gulls:4,speed:1.14,poop:6,aim:.3,block:0,shoo:!0,dive:.45},{gulls:5,speed:1.21,poop:7,aim:.55,block:.35,shoo:!0,dive:.5},{gulls:5,speed:1.28,poop:7,aim:.65,block:.6,shoo:!0,dive:.55},{gulls:6,speed:1.35,poop:8,aim:.75,block:.7,shoo:!0,dive:.6}];function uu(s,t=!1){if(s<fi.length)return{...(t?Av:Ev)[s],n:s};let e=s-fi.length+1;return t?{gulls:6,speed:Math.min(1.6,1.35+.0125*e),poop:Math.min(11,8+Math.floor(e/4)),aim:Math.min(.9,.75+.0075*e),block:Math.min(.85,.7+.0075*e),shoo:!0,dive:Math.min(.75,.6+.0075*e),n:s}:{gulls:e>=6?6:5,speed:Math.min(1.3,1.15+.0075*e),poop:Math.min(9,6+Math.floor(e/5)),aim:Math.min(.8,.6+.01*e),block:Math.min(.8,.6+.01*e),shoo:!0,dive:Math.min(.6,.45+.0075*e),n:s}}var du=[{x:-7,z:-3},{x:-3,z:-7},{x:-6.6,z:-6.6}];var Mi=(s,t)=>s+Math.random()*(t-s),rp=(s,t)=>t&&Math.random()<.5?s.map((e,i)=>({...e,...(t.find(n=>n.from===i)||{}).to})):s,Rv=[1,2,2,3,3,4],Cv=[0,1,1,1,1,1];function op(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],a=n*n+r*r||1,o=Math.max(0,Math.min(1,((s-e[0])*n+(t-e[1])*r)/a));return Math.hypot(s-e[0]-n*o,t-e[1]-r*o)}function ap(s,t,e){let i=1e9;for(let n=0;n<e.length-1;n++)i=Math.min(i,op(s,t,e[n],e[n+1]));return i}function fu(s,t=!0,e=!1){let i=t?a=>({...a,x:a.z,z:a.x}):a=>({...a}),n=t?a=>[a[1],a[0]]:a=>[a[0],a[1]],r=a=>({...i(a),a:t?Math.PI/2-(a.a||0):a.a||0});return{...s,mirrored:t!==!!s.mirrored,kid:i(s.kid),gulls:s.gulls.map(i),things:s.things.map(i),stream:s.stream&&{...s.stream,pts:s.stream.pts.map(n)},pools:s.pools&&s.pools.map(i),fence:s.fence&&{...s.fence,a:n(s.fence.a),b:n(s.fence.b)},walks:s.walks&&s.walks.map(a=>({...a,pts:a.pts.map(n)})),shallows:s.shallows&&(e?rp(s.shallows,s.shallowsAlt):s.shallows).map(r),mud:s.mud&&(e?rp(s.mud,s.mudAlt):s.mud).map(r),soft:s.soft&&s.soft.map(r),wind:s.wind&&(t?{...s.wind,x:s.wind.z,z:s.wind.x}:{...s.wind}),spawn:s.spawn&&t&&s.spawn.prefer?{...s.spawn,prefer:(a=>(o,l)=>a(l,o))(s.spawn.prefer)}:s.spawn}}function lp(s,{beach:t,lap:e=0,little:i=!1,teaching:n=!1,coast:r}){if(n)return{...s,mirrored:!1};let a=fu(s,Math.random()<.5,!0),o=a.kid,l=(x,m,g)=>a.stream&&ap(x,m,a.stream.pts)<a.stream.w+g||(a.pools||[]).some(v=>Math.hypot((x-v.x)/(v.rx+g),(m-v.z)/(v.rz+g))<1),c=(x,m,g)=>(a.walks||[]).some(v=>ap(x,m,v.pts)<v.w/2+g),h=(x,m,g)=>a.fence&&op(x,m,a.fence.a,a.fence.b)<g,d=(x,m,g,v)=>a.things.some(b=>b!==v&&b.t!=="deco"&&Math.hypot(x-b.x,m-b.z)<g);for(let x of a.things){let m={rock:.4,deco:.5,palm:.35,umbrella:.35}[x.t];if(m)for(let g=0;g<6;g++){let v=x.x+Mi(-m,m),b=x.z+Mi(-m,m);if(!(r(v,b)<1.2||Math.hypot(v-o.x,b-o.z)<1.4||l(v,b,.5)||h(v,b,.6)||c(v,b,.4)||d(v,b,x.t==="deco"?.3:1,x))){x.x=v,x.z=b;break}}}let u=i?[.85,1.1]:[.9,1.25];for(let x of[...a.mud||[],...a.soft||[]]){let m=x.x+Mi(-.45,.45),g=x.z+Mi(-.45,.45);Math.hypot(m-o.x,g-o.z)>1.6&&(x.x=m,x.z=g),x.rx*=Mi(u[0],u[1]),x.rz*=Mi(u[0],u[1]),x.a+=Mi(-.35,.35)}let f=(i?Cv:Rv)[t]+(i?0:Math.min(2,e));t===0&&!e&&(f=i?0:1);let p=[...a.mud||[],...a.soft||[]];for(let x=0,m=0;x<f&&m<200;m++){let g=Mi(-5,5),v=Mi(-3.2,2.6),b=(g+v)/Math.SQRT2*.95,y=(v-g)/Math.SQRT2*.95;if(r(b,y)<1.4||Math.hypot(b-o.x,y-o.z)<2.2||l(b,y,.9)||c(b,y,.8)||h(b,y,.9)||d(b,y,1)||p.some(A=>Math.hypot(b-A.x,y-A.z)<Math.max(A.rx,A.rz)+.9))continue;let T=Math.random()<(i?.6:.35),S={x:b,z:y,rx:Mi(.8,1.35),rz:Mi(.6,.95),a:Mi(0,Math.PI)};T?(a.soft=a.soft||[]).push(S):(a.mud=a.mud||[]).push(S),p.push(S),x++}return a}var fa=[{id:"pinwheel",from:2},{id:"brolly",from:4},{id:"chips",from:7}],hp=s=>fa.filter(t=>s>=t.from).length,Iv={big:5.5,little:8},Pv=1.7,Lv=2.8,kv=1.5,cp=30,Dv=9,Nv={big:3,little:4},Uv={big:3.2,little:4.5},Fv={pinwheel:`<svg viewBox="0 0 48 48"><path d="M24 24 V44" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <g stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"><path d="M24 24 L24 6 L34 14 Z" fill="#ff6f61"/><path d="M24 24 L42 24 L34 34 Z" fill="#5fb8f0"/>
    <path d="M24 24 L24 42 L14 34 Z" fill="#ffc21a"/><path d="M24 24 L6 24 L14 14 Z" fill="#72c04c"/></g><circle cx="24" cy="24" r="3" fill="#fff" stroke="#2a2118" stroke-width="2"/></svg>`,brolly:`<svg viewBox="0 0 48 48"><path d="M24 12 V40 q0 4 -4 4 q-3 0 -3 -3" fill="none" stroke="#2a2118" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M4 24 Q24 -4 44 24 Q39 20 34 24 Q29 20 24 24 Q19 20 14 24 Q9 20 4 24 Z" fill="#ff6f61" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M24 9 Q18 14 14 24 M24 9 Q30 14 34 24" fill="none" stroke="#fff3d6" stroke-width="2.5"/></svg>`,chips:`<svg viewBox="0 0 48 48"><path d="M12 8 L36 8 L38 42 L10 42 Z" fill="#e94b3c" stroke="#2a2118" stroke-width="3" stroke-linejoin="round"/>
    <path d="M11 20 H37 V30 H11 Z" fill="#ffd23f" stroke="#2a2118" stroke-width="2"/><path d="M12 8 l3 -3 3 3 3 -3 3 3 3 -3 3 3 3 -3 3 3" fill="none" stroke="#2a2118" stroke-width="2"/>
    <circle cx="19" cy="25" r="2.2" fill="#e09a2a"/><circle cx="27" cy="24" r="2.2" fill="#e09a2a"/><circle cx="31" cy="27" r="1.6" fill="#e09a2a"/></svg>`},zv=`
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
`;function Ov(){let s=new zt;s.add(ce((e,i)=>{e.add(_e(.022,.022,.75,8),i.stick,0,.375,0)},.012));let t=new zt;return t.position.set(0,.78,.04),s.add(t),t.add(ce((e,i)=>{let n=[i.umbA,i.umbC,i.umbD,i.leaf];for(let r=0;r<4;r++){let a=new ne,o=[0,0,0,0,.24,0,.17,.1,.03];a.setAttribute("position",new Ot(o,3)),a.computeVertexNormals(),e.add(a,n[r],0,0,0,0,0,-r*Math.PI/2,!1)}},0)),t.add(ce((e,i)=>{e.add(jt(.035),i.white,0,0,.02)},.01)),{root:s,blades:t}}function Bv(){let s=new zt;return s.add(ce((t,e)=>{t.add(se(.24,.3,.09),e.red,0,.13,0,-.5,0,.2),t.add(se(.245,.09,.095),e.hat,0,.13,0,-.5,0,.2,!1);for(let i=0;i<6;i++){let n=i*1.1+.4,r=.2+i%3*.07;t.add(jt(.035,1.2,.4,1),e.spade,Math.cos(n)*r,.015,Math.sin(n)*r,0,0,0,!1)}},.014)),{root:s}}var Gl=class{constructor(t){if(this.game=t,this.group=new zt,t.scene.add(this.group),this.kit={},this.armed=null,this.flying=[],this.placed=[],this.buttons={},this.used=0,typeof document>"u")return;let e=document.createElement("style");e.textContent=zv,document.head.appendChild(e);let i=document.createElement("div");i.id="bag";for(let n of fa){let r=document.createElement("button");r.innerHTML=Fv[n.id],r.setAttribute&&r.setAttribute("aria-label",n.id),r.addEventListener("pointerdown",a=>{a.preventDefault&&a.preventDefault(),a.stopPropagation&&a.stopPropagation(),this.press(n.id)}),i.appendChild(r),this.buttons[n.id]=r}document.body.appendChild(i),this.bag=i}get little(){return this.game.mode==="little"}unlocked(t){return fa.filter(e=>t>=e.from).map(e=>e.id)}reset(t){for(let i of this.placed)this.remove(i);for(let i of this.flying)this.group.remove(i.obj.root);this.placed=[],this.flying=[],this.armed=null,this.used=0;let e=this.unlocked(t);this.kit={};for(let i of e)this.kit[i]=1;for(let i of fa){let n=this.buttons[i.id];!n||!n.classList||(n.classList.toggle("have",e.includes(i.id)),n.classList.remove("used","armed"))}this.newOnes=e.filter(i=>!this.game.tut.done.has(i))}screenOf(t){let e=this.buttons[t];if(!e||!e.getBoundingClientRect)return null;let i=e.getBoundingClientRect();return i.width?{sx:i.left+i.width/2,sy:i.top+i.height/2}:null}press(t){let e=this.game;if(this.kit[t]){if(e.tut.step&&e.tut.step.id===t)e.learned(t);else if(e.paused)return;this.armed=this.armed===t?null:t;for(let i of fa){let n=this.buttons[i.id];n&&n.classList&&n.classList.toggle("armed",this.armed===i.id)}e.audio.tap()}}throwAt(t,e){let i=this.game,n=this.armed;if(!n||!this.kit[n]||i.paused)return!1;let r=i.kid.pos,a=Iv[i.mode]||5.5,o=t-r.x,l=e-r.z,c=Math.hypot(o,l);c>a&&(t=r.x+o/c*a,e=r.z+l/c*a,c=a);let h=!1;for(let x=0;x<=10;x++){let m=1-x/10,g=r.x+(t-r.x)*m,v=r.z+(e-r.z)*m;if(i.grid.free(g,v)&&i.world.heightAt(g,v)>-.02){t=g,e=v,h=!0;break}}if(!h)return!1;this.kit[n]--,this.used++,this.armed=null;let d=this.buttons[n];d&&d.classList&&(d.classList.remove("armed"),this.kit[n]||d.classList.add("used"));let u=n==="pinwheel"?Ov():n==="brolly"?Ol(1):Bv();n==="brolly"&&(u.set(0),u.root.scale.setScalar(.55));let f=new D(r.x,r.y+.9,r.z);u.root.position.copy(f),this.group.add(u.root);let p=.35+Math.min(.35,c*.05);return this.flying.push({id:n,obj:u,from:f,x:t,z:e,t:0,T:p}),i.kid.heading=Math.atan2(t-r.x,e-r.z),i.kid.setMood("throw",.45),i.audio.flap(.35,0),!0}remove(t){if(this.group.remove(t.obj.root),t.shadow&&this.group.remove(t.shadow),t.block){let e=this.game.world.gullBlocks.indexOf(t.block);e>=0&&this.game.world.gullBlocks.splice(e,1)}if(t.id==="chips")for(let e of this.game.gulls)e.snack===t.lure&&e.endSnack&&e.endSnack()}land(t){let e=this.game,i=e.world,n=i.groundAt(t.x,t.z),r={id:t.id,x:t.x,z:t.z,y:n,obj:t.obj,t:0,state:"on"};if(t.obj.root.position.set(t.x,n,t.z),t.obj.root.rotation.set(0,Math.random()*Math.PI*2,0),t.id==="brolly")t.obj.root.scale.setScalar(1),t.obj.root.rotation.y=0,r.v=0,r.block={x:t.x,z:t.z,r:1.35,h:2.7,on:()=>r.v>.5,soft:()=>r.v},i.gullBlocks.push(r.block);else if(t.id==="chips"){r.lure={x:t.x,z:t.z,t:0,max:Uv[e.mode]||3.2,on:()=>r.state==="on"};let a=e.gulls.filter(o=>!o.carrying&&o.state!=="away"&&o.state!=="cheer"&&o.state!=="snack"&&Math.hypot(o.pos.x-t.x,o.pos.z-t.z)<Dv).sort((o,l)=>Math.hypot(o.pos.x-t.x,o.pos.z-t.z)-Math.hypot(l.pos.x-t.x,l.pos.z-t.z)).slice(0,Nv[e.mode]||3);a.forEach((o,l)=>o.goSnack(r.lure,l)),r.n=a.length,this.lured=(this.lured||0)+a.length}r.shadow=fs(.25,.25),r.shadow.position.set(t.x,n+.013,t.z),this.group.add(r.shadow),this.placed.push(r),e.fx.burst(t.x,n+.2,t.z,6),e.audio.tap()}update(t,e){let i=this.game;for(let n=this.flying.length-1;n>=0;n--){let r=this.flying[n];r.t+=t;let a=Math.min(1,r.t/r.T),o=i.world.groundAt(r.x,r.z),l=r.obj.root;l.position.set(r.from.x+(r.x-r.from.x)*a,r.from.y+(o-r.from.y)*a+Math.sin(a*Math.PI)*1.3,r.from.z+(r.z-r.from.z)*a),l.rotation.x=a*6,a>=1&&(this.flying.splice(n,1),l.rotation.x=0,this.land(r))}for(let n=this.placed.length-1;n>=0;n--){let r=this.placed[n];if(r.t+=t,r.id==="pinwheel"){if(r.spin=(r.spin||.6)+(r.state==="whirr"?t*30:0),r.obj.blades.rotation.z-=t*r.spin,r.state==="on"){if(i.gulls.find(o=>this.scary(o,r)&&Math.hypot(o.pos.x-r.x,o.pos.z-r.z)<Pv)){r.state="whirr",r.t=0;for(let o of i.gulls)!this.scary(o,r)||Math.hypot(o.pos.x-r.x,o.pos.z-r.z)>Lv||(o.state==="block"&&(o.state="roam",o.roamWalkT=.5),o.spinOut(o.pos.x-r.x,o.pos.z-r.z,"scare")&&(i.delayGull(o,kv),this.scared=(this.scared||0)+1));i.audio.bonk(0),i.fx.burst(r.x,r.y+.8,r.z,12)}}else if(r.t>1.2){let a=Math.min(1,(r.t-1.2)/.6);r.obj.root.rotation.z=a*1.2,r.obj.root.position.y=r.y-a*.5,a>=1&&(this.remove(r),this.placed.splice(n,1))}}else if(r.id==="brolly"){let a=r.t<cp;if(r.v+=((a?1:0)-r.v)*Math.min(1,t*6),r.obj.set(r.v),!a&&r.v<.05){let o=Math.min(1,(r.t-cp-.6)/.5);o>0&&r.obj.root.scale.setScalar(Math.max(.01,1-o)),o>=1&&(this.remove(r),this.placed.splice(n,1))}}else if(r.id==="chips"&&(r.state==="on"&&r.t>r.lure.max+2.5&&(r.state="gone"),r.state==="gone")){let a=Math.min(1,(r.t-r.lure.max-2.5)/.5);r.obj.root.scale.setScalar(Math.max(.01,1-a)),a>=1&&(this.remove(r),this.placed.splice(n,1))}}}scary(t,e){return t.spinT>0||t.carrying||t.state==="away"||t.state==="cheer"||t.state==="snack"?!1:t.pos.y-e.y<2.4}};var Di=fi.length;function Wl(...s){let t=2166136261;for(let e of s)t^=(e>>>0)+2654435769+(t<<6)+(t>>>2),t=Math.imul(t,16777619)>>>0;return t>>>0}function gu(s){let t=s>>>0,e=()=>{t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return e.range=(i,n)=>i+e()*(n-i),e.int=(i,n)=>Math.floor(i+e()*(n-i+1)),e.pick=i=>i[Math.floor(e()*i.length)],e}var up=(s=0)=>(t,e)=>t+e<s,or=new Map;function Hv(s){let t=sp(s),e=new ar(t);return e.rebuild(),{w:t,g:e}}function Vv(s,t,e,i,n=28){let r=s.spawn,a=s.kid,o=[];for(let l=0;l<600&&o.length<n;l++){let c=i.range(-6.4,6.4),h=i.range(-6.4,6.4);if(!e.free(c,h,e.best)||t.coast(c,h)<.9||r.prefer&&!r.prefer(c,h)&&l<450)continue;let d=Math.hypot(c-a.x,h-a.z);d<r.near||d>r.far||t.speedAt(c,h)<.95||t.toggles.some(u=>u.kind==="umbrella"&&Math.hypot(c-u.x,h-u.z)<1.6)||o.push([c,h])}return o}function Gv(s,t=1){let{w:e,g:i}=Hv(s),n=gu(t^1540483477),r=s.kid,a=i.n,o={startOpen:i.free(r.x,r.z,i.best)&&i.free(r.x,r.z,i.open)},l=0,c=0;for(let S=0;S<i.best.length;S++)l+=i.best[S],e.coast(i.wx(S%a),i.wx(S/a|0))>.25&&c++;o.open=l,o.room=l/Math.max(1,c);let h=i.flood(r.x,r.z,i.best),d=i.flood(r.x,r.z,i.best,!0),u=i.flood(r.x,r.z,i.open),f=0;if(h)for(let S=0;S<h.g.length;S++)h.g[S]<1e9&&f++;o.reach=f/Math.max(1,l);let p=o.startOpen?Vv(s,e,i,n):[];o.spots=p.length;let x=0,m=0,g=0,v=0,b=0;for(let[S,A]of p){let _=i.routeFrom(h,S,A),w=i.routeFrom(d,S,A),R=i.pathTime(r.x,r.z,_)/vi,C=i.pathTime(r.x,r.z,w)/vi;if(!isFinite(R)||!isFinite(C)){g=1e9;continue}x+=Math.max(0,R-C),m+=C,g=Math.max(g,C),R-C>.4&&v++,(!u||u.g[i.cx(A)*a+i.cx(S)]>=1e9)&&b++}let y=Math.max(1,p.length);if(o.gap=x/y,o.gapShare=v/y,o.quick=m/y,o.maxQuick=g,o.shut=b/y,o.ways=0,p.length>=4){let S=new Uint8Array(i.best),A=0,_=0,w=p.slice().sort((C,N)=>C[0]+C[1]-(N[0]+N[1]))[Math.floor(p.length/2)],R=i.routeFrom(d,w[0],w[1]);if(R){let C=r.x,N=r.z;for(let P of R){let L=Math.ceil(Math.hypot(P[0]-C,P[1]-N)/.1);for(let U=0;U<=L;U++){let V=C+(P[0]-C)*U/L,Z=N+(P[1]-N)*U/L;if(!(Math.hypot(V-r.x,Z-r.z)<1.3))for(let F=-4;F<=4;F++)for(let G=-4;G<=4;G++){if(G*G+F*F>16)continue;let $=i.cx(V)+G,at=i.cx(Z)+F;$>=0&&at>=0&&$<a&&at<a&&(S[at*a+$]=0)}}C=P[0],N=P[1]}let k=i.flood(r.x,r.z,S);for(let[P,L]of p){let U=i.cx(L)*a+i.cx(P);S[U]&&(_++,k&&k.g[U]<1e9&&A++)}o.ways=_?A/_:0}}let T=s.things.filter(S=>di.footprint(S)>.1);o.things=T.length,o.overlap=0;for(let S=0;S<T.length;S++)for(let A=S+1;A<T.length;A++){let _=T[S],w=T[A];_.t==="castle"&&w.t==="castle"||Math.hypot(_.x-w.x,_.z-w.z)<di.footprint(_)+di.footprint(w)+.12&&o.overlap++}return Object.defineProperty(o,"grid",{value:{base:i.base,baseCost:i.baseCost,touch:i.touch,baseFor:i.baseFor},enumerable:!1}),o.hard=o.gap+.06*o.quick+.5*o.shut+.4*(1-Math.min(1,o.room/.85)),o}var mu={big:{from:1,step:.04,cap:1.8,width:.35,gap:[.35,.02,.75],share:.3,kit:.06},little:{from:.55,step:.03,cap:.9,width:.25,gap:[.15,.01,.3],share:.12,kit:0}};function dp(s,t){let e=mu[t?"little":"big"],i=s-Di,n=Math.min(e.cap,e.from+e.step*i+e.kit*hp(s));return[n,n+e.width]}var fp={start:s=>s.startOpen,reach:s=>s.reach>=.97,room:s=>s.room>=.66,spots:s=>s.spots>=20,ways:s=>s.ways>=.5,route:(s,t,e)=>{let i=mu[e?"little":"big"].gap;return s.gap>=Math.min(i[2],i[0]+i[1]*(t-Di))&&s.gapShare>=mu[e?"little":"big"].share},fair:s=>s.maxQuick<=6.8,clutter:s=>s.overlap===0&&s.things<=34,fresh:(s,t,e,i,n)=>i.theme!==n,harder:(s,t,e)=>{let[i,n]=dp(t,e);return s.hard>=i&&s.hard<n}},Wv=Object.keys(fp),Xv=["start","reach","room","spots","ways","clutter"];function qv(s,t,e,i,n){return Wv.filter(r=>!fp[r](t,e,i,s,n))}var Xl=Math.SQRT1_2,Be=(s,t)=>({x:(s+t)*Xl,z:(s-t)*Xl}),Gn=(s,t)=>di.prototype.coast.call({flip:!1},s,t),pa=Math.PI/4,pp={wall:"Castle Wall",stream:"Bridge and Ford",fence:"Long Fence",pools:"Rock Pools",boardwalk:"Boardwalk Dunes"},Yv=Object.keys(pp);function mp(s,t){let e=t-Di;if(e<0)return null;let i=a=>{let o=gu(Wl(s,77,a)),l=Yv.slice();for(let c=l.length-1;c>0;c--){let h=Math.floor(o()*(c+1));[l[c],l[h]]=[l[h],l[c]]}return l},n=Math.floor(e/5),r=i(n);return n>0&&r[0]===i(n-1)[4]&&([r[0],r[1]]=[r[1],r[0]]),r[e%5]}function pu(s,t,e){let i=1e9;for(let n=0;n<s.length-1;n++){let[r,a]=s[n],[o,l]=s[n+1],c=o-r,h=l-a,d=c*c+h*h,u=Math.max(0,Math.min(1,((t-r)*c+(e-a)*h)/d));i=Math.min(i,Math.hypot(t-r-c*u,e-a-h*u))}return i}function Zv(s,t,e,i,n){let r=gu(Wl(t,s,e)),a=mp(t,s),o=Math.min(1,(s-Di)/20),l=r.range(6,6.35),c=r.range(-.35,.35),h={name:`${pp[a]} (level ${s+1})`,theme:a,made:{n:s,run:t,a:e},kid:Be(l,c),gulls:r.pick(fi).gulls.map(A=>({...A})),things:[],mud:[],soft:[],shallows:[],pools:[],walks:[]},d=h.kid,u=[],f=(A,_,w)=>h.stream&&pu(h.stream.pts,A,_)<h.stream.w+w||h.pools.some(R=>Math.hypot((A-R.x)/(R.rx+w),(_-R.z)/(R.rz+w))<1)||h.fence&&pu([h.fence.a,h.fence.b],A,_)<w+.2||h.walks.some(R=>pu(R.pts,A,_)<R.w/2+w)?!1:!u.some(R=>Math.hypot(A-R.x,_-R.z)<R.r+w),p=(A,_)=>{h.things.push(A),u.push({x:A.x,z:A.z,r:_})},x=(A,_,w,R=40,C=[-5.5,4.2])=>{for(let N=0;N<R;N++){let k=Be(r.range(C[0],C[1]),r.range(-5.5,5.5));if(!(Gn(k.x,k.z)<1.2||Math.hypot(k.x-d.x,k.z-d.z)<1.8||!f(k.x,k.z,_+w)))return p(A(k),_),k}return null};u.push({x:d.x,z:d.z,r:1.2});let m=r.range(-1.2,1),g=o>.25&&r()<.35+.4*o;g&&(m=r.range(.6,1.4));let v=[a];g&&v.push(r.pick(["wall","pools","stream"].filter(A=>A!==a&&!(a==="stream"&&A==="stream")))),v.forEach((A,_)=>{let w=_===0?m:r.range(-3.9,-2.9),R=[],C=r.range(0,6),N=(k,P,L,U)=>{for(let V=0;V<60&&R.length<k;V++){let Z=r.range(P,L);R.every(F=>Math.abs(F-Z)>U)&&R.push(Z)}return R};if(A==="wall"){N(o>.55||_?2:r.int(2,3),-4.6,4.6,2.8);for(let L=-10;L<=10;L+=1.3){if(R.some(V=>Math.abs(L-V)<1.05))continue;let U=Be(w+.3*Math.sin(L*.6+C),L);Gn(U.x,U.z)<-.15||p({t:"castle",...U},.48)}let k=r.pick(R),P=Be(w+.3*Math.sin(k*.6+C),k);h.mud.push({...P,rx:r.range(1.3,1.6),rz:r.range(.85,1.05),a:pa+r.range(-.2,.2)})}else if(A==="pools"){N(o>.55||_?2:3,-4.4,4.4,2.8);let k=-8;for(;k<8;){let P=r.range(1.6,2.4),L=k+P/2;if(!R.some(U=>Math.abs(L-U)<1.1+P/2)){let U=Be(w+r.range(-.3,.3),L);Gn(U.x,U.z)>.6?(h.pools.push({...U,rx:P*.42,rz:r.range(.6,.85),a:0}),u.push({x:U.x,z:U.z,r:P*.45})):Gn(U.x,U.z)>-.4&&p({t:"rock",...U,r:.55},.55)}k+=P*.82}for(let P of h.pools){let L=(P.rx+P.rz)/2;P.rx=P.rz=L}}else if(A==="stream"){let k=[];for(let U=-13;U<=13.01;U+=3.25){let V=Be(w+.55*Math.sin(U*.33+C),U);k.push([V.x,V.z])}h.stream={pts:k,w:r.range(.85,.95)};let P=r.range(-2.8,2.8),L=Be(w+.55*Math.sin(P*.33+C),P);h.things.push({t:"bridge",x:L.x,z:L.z,len:2.7}),u.push({x:L.x,z:L.z,r:1.6});for(let U=0;U<30;U++){let V=r.range(-5,5);if(Math.abs(V-P)<3.4)continue;let Z=Be(w+.55*Math.sin(V*.33+C),V);if(Gn(Z.x,Z.z)<1.6)continue;let F=.55*.33*Math.cos(V*.33+C);h.shallows.push({...Z,rx:r.range(1.4,1.55),rz:r.range(.58,.66),a:pa-Math.atan(F)}),u.push({x:Z.x,z:Z.z,r:1.5});break}}else if(A==="fence"){let k=r.range(2.6,4.2),P=r()<.5?1:-1,L=Be(w,-12*P),U=Be(w,k*P),V=r.range(-3.2,k-2);h.fence={a:[L.x,L.z],b:[U.x,U.z],gate:(V+12)/(k+12),gw:1.5};let Z=Be(w,V*P);u.push({x:Z.x,z:Z.z,r:1.2});let F=r()<.5?Be(w+1,V*P):Be(w+.2,(k+1.1)*P);Gn(F.x,F.z)>.8&&h.mud.push({...F,rx:r.range(1.1,1.4),rz:r.range(.8,1),a:pa+r.range(-.3,.3)})}else if(A==="boardwalk"){let k=r()<.5?1:-1,P=r.range(.75,.85),L=[[l-1.6,c],[l-4,2.2*k],[l-7,-1.6*k],[l-9.6,1.4*k]].map(([U,V])=>{let Z=Be(U,V);return[Z.x,Z.z]});h.walks.push({pts:L,w:P});for(let[U,V]of[[2.6,-.6*k],[-.6,.6*k],[-3.4,0]]){let Z=Be(U+r.range(-.3,.3),V);f(Z.x,Z.z,.4)&&(r()<.6?h.soft:h.mud).push({...Z,rx:r.range(1.2,1.6),rz:r.range(.8,1.05),a:-pa+r.range(-.3,.3)})}}});let b=a==="boardwalk"?-1.5:m-.7;h.spawn={near:4,far:10,farK:b/Xl,prefer:up(b/Xl),preferChance:.75};let y=Math.max(0,Math.round((i?1+o:2+3.5*o)*n)),T=i?1:1+.25*o;for(let A=0,_=0;A<y&&_<120;_++){let w=Be(r.range(-5,3.6),r.range(-4.6,4.6));if(Gn(w.x,w.z)<1.4||Math.hypot(w.x-d.x,w.z-d.z)<2.2||!f(w.x,w.z,.9)||[...h.mud,...h.soft,...h.shallows].some(C=>Math.hypot(w.x-C.x,w.z-C.z)<Math.max(C.rx,C.rz)+1))continue;let R={...w,rx:r.range(.8,1.35)*T*Math.min(1.25,Math.max(.8,n)),rz:r.range(.6,.95)*T,a:r.range(0,Math.PI)};(r()<(i?.6:.35)?h.soft:h.mud).push(R),A++}for(let A=Math.round((n-1.1)*(i?1.5:3)),_=0;A>0&&_<60;_++){let w=Be(r.range(Math.min(m,0)-3.5,3.4),c+r.range(-1.6,1.6));Gn(w.x,w.z)<1.4||Math.hypot(w.x-d.x,w.z-d.z)<2||!f(w.x,w.z,.7)||[...h.mud,...h.soft,...h.shallows].some(R=>Math.hypot(w.x-R.x,w.z-R.z)<Math.max(R.rx,R.rz)+.4)||(h.mud.push({...w,rx:r.range(1,1.4),rz:r.range(.7,.95),a:-pa+r.range(-.4,.4)}),A--)}let S=r.int(a==="boardwalk"?2:1,3);for(let A=0;A<S;A++)x(_=>({t:"umbrella",..._,open:!1,c:r.int(0,3)}),.4,.9,40,[-5,2]);for(let A=r.int(1,3);A>0;A--){let _=r.range(.4,.55);x(w=>({t:"rock",...w,r:_}),_,.35)}for(let A=r.int(0,2);A>0;A--)x(_=>({t:"palm",..._,seed:r.int(0,2)}),.25,.6);r()<.25&&x(A=>({t:"lifeguard",...A}),.75,.6,30,[-5,-1.5]);for(let A=r.int(4,7);A>0;A--)x(_=>({t:"deco",k:r.pick(["shell","star","weed","bucket","shell"]),..._}),.2,.15,20,[-6,5]);if(o>.15&&r()<.3){let A=r.range(0,Math.PI*2);h.wind={x:Math.cos(A),z:Math.sin(A),strength:r.range(1.1,1.6),gust:r.range(.5,.85)}}for(let A of["mud","soft","shallows","pools","walks"])h[A].length||delete h[A];return h.things.length||delete h.things,h.things=h.things||[],r()<.5?fu(h):{...h,mirrored:!1}}var $v=20,Jv=500;function gp(s,{run:t=1,visit:e=0,little:i=!1}={}){let n=`${t}/${s}/${e}/${i?"L":"B"}`;if(or.has(n))return or.get(n);let r=s-1>=Di?mp(t,s-1):null,[a,o]=dp(s,i),l=1,c=null,h=typeof performance<"u"?performance.now():0,d=0;for(let f=0;f<$v;f++){d++;let p=Zv(s,t,Wl(e,f),i,l),x=Gv(p,Wl(t,s,f)),m=qv(p,x,s,i,r),g=m.length*10+(m.includes("harder")?Math.abs(x.hard-(a+o)/2):0)+(Xv.some(v=>m.includes(v))?1e3:0);if((!c||g<c.score)&&(c={L:p,m:x,fails:m,score:g}),!m.length||h&&performance.now()-h>Jv&&c.score<100)break;(x.hard<a||x.hard>=o)&&(l=Math.max(.3,Math.min(2.6,l*Math.max(.6,Math.min(1.8,((a+o)/2/Math.max(.2,x.hard))**2)))))}let u={...c,tries:d,ms:(typeof performance<"u"?performance.now():0)-h,band:[a,o]};return u.L.check={fails:u.fails,hard:+u.m.hard.toFixed(2),band:[+a.toFixed(2),+o.toFixed(2)],tries:d},u.grid=u.m.grid,or.size>6&&or.delete(or.keys().next().value),or.set(n,u),u}function xp(s){return s.spawn&&s.spawn.farK!=null&&(s.spawn.prefer=up(s.spawn.farK)),s}var _p=(s,t,e,i)=>`${t}/${s}/${e}/${i?"L":"B"}`,ql=class{constructor(){this.ready=new Map,this.asked=new Map,this.id=0,this.w=null;try{if(typeof Worker>"u")return;this.w=new Worker(new URL("./genworker.js",import.meta.url),{type:"module"}),this.w.onmessage=t=>this.got(t.data),this.w.onerror=()=>this.stop(),this.w.onmessageerror=()=>this.stop()}catch{this.w=null}}stop(){if(this.w)try{this.w.terminate()}catch{}this.w=null,this.asked.clear()}ask(t,e,i,n){if(!this.w)return;let r=_p(t,e,i,n);if(this.ready.has(r)||[...this.asked.values()].includes(r))return;let a=++this.id;this.asked.set(a,r);try{this.w.postMessage({id:a,n:t,run:e,visit:i,little:n})}catch{this.stop()}}got(t){if(!t||!this.asked.has(t.id))return;let e=this.asked.get(t.id);if(this.asked.delete(t.id),!!t.ok)for(this.ready.set(e,t);this.ready.size>4;)this.ready.delete(this.ready.keys().next().value)}take(t,e,i,n){let r=_p(t,e,i,n),a=this.ready.get(r);if(!a)return null;this.ready.delete(r);let o=xp(a.L);return{L:o,fails:a.fails,tries:a.tries,ms:a.ms,band:a.band,pre:!0,grid:a.grid&&{...a.grid,baseFor:o}}}};var yp=9,Kv=16,jv=9,Qv=25,tM=`
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;function eM(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");if(!t||!t.beginPath)return null;t.translate(64,64);let e=(i,n,r,a)=>{t.beginPath();for(let o=0;o<=n;o++){let l=o/n*Math.PI*2,c=i*(1+r*Math.sin(l*5+a)*Math.cos(l*3-a));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}t.closePath()};t.lineWidth=5,t.strokeStyle="#2a2118",t.fillStyle="#fbfaf4",e(40,60,.18,1.3),t.fill(),t.stroke();for(let[i,n,r]of[[44,-10,9],[-38,26,7],[12,46,8],[-30,-38,6]])t.beginPath(),t.arc(i,n,r,0,Math.PI*2),t.fill(),t.stroke();return t.fillStyle="#d8dccf",e(20,40,.25,4.1),t.fill(),t.fillStyle="#8a8f7a",t.beginPath(),t.arc(4,-2,6,0,Math.PI*2),t.fill(),new An(s)}var iM=s=>{let t=[];for(let e=0;e<24;e++){let i=e/24*Math.PI*2,n=40*(1+.2*Math.sin(i*5+s)*Math.cos(i*3-s));t.push(`${(50+Math.cos(i)*n).toFixed(1)},${(50+Math.sin(i)*n).toFixed(1)}`)}return`<svg viewBox="0 0 100 100"><polygon points="${t.join(" ")}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44+s*3)%60+20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`},ma=class s{constructor(t,e,i,n){this.scene=t,this.world=e,this.audio=i,this.fx=n,this.drops=[],this.splats=[],this.tex=eM(),this.splatGeo=new Qe(.62,.62).rotateX(-Math.PI/2);let r=document.createElement("style");r.textContent=tM,document.head.appendChild(r),this.eyes=document.createElement("div"),this.eyes.id="eyes",document.body.appendChild(this.eyes),this.eyesT=0,this.onSplat=null}clear(){for(let t of this.drops)this.scene.remove(t.m),this.scene.remove(t.sh),t.sh.material.dispose();for(let t of this.splats)this.scene.remove(t.m),t.m.material.dispose();this.drops=[],this.splats=[]}static fallTime(t){return Math.sqrt(2*Math.max(.2,t)/yp)}drop(t,e,i,n,r,a=0){let o=Math.max(this.world.heightAt(t,i),0),l=s.fallTime(e-o),c=t+n*l,h=i+r*l;this.dropProto||(this.dropProto=ce((f,p)=>{f.add(jt(.09,1,1.25,1),p.white,0,0,0),f.add(jt(.035),p.rockDark,.03,.04,.06,0,0,0,!1)},.012));let d=this.dropProto.clone();d.position.set(t,e,i),this.scene.add(d);let u=fs(.26,0);u.position.set(c,Math.max(this.world.heightAt(c,h),0)+.02,h),this.scene.add(u),this.drops.push({m:d,sh:u,x:t,y:e,z:i,vx:n,vz:r,vy:0,t:0,T:l,lx:c,lz:h}),this.audio.poopWhistle(l,a)}splatAt(t,e,i){for(let n of this.splats)if(n.t>.15&&Math.hypot(n.x-t,n.z-e)<i)return n;return null}smear(t){t.gone=!0,t.life=Math.min(t.life,t.t+.35),this.fx.burst(t.x,t.y+.05,t.z,6,16513780)}eyesHit(){this.eyes.innerHTML="";let t=3+Math.floor(Math.random()*2);for(let e=0;e<t;e++){let i=22+Math.random()*14,n=12+Math.random()*64,r=10+Math.random()*56,a=document.createElement("div");a.innerHTML=iM(e*2.3+Math.random()*3);let o=a.firstElementChild;o&&(o.style.cssText=`left:${n}vw;top:${r}vh;width:${i}vmin;height:${i}vmin;transform:rotate(${(Math.random()*60-30).toFixed(0)}deg)`,this.eyes.appendChild(o))}this.eyes.classList.remove("wipe"),this.eyes.classList.add("on"),this.eyesT=1.9}update(t,e){this.eyeCool=Math.max(0,(this.eyeCool||0)-t);let i=[],n=this.world;for(let r=this.drops.length-1;r>=0;r--){let a=this.drops[r];a.t+=t,a.vy-=yp*t,a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,a.m.position.set(a.x,a.y,a.z),a.m.rotation.x+=t*4;let o=Math.min(1,a.t/a.T);a.sh.material.opacity=.12+.3*o,a.sh.scale.setScalar(.5+.7*o);let l=null;for(let h of n.gullBlocks)if(h.on()&&Math.hypot(a.x-h.x,a.z-h.z)<h.r&&a.y<(h.h||2.2)+.1&&a.y>(h.h||2.2)-.5){l="shield";break}!l&&e&&a.y<e.pos.y+1.05&&a.y>e.pos.y+.4&&Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<.42&&(l=this.eyeCool>0?"shield":"kid",l==="kid"&&(this.eyeCool=Qv));let c=n.heightAt(a.x,a.z);if(!l&&a.y<=Math.max(c,0)+.03&&(l=c>.02?"splat":"sea"),!!l){if(this.scene.remove(a.m),this.scene.remove(a.sh),a.sh.material.dispose(),this.drops.splice(r,1),l==="splat"){let h=c+.012+this.splats.length*5e-4,d=new Yt(this.splatGeo,new we({map:this.tex,transparent:!0,depthWrite:!1,opacity:1}));d.position.set(a.x,h,a.z),d.rotation.y=Math.random()*Math.PI*2,d.scale.setScalar(.2),d.renderOrder=2,this.scene.add(d),this.splats.push({m:d,x:a.x,y:h,z:a.z,t:0,life:Kv}),this.splats.length>jv&&(this.splats[0].life=Math.min(this.splats[0].life,this.splats[0].t+.5)),this.audio.splat(0)}else l==="shield"?(this.fx.burst(a.x,a.y,a.z,5,16513780),this.audio.plip()):l==="sea"?this.fx.ring(a.x,.02,a.z):l==="kid"&&(this.eyesHit(),this.audio.splat(0,1.4));i.push({kind:l,x:a.x,z:a.z})}}for(let r=this.splats.length-1;r>=0;r--){let a=this.splats[r];a.t+=t;let o=Math.min(1,a.t/.12);a.m.scale.set(o*(a.gone?1.35:1),1,o*(a.gone?.8:1)),a.m.material.opacity=Math.max(0,Math.min(1,(a.life-a.t)/1.5)),a.t>=a.life&&(this.scene.remove(a.m),a.m.material.dispose(),this.splats.splice(r,1))}return this.eyesT>0&&(this.eyesT-=t,this.eyesT<.8&&!this.eyes.classList.contains("wipe")&&this.eyes.classList.add("wipe"),this.eyesT<=0&&(this.eyes.classList.remove("on","wipe"),this.eyes.innerHTML="")),i}};var nM=new Ft().makeScale(0,0,0),xu=new WeakMap;function Yl(s){return xu.has(s)||xu.set(s,new _u(s)),xu.get(s)}var _u=class{constructor(t,e=8){this.scene=t,this.cap=e,this.members=[],this.kinds=[],zl(!0).root.traverse(n=>{if(!n.userData.part)return;let{fn:r,thick:a}=n.userData.part,o=new us;r(o,Fl());let l=o.build(new zt,{thickness:a,shadows:!1}),c=[];for(let h of l.children){let d=new Ci(h.geometry,h.material,e);d.instanceMatrix.setUsage(Bn),d.frustumCulled=!1,d.renderOrder=h.renderOrder,d.receiveShadow=h.material===Vn(h.material.side),d.count=0,t.add(d),c.push(d)}this.kinds.push(c)})}add(t){let e=[];t.root.traverse(i=>{i.userData.part&&e.push(i)}),this.members.push({m:t,parts:e})}remove(t){this.members=this.members.filter(e=>e.m!==t)}sync(){let t=[];for(let e of this.members)sM(e.m.root,this.scene)&&t.push(e);t.length>this.cap&&this.grow(t.length);for(let e of t)e.m.root.updateMatrixWorld(!0);for(let e=0;e<this.kinds.length;e++){let i=this.kinds[e];for(let n=0;n<t.length;n++){let r=t[n].parts[e],a=rM(r,t[n].m.root)?r.matrixWorld:nM;for(let o of i)o.setMatrixAt(n,a)}for(let n of i)n.count=t.length,n.instanceMatrix.needsUpdate=!0}}grow(t){this.cap=Math.max(t,this.cap*2);for(let e of this.kinds)for(let i=0;i<e.length;i++){let n=e[i],r=new Ci(n.geometry,n.material,this.cap);r.instanceMatrix.setUsage(Bn),r.frustumCulled=!1,r.renderOrder=n.renderOrder,r.receiveShadow=n.receiveShadow,this.scene.remove(n),n.dispose(),this.scene.add(r),e[i]=r}}};function sM(s,t){for(;s;){if(!s.visible)return!1;if(s===t)return!0;s=s.parent}return!1}function rM(s,t){for(let e=s;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}var yu=2.2,gs=3.1,aM=.85,vp=3.6,oM=[0,-.36,-.72],Mp=[3.1,2.7,3.5,2.35,3.9,4.3],vu=2.6,lr=1.25,Mu=6.2,bp=.5,lM=`
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`,Sp=!1,Ni=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Zl=class{constructor(t,e,i,n,r){if(this.i=e,this.audio=n,this.grid=r,this.m=zl(!0),this.root=this.m.root,this.flock=Yl(t),this.flock.add(this.m),this.root.scale.setScalar(1.15),t.add(this.root),this.shadow=this.m.shadow,t.add(this.shadow),this.perch=i,this.voice=[1,1.12,.9][e%3],this.pos=new D(i.x,gs,i.z),this.heading=Math.atan2(-i.x,-i.z),this.speed=1.6,this.vy=0,this.turn=0,this.state="roam",this.spinT=0,this.windT=0,this.vx=0,this.vz=0,this.bomb=!1,this.wp=null,this.roamWalkT=0,this.idleT=0,this.t=0,this.flapPhase=Math.random()*6,this.flapAmp=.3,this.squawkT=0,this.circleA=e*2.1,this.carrying=null,this.hoverT=0,this.plan=null,this.walking=!1,this.flyScale=1,this.walkScale=1,this.fold=0,this.waddle=0,this.landedNow=!1,this.landSeen=!1,!Sp){Sp=!0;let a=document.createElement("style");a.textContent=lM,document.head.appendChild(a)}this.bubble=document.createElement("div"),this.bubble.className="bubble",this.bubble.textContent="MINE!",document.body.appendChild(this.bubble),this.bubbleT=0}dispose(t){t.remove(this.root),t.remove(this.shadow),this.shadow.material.dispose(),this.flock.remove(this.m),this.bubble.remove()}spot(t){this.state="chase",this.t=0,this.stoop=null;let e=this.plan,i=!1;if(e&&e.walk&&e.fromGround&&this.walking&&t){let n=this.grid.path(this.pos.x,this.pos.z,t.pos.x,t.pos.z),r=n&&n[n.length-1];r&&Math.hypot(r[0]-t.pos.x,r[1]-t.pos.z)<.3&&(this.path=n,i=!0)}i||(e&&(e.fromGround=!1),this.takeOff(),e&&e.walk&&!e.land&&(e.walk=!1)),this.say("MINE!")}say(t){this.bubble.textContent=t,this.bubbleT=1.15,this.squawkT=.55,this.audio.mine(this.voice,this.pan||0,this.i)}goHome(){this.stoop=null,this.state="roam",this.t=0,this.wp=null,this.bomb=!1,this.circleT=0,this.paced=!1,this.takeOff()}pace(t,e,i){this.circleT=0,this.paced=!1,this.diving=!1;let n=this.plan;if(!n||t<=0)return;if(n.walk&&n.fromGround&&this.walking){let c=this.timeLeftNoSpin(e,i);if(t>c*2)n.fromGround=!1;else{this.walkScale=Math.max(.5,c/t);return}}let r=n.walk&&n.land?n.land[0]:e.pos.x,a=n.walk&&n.land?n.land[1]:e.pos.z,o=Math.hypot(r-this.pos.x,a-this.pos.z)/i+.5,l=t-this.timeLeftNoSpin(e,i);l<=0||(this.flyScale=Math.max(.62,o/(o+l)),this.circleT=Math.max(0,l-(o/this.flyScale-o)),this.circleDir=Math.random()<.5?-1:1,this.paced=!0)}spinOut(t,e,i="bump"){if(this.spinT>0||this.state==="away"||this.state==="cheer"||this.carrying)return!1;let n=Math.hypot(t,e)||1;return this.stoop=null,this.spinT=.8,this.spinDir=Math.random()<.5?-1:1,this.pvx=t/n*2.4,this.pvz=e/n*2.4,this.speed*=.3,this.turn=0,this.windT=0,this.spun=i,this.audio.gullCall(this.voice*1.25,this.pan||0,.55,this.i),!0}goSnack(t,e){this.stoop=null,this.circleT=0,this.bomb=!1,this.wp=null,this.diving=!1,this.state="snack",this.t=0;let i=0,n=0;for(let r=0;r<8;r++){let a=e*2.1+r*.8+Math.random()*.3,o=Math.cos(a)*.62,l=Math.sin(a)*.62;if(this.grid.free(t.x+o,t.z+l)){i=o,n=l;break}}if(this.snack={...t,on:t.on,ox:i,oz:n,wait:99,near:0},this.snackOf=t,this.walking){let r=Math.hypot(this.pos.x-t.x,this.pos.z-t.z),a=r<3?this.grid.path(this.pos.x,this.pos.z,t.x+this.snack.ox,t.z+this.snack.oz):null;a&&a.length?(this.path=a,this.snack.wait=r/1.5+.3):this.takeOff()}}endSnack(){this.state==="snack"&&(this.snack=null,this.snackOf=null,this.goHome())}blockAt(t,e,i){this.state="block",this.t=0,this.blockT=0,this.blockSaid=!1,this.bomb=!1,this.home=[t,e],this.wp={x:t,z:e,y:i.groundAt(t,e)+.05,land:!0},this.takeOff()}takeOff(){this.stoop=null,this.landSeen=!1,this.walking&&(this.walking=!1,this.vy=1.6,this.speed=1.2,this.path=[])}pickRoam(t){let{world:e,kid:i,item:n}=t,r=this.grid,a=n&&(n.state==="ready"||n.state==="pop");if(this.bomb){let c=i.speed||0;return{x:i.pos.x+Math.sin(i.heading)*c*1.2,z:i.pos.z+Math.cos(i.heading)*c*1.2,y:gs-.7,land:!1}}let o=(c,h)=>Math.hypot(c-i.pos.x,h-i.pos.z)>2.2&&(!a||Math.hypot(c-n.pos.x,h-n.pos.z)>Math.max(2.5,this.keepOff||0)),l=Math.random()<.6;for(let c=0;c<40;c++){let h=Math.random()*Math.PI*2,d=l?1+Math.random()*5.5:2+Math.random()*7.5,u=Math.cos(h)*d,f=Math.sin(h)*d;if(o(u,f)){if(l){if(!r||!r.free(u,f)||e.coast(u,f)<.7||e.gullBlocks.some(p=>p.on()&&Math.hypot(u-p.x,f-p.z)<p.r+.3))continue;return{x:u,z:f,y:e.groundAt(u,f)+.05,land:!0}}if(!(e.coast(u,f)<-1&&!(u+f<-6&&d<9.5)))return{x:u,z:f,y:gs+(Math.random()-.5)*.6,land:!1}}}return{x:this.perch.x,z:this.perch.z,y:gs,land:!1}}timeLeft(t,e){return this.timeLeftNoSpin(t,e)+this.spinT+(this.state==="chase"&&this.circleT||0)}timeLeftNoSpin(t,e){let i=this.plan;if(this.state==="chase"&&this.walking)return(this.grid.length(this.pos.x,this.pos.z,this.path)+.2)/i.walkSpeed;let n=this.walking?.5:0;if(i&&i.walk&&i.fromGround&&this.walking)return(Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)*(i.walkLen/Math.max(.5,i.straight))+.2)/i.walkSpeed;if(i&&i.walk&&i.land)return n+Math.hypot(i.land[0]-this.pos.x,i.land[1]-this.pos.z)/e+.5+i.walkLen/i.walkSpeed;let r=Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z);if(i&&i.dive&&!this.walking){let a=this.stoop;return a?Math.max(0,a.pause-a.t)+Math.hypot(r,this.pos.y-t.pos.y)/Mu:n+Math.max(0,r-vu)/e+bp+Math.hypot(vu,vp-t.pos.y)/Mu}return n+r/e}update(t,e,i){let{world:n,item:r,kid:a,gulls:o,wind:l,speedScale:c}=i;if(this.prevX=this.pos.x,this.prevY=this.pos.y,this.prevZ=this.pos.z,this.spinT>0)return this.spinning(t,i);if(this.t+=t,this.state==="snack"){let F=this.snack;if(F.t+=t,!F.on()||F.t>F.max+Math.min(F.wait,8)){this.endSnack();return}if(this.walking){this.walk(t,i);return}}let h,d,u,f,p=2.6;if((this.state==="roam"||this.state==="block")&&this.walking){this.walk(t,i);return}else if(this.state==="roam"||this.state==="block"){this.state==="block"&&(this.blockT+=t,this.blockT>6?this.goHome():this.wp||(this.wp={x:this.home[0],z:this.home[1],y:n.groundAt(this.home[0],this.home[1])+.05,land:!0})),(!this.wp||this.t>9)&&(this.wp=this.pickRoam(i),this.t=0);let F=this.wp,G=Math.hypot(F.x-this.pos.x,F.z-this.pos.z);if(h=F.x,d=F.z,f=this.state==="block"?i.cruise*.9:this.bomb?2.8:1.9,p=this.bomb?3:2,F.land){if(u=G>2.4?gs:F.y+.25+Math.max(0,G-.4)*.8,G<2.2?(p=9,this.landing=!0,f=Math.min(f,.5+G*1.2)):this.landing=!1,G<.3&&this.pos.y-F.y<.5){this.land(n),this.roamWalkT=this.state==="block"?99:7+Math.random()*10,this.idleT=.6;return}}else u=F.y+Math.sin(e*.7+this.i)*.15,this.landing=!1,G<1&&(this.wp=null);Math.random()<t*.04&&this.audio.gullCall(this.voice,this.pan||0,.35,this.i)}else if(this.state==="away"){if(!this.awayTo){let F=Math.atan2(this.pos.z,this.pos.x)+(Math.random()-.5);this.awayTo=[Math.cos(F)*8.5,Math.sin(F)*8.5]}h=this.awayTo[0],d=this.awayTo[1],u=gs+.3,f=3.4,(this.t>2.2||Math.hypot(h-this.pos.x,d-this.pos.z)<1.2)&&(this.carrying&&(this.carrying.visible=!1,this.carrying=null),this.awayTo=null,this.goHome())}else if(this.state==="chase"&&this.walking){this.walk(t,i);return}else if(this.state==="chase"&&this.stoop){this.stooping(t,i);return}else if(this.state==="chase"){f=i.cruise*c*this.flyScale;let F=this.plan&&this.plan.walk,G=F?this.plan.land[0]:r.pos.x,$=F?this.plan.land[1]:r.pos.z,at=F?n.groundAt(G,$)+.05:r.pos.y,ot=Math.hypot(G-this.pos.x,$-this.pos.z);if(this.circleT>0){let Gt=1.8+.55*(Math.floor(this.i/3)%2);if(Math.hypot(this.pos.x-G,this.pos.z-$)<Gt+1){this.circleT-=t;let Qt=Math.atan2(this.pos.z-$,this.pos.x-G)+this.circleDir*.8;h=G+Math.cos(Qt)*Gt,d=$+Math.sin(Qt)*Gt,u=Mp[this.i%6],p=3.2,this.landing=!1}else h=G,d=$,u=Mp[this.i%6],this.landing=!1}else{let Gt=this.detour(n,G,$);h=Gt[0],d=Gt[1],u=ot>2.4||Gt.detour?yu+oM[this.i%3]:at+.25+Math.max(0,ot-.4)*.8;let Wt=Math.hypot(a.pos.x-G,a.pos.z-$);if(!F&&this.plan&&this.plan.dive){if(!Gt.detour&&!this.underCover(n,G,$)&&ot<vu+.3&&Wt>.8&&this.pos.y>at+1.6)return this.stoop={t:0,pause:bp,go:!1},this.speed*=.5,this.diveSeen=!0,this.bubble.textContent="!!",this.bubbleT=.9,this.audio.diveWarn(this.pan||0),this.stooping(t,i);Wt>.8&&(u=Math.max(u,vp))}if(!F&&Wt<.6&&ot<1.6&&this.hoverT<1.5&&(u=Math.max(u,at+1.1),f*=.5,this.hoverT+=t),ot<2.2&&!Gt.detour?(p=9,this.landing=!0,f=Math.min(f,.6+ot*1.4)):(this.landing=!1,this.landTry=0),F){if(this.landing&&!this.landSeen&&(this.landSeen=!0,this.landedNow=!0),this.landing&&(this.landTry=(this.landTry||0)+t),this.landTry>2.2){this.plan.walk=!1,this.landTry=0;return}if(ot<.3&&this.pos.y-at<.5){this.land(n);return}}else ot<.4&&this.pos.y-at<.55&&i.grab(this)}}else if(this.state==="snack"){let F=this.snack,G=F.x+F.ox,$=F.z+F.oz,at=n.groundAt(G,$),ot=Math.hypot(G-this.pos.x,$-this.pos.z);if(h=G,d=$,f=i.cruise,p=2.6,u=ot>2.4?yu:at+.25+Math.max(0,ot-.4)*.8,ot<2.2?(p=9,this.landing=!0,f=Math.min(f,.5+ot*1.2)):this.landing=!1,ot<1.3&&(F.near+=t),ot<.35&&this.pos.y-at<.5||F.near>1.2&&this.grid.free(this.pos.x,this.pos.z)){this.land(n),F.wait=F.t,this.say("MINE!"),this.path=ot>.3?this.grid.path(this.pos.x,this.pos.z,G,$)||[]:[];return}}else this.state==="cheer"&&(this.circleA+=t*1.4,h=i.center.x+Math.cos(this.circleA+this.i*2)*3,d=i.center.z+Math.sin(this.circleA+this.i*2)*3,u=yu+.6,f=3.2);{let F=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z),G=n.groundAt(a.pos.x,a.pos.z);F<.85&&this.pos.y-G<1.4&&(u=Math.max(u,G+1.4),f*=.6)}let x=h-this.pos.x,m=d-this.pos.z,g=0,v=0;{let F=Math.hypot(x,m)||1;x/=F,m/=F}for(let F of o){if(F===this||F.carrying)continue;let G=this.pos.x-F.pos.x,$=this.pos.z-F.pos.z,at=Math.hypot(G,$),ot=this.pos.y-F.pos.y;if(at<1&&at>.001&&Math.abs(ot)<.8&&!this.landing&&(x+=G/at*(1-at)*1.6,m+=$/at*(1-at)*1.6),at<.75&&Math.abs(ot)<.6){let Gt=at>.001?(.75-at)/at:0;g+=G*Gt,v+=$*Gt,(ot>.02||Math.abs(ot)<=.02&&this.i>F.i)&&(u=Math.max(u,F.pos.y+.75))}}let b=Math.atan2(x,m),y=Ni(b-this.heading),T=this.landing?7:3.2,S=ee.clamp(y*p,-T,T);this.turn+=(S-this.turn)*Math.min(1,t*(this.landing?14:6)),this.heading=Ni(this.heading+this.turn*t);let A=f*(1-Math.min(.45,Math.abs(y)*.25));this.speed+=(A-this.speed)*Math.min(1,t*(this.landing?4:1.8));let _=Math.sin(this.heading)*this.speed,w=Math.cos(this.heading)*this.speed;if(l){let F=.6+l.gust*.4*Math.sin(e*.9+this.i*1.3)+.2*Math.sin(e*2.3),G=this.state==="chase"?l.strength*(this.landing?.35:1):l.strength*.4;_+=l.x*G*F,w+=l.z*G*F}if(this.pos.x+=(_+g*2.5)*t,this.pos.z+=(w+v*2.5)*t,this.vx=_,this.vz=w,this.landing){let F=this.state==="chase"&&this.plan&&this.plan.walk?this.plan.land:[r.pos.x,r.pos.z],G=F[0]-this.pos.x,$=F[1]-this.pos.z,at=Math.hypot(G,$);if(at>.001){let ot=Math.min(at,t*.9);this.pos.x+=G/at*ot,this.pos.z+=$/at*ot}}let R=ee.clamp((u-this.pos.y)*2.4,-2.6,1.8);this.vy+=(R-this.vy)*Math.min(1,t*4),this.pos.y+=this.vy*t;let C=n.heightAt(this.pos.x,this.pos.z);this.pos.y<Math.max(C,0)+.32&&(this.pos.y=Math.max(C,0)+.32,this.vy=Math.max(0,this.vy));let N=this.m;N.body.rotation.z=ee.clamp(-this.turn*.3,-.75,.75),N.body.rotation.x=ee.clamp(-this.vy*.18,-.5,.45);let k=ee.clamp(.25+Math.max(0,this.vy)*.5+Math.abs(this.speed-A)*.4+(this.state==="chase"&&this.t<1?.6:0)+(this.carrying?.5:0),.15,1);this.flapAmp+=(k-this.flapAmp)*Math.min(1,t*3);let P=Math.sin(this.flapPhase);this.flapPhase+=t*(7+6*this.flapAmp);let L=Math.sin(this.flapPhase);P>0&&L<=0&&this.flapAmp>.45&&this.audio.flap(this.flapAmp*.6,this.pan||0);let U=.12;if(this.fold=Math.max(0,this.fold-t*4),this.wingPose(L,U),this.windT>0&&(this.windT-=t,N.body.rotation.x+=Math.sin(this.t*40)*.25,N.body.rotation.z+=Math.sin(this.t*31)*.2),N.legs.visible=this.pos.y-C<1,this.squawkT>0){this.squawkT-=t;let F=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);N.beakBot.rotation.x=.55*F,N.beakTop.rotation.x=-.18*F,N.head.rotation.x=-.3*F}else N.beakBot.rotation.x=0,N.beakTop.rotation.x=0,N.head.rotation.x=0;this.offCanopies(n),this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let V=Math.max(C,0)+.015,Z=this.pos.y-V;this.shadow.position.set(this.pos.x,V,this.pos.z),this.shadow.scale.setScalar(ee.clamp(1.1-Z*.12,.6,1.1)),this.shadow.material.opacity=ee.clamp(.32-Z*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}stooping(t,e){let{world:i,item:n,kid:r,speedScale:a}=e,o=this.m,l=this.stoop;l.t+=t;let c=n.pos.x,h=n.pos.z,d=n.pos.y+.25,u=this.detour(i,c,h).detour||this.underCover(i,c,h),f=i.groundAt(r.pos.x,r.pos.z),p=Math.hypot(r.pos.x-c,r.pos.z-h)<.7||Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<.6&&this.pos.y-f<1.4,x=Math.atan2(c-this.pos.x,h-this.pos.z);if(this.heading=Ni(this.heading+ee.clamp(Ni(x-this.heading),-6*t,6*t)),this.turn=0,l.t<l.pause){if(u||p){this.stoop=null,this.plan.dive=!1;return}this.speed*=Math.max(0,1-t*6),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.pos.y+=Math.sin(l.t*18)*.25*t+.35*t,this.vx=this.vz=0,this.vy=0,this.flapAmp=1,this.flapPhase+=t*20,this.fold=0,this.wingPose(Math.sin(this.flapPhase),.35),o.body.rotation.x=-.35,o.body.rotation.z=0,o.beakBot.rotation.x=.4,o.head.rotation.x=.35}else{if(l.go||(l.go=!0,this.audio.diveDrop(this.pan||0)),u){let w=this.pos.x-c,R=this.pos.z-h;this.plan.dive=!1,this.spinOut(w,R,"umbrella"),this.audio.bonk(this.pan||0);return}if(p){this.stoop=null,this.plan.dive=!1,this.vy=1.2;return}let b=c-this.pos.x,y=d-this.pos.y,T=h-this.pos.z,S=Math.hypot(b,y,T),A=Mu*Math.min(1,.35+(l.t-l.pause)*3)*(a||1),_=Math.min(S,A*t);this.pos.x+=b/S*_,this.pos.y+=y/S*_,this.pos.z+=T/S*_,this.vx=b/S*A,this.vz=T/S*A,this.vy=y/S*A,this.speed=Math.hypot(this.vx,this.vz),this.fold=Math.min(.8,this.fold+t*6),this.flapAmp=.1,this.wingPose(0,.05),o.body.rotation.x=.85,o.body.rotation.z=0,o.beakBot.rotation.x=0,o.head.rotation.x=-.2,S-_<.3&&(this.stoop=null,this.vy=0,this.speed=1,this.fold=0,o.body.rotation.x=0,this.pos.y=Math.max(this.pos.y,n.pos.y+.3),e.grab(this))}if(this.stoop&&this.offCanopies(i)==="top"){let b=this.pos.x-c,y=this.pos.z-h;this.plan.dive=!1,this.spinOut(b,y,"umbrella"),this.audio.bonk(this.pan||0)}let m=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.pos.y<m+.32&&(this.pos.y=m+.32),o.legs.visible=this.pos.y-m<1,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let g=m+.015,v=this.pos.y-g;this.shadow.position.set(this.pos.x,g,this.pos.z),this.shadow.scale.setScalar(ee.clamp(1.1-v*.12,.6,1.1)),this.shadow.material.opacity=ee.clamp(.32-v*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t),this.squawkT>0&&(this.squawkT-=t)}offCanopies(t){let e=null;for(let i of t.gullBlocks){if(!i.soft||!i.on())continue;i.y0===void 0&&(i.y0=t.groundAt(i.x,i.z));let n=this.pos.x-i.x,r=this.pos.z-i.z,a=Math.hypot(n,r);if(a>lr+.15)continue;let o=u=>i.y0+2.35-Math.min(u,lr)*.4,l=this.pos.y,c=o(a);if(l>c+.3||l<c-.35)continue;let h=Math.hypot((this.prevX??this.pos.x)-i.x,(this.prevZ??this.pos.z)-i.z);if((this.prevY??l)>=o(h)-.1)this.pos.y=c+.3,this.vy<0&&(this.vy=0),e="top";else if(h>=lr+.05||a>lr){let u=(lr+.17)/Math.max(a,.001);this.pos.x=i.x+(a>.001?n*u:lr+.17),this.pos.z=i.z+(a>.001?r*u:0),e=e||"side"}else this.pos.y=c-.35,this.vy>0&&(this.vy=0),e=e||"under"}return e&&(this.canopyHits=(this.canopyHits||0)+1),e}underCover(t,e,i){for(let n of t.gullBlocks)if(n.on()&&Math.hypot(e-n.x,i-n.z)<n.r+.1)return!0;return!1}detour(t,e,i){let n=this.pos.x,r=this.pos.z,a=e-n,o=i-r,l=Math.hypot(a,o);if(l<.5)return[e,i];let c=a/l,h=o/l,d=null,u=1e9;for(let T of t.gullBlocks){if(!T.on()||Math.hypot(e-T.x,i-T.z)<T.r+.1)continue;let S=T.r+.45,A=T.x-n,_=T.z-r,w=A*c+_*h;if(w<-S*.5||w>l+S*.3)continue;let R=A*-h+_*c;Math.abs(R)>S||w<u&&(u=w,d={b:T,side:R,r:S,cx:A,cz:_})}if(!d)return[e,i];let{b:f,side:p,r:x}=d,m=Math.abs(p)<.05?this.i%2?1:-1:-Math.sign(p),g=-h*m,v=c*m,b=[f.x+g*(x+.25),f.z+v*(x+.25)];return Math.hypot(n-f.x,r-f.z)<x+.6&&(b[0]+=c*x,b[1]+=h*x),b.detour=!0,b}wingPose(t,e=.12){let i=this.fold;for(let n of this.m.wings){let r=n.s;n.inner.rotation.set(0,r*1.75*i,r*((e+t*.75*this.flapAmp)*(1-i)+.1*i)),n.outer.rotation.set(0,r*2.4*i,r*(Math.sin(this.flapPhase-.7)*.6*this.flapAmp-.05)*(1-i))}}land(t){let e=this.plan;this.walking=!0,this.path=this.state==="chase"&&e&&e.path?e.path.slice():[],this.pos.y=t.groundAt(this.pos.x,this.pos.z)+.34,this.vy=0,this.speed=0,this.turn=0,this.audio.flap(.4,this.pan||0)}walk(t,e){let{world:i,item:n,speedScale:r,kid:a}=e,o=this.plan,l=this.m,c=this.state==="chase",h=this.state==="block",d=this.state==="snack",u=c?o.walkSpeed*r*this.walkScale:h||d?1.5:aM,f=!1;if(this.vx=0,this.vz=0,h){this.blockT+=t;let g=n.pos.x-a.pos.x,v=n.pos.z-a.pos.z,b=Math.hypot(g,v)||1,y=((a.pos.x-this.home[0])*g+(a.pos.z-this.home[1])*v)/b>.3,T=!(n.state==="ready"||n.state==="pop");if(y||T||this.blockT>12)this.state="roam",this.roamWalkT=1+Math.random()*2,this.path=[];else{let S=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z);S<1.7&&!this.blockSaid&&(this.blockSaid=!0,this.say("MINE!"));let A=a.pos.x+g/b*1,_=a.pos.z+v/b*1,w=A-this.home[0],R=_-this.home[1],C=Math.hypot(w,R);C>.7&&(A=this.home[0]+w/C*.7,_=this.home[1]+R/C*.7),S>3&&(A=this.home[0],_=this.home[1]),this.path=Math.hypot(A-this.pos.x,_-this.pos.z)>.12&&this.grid.free(A,_)?[[A,_]]:[],this.path.length||(this.heading=Ni(this.heading+Ni(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.heading)*Math.min(1,t*6)))}}if(d){if(!this.path.length){let g=this.snack;g.wait>90&&(g.wait=g.t),this.heading=Ni(this.heading+Ni(Math.atan2(g.x-this.pos.x,g.z-this.pos.z)-this.heading)*Math.min(1,t*6))}}else if(!c&&!h){this.roamWalkT-=t;let g=this.pos.x-a.pos.x,v=this.pos.z-a.pos.z,b=Math.hypot(g,v);if(this.roamWalkT<=0||b<1.3){if(this.roamWalkT>0&&Math.random()<.6&&this.audio.gullCall(this.voice*1.1,this.pan||0,.45,this.i),this.takeOff(),this.wp=null,this.t=0,b<1.3){let y=b>.001?g/b:1,T=b>.001?v/b:0;this.heading=Math.atan2(y,T),this.wp={x:this.pos.x+y*3.5,z:this.pos.z+T*3.5,y:gs}}return}if(!this.path.length&&(this.idleT-=t,this.idleT<=0)){this.idleT=.8+Math.random()*2.2;for(let y=0;y<12;y++){let T=Math.random()*Math.PI*2,S=.6+Math.random()*1.8,A=this.pos.x+Math.cos(T)*S,_=this.pos.z+Math.sin(T)*S;if(!this.grid.free(A,_)||i.coast(A,_)<.5||Math.hypot(A-a.pos.x,_-a.pos.z)<1.8||(n.state==="ready"||n.state==="pop")&&Math.hypot(A-n.pos.x,_-n.pos.z)<Math.max(2.5,this.keepOff||0))continue;let R=this.grid.path(this.pos.x,this.pos.z,A,_);if(R&&R.length){this.path=R;break}}}}if(this.path.length){let g=this.path[0],v=g[0]-this.pos.x,b=g[1]-this.pos.z,y=Math.hypot(v,b),T=0,S=0,A=h?[]:[{x:a.pos.x,z:a.pos.z,r:.8}];for(let _ of e.gulls)_!==this&&_.walking&&A.push({x:_.pos.x,z:_.pos.z,r:.55});for(let _ of A){let w=_.x-this.pos.x,R=_.z-this.pos.z,C=Math.hypot(w,R);if(C>_.r||C<.001||(w*v+R*b)/Math.max(y,.001)<-.1)continue;let N=Math.sign(w*b-R*v)||1,k=(_.r-C)/_.r*1.5;T+=b/Math.max(y,.001)*N*k-w/C*k*.5,S+=-v/Math.max(y,.001)*N*k-R/C*k*.5}if(y<(T||S?.2:.06))this.path.shift();else{if(T||S){let P=v/y+T,L=b/y+S,U=Math.hypot(P,L)||1;v=P/U,b=L/U,y=Math.max(y,.3)}else v/=y,b/=y;let _=Math.atan2(v,b),w=Ni(_-this.heading);this.heading=Ni(this.heading+w*Math.min(1,t*10));let R=u*(1-Math.min(.6,Math.abs(w)/Math.PI));this.speed+=(R-this.speed)*Math.min(1,t*8);let C=Math.min(y,this.speed*t),N=this.pos.x+v*C,k=this.pos.z+b*C;this.grid.free(N,k)||!this.grid.free(this.pos.x,this.pos.z)?(this.pos.x=N,this.pos.z=k):this.grid.free(N,this.pos.z)?this.pos.x=N:this.grid.free(this.pos.x,k)&&(this.pos.z=k),this.vx=v*this.speed,this.vz=b*this.speed,f=!0}}if(c&&!this.path.length){let g=n.pos.x-this.pos.x,v=n.pos.z-this.pos.z,b=Math.hypot(g,v);if(b>.05){let y=Math.min(b,u*t);this.pos.x+=g/b*y,this.pos.z+=v/b*y,this.heading=Math.atan2(g,v),f=!0}}c&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<.4&&e.grab(this);let p=i.groundAt(this.pos.x,this.pos.z),x=Math.sin(this.waddle);f&&(this.waddle+=t*(9+this.speed*3));let m=Math.sin(this.waddle);if(f&&x>0!=m>0&&this.audio.patter(this.pan||0),this.pos.y=p+.34+(f?Math.abs(m)*.05:0),l.body.rotation.z=f?m*.16:0,l.body.rotation.x=f?.12:0,l.legs.visible=!0,h?(this.fold=Math.max(.15,this.fold-t*5),this.flapAmp+=(.7-this.flapAmp)*Math.min(1,t*4),this.flapPhase+=t*11,this.wingPose(Math.sin(this.flapPhase)),l.body.rotation.x=-.15):(this.fold=Math.min(1,this.fold+t*5),this.flapAmp+=(.15-this.flapAmp)*Math.min(1,t*3),this.wingPose(0)),this.squawkT>0){this.squawkT-=t;let g=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);l.beakBot.rotation.x=.55*g,l.beakTop.rotation.x=-.18*g,l.head.rotation.x=-.3*g}else{l.beakBot.rotation.x=0,l.beakTop.rotation.x=0;let g=!f&&!c?Math.max(0,Math.sin(this.t*(d?11:5)+this.i))**6*(d?1.1:.9):0;l.head.rotation.x=f?Math.sin(this.waddle*2)*.12:g}this.root.position.copy(this.pos),this.root.rotation.y=this.heading,this.shadow.position.set(this.pos.x,p+.015,this.pos.z),this.shadow.scale.setScalar(1.05),this.shadow.material.opacity=.3,this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}spinning(t,e){let{world:i,item:n}=e,r=this.m;this.t+=t,this.spinT-=t;let a=Math.max(0,this.spinT/.8),o=this.pos.x+this.pvx*a*t,l=this.pos.z+this.pvz*a*t;(!this.walking||this.grid.free(o,l))&&(this.pos.x=o,this.pos.z=l),this.heading=Ni(this.heading+t*16*this.spinDir*(.3+a));let c=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.walking?this.pos.y=i.groundAt(this.pos.x,this.pos.z)+.34:(this.vy=0,this.pos.y=Math.max(c+.32,this.pos.y-t*.4)),this.walking||this.offCanopies(i),this.vx=this.pvx*a,this.vz=this.pvz*a,r.body.rotation.z=Math.sin(this.t*30)*.5*a,r.body.rotation.x=.3*a,this.flapAmp=1,this.flapPhase+=t*22,this.fold=this.walking?Math.max(.3,this.fold-t*4):0,this.wingPose(Math.sin(this.flapPhase),.12),r.beakBot.rotation.x=.45*a,r.head.rotation.x=-.2*a,r.legs.visible=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let h=c+.015,d=this.pos.y-h;this.shadow.position.set(this.pos.x,h,this.pos.z),this.shadow.scale.setScalar(ee.clamp(1.1-d*.12,.6,1.1)),this.bubbleT>0&&(this.bubbleT-=t),this.spinT<=0&&(this.spinT=0,r.body.rotation.z=0,r.beakBot.rotation.x=0,this.walking&&this.state==="chase"?this.path=this.grid.path(this.pos.x,this.pos.z,n.pos.x,n.pos.z)||[]:this.walking&&(this.path=[]))}placeBubble(t,e,i){let n=this.bubbleT>0;this.bubble.classList.toggle("on",n);let r=new D(this.pos.x,this.pos.y+.55,this.pos.z).project(t);if(this.pan=ee.clamp(r.x*.7,-.8,.8),!n)return;let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*i,l=1.15-this.bubbleT,c=l<.18?.4+l/.18*.75:l<.3?1.15-(l-.18)/.12*.15:1,h=this.bubble.offsetWidth,d=this.bubble.offsetHeight,u=ee.clamp(a,h/2+6,e-h/2-6),f=Math.max(d+8,o-14);this.bubble.style.transform=`translate(${(u-h/2).toFixed(1)}px, ${(f-d-12).toFixed(1)}px) scale(${c.toFixed(3)}) rotate(${this.i%2?4:-4}deg)`}};var cM=`<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`,hM=`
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
`,uM={walk:"Tap the sand to walk there",item:"Get the mystery thing before the gulls do!",mine:'The gulls shout "MINE!" when they want it. Hurry!',umbrella:"Tap the umbrella. Flying gulls have to go round it.",walker:"Watch this gull: it lands and walks. Walkers have to go round rocks.",poop:"Eww, gull poop! It is slippery, so walk round it.",shoo:"Tap a gull to shoo it away!",shield:"Gulls can poop on you! Open an umbrella and stand under it.",blocker:"A cheeky gull is in your way! Walk round it, or tap it to shoo it.",castle:"Sandcastles are in the way. Find a gap to get through!",palm:"Flying gulls have to go round palm trees.",bridge:"You cannot walk in the water. Tap the bridge to put it down!",gate:"The fence is in the way. Tap the gate to open it!",lifeguard:"Flying gulls have to go round the lifeguard chair.",pool:"Tide pools are too deep to walk through. Go round!",wind:"It is windy! The wind blows the gulls about.",mud:"Mud is sticky and slow! Tap the sand to go round it.",wade:"You can splash through shallow water, but it is slow.",boardwalk:"Wooden paths are fast! Walk along them.",dune:"Soft sand is a bit slow. Hard sand is quicker.",dive:"Look out, a gull is diving! When one stops in the air, hurry!",diveShield:"An open umbrella over the prize bounces a diving gull off!",pinwheel:"New! A pinwheel. Tap it, then tap the sand to throw it. It scares gulls away once!",brolly:"New! Your own umbrella. Tap it, then tap the sand. Flying gulls must go round it.",chips:"New! A bag of chips. Throw it and the gulls go for the chips instead!"},$l=class{constructor(){let t=document.createElement("style");t.textContent=hM,document.head.appendChild(t),this.el=document.createElement("div"),this.el.className="coach",this.el.innerHTML=`<div class="dim"></div><div class="ping"></div><div class="hand">${cM}</div><div class="say"></div>`,document.body.appendChild(this.el),this.dim=this.el.querySelector(".dim"),this.hand=this.el.querySelector(".hand"),this.ping=this.el.querySelector(".ping"),this.sayEl=this.el.querySelector(".say"),this.v=new D,this.target=null}show(t,e){this.sayEl.textContent=uM[t]||"",this.target=e,this.el.classList.add("on")}hide(){this.el.classList.remove("on"),this.target=null}place(t,e,i){if(!this.target)return;let n=this.target();if(!n)return;let r,a;n.sx!==void 0?(r=n.sx,a=n.sy):(this.v.copy(n).project(t),r=(this.v.x*.5+.5)*e,a=(-this.v.y*.5+.5)*i);let o=Math.max(60,Math.min(e,i)*.13);this.dim.style.background=`radial-gradient(circle at ${r.toFixed(0)}px ${a.toFixed(0)}px, rgba(30,20,10,0) ${o.toFixed(0)}px, rgba(30,20,10,.42) ${(o+40).toFixed(0)}px)`,this.ping.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;let l=this.hand.offsetWidth||64;this.hand.style.left=`${(r-l*.44).toFixed(1)}px`,this.hand.style.top=`${(a-l*.07-10).toFixed(1)}px`}};var dM=1.5,fM=6,pM=20,mM=[1,.8,.65,.5,.4,.3],gM=.2,xM=.8,_M=[1,.55,.35,.2,.1,.05],yM=.08,wp={little:{reaction:1.6,margin:[1.9,1.05],minD:.8,cruise:[3.2,4],walk:[1.3,1.7],walkChance:.35,toggle:1.8,rubber:.85,win:.08,loss:.18,mercy:1.5,mercy1:.8,spot:[.6,.35]},big:{reaction:.7,margin:[1.9,.62],minD:.3,cruise:[4,5.6],walk:[1.7,2.2],walkChance:.5,toggle:1.1,rubber:0,win:.09,loss:.15,mercy:1.2,mercy1:.4,spot:[.28,.18]}},Jl=class{constructor({scene:t,world:e,grid:i,kid:n,audio:r,hud:a,fx:o}){this.scene=t,this.world=e,this.grid=i,this.kid=n,this.audio=r,this.hud=a,this.fx=o,this.mode="little",this.d=.3,this.beach=0,this.n=0,this.run=1,this.visit=0,this.onLevel=null,this.gulls=[],this.item={m:null,pos:new D,state:"none",t:0,shape:0},this.kidScore=0,this.streak=0,this.phase="idle",this.wait=0,this.lastSpot=null,this.hints=[],this.tapped=!1,this.running=!1,this.coach=new $l,this.tut={active:!1,done:new Set,step:null,round:0},this.poop=new ma(t,e,r,o),this.tier=uu(0),this.assist=0,this.help=new Gl(this)}get paused(){return!!this.tut.step}get waitsForToggle(){return!!this.wantToggle}get wantToggle(){let t=this.tut.step&&this.tut.step.id;return t==="umbrella"||t==="shield"||t==="diveShield"?"umbrella":t==="bridge"||t==="gate"?t:null}nextIntro(){let t=this.level,e=this.tut.done,i=this.world,n=(l,c,h=.8)=>{let d=new D(l,Math.max(i.heightAt(l,c),0)+h,c);return()=>d},r=l=>t.things.find(c=>c.t===l),a=l=>i.toggles.find(c=>c.kind===l&&!c.on),o=[];if(r("castle")){let l=r("castle");o.push(["castle",n(l.x,l.z)])}if(t.stream&&a("bridge")){let l=a("bridge");o.push(["bridge",n(l.tapX??l.x,l.tapZ??l.z,l.tapY||.3)])}if(t.fence&&a("gate")){let l=a("gate");o.push(["gate",n(l.x,l.z,l.tapY||.4)])}if(r("palm")){let l=r("palm");o.push(["palm",n(l.x,l.z,1.6)])}if(r("lifeguard")){let l=r("lifeguard");o.push(["lifeguard",n(l.x,l.z,1.4)])}if(t.pools){let l=t.pools[0];o.push(["pool",n(l.x,l.z,.1)])}if(t.mud){let l=t.mud[0];o.push(["mud",n(l.x,l.z,.1)])}if(t.shallows){let l=t.shallows[0];o.push(["wade",n(l.x,l.z,.05)])}if(t.walks){let l=t.walks[0].pts,c=l[0],h=l[1];o.push(["boardwalk",n((c[0]+h[0])/2,(c[1]+h[1])/2,.15)])}if(t.soft){let l=t.soft[0];o.push(["dune",n(l.x,l.z,.2)])}t.wind&&o.push(["wind",()=>this.gulls[0]?this.gulls[0].pos:null]);for(let l of this.help.unlocked(this.n))o.push([l,()=>this.help.screenOf(l)]);return o.find(([l])=>!e.has(l))}get waitsForGull(){return!!this.tut.step&&this.tut.step.id==="shoo"}get tipFresh(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)<dM}teach(t,e,i=!1){return!(this.tut.active||i)||this.tut.done.has(t)||this.tut.step||i&&!this.running||this.phase==="beachEnd"||this.endKind?!1:(this.tut.step={id:t,target:e},this.tut.shown=0,this.coach.show(t,e),this.audio.tap(),!0)}learned(...t){let e=this.tut.step;!e||!t.includes(e.id)||(this.tut.done.add(e.id),this.tut.step=null,this.coach.hide())}get tipStale(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)>=fM}skipTip(){let t=this.tut.step;t&&this.learned(t.id)}recover(){this.tut.step=null,this.coach.hide()}onWalk(){this.learned("walk","item","mine","walker","poop","blocker","castle","palm","lifeguard","pool","wind","mud","wade","boardwalk","dune","dive","diveShield")}replayTips(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}resetHowTo(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}get M(){return wp[this.mode]}get level(){return this.L||fi[this.beach]}setMode(t){wp[t]&&(this.mode=t)}newRun(t=Math.floor(Math.random()*2**31)){this.run=t>>>0||1,this.d=.3,this.assist=0,this.resetHowTo(),this.L=null}loadBeach(t){t=Math.max(0,Math.floor(t)),this.visit=t===this.n&&this.L?this.visit+1:0,this.n=t,this.beach=Math.min(t,fi.length-1);let e=this.mode==="little",i=t===0&&["walk","item","mine","umbrella","walker"].some(l=>!this.tut.done.has(l)),n,r=null;t<Di?n=lp(fi[t],{beach:t,lap:0,little:e,teaching:i,coast:(l,c,h)=>di.prototype.coast.call({flip:h},l,c)}):(r=this.pre&&this.pre.take(t,this.run,this.visit,e)||gp(t,{run:this.run,visit:this.visit,little:e}),n=r.L),this.L=n,this.made=r,this.tier=uu(t,!e),this.poop.clear(),this.world.load(n),this.help.reset(t),this.details&&this.details.reset(),r&&this.grid.adopt(r.grid),this.grid.rebuild(),this.kid.place(n.kid.x,n.kid.z);for(let l of this.gulls)l.dispose(this.scene);let a=n.mirrored?du.map(l=>({x:l.z,z:l.x})):du,o=n.gulls.concat(a).slice(0,Math.max(3,this.tier.gulls));this.gulls=o.map((l,c)=>new Zl(this.scene,c,{x:l.x*.82,z:l.z*.82},this.audio,this.grid)),this.gulls.forEach(l=>this.nextPoop(l,!0)),this.tut.step=null,this.coach.hide(),this.tut.active=i,this.tut.round=0,this.clearItem(),this.kidScore=0,this.streak=0,this.hud.score(0,0),this.hud.level(t+1),this.audio.setWind(!!n.wind),this.makeHints(),this.phase="after",this.wait=1.2,this.onLevel&&this.onLevel(t),this.prefetch()}prefetch(){if(this.pre===void 0&&(this.pre=typeof Worker>"u"?null:new ql),!this.pre)return;let t=this.mode==="little";this.n+1>=Di&&this.pre.ask(this.n+1,this.run,0,t),this.n>=Di&&this.pre.ask(this.n,this.run,this.visit+1,t)}clearItem(){let t=this.item;t.m&&(this.scene.remove(t.m.root),this.scene.remove(t.m.shadow),t.m.dispose()),t.m=null,t.state="none"}pickSpot(){let t=this.level,e=t.spawn,i=this.kid.pos,n=this.grid,r=this.world,a=this.mode==="big"&&this.tier.n>=1,o=this.terrain&&!this.tut.active&&Math.random()<(a?.92:.8)?a?9:6:1,l=[],c=n.flood(i.x,i.z,n.best),h=null;for(let u=0;u<160&&l.length<o;u++){let f=(Math.random()*2-1)*6.4,p=(Math.random()*2-1)*6.4;if(!n.free(f,p,n.best)||r.coast(f,p)<.9||e.prefer&&Math.random()<(e.preferChance||0)&&!e.prefer(f,p)&&u<120)continue;let x=Math.hypot(f-i.x,p-i.z);if(x<e.near||x>e.far||this.lastSpot&&Math.hypot(f-this.lastSpot[0],p-this.lastSpot[1])<2||u<130&&this.gulls.some(b=>Math.hypot(f-b.pos.x,p-b.pos.z)<2.6)||r.toggles.some(b=>b.kind==="umbrella"&&Math.hypot(f-b.x,p-b.z)<1.6)||r.speedAt(f,p)<.95&&u<140)continue;let m=n.routeFrom(c,f,p);if(!m)continue;let g=m[m.length-1];if(Math.hypot(g[0]-f,g[1]-p)>.2)continue;let v=0;o>1&&(h=h||n.flood(i.x,i.z,n.best,!0),v=n.pathTime(i.x,i.z,m)-n.pathTime(i.x,i.z,n.routeFrom(h,f,p))),l.push({x:f,z:p,gap:v})}if(l.length){let u=l.reduce((f,p)=>p.gap>f.gap?p:f);return u.gap>(a?.4:.6)?[u.x,u.z]:[l[0].x,l[0].z]}return n.nearestFree(0,0,n.best)||[0,0]}luckSpot(){let t=this.mode,e=this.level.spawn,i=this.kid.pos,n=this.grid,r=this.world;if(t!=="big"||this.tut.active||this.tier.n<2||this.streak>=2||this.lastLuck||Math.random()>yM)return null;let a=this.gulls.filter(l=>l.state==="roam"&&l.spinT<=0&&!l.carrying&&r.coast(l.pos.x,l.pos.z)>.8&&(l.walking||l.pos.y-r.groundAt(l.pos.x,l.pos.z)<2.5));if(!a.length)return null;let o=a[Math.floor(Math.random()*a.length)];for(let l=0;l<40;l++){let c=Math.random()*Math.PI*2,h=.8+Math.random()*.7,d=o.pos.x+Math.cos(c)*h,u=o.pos.z+Math.sin(c)*h;if(!(!n.free(d,u,n.best)||r.coast(d,u)<.9||r.speedAt(d,u)<.95)&&!(Math.hypot(d-i.x,u-i.z)<e.near)&&!r.toggles.some(f=>f.kind==="umbrella"&&Math.hypot(d-f.x,u-f.z)<1.6))return{x:d,z:u,g:o}}return null}get slack(){if(this.tut.active)return 1;let t=this.mode==="big",e=this.n<Di?(t?_M:mM)[this.n]:t?Math.max(0,.15-.0125*(this.n-Di+1)):gM;return t||(e=Math.max(e,xM)),this.streak===2&&(e=Math.min(1,e+(t?.15:.3))),e}get terrain(){let t=this.level;return!!(t.mud||t.shallows||t.soft||t.walks)}spawn(){this.clearItem();let t=this.item,e=this.luckSpot();this.luck=e?e.g:null,this.lastLuck=!!e;let[i,n]=e?[e.x,e.z]:this.pickSpot();this.lastSpot=[i,n],t.shape=(t.shape+1+Math.floor(Math.random()*(ru-1)))%ru,t.m=Zf(t.shape),t.m.mat.color.setHSL(Math.random(),.85,.62),t.m.mat.emissive.copy(t.m.mat.color).multiplyScalar(.35),this.scene.add(t.m.root),this.scene.add(t.m.shadow),t.ground=this.world.groundAt(i,n),t.pos.set(i,t.ground+.35,n),t.state="pop",t.t=0,t.m.root.scale.setScalar(.01),t.m.root.position.copy(t.pos),t.m.shadow.position.set(i,t.ground+.014,n),this.audio.pop(),this.fx.ring(i,t.ground+.03,n);let r=this.M,a=this.d,o=this.grid,l=this.kid.pos,c=L=>L&&Math.hypot(L[L.length-1][0]-i,L[L.length-1][1]-n)<.3,h=this.world.toggles.filter(L=>(L.kind==="bridge"||L.kind==="gate")&&!L.on).length||1,d,u=0,f,p=o.path(l.x,l.z,i,n);if(c(p))d=o.length(l.x,l.z,p),f=o.pathTime(l.x,l.z,p)/vi;else{let L=o.path(l.x,l.z,i,n,o.best);d=o.length(l.x,l.z,L),u=h,f=o.pathTime(l.x,l.z,L)/vi+r.toggle*u}let x=f;if(this.terrain){let L=o.fastPath(l.x,l.z,i,n);if(c(L)&&(x=Math.min(x,o.pathTime(l.x,l.z,L)/vi)),this.world.toggles.some(U=>(U.kind==="bridge"||U.kind==="gate")&&!U.on)){let U=o.fastPath(l.x,l.z,i,n,o.best);c(U)&&(x=Math.min(x,o.pathTime(l.x,l.z,U)/vi+r.toggle*h))}}let m=this.slack,g=r.reaction+x+(f-x)*m,v=1+(this.tier.speed-1)*(this.mode==="little"?.5:1);this.cruise=ee.lerp(r.cruise[0],r.cruise[1],a)*v;let b=ee.lerp(r.walk[0],r.walk[1],a)*v,y=this.tut.active?++this.tut.round:0,T=y>=3&&!this.tut.done.has("walker");this.planGulls(i,n,b,y,T);let S=ee.lerp(r.margin[0],r.margin[1],a)*(this.mode==="big"?1-Math.min(.18,.03*this.tier.n):1),A=g*S,_=y?null:this.pickBlocker(i,n,p||o.path(l.x,l.z,i,n,o.best));_&&(A+=.4),this.streak===2?A+=r.mercy:this.streak===1&&(A+=r.mercy1),A+=this.assist,y===1?A+=6:y===2?A+=1.5:T&&(A+=2.5);let w=this.gulls.map(L=>L===_?99:L.timeLeft(t,this.cruise)+.6);this.spotAt=w.map((L,U)=>this.gulls[U]===this.luck?0:ee.clamp(A-L,r.minD,9));for(let L of this.gulls)L.flyScale=1,L.walkScale=1,L.fixedSpot=!1;y>=2&&this.teachingGull(A,w,T,b);let R=this.spotAt.map((L,U)=>U).sort((L,U)=>this.spotAt[L]-this.spotAt[U]),C=this.mode==="big"?Math.max(.35,1-.12*this.tier.n):1;R.forEach((L,U)=>{U&&this.gulls[L]!==this.luck&&(this.spotAt[L]+=U*(.3+Math.random()*.5)*C)}),this.arriveAt=this.spotAt.map((L,U)=>L+w[U]);let N=this.gulls.map((L,U)=>U).sort((L,U)=>this.arriveAt[L]-this.arriveAt[U]);this.reactAt=[],N.forEach((L,U)=>{this.reactAt[L]=r.spot[0]+Math.random()*.15+U*(r.spot[1]+Math.random()*.2)}),this.luck&&(this.reactAt[this.gulls.indexOf(this.luck)]=.25),this.gulls.forEach(L=>{L.keepOff=Math.hypot(L.pos.x-i,L.pos.z-n),L.wp&&Math.hypot(L.wp.x-i,L.wp.z-n)<Math.max(2.5,L.keepOff)&&(L.wp=null)});let k=Math.min(...this.spotAt),P=Math.min(...w);this.roundT=0,this.phase="round";for(let L of this.gulls)L.hoverT=0;this.debug={kidETA:+g.toFixed(2),gullETA:+P.toFixed(2),D:+k.toFixed(2),d:+a.toFixed(2),toggles:u,naive:+f.toFixed(2),quick:+x.toFixed(2),slack:m,luck:!!this.luck,walkers:this.gulls.filter(L=>L.plan.walk).length,gulls:this.gulls.length,tier:this.tier.n,blocker:!!_}}pickBlocker(t,e,i){let n=this.tier.block*(this.mode==="little"?.6:1);if(!n||Math.random()>n||!i||i.length<3||this.gulls.length<4)return null;let r=this.kid.pos,a=this.grid.length(r.x,r.z,i);if(a<3.5)return null;let o=0,l=r.x,c=r.z,h=null,d=a*(.4+Math.random()*.15);for(let x of i)if(o+=Math.hypot(x[0]-l,x[1]-c),l=x[0],c=x[1],o>=d){h=x;break}if(!h||!this.grid.free(h[0],h[1]))return null;let u=o/vi+this.M.reaction*.5,f=null,p=1e9;for(let x of this.gulls){if(x.spinT>0||x.state!=="roam"||x===this.luck)continue;let m=Math.hypot(h[0]-x.pos.x,h[1]-x.pos.z)/(this.cruise*.9)+.8;m<u-.4&&m<p&&(p=m,f=x)}return f&&(f.plan={walk:!1},f.blockAt(h[0],h[1],this.world)),f}nextPoop(t,e=!1){let i=this.tier.poop*(this.mode==="little"?.55:1);t.poopT=i?60/i*(e?.3+Math.random():.6+Math.random()*.8):1e9,t.aimNext=Math.random()<this.tier.aim*(this.mode==="little"?.5:1),t.aimWait=0,t.bomb=!1,t.poopArmed=!1}poopTick(t,e){if(!this.tier.poop||this.tut.active)return;let i=!t.walking&&(t.state==="roam"||t.state==="chase")&&!t.carrying;if(t.spinT>0||!i){t.poopArmed&&this.nextPoop(t);return}if(t.poopArmed){if(t.windT>0)return;this.poop.drop(t.pos.x,t.pos.y-.15,t.pos.z,t.vx*.6,t.vz*.6,t.pan||0),this.nextPoop(t);return}if(t.poopT-=e,t.poopT>0)return;let n=t.pos.y-Math.max(this.world.heightAt(t.pos.x,t.pos.z),0);if(n<1)return;let r=ma.fallTime(n),a=.45,o=r+a,l=t.pos.x+t.vx*a+t.vx*.6*r,c=t.pos.z+t.vz*a+t.vz*.6*r,h=this.kid,d=h.moving?h.speed:0,u=h.pos.x+Math.sin(h.heading)*d*o,f=h.pos.z+Math.cos(h.heading)*d*o,p=this.item,x=!1;t.aimNext?Math.hypot(l-u,c-f)<.45?x=!0:(t.aimWait+=e,t.state==="roam"&&!t.bomb&&this.tier.n>=3&&t.aimWait>.5&&(t.bomb=!0,t.wp=null),t.aimWait>6&&this.nextPoop(t)):this.world.heightAt(l,c)>.05&&Math.hypot(l-u,c-f)>1&&Math.hypot(l-h.pos.x,c-h.pos.z)>1&&!(p.m&&Math.hypot(l-p.pos.x,c-p.pos.z)<.8)?x=!0:t.poopT=.3,x&&(t.poopArmed=!0,t.windT=a,this.audio.hmm(t.pan||0))}delayGull(t,e){let i=this.gulls.indexOf(t);i<0||this.phase!=="round"||!this.arriveAt||(this.arriveAt[i]+=e)}setback(t){if(this.phase!=="round"||!this.arriveAt)return;let e=this.mode==="little"?1:.5;this.gulls.forEach((i,n)=>{(i.state==="roam"||i.state==="chase"&&i.paced&&!i.diving)&&(this.arriveAt[n]+=t*e)})}get canShoo(){return this.tier.shoo||this.waitsForGull}gullAt(t,e,i,n,r,a){let o=null,l=a,c=new D;for(let h of this.gulls){if(h.state==="away"||h.state==="cheer")continue;c.set(h.pos.x,h.pos.y+.1,h.pos.z).project(i);let d=Math.hypot((c.x*.5+.5)*n-t,(-c.y*.5+.5)*r-e);d<l&&(l=d,o=h)}return o}shoo(t){if(!this.canShoo||t.shooAt&&this.clock-t.shooAt<2.5||this.paused&&!this.waitsForGull)return!1;t.shooAt=this.clock;let e=t.pos.x-this.kid.pos.x,i=t.pos.z-this.kid.pos.z;return Math.hypot(e,i)<.1&&(e=Math.random()-.5,i=Math.random()-.5),t.state==="block"&&(t.state="roam",t.roamWalkT=.5),t.spinOut(e,i,"shoo")?(this.audio.tap(),this.learned("shoo","blocker"),!0):!1}contacts(){let t=this.kid;for(let e of this.gulls){if(e.spinT>0||e.carrying||e.state==="away"||e.state==="cheer"||e.pos.y-this.world.groundAt(e.pos.x,e.pos.z)>1)continue;let i=e.pos.x-t.pos.x,n=e.pos.z-t.pos.z,r=Math.hypot(i,n);if(r<.4){let a=r>.001?i/r:1,o=r>.001?n/r:0,l=t.pos.x+a*.45,c=t.pos.z+o*.45;(!e.walking||this.grid.free(l,c))&&(e.pos.x=l,e.pos.z=c),e.state==="block"&&(e.state="roam",e.roamWalkT=.8),e.spinOut(a,o,"bump"),this.audio.bonk(e.pan||0)}}for(let e=0;e<this.gulls.length;e++)for(let i=e+1;i<this.gulls.length;i++){let n=this.gulls[e],r=this.gulls[i];if(n.carrying||r.carrying||Math.abs(n.pos.y-r.pos.y)>.35)continue;let a=r.pos.x-n.pos.x,o=r.pos.z-n.pos.z,l=Math.hypot(a,o);if(l>=.38)continue;let c=l>.001?a/l:1,h=l>.001?o/l:0,d=(.4-l)/2,u=(p,x)=>{let m=p.pos.x+c*d*x,g=p.pos.z+h*d*x;(!p.walking||this.grid.free(m,g))&&(p.pos.x=m,p.pos.z=g)};u(n,-1),u(r,1),(Math.hypot(n.vx-r.vx,n.vz-r.vz)>1||n.state==="chase"||r.state==="chase")&&n.spinOut(-c,-h,"bump")|r.spinOut(c,h,"bump")&&this.audio.bonk(((n.pan||0)+(r.pan||0))/2)}}teachingGull(t,e,i,n){let r=i?this.gulls.findIndex(c=>c.plan.walk):-1;if(r<0&&!this.tut.done.has("mine")&&(r=e.indexOf(Math.min(...e))),r<0)return;let a=this.gulls[r],o=a.plan,l=.3;if(this.spotAt[r]=l,a.fixedSpot=!0,o.walk&&o.fromGround)a.walkScale=ee.clamp(o.walkLen/Math.max(.5,t-l)/n,.35,1);else if(o.walk){a.flyScale=1.5;let c=Math.hypot(o.land[0]-a.pos.x,o.land[1]-a.pos.z)/(this.cruise*1.5)+.6,h=Math.max(.5,t-l-c);a.walkScale=ee.clamp(o.walkLen/h/n,.35,1)}else{let c=Math.hypot(this.item.pos.x-a.pos.x,this.item.pos.z-a.pos.z)/this.cruise;a.flyScale=ee.clamp(c/Math.max(.5,t-l),.35,1)}}planGulls(t,e,i,n,r){let a=this.M;this.toItem=this.grid.flood(t,e);let o=this.gulls.map(h=>h.walking&&this.groundPlan(h,t,e,i)||this.walkPlan(h,t,e,i));this.toItem=null;for(let h of this.gulls)h.plan={walk:!1};if(n===1||n===2)return;let l=this.gulls.map((h,d)=>d).sort(()=>Math.random()-.5);if(r){let h=l.find(d=>o[d]);h!==void 0&&(this.gulls[h].plan=o[h]);return}for(let h of l)o[h]&&Math.random()<(o[h].fromGround?.75:a.walkChance)&&(this.gulls[h].plan=o[h]);let c=(this.tier.dive||0)*(this.mode==="little"?.6:1);for(let h of this.gulls)!h.plan.walk&&!h.walking&&Math.random()<c&&(h.plan.dive=!0)}groundPlan(t,e,i,n){let r=this.toItem?this.grid.routeTo(this.toItem,t.pos.x,t.pos.z):this.grid.path(t.pos.x,t.pos.z,e,i);if(!r||!r.length)return null;let a=r[r.length-1];if(Math.hypot(a[0]-e,a[1]-i)>.3)return null;let o=this.grid.length(t.pos.x,t.pos.z,r);return o>7?null:{walk:!0,fromGround:!0,path:r,walkLen:o,straight:Math.hypot(e-t.pos.x,i-t.pos.z),walkSpeed:n}}walkPlan(t,e,i,n){let r=this.grid,a=this.world,o=Math.hypot(t.pos.x-e,t.pos.z-i),l=(t.pos.x-e)/o,c=(t.pos.z-i)/o;for(let h of[4,3.5,4.5,3,5,2.5,5.5])for(let d of[0,.35,-.35]){let u=Math.cos(d),f=Math.sin(d),p=e+(l*u-c*f)*h,x=i+(c*u+l*f)*h;if(!r.free(p,x)||a.coast(p,x)<.5||a.gullBlocks.some(b=>b.on()&&Math.hypot(p-b.x,x-b.z)<b.r+.3))continue;let m=this.toItem?r.routeTo(this.toItem,p,x):r.path(p,x,e,i);if(!m||!m.length)continue;let g=m[m.length-1];if(Math.hypot(g[0]-e,g[1]-i)>.3)continue;let v=r.length(p,x,m);if(!(v>8))return{walk:!0,land:[p,x],path:m,walkLen:v,walkSpeed:n}}return null}grab(t){if(this.item.state!=="ready")return;let e=this.item;e.state="taken",t.carrying=e.m.root,e.m.shadow.visible=!1,t.takeOff(),t.state="away",t.say("MINE!"),setTimeout(()=>this.audio.laugh(t.voice,t.pan||0,t.i),450);for(let n of this.gulls)n!==t&&(n.state==="chase"||n.state==="roam"||n.state==="block")&&n.goHome();this.kid.stop();let i=!!this.luck;this.kid.setMood(i?"shrug":"wave",1.6),i||(this.streak++,this.d=Math.max(0,this.d-this.M.loss)),this.hud.score(this.kidScore,this.streak),this.phase="after",this.streak>=3?(this.wait=3.2,this.endKind="lost",setTimeout(()=>this.audio.beachLost(),900)):this.wait=2.4}caught(){let t=this.item;t.state="held",t.m.shadow.visible=!1,this.kid.stop(),this.kid.holding=t.m.root,this.kid.setMood("cheer",1.3),this.audio.catchIt(),this.fx.burst(t.pos.x,t.pos.y+.6,t.pos.z,26);for(let e of this.gulls)(e.state==="chase"||e.state==="roam"||e.state==="block")&&e.state==="chase"&&(e.goHome(),Math.random()<.5&&setTimeout(()=>this.audio.gullCall(e.voice*.9,e.pan||0,.5,e.i),300));if(this.kidScore++,this.d=Math.min(1,this.d+this.M.win),this.hud.score(this.kidScore,this.streak),this.phase="after",this.kidScore>=3){this.wait=3.6,this.endKind="won",setTimeout(()=>{this.audio.beachWon(),this.kid.setMood("dance",2.4),this.fx.burst(this.kid.pos.x,this.kid.pos.y+1,this.kid.pos.z,60)},1200);for(let e of this.gulls)setTimeout(()=>{e.takeOff(),e.state="cheer"},1400)}else this.wait=2}toggleAt(t){let e=null,i=1e9,n=new D;for(let r of this.world.toggles){let a=r.tapR;if((r.kind==="bridge"||r.kind==="gate")&&r.on)continue;r.kind==="umbrella"&&!r.on&&(a=.75),n.set(r.tapX??r.x,r.y+(r.kind==="umbrella"?r.on?2.3:1.4:r.tapY),r.tapZ??r.z);let o=t.distanceToPoint(n);o<a&&o<i&&(i=o,e=r)}return e}flip(t){this.tipFresh||t.kind==="gate"&&this.kid&&Math.hypot(this.kid.pos.x-t.x,this.kid.pos.z-t.z)<.6||this.waitsForGull||this.waitsForToggle&&t.kind!==this.wantToggle||(this.paused&&!this.waitsForToggle&&this.onWalk(),t.on=!t.on,t.settled=!1,this.audio.toggle(t.kind,t.on),this.tapped=!0,t.kind==="umbrella"&&this.learned("umbrella","shield","dive","diveShield"),(t.kind==="bridge"||t.kind==="gate")&&this.learned(t.kind),t.hint&&(t.hint.visible=!1),t.kind==="umbrella"&&this.fx.burst(t.x,t.y+2.2,t.z,8))}makeHints(){for(let e of this.hints)this.scene.remove(e),e.material.dispose();this.hints=[];let t=this.hintGeo||(this.hintGeo=new Ii(.55,.68,40).rotateX(-Math.PI/2));for(let e of this.world.toggles){let i=new Yt(t,new we({color:16774864,transparent:!0,opacity:0,depthWrite:!1})),n=e.tapX??e.x,r=e.tapZ??e.z;i.position.set(n,Math.max(this.world.heightAt(n,r),0)+.04,r),e.kind==="umbrella"&&i.scale.setScalar(1.2),i.renderOrder=3,e.hint=i,this.scene.add(i),this.hints.push(i)}}update(t,e,{playing:i,ending:n}){let r=this.item;if(this.tut.active&&this.phase!=="beachEnd"&&!this.tut.round&&!this.kid.moving&&this.teach("walk",()=>new D(this.kid.pos.x-1.3,this.kid.pos.y,this.kid.pos.z-1.3)),this.tut.step&&(this.tut.shown=(this.tut.shown||0)+t,this.tut.shown>pM&&this.tut.step.id!=="walk"&&this.skipTip()),this.paused)return;this.clock=(this.clock||0)+t,this.help.update(t,e),this.kid.avoid=this.gulls.filter(o=>o.spinT<=0&&!o.carrying&&(o.walking||o.pos.y-this.world.groundAt(o.pos.x,o.pos.z)<1)).map(o=>o.pos);let a={world:this.world,item:r,kid:this.kid,gulls:this.gulls,wind:this.level.wind,cruise:this.cruise||3.5,speedScale:1,center:this.kid.pos,grab:o=>this.grab(o)};for(let o of this.gulls){if(a.speedScale=1,o.state==="chase"&&this.M.rubber&&this.kid.moving&&r.state==="ready"){let l=this.kid.remaining()/vi+.2,c=o.timeLeft(r,a.cruise);c<l*this.M.rubber&&(a.speedScale=ee.clamp(c/(l*this.M.rubber),.55,1))}if(o.update(t,e,a),this.running&&this.poopTick(o,t),o.spun&&(this.fx.burst(o.pos.x,o.pos.y+.1,o.pos.z,o.spun==="shoo"?8:12,16513780),o.spun=null,this.details&&this.details.feather(o.pos.x,o.pos.y+.15,o.pos.z)),o.walking&&o.spinT<=0&&(o.vx||o.vz)){let l=this.poop.splatAt(o.pos.x,o.pos.z,.22);l&&(this.poop.smear(l),o.spinOut(o.vx,o.vz,"slip"),this.audio.slip())}o.state==="block"&&o.walking&&this.phase==="round"&&this.teach("blocker",()=>o.pos,!0)}this.contacts();for(let o of this.poop.update(t,this.kid))if(o.kind==="kid")(!this.kid.mood||this.kid.mood==="wipe")&&this.kid.setMood("wipe",1),setTimeout(()=>this.audio.yuck(),150),this.setback(1.2);else if(o.kind==="splat"){let l=this.poop.splats[this.poop.splats.length-1];l&&this.teach("poop",()=>new D(l.x,l.y,l.z),!0)}if(!this.kid.busy&&this.kid.moving&&this.kid.speed>.5){let o=this.poop.splatAt(this.kid.pos.x,this.kid.pos.z,.3);o&&(this.poop.smear(o),this.kid.slip(),this.audio.slip(),this.setback(1))}if(r.m){if(r.t+=t,r.state==="pop"){let o=Math.min(1,r.t/.45);r.m.root.scale.setScalar(o<.7?o/.7*1.25:1.25-(o-.7)/.3*.25),o>=1&&(r.state="ready")}if((r.state==="pop"||r.state==="ready")&&(r.pos.y=r.ground+.38+Math.sin(e*3)*.06,r.m.root.position.copy(r.pos),r.m.spin.rotation.y+=t*1.8,r.m.spin.rotation.x=Math.sin(e*1.3)*.3,r.m.mat.emissiveIntensity=.8+.4*Math.sin(e*5)),r.state==="held"&&(r.m.spin.rotation.y+=t*6,!this.kid.mood)){let o=r.m.root.scale.x-t*3;o<=.02?this.clearItem():r.m.root.scale.setScalar(o)}r.state==="taken"&&(r.m.spin.rotation.y+=t*3)}for(let o of this.world.toggles)if(o.hint&&o.hint.visible){let l=(Math.sin(e*3)+1)/2;o.hint.material.opacity=this.tapped?0:.15+.4*l,o.hint.scale.setScalar((o.kind==="umbrella"?1.2:1)*(.9+.15*l))}if(this.running){if(this.phase==="round")this.roundT+=t,r.state==="ready"&&this.tut.round===1&&this.teach("item",()=>r.pos),this.gulls.forEach((o,l)=>{let c=o.fixedSpot?this.spotAt[l]:Math.min(this.reactAt[l],Math.max(this.M.minD,this.arriveAt[l]-(o.timeLeft(r,this.cruise)+.6)));if(o.state==="roam"&&this.roundT>=c&&r.state==="ready"&&(o.fixedSpot||o.pace(this.arriveAt[l]-this.roundT-.6,r,this.cruise),o.spot(r),this.tut.round>=2&&this.teach("mine",()=>o.pos),this.tier.shoo&&this.teach("shoo",()=>o.pos,!0),o.plan.walk&&this.teach("walker",()=>o.pos)),o.state==="chase"&&o.paced&&!o.diving&&!o.walking&&r.state==="ready"){let h=this.arriveAt[l]-this.roundT-(o.timeLeftNoSpin(r,this.cruise*o.flyScale)+.55);h<=0?(o.circleT=0,o.diving=!0):o.circleT=h}if(o.landedNow&&(o.landedNow=!1,this.teach("walker",()=>o.pos)),o.diveSeen){o.diveSeen=!1;let h=this.world.toggles.find(d=>d.kind==="umbrella");this.tut.done.has("dive")?h&&this.teach("diveShield",()=>new D(h.x,h.y+1.4,h.z),!0):this.teach("dive",()=>o.pos,!0)}}),r.state==="ready"&&Math.hypot(this.kid.pos.x-r.pos.x,this.kid.pos.z-r.pos.z)<.55&&this.caught();else if(this.phase==="after"&&(this.wait-=t,this.wait<=0)){if(this.endKind){let o=this.endKind;this.endKind=null,this.assist=o==="lost"?Math.min(3,this.assist+(this.mode==="big"?1:.7)):Math.max(0,this.assist-.5),this.phase="beachEnd",this.hud.fade(()=>this.loadBeach(o==="won"?this.n+1:this.n))}else if(!i||n)this.phase="over";else{for(let o of this.gulls)o.state==="block"&&o.goHome();if(this.afterT=(this.afterT||0)+t,this.afterT>5)for(let o of this.gulls)o.state!=="roam"&&!o.carrying&&o.spinT<=0&&o.goHome()}if(this.phase==="after"&&!this.endKind&&i&&!n&&this.wait<=0&&this.gulls.every(o=>o.state==="roam")){let o=this.tut.active&&this.tut.round===2&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on),l=null,c=this.tier.aim&&!this.tut.done.has("shield")&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on);o&&this.teach("umbrella",()=>new D(o.x,o.y+1.4,o.z))||c&&this.teach("shield",()=>new D(c.x,c.y+1.4,c.z),!0)||!this.tut.active&&(l=this.nextIntro())&&this.teach(l[0],l[1],!0)||(this.afterT=0,this.spawn())}}if(n&&this.phase==="round"&&r.state==="ready"){this.clearItem();for(let o of this.gulls)o.goHome();this.phase="over"}}}placeBubbles(t,e,i){for(let n of this.gulls)n.placeBubble(t,e,i);this.coach.place(t,e,i)}};var Kl=64,Tp=.3,bu={sand:16774864,wood:16769899,soft:15980442,water:3114696,mud:5913118},jl=class{constructor(t,e){this.world=e;let i=new Qn(.06,10).rotateX(-Math.PI/2);this.mat=new we({transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new Ci(i,this.mat,Kl),this.mesh.count=0,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1;for(let n=0;n<Kl;n++)this.mesh.setColorAt(n,new yt(bu.sand));t.add(this.mesh),this.dist=new Float32Array(Kl),this.total=0,this.t=9,this.m4=new Ft,this.c=new yt}show(t,e,i){let n=this.world,r=0,a=0,o=t,l=e,c=Tp*.8;for(let h of i){let d=h[0]-o,u=h[1]-l,f=Math.hypot(d,u);for(;c<=a+f&&r<Kl;){let p=(c-a)/f,x=o+d*p,m=l+u*p,g=n.speedAt(x,m)<.9?1.35:1;this.m4.makeScale(g,1,g).setPosition(x,Math.max(n.groundAt(x,m),0)+.035,m),this.mesh.setMatrixAt(r,this.m4),this.mesh.setColorAt(r,this.c.setHex(bu[n.groundKind(x,m)]||bu.sand)),this.dist[r++]=c,c+=Tp}a+=f,o=h[0],l=h[1]}this.mesh.count=r,this.total=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.t=0}hide(){this.mesh.count=0,this.t=9}update(t,e,i){if(!this.mesh.count)return;this.t+=t;let n=this.total-e,r=0;for(;r<this.mesh.count&&this.dist[r]<n+.15;)r++;if(r&&i){let o=this.mesh.count-r;for(let l=0;l<o;l++)this.mesh.getMatrixAt(l+r,this.m4),this.mesh.setMatrixAt(l,this.m4),this.mesh.getColorAt(l+r,this.c),this.mesh.setColorAt(l,this.c),this.dist[l]=this.dist[l+r];this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let a=this.t<.25?this.t/.25*.9:Math.max(.55,.9-(this.t-.25)*.3);this.mat.opacity=i?a:Math.max(0,this.mat.opacity-t*2.5),!i&&this.mat.opacity<=0&&this.hide()}};var vM={squawk:7,"step-sand":5,"step-wood":5,waves:0,catch:0,"beach-won":0,"beach-lost":0,"item-pop":0,tap:0,"umbrella-open":0,"umbrella-fold":0,gate:0,"bridge-thump":0},ga=[[0,1],[2,5],[3,4,6]],MM={"item-pop":.25,tap:.09,catch:.5,"beach-won":2,"beach-lost":2,"umbrella-open":.15,"umbrella-fold":.15,gate:.2,"bridge-thump":.3,squawk:.25,"step-sand":.07,"step-wood":.07},bM={squawk:3,"step-sand":3,"step-wood":2},Ql=class{constructor(){this.ctx=null,this.volume=.55,this.buf={},this.turn=0,this.turns=[0,0,0],this.lastFlap=0,this.lastStep=-1,this.bags={},this.lastTake={},this.lastAt={},this.playing={},this.toneAt=new Map}gate(t,e,i=2,n=.3){let r=this.ctx.currentTime;if(r-(this.lastAt[t]??-9)<e)return!1;let a=(this.live||(this.live={}))[t]=(this.live[t]||[]).filter(o=>o>r);return a.length>=i?!1:(a.push(r+n),this.lastAt[t]=r,!0)}take(t,e){let i=this.bags[t];return(!i||!i.length)&&(i=this.bags[t]=[...Array(e).keys()].sort(()=>Math.random()-.5),e>1&&i[i.length-1]===this.lastTake[t]&&i.unshift(i.pop())),this.lastTake[t]=i.pop()}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.build(),this.load()}this.ctx.state!=="running"&&!this.held&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx}suspend(){try{this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}catch{}}resume(){if(!this.held)try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}hold(t){if(!!t==!!this.held||(this.held=!!t,clearTimeout(this.holdT),!this.ctx||!this.master))return;let e=this.ctx;try{t?(this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setTargetAtTime(0,e.currentTime,.02),this.holdT=setTimeout(()=>this.suspend(),250)):(e.state!=="running"&&e.resume(),this.master.gain.cancelScheduledValues(e.currentTime),this.master.gain.setValueAtTime(0,e.currentTime),this.holdT=setTimeout(()=>{this.held||this.master.gain.setTargetAtTime(this.volume*.8,e.currentTime,.2)},300))}catch{}}setVolume(t){this.volume=t,this.master&&!this.held&&this.master.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.2)}build(){let t=this.ctx;this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-16,this.limiter.knee.value=10,this.limiter.ratio.value=8,this.limiter.attack.value=.005,this.limiter.release.value=.25,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(this.limiter).connect(t.destination),this.held||this.master.gain.setTargetAtTime(this.volume*.8,t.currentTime,.3);let e=t.sampleRate*2,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let a=0;a<e;a++)n[a]=Math.random()*2-1;this.noise=i,this.seaG=t.createGain(),this.seaG.gain.value=0,this.seaG.connect(this.master);let r=t.createBufferSource();r.buffer=i,r.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=t.createGain(),this.windG.gain.value=0,r.connect(this.windF).connect(this.windG).connect(this.master),r.start()}load(){let t=new URL("sfx/",document.baseURI);for(let[e,i]of Object.entries(vM)){let n=i?Array.from({length:i},(r,a)=>`${e}-${a+1}`):[e];for(let r of n)fetch(new URL(r+".mp3",t)).then(a=>a.ok?a.arrayBuffer():Promise.reject(a.status)).then(a=>new Promise((o,l)=>this.ctx.decodeAudioData(a,o,l))).then(a=>{(this.buf[e]=this.buf[e]||[]).push(a),e==="waves"&&this.startSea()}).catch(()=>{})}}startSea(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.buf.waves[0],e.loop=!0,e.connect(this.seaG),e.start(),this.seaG.gain.setTargetAtTime(.5,t.currentTime,2)}setWind(t){this.ctx&&this.windG.gain.setTargetAtTime(t?.05:0,this.ctx.currentTime,1.2)}windTick(t){this.ctx&&this.windG.gain.value>.001&&this.windF.frequency.setTargetAtTime(380+260*Math.sin(t*.37)+120*Math.sin(t*1.3),this.ctx.currentTime,.3)}play(t,{vol:e=1,rate:i=1,pan:n=0,pick:r=-1,lp:a=0,key:o=t}={}){if(!this.ctx||this.ctx.state!=="running")return!0;let l=this.buf[t];if(!l||!l.length)return!1;let c=this.ctx,h=c.currentTime;if(h-(this.lastAt[o]??-9)<(MM[t]??.05))return!0;let d=this.playing[t]=(this.playing[t]||[]).filter(m=>m>h);if(d.length>=(bM[t]??2))return!0;this.lastAt[o]=h;let u=r>=0?r%l.length:this.take(t,l.length);r>=0&&(this.lastTake[t]=u);let f=c.createBufferSource();f.buffer=l[u],f.playbackRate.value=i*(.97+Math.random()*.06);let p=c.createGain();p.gain.value=e*(.88+Math.random()*.12),d.push(h+(l[u].duration||1)/f.playbackRate.value);let x=f;if(a){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=a,x.connect(m),x=m}if(c.createStereoPanner){let m=c.createStereoPanner();m.pan.value=n,x.connect(m),x=m}return x.connect(p).connect(this.master),f.start(),!0}voiceOf(t){return ga[(t%ga.length+ga.length)%ga.length]}nextSquawk(t){let e=this.voiceOf(t),i=t%ga.length;return e[this.turns[i]++%e.length]}mine(t=1,e=0,i=0){if(!this.ctx)return;let n=this.nextSquawk(i);this.play("squawk",{vol:.9,rate:t*(.97+Math.random()*.06),pan:e,pick:n,key:"squawk"+i})||this.synthMine(t,e)}gullCall(t=1,e=0,i=.35,n=0){if(!this.ctx)return;let r=this.voiceOf(n);this.play("squawk",{vol:i*.6,rate:t*(.92+Math.random()*.1),pan:e,lp:2600,pick:this.nextSquawk(n),key:"squawk"+n})}laugh(t=1,e=0,i=0){this.ctx&&(this.play("squawk",{vol:.75,rate:t*1.12,pan:e,pick:this.nextSquawk(i),key:"squawk"+i})||this.synthMine(t*1.2,e))}flap(t=.3,e=0){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx,n=i.currentTime;if(n-this.lastFlap<.07)return;this.lastFlap=n;let r=i.createBufferSource();r.buffer=this.noise;let a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=420+Math.random()*180,a.Q.value=.9;let o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.12*t+1e-4,n+.03),o.gain.exponentialRampToValueAtTime(1e-4,n+.14);let l=r.connect(a);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=e,l=l.connect(c)}l.connect(o).connect(this.master),r.start(n,Math.random()*1.5,.16)}synthMine(t=1,e=0){let i=this.ctx,n=i.currentTime+.01,r=.55,a=i.createOscillator();a.type="sawtooth";let o=[[0,620],[.15,820],[.35,760],[r,560]];a.frequency.setValueAtTime(o[0][1]*t,n);for(let[u,f]of o.slice(1))a.frequency.linearRampToValueAtTime(f*t,n+u);let l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.25,n+.05),l.gain.linearRampToValueAtTime(1,n+.12),l.gain.setValueAtTime(1,n+.34),l.gain.linearRampToValueAtTime(.4,n+.42),l.gain.linearRampToValueAtTime(1e-4,n+r);let c=i.createGain();c.gain.value=.22;let h=[{q:8,g:1,pts:[[0,280],[.07,280],[.16,850],[.28,850],[.38,380],[.5,300]]},{q:10,g:.6,pts:[[0,1100],[.16,1300],[.36,2300],[.5,1800]]},{q:12,g:.3,pts:[[0,2500],[.2,2700],[.45,3e3]]}];a.connect(l);for(let u of h){let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=u.q,f.frequency.setValueAtTime(u.pts[0][1],n);for(let[x,m]of u.pts.slice(1))f.frequency.linearRampToValueAtTime(m,n+x);let p=i.createGain();p.gain.value=u.g,l.connect(f).connect(p).connect(c)}let d=c;if(i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=e,d.connect(u),d=u}d.connect(this.master),a.start(n),a.stop(n+r+.05)}step(t="sand"){if(!this.ctx)return;t===!0&&(t="wood");let e=t==="wood",i=Math.random();if(t==="mud"){this.play("step-sand",{vol:.3,rate:.62+i*.08}),this.wet(380,.16,.22);return}if(t==="water"){this.wet(1600,.2,.16,"highpass"),this.tone(500+i*200,.08,.025,"sine",900);return}let n=e?.45:t==="soft"?.3:.4,r=(t==="soft"?.8:.95)+i*.12;this.play(e?"step-wood":"step-sand",{vol:n,rate:r})||this.tone(e?180:120,.05,.04,"triangle")}wet(t,e,i,n="lowpass"){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("wet"+n,.08,2,e))return;t*=.85+Math.random()*.3;let r=this.ctx,a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;let l=r.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(t,a),n==="lowpass"&&l.frequency.exponentialRampToValueAtTime(t*.4,a+e);let c=r.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()),o.stop(a+e+.02)}patter(t=0){this.ctx&&!this.play("step-sand",{vol:.16,rate:1.7+Math.random()*.2,pan:t})&&this.tone(240,.03,.02,"triangle")}pop(){this.ctx&&!this.play("item-pop",{vol:.7,rate:1.1})&&this.tone(660,.12,.12,"sine",990)}tap(){this.ctx&&!this.play("tap",{vol:.35})&&this.tone(520,.06,.06)}catchIt(){this.ctx&&!this.play("catch",{vol:.8})&&this.arp([523,659,784],.1)}beachWon(){this.ctx&&!this.play("beach-won",{vol:.85})&&this.arp([523,659,784,1046],.13)}beachLost(){this.ctx&&!this.play("beach-lost",{vol:.6})&&this.arp([523,440,392],.16)}toggle(t,e){if(!this.ctx)return;if(t==="bridge"){this.play("tap",{vol:.5,rate:.75})||this.tone(300,.1,.08);return}let i=t==="umbrella"?e?"umbrella-open":"umbrella-fold":t==="gate"?"gate":"bridge-thump";this.play(i,{vol:.6})||this.tone(e?440:330,.12,.1)}poopWhistle(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("whistle",.2,2,t))return;let i=this.ctx,n=i.currentTime,r=i.createOscillator(),a=i.createGain();r.type="sine",r.frequency.setValueAtTime(1500,n),r.frequency.exponentialRampToValueAtTime(420,n+t),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.07,n+.05),a.gain.setValueAtTime(.07,n+t*.8),a.gain.exponentialRampToValueAtTime(1e-4,n+t);let o=r.connect(a);if(i.createStereoPanner){let l=i.createStereoPanner();l.pan.value=e,o=o.connect(l)}o.connect(this.master),r.start(n),r.stop(n+t+.05)}splat(t=0,e=1){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("splat",.1,2,.2))return;let i=this.ctx,n=i.currentTime,r=i.createBufferSource();r.buffer=this.noise;let a=i.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,n),a.frequency.exponentialRampToValueAtTime(300,n+.14);let o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.35*e,n+.01),o.gain.exponentialRampToValueAtTime(1e-4,n+.18);let l=r.connect(a).connect(o);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=t,l=l.connect(c)}l.connect(this.master),r.start(n,Math.random()),r.stop(n+.2),this.tone(240,.12,.12*e,"sine",90)}diveWarn(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("divewarn",.3,2,.5))return;let e=this.ctx,i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.type="sine",n.frequency.setValueAtTime(700,i),n.frequency.exponentialRampToValueAtTime(1700,i+.45),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.06,i+.05),r.gain.exponentialRampToValueAtTime(1e-4,i+.5);let a=n.connect(r);if(e.createStereoPanner){let o=e.createStereoPanner();o.pan.value=t,a=a.connect(o)}a.connect(this.master),n.start(i),n.stop(i+.55)}diveDrop(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("divedrop",.3,2,.6))return;let e=this.ctx,i=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.2,r.frequency.setValueAtTime(2400,i),r.frequency.exponentialRampToValueAtTime(500,i+.55);let a=e.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.16,i+.12),a.gain.exponentialRampToValueAtTime(1e-4,i+.6);let o=n.connect(r).connect(a);if(e.createStereoPanner){let l=e.createStereoPanner();l.pan.value=t,o=o.connect(l)}o.connect(this.master),n.start(i,Math.random()),n.stop(i+.65)}plip(){this.tone(900,.08,.06,"sine",1400)}slip(){this.splat(0,.7),this.tone(330,.5,.08,"triangle",990)}yuck(){!this.ctx||!this.gate("yuck",1.2,1,.5)||(this.tone(520,.18,.07,"triangle",300),setTimeout(()=>this.tone(440,.28,.06,"triangle",220),180))}bonk(t=0){this.tone(300,.12,.1,"sine",160),this.flap(.5,t)}hmm(t=0){!this.ctx||!this.gate("hmm",.35,1,.2)||(this.tone(1200,.07,.035,"triangle",1500),setTimeout(()=>this.tone(1500,.07,.035,"triangle",1700),90))}tone(t,e,i=.1,n="sine",r=0){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx,o=a.currentTime,l=Math.round(t/20)+n+Math.round(r/40);if(o-(this.toneAt.get(l)??-9)<.06)return;this.toneAt.set(l,o),this.toneAt.size>200&&this.toneAt.clear(),t*=.98+Math.random()*.04,r&&(r*=.98+Math.random()*.04);let c=a.createOscillator(),h=a.createGain();c.type=n,c.frequency.setValueAtTime(t,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(i,o+.01),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(h).connect(this.master),c.start(o),c.stop(o+e+.02)}arp(t,e){t.forEach((i,n)=>setTimeout(()=>this.tone(i,.25,.12,"triangle"),n*e*1e3))}};var SM='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>',wM='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',Ep='<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',TM=`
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
`,tc=class{constructor(){let t=document.createElement("style");t.textContent=TM,document.head.appendChild(t);let e=document.createElement("div");e.id="hud",e.innerHTML=`<div class="lvl" aria-label="Level 1">1</div><div class="side"><div class="face">${wM}</div>${('<div class="slot kid">'+SM+"</div>").repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">'+Ep+"</div>").repeat(3)}<div class="face">${Ep}</div></div>`,document.body.appendChild(e),this.kidSlots=[...e.querySelectorAll(".slot.kid")],this.gullSlots=[...e.querySelectorAll(".slot.gull")],this.lvl=e.querySelector(".lvl"),this.lvlN=1,this.fadeEl=document.createElement("div"),this.fadeEl.id="fade",document.body.appendChild(this.fadeEl)}score(t,e){this.kidSlots.forEach((i,n)=>i.classList.toggle("on",n<t)),this.gullSlots.forEach((i,n)=>i.classList.toggle("on",n<e))}level(t){let e=t>this.lvlN;this.lvlN=t,this.lvl&&(this.lvl.textContent=String(t),this.lvl.setAttribute("aria-label","Level "+t),this.lvl.classList.toggle("wide",t>=10&&t<100),this.lvl.classList.toggle("wider",t>=100),e&&(this.lvl.classList.remove("pop"),this.lvl.offsetWidth,this.lvl.classList.add("pop")))}fade(t){this.fadeEl.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>this.fadeEl.classList.remove("on"),120)},600)}},ec=class{constructor(t){this.scene=t,this.rings=[],this.parts=[];let e=300;this.N=e,this.geo=new ne,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.geo.setAttribute("position",new de(this.p,3)),this.geo.setAttribute("color",new de(this.c,3)),this.points=new Lr(this.geo,new Zs({size:9,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.next=0;for(let i=0;i<e;i++)this.p[i*3+1]=-99;this.colors=[16765503,16740193,6273264,8376719,11967728,16747069].map(i=>new yt(i))}setSize(t){this.points.material.size=t}ring(t,e,i){this.ringGeo||(this.ringGeo=new Ii(.3,.42,40).rotateX(-Math.PI/2));let n=new Yt(this.ringGeo,new we({color:16776168,transparent:!0,opacity:.9,depthWrite:!1}));n.position.set(t,e,i),n.renderOrder=3,this.scene.add(n),this.rings.push({m:n,t:0})}burst(t,e,i,n,r=null){for(let a=0;a<n;a++){let o=this.next++%this.N,l=Math.random()*Math.PI*2,c=1.2+Math.random()*2.2;this.p[o*3]=t,this.p[o*3+1]=e,this.p[o*3+2]=i,this.v[o*3]=Math.cos(l)*c*.6,this.v[o*3+1]=2.5+Math.random()*2.5,this.v[o*3+2]=Math.sin(l)*c*.6;let h=r!==null?(this._c||(this._c=new yt)).set(r):this.colors[a%this.colors.length];this.c[o*3]=h.r,this.c[o*3+1]=h.g,this.c[o*3+2]=h.b,this.life[o]=1.1+Math.random()*.6}}dust(t,e,i,n,r){let a=(this._d||(this._d=new yt)).set(r);for(let o=0;o<n;o++){let l=this.next++%this.N,c=Math.random()*Math.PI*2,h=.3+Math.random()*.5;this.p[l*3]=t,this.p[l*3+1]=e,this.p[l*3+2]=i,this.v[l*3]=Math.cos(c)*h,this.v[l*3+1]=.9+Math.random()*.7,this.v[l*3+2]=Math.sin(c)*h,this.c[l*3]=a.r,this.c[l*3+1]=a.g,this.c[l*3+2]=a.b,this.life[l]=.28+Math.random()*.12}}update(t){for(let i=this.rings.length-1;i>=0;i--){let n=this.rings[i];n.t+=t;let r=1+n.t*5;n.m.scale.set(r,1,r),n.m.material.opacity=Math.max(0,.9-n.t*1.3),n.t>.7&&(this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(i,1))}let e=!1;for(let i=0;i<this.N;i++)this.life[i]<=0||(e=!0,this.life[i]-=t,this.v[i*3+1]-=7*t,this.p[i*3]+=this.v[i*3]*t,this.p[i*3+1]+=this.v[i*3+1]*t,this.p[i*3+2]+=this.v[i*3+2]*t,this.life[i]<=0&&(this.p[i*3+1]=-99));(e||this.wasAny)&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0),this.wasAny=e}};var Ki={day:{sun:"#fff3df",sunI:2.2,elev:55,sky:"#dfeeff",ground:"#c9b48a",hemiI:1.4,bg:"#bfe3f5",tint:"#ffffff"},golden:{sun:"#ffc46b",sunI:2,elev:25,sky:"#ffd9a8",ground:"#b08060",hemiI:1.1,bg:"#f6c98f",tint:"#fff0d8"},dusk:{sun:"#ff7a4a",sunI:.6,elev:6,sky:"#5a5f9a",ground:"#3a2f3a",hemiI:.9,bg:"#4a4f7e",tint:"#b9b2d8"}};for(let s of Object.values(Ki))for(let t of["sun","sky","ground","bg","tint"])s[t]=new yt(s[t]);var Su=120,xa=25,ic=class{constructor(t,e){this.scene=t,this.size=e,this.hemi=new Jr(14675711,13218954,1.4),t.add(this.hemi),this.sun=new jr(16774111,2.2),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.bias=-6e-4,i.normalBias=.02;let n=i.camera;n.left=-10,n.right=10,n.top=10,n.bottom=-10,n.near=.5,n.far=60,t.add(this.sun),t.add(this.sun.target),this.bg=new yt,this.tint=new yt(1,1,1),this.focus=new D,this.sessionLength=600,this.reset()}reset(){this.elapsed=0,this.running=!1,this.over=!1,this.sunrise=1,this.mix=0}start(){this.running=!0}setFocus(t,e){this.focus.set(t,0,e)}update(t){this.running&&!this.over&&!this.paused&&(this.elapsed+=t),this.sunrise<1&&(this.sunrise=Math.min(1,this.sunrise+t/4));let e=this.sessionLength-this.elapsed,i,n,r;e>Su?(i=Ki.day,n=Ki.day,r=0):e>xa?(i=Ki.day,n=Ki.golden,r=1-(e-xa)/(Su-xa),r=r*r*(3-2*r)):(i=Ki.golden,n=Ki.dusk,r=1-Math.max(0,e)/xa,r=r*r*(3-2*r)),e<=0&&!this.over&&(this.over=!0,this.justEnded=!0),this.mix=e>Su?0:e>xa?.5*r:.5+.5*r;let a=x=>i[x].clone().lerp(n[x],r),o=x=>i[x]+(n[x]-i[x])*r,l=this.sunrise,c=(x,m)=>l<1?Ki.dusk[m].clone().lerp(x,l):x,h=(x,m)=>l<1?Ki.dusk[m]+(x-Ki.dusk[m])*l:x;this.sun.color.copy(c(a("sun"),"sun")),this.sun.intensity=h(o("sunI"),"sunI"),this.hemi.color.copy(c(a("sky"),"sky")),this.hemi.groundColor.copy(c(a("ground"),"ground")),this.hemi.intensity=h(o("hemiI"),"hemiI"),this.bg.copy(c(a("bg"),"bg")),this.tint.copy(c(a("tint"),"tint"));let d=ee.degToRad(h(o("elev"),"elev")),u=ee.degToRad(-35+40*this.mix),f=25,p=this.focus;return this.sun.position.set(p.x+Math.cos(d)*Math.sin(u)*f,Math.sin(d)*f,p.z+Math.cos(d)*Math.cos(u)*f),this.sun.target.position.copy(p),this.sun.target.updateMatrixWorld(),this.mix>0&&!this.over||l<1}};var EM=`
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
`,AM=`<svg viewBox="0 0 300 300" aria-hidden="true">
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
</svg>`,nc=class{constructor(){let t=document.createElement("style");t.textContent=EM,document.head.appendChild(t);let e=this.el=document.createElement("div");e.className="goodnight",e.hidden=!0,e.setAttribute("role","img"),e.setAttribute("aria-label","All done for today. Time to stop."),e.innerHTML='<div class="glow"></div>'+AM,document.body.appendChild(e),this.timer=null}show(t=1500){clearTimeout(this.timer),this.el.hidden=!1,this.timer=setTimeout(()=>this.el.classList.add("on"),t)}hide(){clearTimeout(this.timer),this.el.classList.remove("on"),this.timer=setTimeout(()=>{this.el.hidden=!0},2500)}};var Ap="mine.v1",sc=class{constructor(){this.data={minutes:10,volume:.55,mode:"little"};try{let t=localStorage.getItem(Ap);t&&Object.assign(this.data,JSON.parse(t))}catch{}}save(){try{localStorage.setItem(Ap,JSON.stringify(this.data))}catch{}}},RM=`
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
`,rc=class{constructor(t,e){this.store=t,this.actions=e;let i=document.createElement("style");i.textContent=RM,document.head.appendChild(i);let n=this.el=document.createElement("div");n.id="parent",n.innerHTML=`<div class="card" role="dialog" aria-label="Grown-up settings">
      <h2>Grown-ups</h2>
      <p class="sub">Tap the sand to walk there, or drag to lead the way. Tap umbrellas, bridges and gates to change them. Get the mystery thing before the gulls: First to 3 wins the beach: 3 catches for the kid, 3 grabs for the gulls. Some gulls land and walk: umbrellas only stop the flyers, rocks and water only stop the walkers. First Beach teaches all of this and waits at each step. After the six beaches, every level is a new beach made up by the game, a little harder each time. Progress saves on this device, one save for Little and one for Big.</p>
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
    </div>`,document.body.appendChild(n);for(let r of["pointerdown","touchstart","wheel"])n.addEventListener(r,a=>a.stopPropagation(),{passive:!0});n.addEventListener("pointerdown",r=>{r.target===n&&this.close()}),n.querySelectorAll(".seg").forEach(r=>r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=r.dataset.k,c=o.dataset.v;l!=="mode"&&(c=Number(c)),this.store.data[l]=c,this.store.save(),this.actions.setting(l,c),this.refresh()})),n.querySelectorAll("[data-a]").forEach(r=>r.addEventListener("click",()=>{let a=r.dataset.a;a!=="close"&&this.actions[a](),this.close()}))}refresh(){this.el.querySelectorAll(".seg").forEach(e=>{let i=String(this.store.data[e.dataset.k]);e.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.v===i))});let t=this.actions.info?this.actions.info():"";this.el.querySelector(".dbg").textContent=t}get isOpen(){return this.el.classList.contains("open")}open(){this.refresh(),this.el.classList.add("open")}close(){this.el.classList.remove("open")}};var Rp="mine.save.v1";var ac=class{constructor(){this.data={};try{let i=localStorage.getItem(Rp);i&&(this.data=JSON.parse(i)||{})}catch{this.data={}}for(let i of Object.keys(this.data))Cp(this.data[i])||delete this.data[i];try{typeof navigator<"u"&&navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch{}this.listeners=[],this.ref=null,this.busy=!1,this.again=!1,this.sent=null,this.timer=null;let t;this.ready=new Promise(i=>{t=i}),this.pending=!0;let e=()=>{this.pending&&(this.pending=!1,t())};setTimeout(e,4e3),setTimeout(()=>{this.cloud().catch(()=>{}).finally(e)},0)}get(t){let e=this.data[t];return e&&!e.gone?e:null}onChange(t){this.listeners.push(t)}whenReady(){return this.ready}put(t,e){let i={n:e.n|0,run:e.run>>>0,d:+(+e.d).toFixed(3),assist:+(+e.assist||0).toFixed(2),tips:[...e.tips||[]]},n=this.data[t];n&&!n.gone&&CM(n,i)||(i.at=Date.now(),this.data[t]=i,this.write(),this.push())}clear(t){this.data[t]={gone:!0,at:Date.now()},this.write(),this.push()}write(){try{localStorage.setItem(Rp,JSON.stringify(this.data))}catch{}}flush(){this.timer&&(clearTimeout(this.timer),this.timer=null,this.send())}merge(t){let e=!1;for(let i of Object.keys(t||{})){let n=t[i];if(!Cp(n))continue;let r=this.data[i];(!r||(n.at||0)>(r.at||0))&&(this.data[i]=n,e=!0)}if(e){this.write();for(let i of this.listeners)try{i()}catch{}}return e}async cloud(){let t=null,e=!0;try{e=window.top!==window.self}catch{}for(let l=0,c=e?8:1;l<c&&!t;l++){let h=typeof window<"u"?window.claude:null;h&&typeof h.use=="function"?t=h:l<c-1&&await new Promise(d=>setTimeout(d,250))}if(!t)return;let[i,n]=await Promise.all([t.use("db"),t.use("user")]);if(!i||!n)return;let r=await n.id();if(!r)return;let a=i.doc("data/users/"+r+"/mine"),o=await a.get();this.ref=a,o.exists&&this.merge(wu(o.data())),o.metadata&&o.metadata.fromCache||(this.sent=o.exists?Tu(wu(o.data())):"",Tu(this.data)!==this.sent&&this.push(0))}push(t=1500){this.ref&&(clearTimeout(this.timer),this.timer=setTimeout(()=>{this.timer=null,this.send()},t))}async send(){if(this.ref){if(this.busy){this.again=!0;return}this.busy=!0;try{let t=await this.ref.get();t.exists&&!(t.metadata&&t.metadata.fromCache)&&this.merge(wu(t.data()));let e=Tu(this.data);e!==this.sent&&(await this.ref.set({saves:JSON.stringify(this.data)}),this.sent=e)}catch{}this.busy=!1,this.again&&(this.again=!1,this.send())}}};function wu(s){try{return s&&typeof s.saves=="string"?JSON.parse(s.saves):{}}catch{return{}}}function Tu(s){return JSON.stringify(Object.keys(s||{}).sort().map(t=>[t,s[t]]))}function CM(s,t){return s.n===t.n&&s.run===t.run&&s.d===t.d&&s.assist===t.assist&&s.tips.length===t.tips.length&&s.tips.every((e,i)=>e===t.tips[i])}function Cp(s){return s&&s.gone===!0?Number.isFinite(s.at):!!s&&Number.isInteger(s.n)&&s.n>=0&&s.n<1e4&&Number.isFinite(s.run)&&Number.isFinite(s.d)&&Array.isArray(s.tips)}var IM=`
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
`,PM='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-9"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6z" fill="#fff8ec"/><path d="M12 11c0-4 3-6 7-6 0 4-3 6-7 6z" fill="#fff8ec"/><path d="M7 21h10"/></svg>',LM='<svg viewBox="0 0 24 24"><path d="M8 4.8v14.4c0 .9 1 1.4 1.7.9l10.6-7.2c.6-.4.6-1.4 0-1.8L9.7 3.9C9 3.4 8 3.9 8 4.8z" fill="#fff8ec" stroke="#2a2118" stroke-width="2.2" stroke-linejoin="round"/></svg>',kM='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',DM='<svg viewBox="0 0 24 24" fill="none" stroke="#2a2118" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',oc=class{constructor(t){this.acts=t;let e=document.createElement("style");e.textContent=IM,document.head.appendChild(e);let i=this.el=document.createElement("div");i.id="menu",i.innerHTML=`<div class="logo" aria-label="MINE!"><span style="--c:#ffc21a;--r:-3deg">M</span><span style="--c:#ff6f61;--r:2deg">I</span><span style="--c:#5fb8f0;--r:-2deg">N</span><span style="--c:#7fd18f;--r:3deg">E</span><span style="--c:#ff8a3d;--r:4deg">!</span></div>
      <div class="row">
        <button class="big new" aria-label="New game"><span class="disc">${PM}</span><span class="word">New</span></button>
        <button class="big load" aria-label="Load saved game"><span class="disc">${LM}</span><span class="badge">1</span><span class="word">Load</span></button>
      </div>
      <div class="who" role="group" aria-label="Who is playing"><button data-m="little">Little</button><button data-m="big">Big</button></div>
      <div class="ask" role="dialog" aria-label="Start over?"><p>Start over from level 1?<br><span class="was"></span></p>
        <div class="yn"><button class="yes" aria-label="Yes, start over">${kM}</button><button class="no" aria-label="No, keep my game">${DM}</button></div></div>`,document.body.appendChild(i);for(let n of["pointerdown","touchstart","wheel"])i.addEventListener(n,r=>r.stopPropagation(),{passive:!0});this.loadBtn=i.querySelector(".load"),this.badge=i.querySelector(".badge"),i.querySelector(".new").addEventListener("click",async()=>{if(this.waiting)return;this.waiting=!0;try{this.acts.ready&&await this.acts.ready()}finally{this.waiting=!1}if(!this.isOpen)return;let n=this.acts.saved(this.acts.mode());if(n&&n.n>0){i.querySelector(".was").textContent=`(the saved game is on level ${n.n+1})`,i.classList.add("asking");return}this.go("newGame")}),i.querySelector(".yes").addEventListener("click",()=>{i.classList.remove("asking"),this.go("newGame")}),i.querySelector(".no").addEventListener("click",()=>i.classList.remove("asking")),this.loadBtn.addEventListener("click",()=>this.go("load")),i.querySelectorAll(".who button").forEach(n=>n.addEventListener("click",()=>{this.acts.setMode(n.dataset.m),this.refresh()}))}get isOpen(){return this.el.classList.contains("open")}go(t){this.close(),this.acts[t]()}open(){this.refresh(),this.el.classList.remove("asking"),this.el.classList.add("open")}close(){this.el.classList.remove("open","asking")}refresh(){let t=this.acts.mode(),e=this.acts.saved(t);this.loadBtn.hidden=!e,e&&(this.badge.textContent=String(e.n+1),this.loadBtn.setAttribute("aria-label",`Load saved game, level ${e.n+1}`)),this.el.querySelectorAll(".who button").forEach(i=>i.classList.toggle("on",i.dataset.m===t))}};var NM=`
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
`,UM=`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
</svg>`,lc=class s{constructor(t){let e=document.createElement("style");e.textContent=NM,document.head.appendChild(e);let i=document.querySelector?document.querySelector(".turnme"):null;i||(i=document.createElement("div"),i.className="turnme",i.innerHTML=UM+"<p>Turn sideways to play</p>",document.body.appendChild(i)),i.classList.remove("early"),this.el=i;for(let r of["pointerdown","touchstart","wheel"])i.addEventListener(r,a=>a.stopPropagation(),{passive:!0});this.on=!1;let n=()=>this.check();window.addEventListener("resize",n),window.addEventListener("orientationchange",()=>setTimeout(n,250)),this.check(),this.onChange=t}static wants(t,e){return(typeof matchMedia!="function"||matchMedia("(pointer: coarse)").matches)&&e>t*1.1&&Math.min(t,e)<600}check(){let t=s.wants(window.innerWidth,window.innerHeight);t!==this.on&&(this.on=t,this.el.classList.toggle("on",t),this.onChange&&this.onChange(t))}};var FM=`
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
`,zM=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12V5h7M27 12V5h-7M5 20v7h7M27 20v7h-7"/></svg>`,OM=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v7H5M20 5v7h7M12 27v-7H5M20 27v-7h7"/></svg>`,Ie=document,BM=()=>Ie.fullscreenElement||Ie.webkitFullscreenElement||null,Pp=()=>{let s=Ie.documentElement;return!!(s&&(s.requestFullscreen||s.webkitRequestFullscreen))},Ip=()=>Pp()&&Ie.fullscreenEnabled!==!1&&Ie.webkitFullscreenEnabled!==!1,HM=()=>{try{return window.top!==window.self}catch{return!0}},cc=class{constructor(){let t=Ie.createElement("style");t.textContent=FM,Ie.head.appendChild(t);let e=this.btn=Ie.createElement("button");e.id="fsBtn",e.setAttribute("aria-label","Full screen");let i=this.pop=Ie.createElement("div");i.id="fsPop",i.setAttribute("role","status"),Ie.body.appendChild(e),Ie.body.appendChild(i),this.count=0,this.timer=null,this.popTimer=null,this.away=!Ip()&&Pp()&&HM(),!Ip()&&!this.away&&e.classList.add("hide");for(let n of["pointerdown","touchstart","wheel"])e.addEventListener(n,r=>r.stopPropagation(),{passive:!0});e.addEventListener("click",n=>{n.preventDefault(),this.tap()});for(let n of["fullscreenchange","webkitfullscreenchange"])Ie.addEventListener(n,()=>this.refresh());this.refresh()}get isFull(){return!!BM()}refresh(){let t=this.isFull;t&&!this.wasFull&&this.say("Full screen. Grown-ups: tap this button 5 times to leave.",0,!1),this.wasFull=t,this.btn.innerHTML=t?OM:zM,this.btn.classList.toggle("in",t),this.btn.setAttribute("aria-label",t?"Leave full screen (tap 5 times)":"Full screen"),t||(this.count=0,clearTimeout(this.timer))}tap(){if(!this.isFull){this.enter();return}if(this.count++,clearTimeout(this.timer),this.count>=5){this.count=0,this.say("Leaving full screen",0,!1),this.exit();return}let t=5-this.count;this.say(`Grown-ups: tap ${t} more ${t===1?"time":"times"} to leave full screen`,this.count,!0),this.timer=setTimeout(()=>{this.count=0},2500)}enter(){let t=Ie.documentElement;if(this.away){let e=null;try{e=window.open(location.href,"_blank")}catch{e=null}this.say(e?"Opened the game on its own page. Tap this button there for full screen.":"Full screen works when the game is on its own page. Open its own link, then tap here.",0,!1);return}try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen();e&&e.then&&e.then(()=>{try{let i=screen.orientation;i&&i.lock&&i.lock("landscape").catch(()=>{})}catch{}}),e&&e.catch&&e.catch(()=>this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1))}catch{this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1)}}exit(){try{let t=Ie.exitFullscreen?Ie.exitFullscreen():Ie.webkitExitFullscreen&&Ie.webkitExitFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}say(t,e,i){this.pop.innerHTML="";let n=Ie.createElement("div");if(n.textContent=t,this.pop.appendChild(n),i){let r=Ie.createElement("div");r.className="dots";for(let a=0;a<5;a++){let o=Ie.createElement("i");a<e&&(o.className="on"),r.appendChild(o)}this.pop.appendChild(r)}this.pop.classList.add("on"),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>this.pop.classList.remove("on"),i?2500:3500)}};var VM=90,GM=140,Lp=24,kp=8,WM={sand:{c:9069622,a:.2,life:9,s:1},soft:{c:10122048,a:.16,life:6,s:1.25},mud:{c:2758408,a:.34,life:16,s:1.12}},XM=2.6;function qM(){let s=new we({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aFade;
varying float vFade;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFade = aFade;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vFade;`).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
diffuseColor.a *= vFade;
if (diffuseColor.a < 0.004) discard;`)},s.customProgramCacheKey=()=>"fade",s}var _a=class{constructor(t,e,i,n){this.max=i,this.mesh=new Ci(e,qM(),i),this.fade=new Float32Array(i),this.mesh.geometry.setAttribute("aFade",new jn(this.fade,1).setUsage(Bn)),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.frustumCulled=!1,this.mesh.renderOrder=n,this.mesh.count=0;let r=new yt(16777215);for(let a=0;a<i;a++)this.mesh.setColorAt(a,r);this.born=new Float32Array(i),this.life=new Float32Array(i),this.alpha=new Float32Array(i),this.next=0,this.live=0,t.add(this.mesh)}add(t,e,i,n,r){let a=this.next;return this.next=(this.next+1)%this.max,this.mesh.setMatrixAt(a,t),this.mesh.setColorAt(a,e),this.born[a]=r,this.life[a]=n,this.alpha[a]=i,this.fade[a]=i,this.mesh.count=Math.max(this.mesh.count,a+1),this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0,this.live=this.max,a}update(t,e){if(!this.live)return;let i=0;for(let n=0;n<this.mesh.count;n++){if(this.alpha[n]<=0)continue;let r=(t-this.born[n])/this.life[n];if(r>=1){this.alpha[n]=0,this.fade[n]=0;continue}i++,this.fade[n]=this.alpha[n]*(r<.5?1:1-(r-.5)*2),e&&e(n,r)}this.live=i,this.mesh.geometry.attributes.aFade.needsUpdate=!0,i||(this.mesh.count=0)}clear(){this.alpha.fill(0),this.fade.fill(0),this.mesh.count=0,this.live=0,this.next=0}};function YM(){let s=new dn;s.absellipse(0,.022,.034,.046,0,Math.PI*2);let t=new dn;return t.absellipse(0,-.05,.026,.03,0,Math.PI*2),new ss([s,t],6).rotateX(-Math.PI/2).scale(1,1,-1)}function ZM(){let s=new dn;return s.moveTo(0,-.012),s.lineTo(-.046,.052),s.lineTo(-.036,.056),s.lineTo(-.018,.04),s.lineTo(0,.07),s.lineTo(.018,.04),s.lineTo(.036,.056),s.lineTo(.046,.052),s.lineTo(0,-.012),new ss(s).rotateX(-Math.PI/2).scale(1,1,-1)}function $M(){let s=new zt,t=ce((i,n)=>{i.add(jt(.085,1.25,.55,.95,14,8),n.red,0,.05,0);for(let r of[-1,1]){i.add(jt(.035,1.2,.8,1,10,6),n.red,r*.085,.07,.09),i.add(_e(.012,.012,.07,5).rotateZ(Math.PI/2),n.red,r*.07,.06,.065,0,r*-.6,0);for(let a=0;a<3;a++)i.add(_e(.009,.007,.11,4).rotateZ(Math.PI/2-r*.55),n.red,r*.12,.03,-.03+a*.035,0,r*(a-1)*.35,0,!1);i.add(_e(.006,.006,.05,4),n.black,r*.03,.1,.05,0,0,0,!1),i.add(jt(.014,1,1,1,8,6),n.black,r*.03,.13,.05)}},.01);s.add(t);let e=new Yt(new Qn(.075,14).rotateX(-Math.PI/2),new we({color:7032102,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.renderOrder=2,{root:s,body:t,hole:e}}var hc=class{constructor(t,e,i){this.scene=t,this.world=e,this.fx=i,this.kidPrints=new _a(t,YM(),VM,2),this.gullPrints=new _a(t,ZM(),GM,2),this.ripples=new _a(t,new Ii(.86,1,28).rotateX(-Math.PI/2),Lp,3),this.rippleAt=new Float32Array(Lp*3);let n=new ss((()=>{let r=new dn;return r.moveTo(0,-.07),r.quadraticCurveTo(.03,0,0,.08),r.quadraticCurveTo(-.03,0,0,-.07),r})(),5);this.feathers=new Ci(n,At(16053230,{side:Me}),kp),this.feathers.count=0,this.feathers.frustumCulled=!1,this.feathers.instanceMatrix.setUsage(Bn),t.add(this.feathers),this.fl=[],this.crab=$M(),t.add(this.crab.root,this.crab.hole),this.crab.root.visible=this.crab.hole.visible=!1,this.m4=new Ft,this.c=new yt,this.q=new si,this.n=new D,this.f=new D,this.r=new D,this.v=new D,this.now=0,this.kidStep=null,this.gs=new Map,this.prints=0}reset(){this.kidPrints.clear(),this.gullPrints.clear(),this.ripples.clear(),this.fl=[],this.feathers.count=0,this.gs.clear(),this.kidStep=null,this.placeCrab()}normalAt(t,e){let i=this.world,n=.08,r=i.heightAt(t+n,e)-i.heightAt(t-n,e),a=i.heightAt(t,e+n)-i.heightAt(t,e-n);return this.n.set(-r,2*n,-a).normalize()}print(t,e,i,n,r,a=1){let o=this.world,l=WM[r];if(!l)return!1;let c=o.heightAt(e,i),h=c<.07&&r==="sand",d=this.normalAt(e,i),u=this.f.set(Math.sin(n),0,Math.cos(n));u.addScaledVector(d,-u.dot(d)).normalize();let f=this.r.crossVectors(d,u),p=l.s*a;return this.m4.makeBasis(f.multiplyScalar(p),this.v.copy(d).multiplyScalar(p),u.multiplyScalar(p)).setPosition(e,c+.012,i),t.add(this.m4,this.c.setHex(h?7229488:l.c),h?l.a*1.3:l.a,h?XM:l.life,this.now),this.prints++,!0}ripple(t,e,i=1){let n=this.ripples.next;this.m4.makeScale(.1,1,.1).setPosition(t,.018,e),this.ripples.add(this.m4,this.c.setHex(15661311),.55,.9,this.now),this.rippleAt[n*3]=t,this.rippleAt[n*3+1]=e,this.rippleAt[n*3+2]=i}feather(t,e,i){this.fl.length>=kp&&this.fl.shift(),this.fl.push({x:t,y:e,z:i,vy:0,t:0,a:Math.random()*6.28,spin:(Math.random()-.5)*3,rest:!1,restT:0,gy:this.world.groundAt(t,i)})}update(t,e,i){this.now+=t;let n=this.world;if(this.kidStep===null&&(this.kidStep=e.lastStep),e.lastStep!==this.kidStep&&e.slipT<=0){this.kidStep=e.lastStep;let r=e.lastStep&1?1:-1,a=e.heading,o=e.pos.x+Math.cos(a)*.085*r+Math.sin(a)*.06,l=e.pos.z-Math.sin(a)*.085*r+Math.cos(a)*.06,c=e.ground;c==="water"?this.ripple(o,l,1.25):c!=="wood"&&(this.print(this.kidPrints,o,l,a,c),c==="soft"&&this.fx.dust&&this.fx.dust(o,n.heightAt(o,l)+.03,l,2,14927500))}for(let r of i){let a=this.gs.get(r);if(a||(a={x:r.pos.x,z:r.pos.z,d:0,foot:1,walking:r.walking},this.gs.set(r,a)),r.walking!==a.walking){a.walking=r.walking;let f=n.groundKind(r.pos.x,r.pos.z);f==="water"?this.ripple(r.pos.x,r.pos.z,1.5):f!=="wood"&&this.fx.dust&&this.fx.dust(r.pos.x,n.groundAt(r.pos.x,r.pos.z)+.04,r.pos.z,4,14927500)}let o=r.pos.x-a.x,l=r.pos.z-a.z;if(a.x=r.pos.x,a.z=r.pos.z,!r.walking||r.spinT>0){a.d=0;continue}if(a.d+=Math.hypot(o,l),a.d<.12)continue;a.d=0,a.foot=-a.foot;let c=r.heading,h=r.pos.x+Math.cos(c)*.04*a.foot,d=r.pos.z-Math.sin(c)*.04*a.foot,u=n.groundKind(h,d);u==="water"?a.foot>0&&this.ripple(h,d,.9):this.print(this.gullPrints,h,d,c,u)}this.kidPrints.update(this.now),this.gullPrints.update(this.now),this.ripples.update(this.now,(r,a)=>{let o=(.1+a*.5)*this.rippleAt[r*3+2];this.m4.makeScale(o,1,o).setPosition(this.rippleAt[r*3],.018,this.rippleAt[r*3+1]),this.ripples.mesh.setMatrixAt(r,this.m4),this.ripples.mesh.instanceMatrix.needsUpdate=!0}),this.updateFeathers(t),this.updateCrab(t,e,i)}updateFeathers(t){if(!this.fl.length&&!this.feathers.count)return;let e=0;for(let i=this.fl.length-1;i>=0;i--){let n=this.fl[i];if(n.t+=t,n.rest?n.restT+=t:(n.vy=Math.max(-.75,n.vy-t*3),n.y+=n.vy*t,n.x+=Math.cos(n.t*4)*.35*t,n.z+=Math.sin(n.t*3)*.2*t,n.a+=n.spin*t,n.y<=Math.max(n.gy,0)+.015&&(n.y=Math.max(n.gy,0)+.015,n.rest=!0)),n.restT>6){this.fl.splice(i,1);continue}}for(let i of this.fl){let n=i.restT>5.4?Math.max(.01,(6-i.restT)/.6):1,r=i.rest?-Math.PI/2:-Math.PI/2+Math.sin(i.t*4)*.7;this.q.setFromEuler(new _i(r,i.a,Math.sin(i.t*3)*.4*(i.rest?0:1),"YXZ")),this.m4.compose(this.v.set(i.x,i.y,i.z),this.q,this.r.set(n,n,n)),this.feathers.setMatrixAt(e++,this.m4)}this.feathers.count=e,this.feathers.instanceMatrix.needsUpdate=!0}placeCrab(){let t=this.world,e=t.level,i=this.crab;if(i.root.visible=i.hole.visible=!1,this.cs=null,!e)return;let n=e.kid.x,r=e.kid.z;for(let a=0;a<60;a++){let o=Math.random()*Math.PI*2,l=4.5,c=0,h=0;for(;l<7.4&&(c=Math.cos(o)*l,h=Math.sin(o)*l,!(t.heightAt(c,h)<.09));l+=.08);if(l-=.35,c=Math.cos(o)*l,h=Math.sin(o)*l,t.groundKind(c,h)!=="sand"||t.heightAt(c,h)<.06||!t.walkableBase(c,h)||Math.hypot(c-n,h-r)<3||e.things.some(f=>Math.hypot(c-f.x,h-f.z)<1.2))continue;let d=-Math.sin(o),u=Math.cos(o);if([-.7,.7].every(f=>t.groundKind(c+d*f,h+u*f)==="sand"&&t.heightAt(c+d*f,h+u*f)>.04)){this.cs={hx:c,hz:h,tx:d,tz:u,face:o,off:0,goal:.4,state:"out",t:0,wait:1+Math.random()*2,sink:0},i.hole.position.set(c,t.heightAt(c,h)+.01,h),i.root.visible=i.hole.visible=!0;return}}}updateCrab(t,e,i){let n=this.cs;if(!n)return;let r=this.world,a=this.crab;n.t+=t;let o=n.hx+n.tx*n.off,l=n.hz+n.tz*n.off,c=Math.hypot(e.pos.x-o,e.pos.z-l)<1.7;for(let p of i)!c&&Math.hypot(p.pos.x-o,p.pos.z-l)<1.3&&p.pos.y-r.groundAt(p.pos.x,p.pos.z)<1.2&&(c=!0);let h=0;if(n.state==="out")if(c)n.state="run";else if(n.wait>0)n.wait-=t;else{let p=n.goal-n.off,x=Math.sign(p)*Math.min(Math.abs(p),t*.7);n.off+=x,h=x,Math.abs(p)<.01&&(n.wait=.6+Math.random()*2.2,n.goal=(Math.random()-.5)*1.3)}if(n.state==="run"){let p=Math.sign(-n.off)*Math.min(Math.abs(n.off),t*2.2);n.off+=p,h=p,Math.abs(n.off)<.01&&(n.state="in",n.t=0)}n.state==="in"?(n.sink=Math.min(1,n.sink+t*5),c&&(n.t=0),n.t>3.5&&(n.state="up")):n.state==="up"&&(n.sink=Math.max(0,n.sink-t*1.5),c?n.state="in":n.sink<=0&&(n.state="out",n.wait=.8,n.goal=(Math.random()-.5)*1.3));let d=n.hx+n.tx*n.off,u=n.hz+n.tz*n.off,f=r.heightAt(d,u);a.root.position.set(d,f-n.sink*.13+(h?Math.abs(Math.sin(this.now*30))*.012:0),u),a.root.rotation.set(0,Math.PI/2-n.face+Math.PI,h?Math.sin(this.now*30)*.08:0),a.root.visible=n.sink<.98}};var mc=s=>{window.__loadStep&&window.__loadStep(s)};mc(.78);var tn=Math.PI/4,cr=ee.degToRad(40),Fi=new sc,en=document.getElementById("game"),bi=new Ll({canvas:en,antialias:!0,powerPreference:"high-performance"});bi.shadowMap.enabled=!0;bi.shadowMap.type=rs;bi.shadowMap.autoUpdate=!1;bi.shadowMap.needsUpdate=!0;bi.outputColorSpace=Ye;var JM=42e5,Hp=()=>Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(JM/(window.innerWidth*window.innerHeight)))),Vp="mine-quality-v1",mn=0;try{mn=Math.min(1,Math.max(0,+localStorage.getItem(Vp)||0))}catch{}var ba=Math.max(1,Hp()-mn);bi.setPixelRatio(ba);var zi=new Cr,pi=new Nn(-1,1,1,-1,.1,260),Pe=new ic(zi,16);Pe.sessionLength=Fi.data.minutes*60;var Ve=new Ql;Ve.setVolume(Fi.data.volume);var mi=new di(zi),gc=new ar(mi),He=new Hl(zi,mi,gc,Ve),_s=new tc,xc=new ec(zi),rt=new Jl({scene:zi,world:mi,grid:gc,kid:He,audio:Ve,hud:_s,fx:xc}),Gp=new jl(zi,mi),Wp=new hc(zi,mi,xc);rt.details=Wp;rt.setMode(Fi.data.mode);mc(.85);var gn=new ac;function Pu(s){return s?(rt.run=s.run,rt.d=s.d,rt.assist=s.assist||0,rt.tut.done=new Set(s.tips),rt.tut.step=null,s.n):(rt.newRun(),0)}function ur(s=!1){rt.running&&gn.put(rt.mode,{n:rt.n,run:rt.run,d:rt.d,assist:rt.assist,tips:rt.tut.done}),s&&gn.flush()}rt.onLevel=()=>ur(!0);rt.loadBeach(Pu(gn.get(Fi.data.mode)));mc(.95);var KM=new D(Math.cos(tn),0,-Math.sin(tn)),jM=new D(-Math.sin(cr)*Math.sin(tn),Math.cos(cr),-Math.sin(cr)*Math.cos(tn)),pn={x0:0,x1:0,y0:0,y1:0};(function(){let t=[];for(let a=0;a<Math.PI*2;a+=.05){let o=4;for(;mi.coast(Math.cos(a)*o,Math.sin(a)*o)>-.2&&o<12;)o+=.05;t.push(new D(Math.cos(a)*o,0,Math.sin(a)*o))}for(let a of fi)for(let o of a.gulls)t.push(new D(o.x*.82,3.2,o.z*.82));t.push(new D(5.5,1.1,5.5));let e=1e9,i=-1e9,n=1e9,r=-1e9;for(let a of t){let o=a.dot(KM),l=a.dot(jM);e=Math.min(e,o),i=Math.max(i,o),n=Math.min(n,l),r=Math.max(r,l)}Object.assign(pn,{x0:e-.4,x1:i+.4,y0:n-.3,y1:r+.9})})();var ji=1,Qi=1,va=40;function Xn(){ji=window.innerWidth,Qi=window.innerHeight;let s=Math.max(1,Hp()-mn);Math.abs(s-ba)>.001&&(ba=s,bi.setPixelRatio(ba)),bi.setSize(ji,Qi,!1),en.style.width=ji+"px",en.style.height=Qi+"px";let t=pn.x1-pn.x0,e=pn.y1-pn.y0;va=Math.min(ji/t,Qi/(e*(ji/Qi>1.9?.86:1)));let i=(pn.x0+pn.x1)/2,n=(pn.y0+pn.y1)/2-(ji/Qi>1.9?e*.05:0),r=ji/2/va,a=Qi/2/va;pi.left=i-r,pi.right=i+r,pi.top=n+a,pi.bottom=n-a,pi.updateProjectionMatrix();let o=60;pi.position.set(Math.sin(tn)*Math.cos(cr)*o,Math.sin(cr)*o,Math.cos(tn)*Math.cos(cr)*o),pi.lookAt(0,0,0),pi.updateMatrixWorld();let l=Pe.sun.shadow.camera;l.left=-13,l.right=13,l.top=13,l.bottom=-13,l.far=80,l.updateProjectionMatrix(),Pe.setFocus(0,0),bi.shadowMap.needsUpdate=!0,xc.setSize(Math.max(6,Math.min(12,va*.2)))}Xn();window.addEventListener("resize",Xn);window.addEventListener("orientationchange",()=>setTimeout(Xn,200));for(let s of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(s,()=>{Xn(),setTimeout(Xn,250)});window.visualViewport&&window.visualViewport.addEventListener("resize",Xn);var Xp=new nc,wa=new lc(s=>{Pe.paused=s,Ve.hold(s),s?ur(!0):Aa=performance.now()});Pe.paused=wa.on;Ve.hold(wa.on);new cc;var Ta=!1;function Sa(){Ve.unlock(),Ta||(Ta=!0,Pe.start()),rt.running=!0}function qp(s){if(s===rt.mode&&Fi.data.mode===s)return;ur(),Fi.data.mode=s,Fi.save(),Wn.refresh(),rt.setMode(s);let t=Pu(gn.get(s));_s.fade(()=>rt.loadBeach(t))}var xn=new oc({mode:()=>rt.mode,saved:s=>gn.get(s),ready:()=>gn.whenReady(),setMode:qp,newGame(){Ve.unlock(),_s.fade(()=>{rt.newRun(),Sa(),rt.loadBeach(0)})},load(){Ve.unlock();let s=gn.get(rt.mode);if(s){if(s.n===rt.n&&s.run===rt.run){Sa();return}_s.fade(()=>{let t=Pu(s);Sa(),rt.loadBeach(t)})}}});xn.open();gn.onChange(()=>{xn.isOpen&&xn.refresh()});var Wn=new rc(Fi,{setting(s,t){if(s==="minutes"&&(Pe.sessionLength=t*60),s==="volume"&&Ve.setVolume(t),s==="mode"){let e=rt.mode;Fi.data.mode=e,t!==e&&(qp(t),xn.open())}},mainScreen(){xn.open()},nextBeach(){_s.fade(()=>rt.loadBeach(rt.n+1))},replayBeach(){_s.fade(()=>rt.loadBeach(rt.n))},replayTips(){rt.replayTips(),_s.fade(()=>rt.loadBeach(rt.n))},newSession(){Pe.reset(),Pe.sunrise=0,Pe.sessionLength=Fi.data.minutes*60,Xp.hide(),Ta=!1,rt.running=!1,xn.open()},info(){let s=rt.debug,t=rt.level.check;return`Level ${rt.n+1}: ${rt.level.name}${rt.n<fi.length?` (hand-made beach ${rt.n+1} of ${fi.length})`:""}. ${rt.gulls.length} gulls. Difficulty ${rt.d.toFixed(2)}.`+(t?`
Made up by the game: ${t.fails.length?"missed "+t.fails.join(", "):"passed all 10 design checks"} (hardness ${t.hard}, wanted ${t.band[0]} to ${t.band[1]}; ${t.tries} ${t.tries===1?"try":"tries"}).`:"")+(s?`
Last item: kid about ${s.kidETA}s, gulls about ${s.gullETA}s, gull head start ${s.D}s.`:"")}}),Dp=new Qr,Np=new _t;function Yp(s){return Np.set(s.clientX/ji*2-1,-(s.clientY/Qi)*2+1),Dp.setFromCamera(Np,pi),Dp}function Au(s){let t=s.ray.origin,e=s.ray.direction,i=(.1-t.y)/e.y;for(let n=0;n<6;n++){let r=t.x+e.x*i,a=t.z+e.z*i;i=(Math.max(mi.heightAt(r,a),-.1)-t.y)/e.y}return[t.x+e.x*i,t.z+e.z*i]}var ys=new Map,hr=null,Ru=0,Cu=null,Ea=new Yt(new Ii(.16,.26,28).rotateX(-Math.PI/2),new we({color:2760984,transparent:!0,opacity:0,depthWrite:!1}));Ea.renderOrder=3;zi.add(Ea);var Ma=9;function Zp(s,t){if(rt.paused&&!rt.waitsForToggle&&!rt.waitsForGull&&rt.onWalk(),!(He.mood==="cheer"||He.mood==="dance"||rt.waitsForToggle||rt.waitsForGull)){if(!He.walkTo(s,t)){rt.paused&&rt.onWalk();return}{rt.onWalk(),Gp.show(He.pos.x,He.pos.z,He.path);let e=He.goal;Ea.position.set(e[0],mi.groundAt(e[0],e[1])+.03,e[1]),Ma=0}}}en.addEventListener("pointerdown",s=>{if(s.preventDefault(),Sa(),ys.set(s.pointerId,{x:s.clientX,y:s.clientY}),[...ys.values()].filter(a=>a.x<120&&a.y<120).length>=2){clearTimeout(Cu),Cu=setTimeout(()=>Wn.open(),2e3);return}if(ys.size>1||Wn.isOpen||wa.on)return;if(rt.tipFresh){hr=null;return}rt.tipStale&&rt.skipTip();let e=Yp(s);if(rt.help.armed&&!rt.paused){let[a,o]=Au(e);if(rt.help.throwAt(a,o))return}if(rt.canShoo){let a=rt.gullAt(s.clientX,s.clientY,pi,ji,Qi,Math.max(36,va*.6));if(a&&rt.shoo(a))return}if(rt.waitsForGull)return;let i=rt.toggleAt(e.ray);if(i){rt.flip(i);return}if(rt.waitsForToggle)return;let[n,r]=Au(e);Ve.tap(),Zp(n,r),hr=s.pointerId,Ru=0,en.setPointerCapture&&en.setPointerCapture(s.pointerId)});en.addEventListener("pointermove",s=>{if(ys.has(s.pointerId)&&ys.set(s.pointerId,{x:s.clientX,y:s.clientY}),s.pointerId!==hr)return;if(rt.paused){hr=null;return}let t=performance.now();if(t-Ru<120)return;Ru=t;let[e,i]=Au(Yp(s));Zp(e,i)});var $p=s=>{ys.delete(s.pointerId),s.pointerId===hr&&(hr=null),ys.size<2&&clearTimeout(Cu)};en.addEventListener("pointerup",$p);en.addEventListener("pointercancel",$p);en.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerup",()=>{Ta&&Ve.unlock()});window.addEventListener("click",()=>{Ta&&Ve.unlock()});var Ui=new Set;window.addEventListener("keydown",s=>{let t=s.key.toLowerCase();if(t==="p"){Wn.isOpen?Wn.close():Wn.open();return}xn.isOpen||Wn.isOpen||["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(t)&&(Ui.add(t),Sa(),s.preventDefault())});window.addEventListener("keyup",s=>Ui.delete(s.key.toLowerCase()));function QM(){if(!Ui.size)return;let s=0,t=0;if((Ui.has("arrowup")||Ui.has("w"))&&(t+=1),(Ui.has("arrowdown")||Ui.has("s"))&&(t-=1),(Ui.has("arrowleft")||Ui.has("a"))&&(s-=1),(Ui.has("arrowright")||Ui.has("d"))&&(s+=1),!s&&!t||rt.tipFresh)return;rt.tipStale&&rt.skipTip();let e=s*Math.cos(tn)-t*Math.sin(tn),i=-s*Math.sin(tn)-t*Math.cos(tn),n=Math.hypot(e,i);!rt.waitsForToggle&&!rt.waitsForGull&&He.walkTo(He.pos.x+e/n*.8,He.pos.z+i/n*.8)&&rt.onWalk()}var Aa=performance.now(),xs=0,ya=16,uc=0,dc=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(Ve.suspend(),ur(!0)):(Ve.resume(),Aa=performance.now())});window.addEventListener("pagehide",()=>ur(!0));var Jp=0,fc=1,Eu=0;function Kp(s){requestAnimationFrame(Kp);let t=Math.min(.05,(s-Aa)/1e3);Aa=s;try{t1(t)}catch(e){Jp++<5&&console.error("MINE! frame error",e);try{rt.recover(),Iu()}catch{}}}function t1(s){if(Wn.isOpen||wa.on||xn.isOpen){fc+=s,fc>.25&&(fc=0,Iu());return}fc=1,xs+=s,Eu+=s,Eu>8&&(Eu=0,ur()),QM(),Pe.paused=wa.on||rt.paused,Pe.update(s);let t=Pe.over;Pe.justEnded&&(Pe.justEnded=!1),t&&!dc&&rt.phase!=="round"?(dc=!0,Xp.show()):!t&&dc&&(dc=!1);let e=!1;mi.update(s,xs,Pe.tint)&&(bi.shadowMap.needsUpdate=!0);for(let i of mi.toggles)i.settled&&(i.settled=!1,(i.kind==="bridge"||i.kind==="gate")&&(e=!0,i.kind==="bridge"&&Ve.toggle("bridge-land",!0)));e&&(gc.rebuild(),He.replan()),rt.paused||He.update(s,xs),rt.update(s,xs,{playing:rt.running,ending:t}),rt.paused||Wp.update(s,He,rt.gulls),xc.update(s),Gp.update(s,He.remaining(),He.moving),Ve.windTick(xs),Ma+=s,Ea.material.opacity=Ma<.6?.5*(1-Ma/.6):0,Ea.scale.setScalar(1+Ma*.8),zi.background=Pe.bg,Iu(),rt.placeBubbles(pi,ji,Qi),e1(s)}var Up=new D,Fp={v:null};function Iu(){(Up.distanceToSquared(Pe.sun.position)>.01||Fp.v!==mi.level)&&(Up.copy(Pe.sun.position),Fp.v=mi.level,bi.shadowMap.needsUpdate=!0),Yl(zi).sync(),bi.render(zi,pi)}var pc=0,zp=!1,Op=-1e9;function e1(s){document.hidden||!rt.running||(ya+=(s*1e3-ya)*.05,ya>22&&ba>1?(pc=0,++uc>120&&(xs-Op<20&&(zp=!0),mn=Math.min(1,mn+.25),Xn(),uc=0,ya=16,Bp())):ya<17.5&&mn>0&&!zp?(uc=0,++pc>480&&(mn=Math.max(0,mn-.25),Op=xs,Xn(),pc=0,Bp())):(uc=0,pc=0))}function Bp(){try{localStorage.setItem(Vp,String(mn))}catch{}}requestAnimationFrame(s=>{Aa=s,Kp(s)});mc(1);document.body.classList.add("ready");try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}window.mine={game:rt,world:mi,grid:gc,kid:He,audio:Ve,daylight:Pe,camera:pi,store:Fi,saves:gn,menu:xn,frameErrors:()=>Jp};
/*! For license information please see mine.js.LEGAL.txt */
