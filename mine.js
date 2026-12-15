var tu=0,ec=1,eu=2;var Gi=1,nu=2,Cs=3,Un=0,Le=1,ye=2,Fn=0,Is=1,nc=2,ic=3,sc=4,iu=5;var Wi=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,rc=204,ac=205,du=206,fu=207,pu=208,mu=209,gu=210,xu=211,_u=212,yu=213,vu=214,xa=0,_a=1,ya=2,xs=3,va=4,Ma=5,ba=6,Sa=7,oc=0,Mu=1,bu=2,Sn=0,lc=1,cc=2,hc=3,uc=4,dc=5,fc=6,pc=7;var mc=300,wi=301,Xi=302,Ya=303,Za=304,Mr=306,$s=1e3,In=1001,wa=1002,Te=1003,Su=1004;var br=1005;var Pe=1006,Ja=1007;var Ti=1008;var en=1009,gc=1010,xc=1011,Ps=1012,$a=1013,wn=1014,fn=1015,Tn=1016,Ka=1017,ja=1018,Ls=1020,_c=35902,yc=35899,vc=1021,Mc=1022,We=1023,Pn=1026,Ei=1027,Qa=1028,to=1029,Ai=1030,eo=1031;var no=1033,Sr=33776,wr=33777,Tr=33778,Er=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37488,uo=37489,Ar=37490,fo=37491,po=37808,mo=37809,go=37810,xo=37811,_o=37812,yo=37813,vo=37814,Mo=37815,bo=37816,So=37817,wo=37818,To=37819,Eo=37820,Ao=37821,Ro=36492,Co=36494,Io=36495,Po=36283,Lo=36284,Rr=36285,Do=36286;var Ks=2300,Ta=2301,ma=2302,ql=2303,Yl=2400,Zl=2401,Jl=2402;var wu=3200;var No=0,Tu=1,ei="",Ge="srgb",js="srgb-linear",Qs="linear",se="srgb";var ga=7680;var Eu=519,Au=512,Ru=513,Cu=514,Uo=515,Iu=516,Pu=517,Fo=518,Lu=519,Du=35044,ko=35048;var bc="300 es",bn=2e3,_s=2001;function mf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function gf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function tr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Nu(){let s=tr("canvas");return s.style.display="block",s}var Eh={},ys=null;function Sc(...s){let t="THREE."+s.shift();ys?ys("log",t,...s):console.log(t,...s)}function Uu(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pt(...s){s=Uu(s);let t="THREE."+s.shift();if(ys)ys("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=Uu(s);let t="THREE."+s.shift();if(ys)ys("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ki(...s){let t=s.join(" ");t in Eh||(Eh[t]=!0,Pt(...s))}function Fu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ku={[xa]:_a,[ya]:ba,[va]:Sa,[xs]:Ma,[_a]:xa,[ba]:ya,[Sa]:va,[Ma]:xs},Ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Zs=Math.PI/180,vs=180/Math.PI;function Ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function wc(s,t){return(s%t+t)%t}function xf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function _f(s,t,e){return s!==t?(e-s)/(t-s):0}function Js(s,t,e){return(1-e)*s+e*t}function yf(s,t,e,n){return Js(s,t,1-Math.exp(-e*n))}function vf(s,t=1){return t-Math.abs(wc(s,t*2)-t)}function Mf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function bf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Sf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wf(s,t){return s+Math.random()*(t-s)}function Tf(s){return s*(.5-Math.random())}function Ef(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Af(s){return s*Zs}function Rf(s){return s*vs}function Cf(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function If(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Pf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Lf(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ms(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var te={DEG2RAD:Zs,RAD2DEG:vs,generateUUID:Ds,clamp:Jt,euclideanModulo:wc,mapLinear:xf,inverseLerp:_f,lerp:Js,damp:yf,pingpong:vf,smoothstep:Mf,smootherstep:bf,randInt:Sf,randFloat:wf,randFloatSpread:Tf,seededRandom:Ef,degToRad:Af,radToDeg:Rf,isPowerOfTwo:Cf,ceilPowerOfTwo:If,floorPowerOfTwo:Pf,setQuaternionFromProperEuler:Lf,normalize:Ze,denormalize:ms},Cc=class Cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var Ft=Cc,dn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),E=Math.sin(M);p=Math.sin(p*M)/E,o=Math.sin(o*M)/E,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(r/2),u=l(n/2),f=l(i/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=i+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var D=Ic,Tl=new D,Rh=new dn,Pc=class Pc{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],M=i[1],E=i[4],v=i[7],T=i[2],b=i[5],A=i[8];return r[0]=a*_+o*M+l*T,r[3]=a*m+o*E+l*b,r[6]=a*p+o*v+l*A,r[1]=c*_+h*M+d*T,r[4]=c*m+h*E+d*b,r[7]=c*p+h*v+d*A,r[2]=u*_+f*M+g*T,r[5]=u*m+f*E+g*b,r[8]=u*p+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(o*n-i*a)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var Nt=Pc,El=new Nt,Ch=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){let s={enabled:!0,workingColorSpace:js,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(i.r=gs(i.r),i.g=gs(i.g),i.b=gs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?Qs:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return ki("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return ki("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[js]:{primaries:t,whitePoint:n,transfer:Qs,toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:se,toXYZ:Ch,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var Zt=Df();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function gs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var es,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=tr("canvas")),es.width=t.width,es.height=t.height;let i=es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=$n(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nf=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Ds(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Al(i[a].image)):r.push(Al(i[a]))}else r=Al(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ea.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Uf=0,Rl=new D,Je=class s extends Ln{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=In,i=In,r=Pe,a=Ti,o=We,l=en,c=s.DEFAULT_ANISOTROPY,h=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Ds(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $s:t.x=t.x-Math.floor(t.x);break;case In:t.x=t.x<0?0:1;break;case wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $s:t.y=t.y-Math.floor(t.y);break;case In:t.y=t.y<0?0:1;break;case wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=mc;Je.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(f+1)/2,T=(p+1)/2,b=(h+u)/4,A=(d+_)/4,x=(g+m)/4;return E>v&&E>T?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=b/n,r=A/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=x/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=A/r,i=x/r),this.set(n,i,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var xe=Lc,Aa=class extends Ln{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let i={width:t,height:e,depth:n.depth},r=new Je(i),a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends Aa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},er=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ra=class extends Je{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Te,this.minFilter=Te,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var qa=class qa{constructor(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m)}set(t,e,n,i,r,a,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ff,t,kf)}lookAt(t,e,n){let i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),hi.crossVectors(n,nn),hi.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),hi.crossVectors(n,nn)),hi.normalize(),Yr.crossVectors(nn,hi),i[0]=hi.x,i[4]=Yr.x,i[8]=nn.x,i[1]=hi.y,i[5]=Yr.y,i[9]=nn.y,i[2]=hi.z,i[6]=Yr.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],E=n[7],v=n[11],T=n[15],b=i[0],A=i[4],x=i[8],w=i[12],R=i[1],P=i[5],L=i[9],O=i[13],C=i[2],U=i[6],X=i[10],Y=i[14],et=i[3],B=i[7],q=i[11],K=i[15];return r[0]=a*b+o*R+l*C+c*et,r[4]=a*A+o*P+l*U+c*B,r[8]=a*x+o*L+l*X+c*q,r[12]=a*w+o*O+l*Y+c*K,r[1]=h*b+d*R+u*C+f*et,r[5]=h*A+d*P+u*U+f*B,r[9]=h*x+d*L+u*X+f*q,r[13]=h*w+d*O+u*Y+f*K,r[2]=g*b+_*R+m*C+p*et,r[6]=g*A+_*P+m*U+p*B,r[10]=g*x+_*L+m*X+p*q,r[14]=g*w+_*O+m*Y+p*K,r[3]=M*b+E*R+v*C+T*et,r[7]=M*A+E*P+v*U+T*B,r[11]=M*x+E*L+v*X+T*q,r[15]=M*w+E*O+v*Y+T*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],M=l*f-c*u,E=o*f-c*d,v=o*u-l*d,T=a*f-c*h,b=a*u-l*h,A=a*d-o*h;return e*(_*M-m*E+p*v)-n*(g*M-m*T+p*b)+i*(g*E-_*T+p*A)-r*(g*v-_*b+m*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=e*o-n*a,E=e*l-i*a,v=e*c-r*a,T=n*l-i*o,b=n*c-r*o,A=i*c-r*l,x=h*_-d*g,w=h*m-u*g,R=h*p-f*g,P=d*m-u*_,L=d*p-f*_,O=u*p-f*m,C=M*O-E*L+v*P+T*R-b*w+A*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/C;return t[0]=(o*O-l*L+c*P)*U,t[1]=(i*L-n*O-r*P)*U,t[2]=(_*A-m*b+p*T)*U,t[3]=(u*b-d*A-f*T)*U,t[4]=(l*R-a*O-c*w)*U,t[5]=(e*O-i*R+r*w)*U,t[6]=(m*v-g*A-p*E)*U,t[7]=(h*A-u*v+f*E)*U,t[8]=(a*L-o*R+c*x)*U,t[9]=(n*R-e*L-r*x)*U,t[10]=(g*b-_*v+p*M)*U,t[11]=(d*v-h*b-f*M)*U,t[12]=(o*w-a*P-l*x)*U,t[13]=(e*P-n*w+i*x)*U,t[14]=(_*E-g*T-m*M)*U,t[15]=(h*T-d*E+u*M)*U,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,M=l*c,E=l*h,v=l*d,T=n.x,b=n.y,A=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+v)*T,i[2]=(g-E)*T,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(u+p))*b,i[6]=(m+M)*b,i[7]=0,i[8]=(g+E)*A,i[9]=(m-M)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(i[0],i[1],i[2]).length(),o=ns.set(i[4],i[5],i[6]).length(),l=ns.set(i[8],i[9],i[10]).length();r<0&&(a=-a),_n.copy(this);let c=1/a,h=1/o,d=1/l;return _n.elements[0]*=c,_n.elements[1]*=c,_n.elements[2]*=c,_n.elements[4]*=h,_n.elements[5]*=h,_n.elements[6]*=h,_n.elements[8]*=d,_n.elements[9]*=d,_n.elements[10]*=d,e.setFromRotationMatrix(_n),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=bn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===bn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===_s)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=bn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-i),u=-(e+t)/(e-t),f=-(n+i)/(n-i),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===bn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===_s)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};qa.prototype.isMatrix4=!0;var Ot=qa,ns=new D,_n=new Ot,Ff=new D(0,0,0),kf=new D(1,1,1),hi=new D,Yr=new D,nn=new D,Ph=new Ot,Lh=new dn,Dn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ph.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ph,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lh.setFromEuler(this),this.setFromQuaternion(Lh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Of=0,Dh=new D,is=new dn,Xn=new Ot,Zr=new D,Vs=new D,Bf=new D,zf=new dn,Nh=new D(1,0,0),Uh=new D(0,1,0),Fh=new D(0,0,1),kh={type:"added"},Hf={type:"removed"},ss={type:"childadded",child:null},Cl={type:"childremoved",child:null},ke=class s extends Ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Dn,n=new dn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Nh,t)}rotateY(t){return this.rotateOnAxis(Uh,t)}rotateZ(t){return this.rotateOnAxis(Fh,t)}translateOnAxis(t,e){return Dh.copy(t).applyQuaternion(this.quaternion),this.position.add(Dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nh,t)}translateY(t){return this.translateOnAxis(Uh,t)}translateZ(t){return this.translateOnAxis(Fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Zr.copy(t):Zr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Vs,Zr,this.up):Xn.lookAt(Zr,Vs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kh),ss.child=t,this.dispatchEvent(ss),ss.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Hf),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kh),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,t,Bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new D(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vf={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vf)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Jr={h:0,s:0,l:0};function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=wc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,i),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let n=Ou[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Zt.workingToColorSpace(Ve.copy(this),t),Math.round(Jt(Ve.r*255,0,255))*65536+Math.round(Jt(Ve.g*255,0,255))*256+Math.round(Jt(Ve.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ve.copy(this),e);let n=Ve.r,i=Ve.g,r=Ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ge){Zt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,n=Ve.g,i=Ve.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(Jr);let n=Js(ui.h,Jr.h,e),i=Js(ui.s,Jr.s,e),r=Js(ui.l,Jr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new vt;vt.NAMES=Ou;var nr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yn=new D,qn=new D,Pl=new D,Yn=new D,rs=new D,as=new D,Oh=new D,Ll=new D,Dl=new D,Nl=new D,Ul=new xe,Fl=new xe,kl=new xe,mi=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),yn.subVectors(t,e),i.cross(yn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){yn.subVectors(i,e),qn.subVectors(n,e),Pl.subVectors(t,e);let a=yn.dot(yn),o=yn.dot(qn),l=yn.dot(Pl),c=qn.dot(qn),h=qn.dot(Pl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Ul.setScalar(0),Fl.setScalar(0),kl.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),kl.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,n,i){return yn.subVectors(n,e),qn.subVectors(t,e),yn.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),yn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;rs.subVectors(i,n),as.subVectors(r,n),Ll.subVectors(t,n);let l=rs.dot(Ll),c=as.dot(Ll);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,i);let h=rs.dot(Dl),d=as.dot(Dl);if(h>=0&&d<=h)return e.copy(i);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);Nl.subVectors(t,r);let f=rs.dot(Nl),g=as.dot(Nl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(as,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Oh.subVectors(r,i),o=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Oh,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Kr.subVectors(this.max,Gs),os.subVectors(t.a,Gs),ls.subVectors(t.b,Gs),cs.subVectors(t.c,Gs),di.subVectors(ls,os),fi.subVectors(cs,ls),Di.subVectors(os,cs);let e=[0,-di.z,di.y,0,-fi.z,fi.y,0,-Di.z,Di.y,di.z,0,-di.x,fi.z,0,-fi.x,Di.z,0,-Di.x,-di.y,di.x,0,-fi.y,fi.x,0,-Di.y,Di.x,0];return!Ol(e,os,ls,cs,Kr)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,os,ls,cs,Kr))?!1:(jr.crossVectors(di,fi),e=[jr.x,jr.y,jr.z],Ol(e,os,ls,cs,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zn=[new D,new D,new D,new D,new D,new D,new D,new D],vn=new D,$r=new Nn,os=new D,ls=new D,cs=new D,di=new D,fi=new D,Di=new D,Gs=new D,Kr=new D,jr=new D,Ni=new D;function Ol(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ni.fromArray(s,r);let o=i.x*Math.abs(Ni.x)+i.y*Math.abs(Ni.y)+i.z*Math.abs(Ni.z),l=t.dot(Ni),c=e.dot(Ni),h=n.dot(Ni);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new D,Qr=new Ft,Gf=0,he=class extends Ln{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qr.fromBufferAttribute(this,e),Qr.applyMatrix3(t),this.setXY(e,Qr.x,Qr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ms(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ms(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ms(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ms(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ms(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var ir=class extends he{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sr=class extends he{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Gt=class extends he{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wf=new Nn,Ws=new D,Bl=new D,Kn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);let e=Ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ws,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(Bl)),this.expandByPoint(Ws.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xf=0,un=new Ot,zl=new ke,hs=new D,sn=new Nn,Xs=new Nn,Fe=new D,oe=class s extends Ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mf(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(sn.min,Xs.min),sn.expandByPoint(Fe),Fe.addVectors(sn.max,Xs.max),sn.expandByPoint(Fe)):(sn.expandByPoint(Xs.min),sn.expandByPoint(Xs.max))}sn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),Fe.add(hs)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new he(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<n.count;x++)o[x]=new D,l[x]=new D;let c=new D,h=new D,d=new D,u=new Ft,f=new Ft,g=new Ft,_=new D,m=new D;function p(x,w,R){c.fromBufferAttribute(n,x),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),o[x].add(_),o[w].add(_),o[R].add(_),l[x].add(m),l[w].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let x=0,w=M.length;x<w;++x){let R=M[x],P=R.start,L=R.count;for(let O=P,C=P+L;O<C;O+=3)p(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let E=new D,v=new D,T=new D,b=new D;function A(x){T.fromBufferAttribute(i,x),b.copy(T);let w=o[x];E.copy(w),E.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(b,w);let P=v.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,P)}for(let x=0,w=M.length;x<w;++x){let R=M[x],P=R.start,L=R.count;for(let O=P,C=P+L;O<C;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new he(u,h,d)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new D,qf=new D,Yf=new Nt,Mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Hl.subVectors(n,e).cross(qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Hl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yf.getNormalMatrix(t),i=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zf=0,jn=class extends Ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Ds(),this.name="",this.type="Material",this.blending=Is,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Jn=new D,Vl=new D,ta=new D,ea=new D,ws=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=ea.dot(this.direction),l=-ea.dot(ta),c=ea.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Vl).addScaledVector(ta,u),f}intersectSphere(t,e){if(t.radius<0)return null;Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),i=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=n.x-a.x,M=n.y-a.y,E=n.z-a.z,v=Math.abs(l),T=Math.abs(c),b=Math.abs(h),A,x,w,R,P,L,O,C,U,X,Y,et;if(v>=T&&v>=b?(w=l,L=d,U=g,et=p,l>=0?(A=c,x=h,R=u,P=f,O=_,C=m,X=M,Y=E):(A=h,x=c,R=f,P=u,O=m,C=_,X=E,Y=M)):T>=b?(w=c,L=u,U=_,et=M,c>=0?(A=h,x=l,R=f,P=d,O=m,C=g,X=E,Y=p):(A=l,x=h,R=d,P=f,O=g,C=m,X=p,Y=E)):(w=h,L=f,U=m,et=E,h>=0?(A=l,x=c,R=d,P=u,O=g,C=_,X=p,Y=M):(A=c,x=l,R=u,P=d,O=_,C=g,X=M,Y=p)),w===0)return null;let B=A/w,q=x/w,K=1/w,ct=R-B*L,ft=P-q*L,qt=O-B*U,Ht=C-q*U,Kt=X-B*et,J=Y-q*et,tt=Kt*Ht-J*qt,yt=ct*J-ft*Kt,Ut=qt*ft-Ht*ct;if(i){if(tt<0||yt<0||Ut<0)return null}else if((tt<0||yt<0||Ut<0)&&(tt>0||yt>0||Ut>0))return null;let xt=tt+yt+Ut;if(xt===0)return null;let Vt=K*(tt*L+yt*U+Ut*et);return(xt>0?Vt<0:Vt>0)?null:this.at(Vt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bh=new Ot,Ui=new ws,na=new Kn,zh=new D,ia=new D,sa=new D,ra=new D,Gl=new D,aa=new D,Hh=new D,oa=new D,$t=class extends ke{constructor(t=new oe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Gl.fromBufferAttribute(d,t),a?aa.addScaledVector(Gl,h):aa.addScaledVector(Gl.sub(e),h))}e.add(aa)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Ui.copy(t.ray).recast(t.near),!(na.containsPoint(Ui.origin)===!1&&(Ui.intersectSphere(na,zh)===null||Ui.origin.distanceToSquared(zh)>(t.far-t.near)**2))&&(Bh.copy(r).invert(),Ui.copy(t.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&Ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ui)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,T=E;v<T;v+=3){let b=o.getX(v),A=o.getX(v+1),x=o.getX(v+2);i=la(this,p,t,n,c,h,d,b,A,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),E=o.getX(m+1),v=o.getX(m+2);i=la(this,a,t,n,c,h,d,M,E,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),E=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=M,T=E;v<T;v+=3){let b=v,A=v+1,x=v+2;i=la(this,p,t,n,c,h,d,b,A,x),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,E=m+1,v=m+2;i=la(this,a,t,n,c,h,d,M,E,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Jf(s,t,e,n,i,r,a,o){let l;if(t.side===Le?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Un,o),l===null)return null;oa.copy(o),oa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(oa);return c<e.near||c>e.far?null:{distance:c,point:oa.clone(),object:s}}function la(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ia),s.getVertexPosition(l,sa),s.getVertexPosition(c,ra);let h=Jf(s,t,e,n,ia,sa,ra,Hh);if(h){let d=new D;mi.getBarycoord(Hh,ia,sa,ra,d),i&&(h.uv=mi.getInterpolatedAttribute(i,o,l,c,d,new Ft)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,d,new Ft)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new D,materialIndex:0};mi.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=d}return h}var Qn=class extends Je{constructor(t=null,e=1,n=1,i,r,a,o,l,c=Te,h=Te,d,u){super(null,a,o,l,c,h,i,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rr=class extends he{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new Ot,Vh=new Ot,ca=[],Gh=new Nn,$f=new Ot,qs=new $t,Ys=new Kn,gi=class extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,$f)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Gh.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Ys.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Ys)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(qs.geometry=this.geometry,qs.material=this.material,qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),t.ray.intersectsSphere(Ys)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,us),Vh.multiplyMatrices(n,us),qs.matrixWorld=Vh,qs.raycast(t,ca);for(let a=0,o=ca.length;a<o;a++){let l=ca[a];l.instanceId=r,l.object=this,e.push(l)}ca.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qn(new Float32Array(i*this.count),i,this.count,Qa,fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fi=new Kn,Kf=new Ft(.5,.5),ha=new D,Ts=class{constructor(t=new Mn,e=new Mn,n=new Mn,i=new Mn,r=new Mn,a=new Mn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=bn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],E=r[13],v=r[14],T=r[15];if(i[0].setComponents(c-a,f-h,p-g,T-M).normalize(),i[1].setComponents(c+a,f+h,p+g,T+M).normalize(),i[2].setComponents(c+o,f+d,p+_,T+E).normalize(),i[3].setComponents(c-o,f-d,p-_,T-E).normalize(),n)i[4].setComponents(l,u,m,v).normalize(),i[5].setComponents(c-l,f-u,p-m,T-v).normalize();else if(i[4].setComponents(c-l,f-u,p-m,T-v).normalize(),e===bn)i[5].setComponents(c+l,f+u,p+m,T+v).normalize();else if(e===_s)i[5].setComponents(l,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let e=Kf.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ha.x=i.normal.x>0?t.max.x:t.min.x,ha.y=i.normal.y>0?t.max.y:t.min.y,ha.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Es=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wh=new Ot,$l=new ws,ua=new Kn,da=new D,ar=class extends ke{constructor(t=new oe,e=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ua.copy(n.boundingSphere),ua.applyMatrix4(i),ua.radius+=r,t.ray.intersectsSphere(ua)===!1)return;Wh.copy(i).invert(),$l.copy(t.ray).applyMatrix4(Wh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);da.fromBufferAttribute(d,m),Xh(da,m,l,i,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)da.fromBufferAttribute(d,g),Xh(da,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xh(s,t,e,n,i,r,a){let o=$l.distanceSqToPoint(s);if(o<e){let l=new D;$l.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var or=class extends Je{constructor(t=[],e=wi,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xi=class extends Je{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _i=class extends Je{constructor(t,e,n=wn,i,r,a,o=Te,l=Te,c,h=Pn,d=1){if(h!==Pn&&h!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ca=class extends _i{constructor(t,e=wn,n=wi,i,r,a=Te,o=Te,l,c=Pn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yi=class s extends oe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2));function g(_,m,p,M,E,v,T,b,A,x,w){let R=v/A,P=T/x,L=v/2,O=T/2,C=b/2,U=A+1,X=x+1,Y=0,et=0,B=new D;for(let q=0;q<X;q++){let K=q*P-O;for(let ct=0;ct<U;ct++){let ft=ct*R-L;B[_]=ft*M,B[m]=K*E,B[p]=C,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=b>0?1:-1,h.push(B.x,B.y,B.z),d.push(ct/A),d.push(1-q/x),Y+=1}}for(let q=0;q<x;q++)for(let K=0;K<A;K++){let ct=u+K+U*q,ft=u+K+U*(q+1),qt=u+(K+1)+U*(q+1),Ht=u+(K+1)+U*q;l.push(ct,ft,Ht),l.push(ft,qt,Ht),et+=6}o.addGroup(f,et,w),f+=et,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cr=class s extends oe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=n*2+r,_=i+1,m=new D,p=new D;for(let M=0;M<=g;M++){let E=0,v=0,T=0,b=0;if(M<=n){let w=M/n,R=w*Math.PI/2;v=-h-t*Math.cos(R),T=t*Math.sin(R),b=-t*Math.cos(R),E=w*d}else if(M<=n+r){let w=(M-n)/r;v=-h+w*e,T=t,b=0,E=d+w*u}else{let w=(M-n-r)/n,R=w*Math.PI/2;v=h+t*Math.sin(R),T=t*Math.cos(R),b=t*Math.sin(R),E=d+u+w*d}let A=Math.max(0,Math.min(1,E/f)),x=0;M===0?x=.5/i:M===g&&(x=-.5/i);for(let w=0;w<=i;w++){let R=w/i,P=R*Math.PI*2,L=Math.sin(P),O=Math.cos(P);p.x=-T*O,p.y=v,p.z=T*L,o.push(p.x,p.y,p.z),m.set(-T*O,b,T*L),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+x,A)}if(M>0){let w=(M-1)*_;for(let R=0;R<i;R++){let P=w+R,L=w+R+1,O=M*_+R,C=M*_+R+1;a.push(P,L,O),a.push(L,C,O)}}}this.setIndex(a),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(l,3)),this.setAttribute("uv",new Gt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hr=class s extends oe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Gt(a,3)),this.setAttribute("normal",new Gt(o,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oi=class s extends oe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=n/2,p=0;M(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(u,3)),this.setAttribute("uv",new Gt(f,2));function M(){let v=new D,T=new D,b=0,A=(e-t)/n;for(let x=0;x<=r;x++){let w=[],R=x/r,P=R*(e-t)+t;for(let L=0;L<=i;L++){let O=L/i,C=O*l+o,U=Math.sin(C),X=Math.cos(C);T.x=P*U,T.y=-R*n+m,T.z=P*X,d.push(T.x,T.y,T.z),v.set(U,A,X).normalize(),u.push(v.x,v.y,v.z),f.push(O,1-R),w.push(g++)}_.push(w)}for(let x=0;x<i;x++)for(let w=0;w<r;w++){let R=_[w][x],P=_[w+1][x],L=_[w+1][x+1],O=_[w][x+1];(t>0||w!==0)&&(h.push(R,P,O),b+=3),(e>0||w!==r-1)&&(h.push(P,L,O),b+=3)}c.addGroup(p,b,0),p+=b}function E(v){let T=g,b=new Ft,A=new D,x=0,w=v===!0?t:e,R=v===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let P=g;for(let L=0;L<=i;L++){let C=L/i*l+o,U=Math.cos(C),X=Math.sin(C);A.x=w*X,A.y=m*R,A.z=w*U,d.push(A.x,A.y,A.z),u.push(0,R,0),b.x=U*.5+.5,b.y=X*.5*R+.5,f.push(b.x,b.y),g++}for(let L=0;L<i;L++){let O=T+L,C=P+L;v===!0?h.push(C,C+1,O):h.push(C+1,C,O),x+=3}c.addGroup(p,x,v===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class s extends Oi{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class s extends oe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let E=new D,v=new D,T=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],E),f(e[b+1],v),f(e[b+2],T),l(E,v,T,M)}function l(M,E,v,T){let b=T+1,A=[];for(let x=0;x<=b;x++){A[x]=[];let w=M.clone().lerp(v,x/b),R=E.clone().lerp(v,x/b),P=b-x;for(let L=0;L<=P;L++)L===0&&x===b?A[x][L]=w:A[x][L]=w.clone().lerp(R,L/P)}for(let x=0;x<b;x++)for(let w=0;w<2*(b-x)-1;w++){let R=Math.floor(w/2);w%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function c(M){let E=new D;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(M),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let M=new D;for(let E=0;E<r.length;E+=3){M.x=r[E+0],M.y=r[E+1],M.z=r[E+2];let v=m(M)/2/Math.PI+.5,T=p(M)/Math.PI+.5;a.push(v,1-T)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let E=a[M+0],v=a[M+2],T=a[M+4],b=Math.max(E,v,T),A=Math.min(E,v,T);b>.9&&A<.1&&(E<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,E){let v=M*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function g(){let M=new D,E=new D,v=new D,T=new D,b=new Ft,A=new Ft,x=new Ft;for(let w=0,R=0;w<r.length;w+=9,R+=6){M.set(r[w+0],r[w+1],r[w+2]),E.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),T.copy(M).add(E).add(v).divideScalar(3);let P=m(T);_(b,R+0,M,P),_(A,R+2,E,P),_(x,R+4,v,P)}}function _(M,E,v,T){T<0&&M.x===1&&(a[E]=M.x-1),v.x===0&&v.z===0&&(a[E]=T/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Hi=class s extends zi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var As=class s extends zi{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var ur=class s extends zi{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},$e=class s extends oe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let E=0;E<c;E++){let v=E*d-r;g.push(v,-M,0),_.push(0,0,1),m.push(E/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let E=M+c*p,v=M+c*(p+1),T=M+1+c*(p+1),b=M+1+c*p;f.push(E,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ti=class s extends oe{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/i,f=new D,g=new Ft;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,E=M,v=M+n+1,T=M+n+2,b=M+1;o.push(E,v,b),o.push(v,T,b)}}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dr=class s extends oe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new D,u=new D,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],E=p/n,v=a+E*o,T=t*Math.cos(v),b=Math.sqrt(t*t-T*T),A=0;p===0&&a===0?A=.5/e:p===n&&l===Math.PI&&(A=-.5/e);for(let x=0;x<=e;x++){let w=x/e,R=i+w*r;d.x=-b*Math.cos(R),d.y=T,d.z=b*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(w+A,1-E),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let E=h[p][M+1],v=h[p][M],T=h[p+1][M],b=h[p+1][M+1];(p!==0||a>0)&&f.push(E,v,b),(p!==n-1||l<Math.PI)&&f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new Gt(g,3)),this.setAttribute("normal",new Gt(_,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fr=class s extends zi{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vi=class s extends oe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],d=[],u=new D,f=new D,g=new D;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=i;p++){let M=p/i*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/i),d.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=i;m++){let p=(i+1)*_+m-1,M=(i+1)*(_-1)+m-1,E=(i+1)*(_-1)+m,v=(i+1)*_+m;l.push(p,M,v),l.push(M,E,v)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},pr=class s extends oe{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new D,u=new D,f=new D,g=new D,_=new D,m=new D,p=new D;for(let E=0;E<=n;++E){let v=E/n*r*Math.PI*2;M(v,r,a,t,f),M(v+.01,r,a,t,g),m.subVectors(g,f),p.addVectors(g,f),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let T=0;T<=i;++T){let b=T/i*Math.PI*2,A=-e*Math.cos(b),x=e*Math.sin(b);d.x=f.x+(A*p.x+x*_.x),d.y=f.y+(A*p.y+x*_.y),d.z=f.z+(A*p.z+x*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(E/n),h.push(T/i)}}for(let E=1;E<=n;E++)for(let v=1;v<=i;v++){let T=(i+1)*(E-1)+(v-1),b=(i+1)*E+(v-1),A=(i+1)*E+v,x=(i+1)*(E-1)+v;o.push(T,b,x),o.push(b,A,x)}this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(c,3)),this.setAttribute("uv",new Gt(h,2));function M(E,v,T,b,A){let x=Math.cos(E),w=Math.sin(E),R=T/v*E,P=Math.cos(R);A.x=b*(2+P)*.5*x,A.y=b*(2+P)*w*.5,A.z=b*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function qi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(qh(i))i.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(qh(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let n=qi(s[e]);for(let i in n)t[i]=n[i]}return t}function qh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function jf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Bu={clone:qi,merge:Xe},Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new vt().setHex(i.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new xe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Nt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Rs=class extends jn{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new vt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Pa=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},La=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ds(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Da=class extends vi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-n;break;case Jl:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,l=2*n-e;break;case Jl:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,E=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+M*a[c+T]+E*a[l+T]+v*a[d+T];return r}},Na=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ua=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Fa=class extends vi{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(i-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*u+g*2,M=d[p],E=d[p+1],v=t*u+g*2,T=h[v],b=h[v+1],A=np(n,e,M,T,i);r[g]=zu(A,_,E,b,m)}return r}};function zu(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function ep(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function np(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=zu(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=ep(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var rn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ds(e,this.TimeBufferType),this.values=ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ds(t.times,Array),values:ds(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Wl(t.settings)&&(n.settings={inTangents:ds(t.settings.inTangents,Array),outTangents:ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case ma:e=this.InterpolantFactoryMethodSmooth;break;case ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return ma;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Wl(this.settings)&&(Yh(this.settings.inTangents,t),Yh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&gf(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ma,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Wl(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Yh(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Ta;var Mi=class extends rn{constructor(t,e,n){super(t,e,n)}};Mi.prototype.ValueTypeName="bool";Mi.prototype.ValueBufferType=Array;Mi.prototype.DefaultInterpolation=Ks;Mi.prototype.InterpolantFactoryMethodLinear=void 0;Mi.prototype.InterpolantFactoryMethodSmooth=void 0;var ka=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};ka.prototype.ValueTypeName="color";var Oa=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};Oa.prototype.ValueTypeName="number";var Ba=class extends vi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},mr=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Ba(this.times,this.values,this.getValueSize(),t)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends rn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ks;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends rn{constructor(t,e,n,i){super(t,e,n,i)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hu=new Ha,Va=class{constructor(t){this.manager=t!==void 0?t:Hu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},xr=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xl=new Ot,Zh=new D,Jh=new D,Ga=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===_s||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},fa=new D,pa=new dn,Cn=new D,_r=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(fa,pa,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,Cn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(fa,pa,Cn),Cn.x===1&&Cn.y===1&&Cn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fa,pa,Cn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pi=new D,$h=new Ft,Kh=new Ft,Qe=class extends _r{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Kh),e.subVectors(Kh,$h)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Si=class extends _r{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kl=class extends Ga{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yr=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var fs=-90,ps=1,Wa=class extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(fs,ps,t,e);i.layers=this.layers,this.add(i);let r=new Qe(fs,ps,t,e);r.layers=this.layers,this.add(r);let a=new Qe(fs,ps,t,e);a.layers=this.layers,this.add(a);let o=new Qe(fs,ps,t,e);o.layers=this.layers,this.add(o);let l=new Qe(fs,ps,t,e);l.layers=this.layers,this.add(l);let c=new Qe(fs,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_s)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xa=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ec="\\[\\]\\.:\\/",ip=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",sp="[^"+Ec.replace("\\.","")+"]",rp=/((?:WC+[\/:])*)/.source.replace("WC",Ac),ap=/(WCOD+)?/.source.replace("WCOD",sp),op=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),cp=new RegExp("^"+rp+ap+op+lp+"$"),hp=["material","materials","bones","map"],jl=class{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ip,"")}static parseTrackName(t){let e=cp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);hp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=jl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K_=new Float32Array(1);var jh=new Ot,vr=class{constructor(t,e,n=0,i=1/0){this.ray=new ws(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(t,e=!0,n=[]){return Ql(t,this,n,e),n.sort(Qh),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Ql(t[i],this,n,e);return n.sort(Qh),n}};function Qh(s,t){return s.distance-t.distance}function Ql(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],t,e,!0)}}var Dc=class Dc{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Dc.prototype.isMatrix2=!0;var tc=Dc;function Rc(s,t,e,n){let i=up(n);switch(e){case vc:return s*t;case Qa:return s*t/i.components*i.byteLength;case to:return s*t/i.components*i.byteLength;case Ai:return s*t*2/i.components*i.byteLength;case eo:return s*t*2/i.components*i.byteLength;case Mc:return s*t*3/i.components*i.byteLength;case We:return s*t*4/i.components*i.byteLength;case no:return s*t*4/i.components*i.byteLength;case Sr:case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Tr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case so:case ao:return Math.max(s,16)*Math.max(t,8)/4;case io:case ro:return Math.max(s,8)*Math.max(t,8)/2;case oo:case lo:case ho:case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case co:case Ar:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case _o:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case yo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case bo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case So:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ao:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ro:case Co:case Io:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Po:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Rr:case Do:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function up(s){switch(s){case en:case gc:return{byteLength:1,components:1};case Ps:case xc:case Tn:return{byteLength:2,components:1};case Ka:case ja:return{byteLength:2,components:4};case wn:case $a:case fn:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function cd(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function fp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mp=`#ifdef USE_ALPHAHASH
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
#endif`,gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_p=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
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
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bp=`#ifdef USE_BATCHING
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
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ep=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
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
#endif`,Rp=`#ifdef USE_BUMPMAP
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
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kp=`#define PI 3.141592653589793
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
} // validated`,Op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bp=`vec3 transformedNormal = objectNormal;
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
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qp=`#ifdef USE_ENVMAP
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
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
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
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,em=`#ifdef USE_GRADIENTMAP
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
}`,nm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,um=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,fm=`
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wm=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,km=`#ifdef USE_NORMALMAP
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
#endif`,Om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qm=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,o0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define MATCAP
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
}`,D0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,U0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,k0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:pp,alphahash_pars_fragment:mp,alphamap_fragment:gp,alphamap_pars_fragment:xp,alphatest_fragment:_p,alphatest_pars_fragment:yp,aomap_fragment:vp,aomap_pars_fragment:Mp,batching_pars_vertex:bp,batching_vertex:Sp,begin_vertex:wp,beginnormal_vertex:Tp,bsdfs:Ep,iridescence_fragment:Ap,bumpmap_pars_fragment:Rp,clipping_planes_fragment:Cp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Pp,clipping_planes_vertex:Lp,color_fragment:Dp,color_pars_fragment:Np,color_pars_vertex:Up,color_vertex:Fp,common:kp,cube_uv_reflection_fragment:Op,defaultnormal_vertex:Bp,displacementmap_pars_vertex:zp,displacementmap_vertex:Hp,emissivemap_fragment:Vp,emissivemap_pars_fragment:Gp,colorspace_fragment:Wp,colorspace_pars_fragment:Xp,envmap_fragment:qp,envmap_common_pars_fragment:Yp,envmap_pars_fragment:Zp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:$p,fog_vertex:Kp,fog_pars_vertex:jp,fog_fragment:Qp,fog_pars_fragment:tm,gradientmap_pars_fragment:em,lightmap_pars_fragment:nm,lights_lambert_fragment:im,lights_lambert_pars_fragment:sm,lights_pars_begin:rm,lights_toon_fragment:om,lights_toon_pars_fragment:lm,lights_phong_fragment:cm,lights_phong_pars_fragment:hm,lights_physical_fragment:um,lights_physical_pars_fragment:dm,lights_fragment_begin:fm,lights_fragment_maps:pm,lights_fragment_end:mm,lightprobes_pars_fragment:gm,logdepthbuf_fragment:xm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:vm,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:wm,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Im,morphtarget_vertex:Pm,normal_fragment_begin:Lm,normal_fragment_maps:Dm,normal_pars_fragment:Nm,normal_pars_vertex:Um,normal_vertex:Fm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Om,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Km,shadowmap_vertex:jm,shadowmask_pars_fragment:Qm,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:a0,tonemapping_pars_fragment:o0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:d0,worldpos_vertex:f0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:y0,depth_vert:v0,depth_frag:M0,distance_vert:b0,distance_frag:S0,equirect_vert:w0,equirect_frag:T0,linedashed_vert:E0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:I0,meshlambert_frag:P0,meshmatcap_vert:L0,meshmatcap_frag:D0,meshnormal_vert:N0,meshnormal_frag:U0,meshphong_vert:F0,meshphong_frag:k0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},ut={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new D},probesMax:{value:new D},probesResolution:{value:new D}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},On={basic:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Xe([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Xe([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Xe([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new vt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Xe([ut.points,ut.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Xe([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Xe([ut.common,ut.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Xe([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Xe([ut.sprite,ut.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Xe([ut.common,ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Xe([ut.lights,ut.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};On.physical={uniforms:Xe([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var Oo={r:0,b:0,g:0},Z0=new Ot,hd=new Nt;hd.set(-1,0,0,0,1,0,0,0,1);function J0(s,t,e,n,i,r){let a=new vt(0),o=i===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let v=M.backgroundBlurriness>0;E=t.get(E,v)}return E}function g(M){let E=!1,v=f(M);v===null?m(a,o):v&&v.isColor&&(m(v,1),E=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,E){let v=f(E);v&&(v.isCubeTexture||v.mapping===Mr)?(c===void 0&&(c=new $t(new yi(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:qi(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,b,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hd),c.material.toneMapped=Zt.getTransfer(v.colorSpace)!==se,(h!==v||d!==v.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new $t(new $e(2,2),new Ke({name:"BackgroundMaterial",uniforms:qi(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,E){M.getRGB(Oo,Tc(s)),e.buffers.color.setClear(Oo.r,Oo.g,Oo.b,E,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,E=1){a.set(M),o=E,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function $0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null),r=i,a=!1;function o(P,L,O,C,U){let X=!1,Y=d(P,C,O,L);r!==Y&&(r=Y,c(r.object)),X=f(P,C,O,U),X&&g(P,C,O,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,v(P,L,O,C),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,L,O,C){let U=C.wireframe===!0,X=n[L.id];X===void 0&&(X={},n[L.id]=X);let Y=P.isInstancedMesh===!0?P.id:0,et=X[Y];et===void 0&&(et={},X[Y]=et);let B=et[O.id];B===void 0&&(B={},et[O.id]=B);let q=B[U];return q===void 0&&(q=u(l()),B[U]=q),q}function u(P){let L=[],O=[],C=[];for(let U=0;U<e;U++)L[U]=0,O[U]=0,C[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:C,object:P,attributes:{},index:null}}function f(P,L,O,C){let U=r.attributes,X=L.attributes,Y=0,et=O.getAttributes();for(let B in et)if(et[B].location>=0){let K=U[B],ct=X[B];if(ct===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(ct=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(ct=P.instanceColor)),K===void 0||K.attribute!==ct||ct&&K.data!==ct.data)return!0;Y++}return r.attributesNum!==Y||r.index!==C}function g(P,L,O,C){let U={},X=L.attributes,Y=0,et=O.getAttributes();for(let B in et)if(et[B].location>=0){let K=X[B];K===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(K=P.instanceColor));let ct={};ct.attribute=K,K&&K.data&&(ct.data=K.data),U[B]=ct,Y++}r.attributes=U,r.attributesNum=Y,r.index=C}function _(){let P=r.newAttributes;for(let L=0,O=P.length;L<O;L++)P[L]=0}function m(P){p(P,0)}function p(P,L){let O=r.newAttributes,C=r.enabledAttributes,U=r.attributeDivisors;O[P]=1,C[P]===0&&(s.enableVertexAttribArray(P),C[P]=1),U[P]!==L&&(s.vertexAttribDivisor(P,L),U[P]=L)}function M(){let P=r.newAttributes,L=r.enabledAttributes;for(let O=0,C=L.length;O<C;O++)L[O]!==P[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function E(P,L,O,C,U,X,Y){Y===!0?s.vertexAttribIPointer(P,L,O,U,X):s.vertexAttribPointer(P,L,O,C,U,X)}function v(P,L,O,C){_();let U=C.attributes,X=O.getAttributes(),Y=L.defaultAttributeValues;for(let et in X){let B=X[et];if(B.location>=0){let q=U[et];if(q===void 0&&(et==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),et==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),q!==void 0){let K=q.normalized,ct=q.itemSize,ft=t.get(q);if(ft===void 0)continue;let qt=ft.buffer,Ht=ft.type,Kt=ft.bytesPerElement,J=Ht===s.INT||Ht===s.UNSIGNED_INT||q.gpuType===$a;if(q.isInterleavedBufferAttribute){let tt=q.data,yt=tt.stride,Ut=q.offset;if(tt.isInstancedInterleavedBuffer){for(let xt=0;xt<B.locationSize;xt++)p(B.location+xt,tt.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let xt=0;xt<B.locationSize;xt++)m(B.location+xt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let xt=0;xt<B.locationSize;xt++)E(B.location+xt,ct/B.locationSize,Ht,K,yt*Kt,(Ut+ct/B.locationSize*xt)*Kt,J)}else{if(q.isInstancedBufferAttribute){for(let tt=0;tt<B.locationSize;tt++)p(B.location+tt,q.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let tt=0;tt<B.locationSize;tt++)m(B.location+tt);s.bindBuffer(s.ARRAY_BUFFER,qt);for(let tt=0;tt<B.locationSize;tt++)E(B.location+tt,ct/B.locationSize,Ht,K,ct*Kt,ct/B.locationSize*tt*Kt,J)}}else if(Y!==void 0){let K=Y[et];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(B.location,K);break;case 3:s.vertexAttrib3fv(B.location,K);break;case 4:s.vertexAttrib4fv(B.location,K);break;default:s.vertexAttrib1fv(B.location,K)}}}}M()}function T(){w();for(let P in n){let L=n[P];for(let O in L){let C=L[O];for(let U in C){let X=C[U];for(let Y in X)h(X[Y].object),delete X[Y];delete C[U]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let O in L){let C=L[O];for(let U in C){let X=C[U];for(let Y in X)h(X[Y].object),delete X[Y];delete C[U]}}delete n[P.id]}function A(P){for(let L in n){let O=n[L];for(let C in O){let U=O[C];if(U[P.id]===void 0)continue;let X=U[P.id];for(let Y in X)h(X[Y].object),delete X[Y];delete U[P.id]}}}function x(P){for(let L in n){let O=n[L],C=P.isInstancedMesh===!0?P.id:0,U=O[C];if(U!==void 0){for(let X in U){let Y=U[X];for(let et in Y)h(Y[et].object),delete Y[et];delete U[X]}delete O[C],Object.keys(O).length===0&&delete n[L]}}}function w(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:w,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function K0(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function j0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(A){return!(A!==We&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==en&&A!==fn&&!x&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:E,maxFragmentUniforms:v,maxSamples:T,samples:b}}function Q0(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Mn,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,E=M*4,v=p.clippingState||null;l.value=v,v=h(g,u,E,f);for(let T=0;T!==E;++T)v[T]=e[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(d[E]).applyMatrix4(M,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Us=4,tg=6,eg=20,ng=256,Cr=new Si,Vu=new vt,Nc=null,Uc=0,Fc=0,kc=!1,ig=new D,Yi=new D,zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=ig}=r;Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,i,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Uc,Fc),this._renderer.xr.enabled=kc,t.scissorTest=!1,Ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wi||t.mapping===Xi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Tn,format:We,colorSpace:js,depthBuffer:!1},i=Gu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gu(t,e,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=sg(r)),this._blurMaterial=ag(r,t,e),this._ggxMaterial=rg(r,t,e)}return i}_compileMaterial(t){let e=new $t(new oe,t);this._renderer.compile(e,Cr)}_sceneToCubeUV(t,e,n,i,r){let l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Vu),d.toneMapping=Sn,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(i),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $t(new yi,new Ee({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Vu),p=!0);for(let E=0;E<6;E++){let v=E%3;v===0?(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[E],r.y,r.z)):v===1?(l.up.set(0,0,c[E]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[E],r.z)):(l.up.set(0,c[E],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[E]));let T=this._cubeSize;Ns(i,v*T,E>2?T:0,T,T),d.setRenderTarget(i),p&&d.render(_,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===wi||t.mapping===Xi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wu());let r=i?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ns(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Cr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodMeshes.length;for(let r=1;r<i;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=n}_applyGGXFilter(t,e,n){let i=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let l=a.uniforms,c=n/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[n],m=3*_*(n>g-Us?n-g+Us:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Ns(r,m,p,3*_,2*_),i.setRenderTarget(r),i.render(o,Cr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-n,Ns(t,m,p,3*_,2*_),i.setRenderTarget(t),i.render(o,Cr)}_blur(t,e,n,i){let r=this._pingPongRenderTarget,a=Math.min(i,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,n,a),this._blurPass(r,t,n,n,a)}_blurPass(t,e,n,i,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[i];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-n;let h=this._sizeLods[i],d=3*h*(i>this._lodMax-Us?i-this._lodMax+Us:0),u=4*(this._cubeSize-h);Ns(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,Cr)}};function sg(s){let t=[],e=[],n=s,i=s-Us+1+tg;for(let r=0;r<i;r++){let a=Math.pow(2,n);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,E=p>2?0:-1,v=[M,E,0,M+2/3,E,0,M+2/3,E+1,0,M,E,0,M+2/3,E+1,0,M,E+1,0];g.set(v,f*u*p);for(let T=0;T<u;T++){let b=h[T*2]*2-1,A=h[T*2+1]*2-1;p===0?Yi.set(1,A,b):p===1?Yi.set(-b,1,-A):p===2?Yi.set(-b,A,1):p===3?Yi.set(-1,A,-b):p===4?Yi.set(-b,-1,A):Yi.set(b,A,-1),Yi.toArray(_,(p*u+T)*f)}}let m=new oe;m.setAttribute("position",new he(g,f)),m.setAttribute("outputDirection",new he(_,f)),e.push(new $t(m,null)),n>Us&&n--}return{lodMeshes:e,sizeLods:t}}function Gu(s,t,e){let n=new tn(s,t,e);return n.texture.mapping=Mr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ns(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function rg(s,t,e){return new Ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ng,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function ag(s,t,e){return new Ke({name:"SphericalGaussianBlur",defines:{SAMPLES:eg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Wu(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Go(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Xu(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Go(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Go(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Ho=class extends tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new or(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new yi(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Le,blending:Fn});r.uniforms.tEquirect.value=e;let a=new $t(i,r),o=e.minFilter;return e.minFilter===Ti&&(e.minFilter=Pe),new Wa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}};function og(s){let t=new WeakMap,e=new WeakMap,n=null;function i(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ya||f===Za)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ho(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===Ya||f===Za,_=f===wi||f===Xi;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new zo(s)),m=g?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new zo(s)),m=g?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ya?u.mapping=wi:f===Za&&(u.mapping=Xi),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function lg(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&ki("WebGLRenderer: "+n+" extension not supported."),i}}}function cg(s,t,e,n){let i={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete i[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let E=0,v=M.length;E<v;E+=3){let T=M[E+0],b=M[E+1],A=M[E+2];u.push(T,b,b,A,A,T)}}else{let M=g.array;_=g.version;for(let E=0,v=M.length/3-1;E<v;E+=3){let T=E+0,b=E+1,A=E+2;u.push(T,b,b,A,A,T)}}let m=new(g.count>=65535?sr:ir)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function hg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ug(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function dg(s,t,e){let n=new WeakMap,i=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*T*4*d),A=new er(b,v,T,d);A.type=fn,A.needsUpdate=!0;let x=E*4;for(let R=0;R<d;R++){let P=m[R],L=p[R],O=M[R],C=v*T*4*R;for(let U=0;U<P.count;U++){let X=U*x;f===!0&&(i.fromBufferAttribute(P,U),b[C+X+0]=i.x,b[C+X+1]=i.y,b[C+X+2]=i.z,b[C+X+3]=0),g===!0&&(i.fromBufferAttribute(L,U),b[C+X+4]=i.x,b[C+X+5]=i.y,b[C+X+6]=i.z,b[C+X+7]=0),_===!0&&(i.fromBufferAttribute(O,U),b[C+X+8]=i.x,b[C+X+9]=i.y,b[C+X+10]=i.z,b[C+X+11]=O.itemSize===4?i.w:1)}}u={count:d,texture:A,size:new Ft(v,T)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function fg(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var pg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function mg(s,t,e,n,i,r){let a=new tn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new oe;c.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let h=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(c,h),u=new Si(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],E=!1;this.setSize=function(v,T){a.setSize(v,T),o!==null&&o.setSize(v,T),l!==null&&l.setSize(v,T);for(let b=0;b<M.length;b++){let A=M[b];A.setSize&&A.setSize(v,T)}},this.setEffects=function(v){M=v,E=M.length>0&&M[0].isRenderPass===!0;let T=a.width,b=a.height;M.length>0&&o===null&&(o=new tn(T,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(T,b,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let x=M[A];x.setSize&&x.setSize(T,b)}},this.begin=function(v,T){if(_||v.toneMapping===Sn&&M.length===0)return!1;if(p=T,T!==null){let b=T.width,A=T.height;(a.width!==b||a.height!==A)&&this.setSize(b,A)}return E===!1&&v.setRenderTarget(a),m=v.toneMapping,v.toneMapping=Sn,!0},this.hasRenderPass=function(){return E},this.end=function(v,T){v.toneMapping=m,_=!0;let b=a,A=o;for(let x=0;x<M.length;x++){let w=M[x];w.enabled!==!1&&(w.render(v,A,b,T),w.needsSwap!==!1&&(b=A,A=A===o?l:o))}if(f!==v.outputColorSpace||g!==v.toneMapping){f=v.outputColorSpace,g=v.toneMapping,h.defines={},Zt.getTransfer(f)===se&&(h.defines.SRGB_TRANSFER="");let x=pg[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,v.setRenderTarget(p),v.render(d,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var ud=new Je,zc=new _i(1,1),dd=new er,fd=new Ra,pd=new or,qu=[],Yu=[],Zu=new Float32Array(16),Ju=new Float32Array(9),$u=new Float32Array(4);function ks(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=qu[i];if(r===void 0&&(r=new Float32Array(i),qu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wo(s,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function xg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function _g(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function yg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function vg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;$u.set(n),s.uniformMatrix2fv(this.addr,!1,$u),Ne(e,n)}}function Mg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Ju.set(n),s.uniformMatrix3fv(this.addr,!1,Ju),Ne(e,n)}}function bg(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,n))return;Zu.set(n),s.uniformMatrix4fv(this.addr,!1,Zu),Ne(e,n)}}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Ag(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function Cg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function Ig(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Pg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(zc.compareFunction=e.isReversedDepthBuffer()?Fo:Uo,r=zc):r=ud,e.setTexture2D(t||r,i)}function Lg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||fd,i)}function Dg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||pd,i)}function Ng(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||dd,i)}function Ug(s){switch(s){case 5126:return gg;case 35664:return xg;case 35665:return _g;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return bg;case 5124:case 35670:return Sg;case 35667:case 35671:return wg;case 35668:case 35672:return Tg;case 35669:case 35673:return Eg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Fg(s,t){s.uniform1fv(this.addr,t)}function kg(s,t){let e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function Og(s,t){let e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Bg(s,t){let e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function zg(s,t){let e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Hg(s,t){let e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Vg(s,t){let e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Gg(s,t){s.uniform1iv(this.addr,t)}function Wg(s,t){s.uniform2iv(this.addr,t)}function Xg(s,t){s.uniform3iv(this.addr,t)}function qg(s,t){s.uniform4iv(this.addr,t)}function Yg(s,t){s.uniform1uiv(this.addr,t)}function Zg(s,t){s.uniform2uiv(this.addr,t)}function Jg(s,t){s.uniform3uiv(this.addr,t)}function $g(s,t){s.uniform4uiv(this.addr,t)}function Kg(s,t,e){let n=this.cache,i=t.length,r=Wo(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zc:a=ud;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function jg(s,t,e){let n=this.cache,i=t.length,r=Wo(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||fd,r[a])}function Qg(s,t,e){let n=this.cache,i=t.length,r=Wo(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||pd,r[a])}function tx(s,t,e){let n=this.cache,i=t.length,r=Wo(e,i);De(n,r)||(s.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||dd,r[a])}function ex(s){switch(s){case 5126:return Fg;case 35664:return kg;case 35665:return Og;case 35666:return Bg;case 35674:return zg;case 35675:return Hg;case 35676:return Vg;case 5124:case 35670:return Gg;case 35667:case 35671:return Wg;case 35668:case 35672:return Xg;case 35669:case 35673:return qg;case 5125:return Yg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return jg;case 35680:case 36300:case 36308:case 36293:return Qg;case 36289:case 36303:case 36311:case 36292:return tx}}var Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ug(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ex(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function Ku(s,t){s.seq.push(t),s.map[t.id]=t}function nx(s,t,e){let n=s.name,i=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Ku(e,c===void 0?new Hc(o,s,t):new Vc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Gc(o),Ku(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);nx(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function ju(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var ix=37297,sx=0;function rx(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Qu=new Nt;function ax(s){Zt._getMatrix(Qu,Zt.workingColorSpace,s);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Qs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function td(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+rx(s.getShaderSource(t),o)}else return r}function ox(s,t){let e=ax(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var lx={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function cx(s,t){let e=lx[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Bo=new D;function hx(){Zt.getLuminanceCoefficients(Bo);let s=Bo.x.toFixed(4),t=Bo.y.toFixed(4),e=Bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ux(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function dx(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Pr(s){return s!==""}function ed(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var px=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(s){return s.replace(px,gx)}var mx=new Map;function gx(s,t){let e=zt[t];if(e===void 0){let n=mx.get(t);if(n!==void 0)e=zt[n],Pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Wc(e)}var xx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function id(s){return s.replace(xx,_x)}function _x(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function sd(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var yx={[Gi]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function vx(s){return yx[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[wi]:"ENVMAP_TYPE_CUBE",[Xi]:"ENVMAP_TYPE_CUBE",[Mr]:"ENVMAP_TYPE_CUBE_UV"};function bx(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Mx[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Sx={[Xi]:"ENVMAP_MODE_REFRACTION"};function wx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Sx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[oc]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Ex(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[s.combine]||"ENVMAP_BLENDING_NONE"}function Ax(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rx(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vx(e),c=bx(e),h=wx(e),d=Ex(e),u=Ax(e),f=ux(e),g=dx(r),_=i.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[sd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?zt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,ox("linearToOutputTexel",e.outputColorSpace),hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pr).join(`
`)),a=Wc(a),a=ed(a,e),a=nd(a,e),o=Wc(o),o=ed(o,e),o=nd(o,e),a=id(a),o=id(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let E=M+m+a,v=M+p+o,T=ju(i,i.VERTEX_SHADER,E),b=ju(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,b),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(_)||"",O=i.getShaderInfoLog(T)||"",C=i.getShaderInfoLog(b)||"",U=L.trim(),X=O.trim(),Y=C.trim(),et=!0,B=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(et=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,b);else{let q=td(i,T,"vertex"),K=td(i,b,"fragment");Lt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+q+`
`+K)}else U!==""?Pt("WebGLProgram: Program Info Log:",U):(X===""||Y==="")&&(B=!1);B&&(P.diagnostics={runnable:et,programLog:U,vertexShader:{log:X,prefix:m},fragmentShader:{log:Y,prefix:p}})}i.deleteShader(T),i.deleteShader(b),x=new Fs(i,_),w=fx(i,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(_,ix)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}var Cx=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qc(t),e.set(t,n)),n}},qc=class{constructor(t){this.id=Cx++,this.code=t,this.usedTimes=0}};function Ix(s){return s===Ai||s===Ar||s===Rr}function Px(s,t,e,n,i,r){let a=new bs,o=new Xc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u=n.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,w,R,P,L,O){let C=P.fog,U=L.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,et=t.get(x.envMap||X,Y),B=et&&et.mapping===Mr?et.image.height:null,q=f[x.type];x.precision!==null&&(u=n.getMaxPrecision(x.precision),u!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=K!==void 0?K.length:0,ft=0;U.morphAttributes.position!==void 0&&(ft=1),U.morphAttributes.normal!==void 0&&(ft=2),U.morphAttributes.color!==void 0&&(ft=3);let qt,Ht,Kt,J;if(q){let de=On[q];qt=de.vertexShader,Ht=de.fragmentShader}else{qt=x.vertexShader,Ht=x.fragmentShader;let de=o.getVertexShaderStage(x),ne=o.getFragmentShaderStage(x);o.update(x,de,ne),Kt=de.id,J=ne.id}let tt=s.getRenderTarget(),yt=s.state.buffers.depth.getReversed(),Ut=L.isInstancedMesh===!0,xt=L.isBatchedMesh===!0,Vt=!!x.map,Ie=!!x.matcap,Wt=!!et,ee=!!x.aoMap,ue=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ue=!!x.displacementMap,je=!!x.emissiveMap,_e=!!x.metalnessMap,be=!!x.roughnessMap,k=x.anisotropy>0,Be=x.clearcoat>0,re=x.dispersion>0,I=x.retroreflectivity>0,y=x.iridescence>0,z=x.sheen>0,G=x.transmission>0,Z=k&&!!x.anisotropyMap,it=Be&&!!x.clearcoatMap,st=Be&&!!x.clearcoatNormalMap,$=Be&&!!x.clearcoatRoughnessMap,Q=y&&!!x.iridescenceMap,rt=y&&!!x.iridescenceThicknessMap,Et=z&&!!x.sheenColorMap,ht=z&&!!x.sheenRoughnessMap,at=!!x.specularMap,At=!!x.specularColorMap,It=!!x.specularIntensityMap,kt=G&&!!x.transmissionMap,F=G&&!!x.thicknessMap,ot=!!x.gradientMap,j=!!x.alphaMap,lt=x.alphaTest>0,mt=!!x.alphaHash,nt=!!x.extensions,Rt=Sn;x.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let St={shaderID:q,shaderType:x.type,shaderName:x.name,vertexShader:qt,fragmentShader:Ht,defines:x.defines,customVertexShaderID:Kt,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:xt,batchingColor:xt&&L._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&L.instanceColor!==null,instancingMorph:Ut&&L.morphTexture!==null,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:Ie,envMap:Wt,envMapMode:Wt&&et.mapping,envMapCubeUVHeight:B,aoMap:ee,lightMap:ue,bumpMap:Yt,normalMap:ge,displacementMap:Ue,emissiveMap:je,normalMapObjectSpace:ge&&x.normalMapType===Tu,normalMapTangentSpace:ge&&x.normalMapType===No,packedNormalMap:ge&&x.normalMapType===No&&Ix(x.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:k,anisotropyMap:Z,clearcoat:Be,clearcoatMap:it,clearcoatNormalMap:st,clearcoatRoughnessMap:$,dispersion:re,retroreflection:I,iridescence:y,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:z,sheenColorMap:Et,sheenRoughnessMap:ht,specularMap:at,specularColorMap:At,specularIntensityMap:It,transmission:G,transmissionMap:kt,thicknessMap:F,gradientMap:ot,opaque:x.transparent===!1&&x.blending===Is&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:lt,alphaHash:mt,combine:x.combine,mapUv:Vt&&g(x.map.channel),aoMapUv:ee&&g(x.aoMap.channel),lightMapUv:ue&&g(x.lightMap.channel),bumpMapUv:Yt&&g(x.bumpMap.channel),normalMapUv:ge&&g(x.normalMap.channel),displacementMapUv:Ue&&g(x.displacementMap.channel),emissiveMapUv:je&&g(x.emissiveMap.channel),metalnessMapUv:_e&&g(x.metalnessMap.channel),roughnessMapUv:be&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:it&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:st&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Q&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(x.sheenRoughnessMap.channel),specularMapUv:at&&g(x.specularMap.channel),specularColorMapUv:At&&g(x.specularColorMap.channel),specularIntensityMapUv:It&&g(x.specularIntensityMap.channel),transmissionMapUv:kt&&g(x.transmissionMap.channel),thicknessMapUv:F&&g(x.thicknessMap.channel),alphaMapUv:j&&g(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ge||k),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Vt||j),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:yt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ft,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:O.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===Le,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function m(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)w.push(R),w.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(w,x),M(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function M(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){let w=f[x.type],R;if(w){let P=On[w];R=Bu.clone(P.uniforms)}else R=x.uniforms;return R}function v(x,w){let R=h.get(w);return R!==void 0?++R.usedTimes:(R=new Rx(s,w,x,i),c.push(R),h.set(w,R)),R}function T(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:E,acquireProgram:v,releaseProgram:T,releaseShaderCache:b,programs:c,dispose:A}}function Lx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Dx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function rd(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ad(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},s[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let E=o(u,f,g,_,m,p);g.transmission>0?n.push(E):g.transparent===!0?i.push(E):e.push(E)}function c(u,f,g,_,m,p){let M=o(u,f,g,_,m,p);g.transmission>0?n.unshift(M):g.transparent===!0?i.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||Dx),n.length>1&&n.sort(f||rd),i.length>1&&i.sort(f||rd)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function Nx(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new ad,s.set(n,[a])):i>=r.length?(a=new ad,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new vt};break;case"SpotLight":e={position:new D,direction:new D,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":e={color:new vt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function Fx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var kx=0;function Ox(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Bx(s){let t=new Ux,e=Fx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new Ot,a=new Ot;function o(c){let h=0,d=0,u=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,E=0,v=0,T=0,b=0,A=0,x=0,w=0,R=0;c.sort(Ox);for(let L=0,O=c.length;L<O;L++){let C=c[L],U=C.color,X=C.intensity,Y=C.distance,et=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ai?et=C.shadow.map.texture:et=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=U.r*X,d+=U.g*X,u+=U.b*X;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],X);R++}else if(C.isSunLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,K=e.get(C);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=et;let ct=q.getViewportCount();for(let ft=0;ft<ct;ft++)n.sunShadowMatrix[_+ft]=q.getMatrix(ft),n.sunShadowCascade[_+ft]=q._cascadeData[ft];_+=ct,g++}n.sun[f]=B,f++}else if(C.isDirectionalLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,K=e.get(C);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=et,n.directionalShadowMatrix[m]=C.shadow.matrix,T++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=t.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(U).multiplyScalar(X),B.distance=Y,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[M]=B;let q=C.shadow;if(C.map&&(n.spotLightMap[x]=C.map,x++,q.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[M]=q.matrix,C.castShadow){let K=e.get(C);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[M]=K,n.spotShadowMap[M]=et,A++}M++}else if(C.isRectAreaLight){let B=t.get(C);B.color.copy(U).multiplyScalar(X),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[E]=B,E++}else if(C.isPointLight){let B=t.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let q=C.shadow,K=e.get(C);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=et,n.pointShadowMatrix[p]=C.shadow.matrix,b++}n.point[p]=B,p++}else if(C.isHemisphereLight){let B=t.get(C);B.skyColor.copy(C.color).multiplyScalar(X),B.groundColor.copy(C.groundColor).multiplyScalar(X),n.hemi[v]=B,v++}}E>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let P=n.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==M||P.rectAreaLength!==E||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==T||P.numPointShadows!==b||P.numSpotShadows!==A||P.numSpotMaps!==x||P.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=E,n.point.length=p,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+x-w,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=M,P.rectAreaLength=E,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=T,P.numPointShadows=b,P.numSpotShadows=A,P.numSpotMaps=x,P.numLightProbes=R,n.version=kx++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let M=0,E=c.length;M<E;M++){let v=c[M];if(v.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),d++}else if(v.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),u++}else if(v.isSpotLight){let T=n.spot[g];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(v.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function od(s){let t=new Bx(s),e=[],n=[],i=[];function r(u){d.camera=u,e.length=0,n.length=0,i.length=0}function a(u){e.push(u)}function o(u){n.push(u)}function l(u){i.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function zx(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new od(s),t.set(i,[o])):r>=a.length?(o=new od(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vx=`uniform sampler2D shadow_pass;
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
}`,Gx=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Wx=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],ld=new Ot,Ir=new D,Bc=new D;function Xx(s,t,e){let n=new Ts,i=new Ft,r=new Ft,a=new xe,o=new Pa,l=new La,c={},h=e.maxTextureSize,d={[Un]:Le,[Le]:Un,[ye]:ye},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Hx,fragmentShader:Vx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let p=this.type;this.render=function(b,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===nu&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi);let w=s.getRenderTarget(),R=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Fn),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==this.type;O&&A.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(U=>U.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,U=b.length;C<U;C++){let X=b[C],Y=X.shadow;if(Y===void 0){Pt("WebGLShadowMap:",X,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let et=Y.getFrameExtents();i.multiply(et),r.copy(Y.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/et.x),i.x=r.x*et.x,Y.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/et.y),i.y=r.y*et.y,Y.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=B,Y.map===null||O===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Cs){if(X.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new tn(i.x,i.y,{format:Ai,type:Tn,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),Y.map.texture.name=X.name+".shadowMap",Y.map.depthTexture=new _i(i.x,i.y,fn),Y.map.depthTexture.name=X.name+".shadowMapDepth",Y.map.depthTexture.format=Pn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Te,Y.map.depthTexture.magFilter=Te}else X.isPointLight?(Y.map=new Ho(i.x),Y.map.depthTexture=new Ca(i.x,wn)):(Y.map=new tn(i.x,i.y),Y.map.depthTexture=new _i(i.x,i.y,wn)),Y.map.depthTexture.name=X.name+".shadowMap",Y.map.depthTexture.format=Pn,this.type===Gi?(Y.map.depthTexture.compareFunction=B?Fo:Uo,Y.map.depthTexture.minFilter=Pe,Y.map.depthTexture.magFilter=Pe):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Te,Y.map.depthTexture.magFilter=Te);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==i.x||Y.map.height!==i.y)&&Y.map.setSize(i.x,i.y);let q=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();X.isPointLight!==!0&&Y.updateMatrices(X,x);for(let K=0;K<q;K++){let ct=Y.getCamera(K);if(X.isPointLight){let ft=Y.camera,qt=Y.matrix,Ht=X.distance||ft.far;Ht!==ft.far&&(ft.far=Ht,ft.updateProjectionMatrix()),Ir.setFromMatrixPosition(X.matrixWorld),ft.position.copy(Ir),Bc.copy(ft.position),Bc.add(Gx[K]),ft.up.copy(Wx[K]),ft.lookAt(Bc),ft.updateMatrixWorld(),qt.makeTranslation(-Ir.x,-Ir.y,-Ir.z),ld.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ld,ft.coordinateSystem,ft.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,K),s.clear();else{K===0&&(s.setRenderTarget(Y.map),s.clear());let ft=Y.getViewport(K);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),L.viewport(a)}n=Y.getFrustum(K),v(A,x,ct,X,this.type)}Y.isPointLightShadow!==!0&&this.type===Cs&&M(Y,x),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,R,P)};function M(b,A){let x=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new tn(i.x,i.y,{format:Ai,type:Tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(A,null,x,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(A,null,x,f,_,null)}function E(b,A,x,w){let R=null,P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)R=P;else if(R=x.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let L=R.uuid,O=A.uuid,C=c[L];C===void 0&&(C={},c[L]=C);let U=C[O];U===void 0&&(U=R.clone(),C[O]=U,A.addEventListener("dispose",T)),R=U}if(R.visible=A.visible,R.wireframe=A.wireframe,w===Cs?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=s.properties.get(R);L.light=x}return R}function v(b,A,x,w,R){if(b.visible===!1)return;if(b.layers.test(A.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&R===Cs)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);let O=t.update(b),C=b.material;if(Array.isArray(C)){let U=O.groups;for(let X=0,Y=U.length;X<Y;X++){let et=U[X],B=C[et.materialIndex];if(B&&B.visible){let q=E(b,B,w,R);b.onBeforeShadow(s,b,A,x,O,q,et),s.renderBufferDirect(x,null,O,q,b,et),b.onAfterShadow(s,b,A,x,O,q,et)}}}else if(C.visible){let U=E(b,C,w,R);b.onBeforeShadow(s,b,A,x,O,U,null),s.renderBufferDirect(x,null,O,U,b,null),b.onAfterShadow(s,b,A,x,O,U,null)}}let L=b.children;for(let O=0,C=L.length;O<C;O++)v(L[O],A,x,w,R)}function T(b){b.target.removeEventListener("dispose",T);for(let x in c){let w=c[x],R=b.target.uuid;R in w&&(w[R].dispose(),delete w[R])}}}function qx(s,t){function e(){let F=!1,ot=new xe,j=null,lt=new xe(0,0,0,0);return{setMask:function(mt){j!==mt&&!F&&(s.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){F=mt},setClear:function(mt,nt,Rt,St,de){de===!0&&(mt*=St,nt*=St,Rt*=St),ot.set(mt,nt,Rt,St),lt.equals(ot)===!1&&(s.clearColor(mt,nt,Rt,St),lt.copy(ot))},reset:function(){F=!1,j=null,lt.set(-1,0,0,0)}}}function n(){let F=!1,ot=!1,j=null,lt=null,mt=null;return{setReversed:function(nt){if(ot!==nt){let Rt=t.get("EXT_clip_control");nt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),ot=nt;let St=mt;mt=null,this.setClear(St)}},getReversed:function(){return ot},setTest:function(nt){nt?tt(s.DEPTH_TEST):yt(s.DEPTH_TEST)},setMask:function(nt){j!==nt&&!F&&(s.depthMask(nt),j=nt)},setFunc:function(nt){if(ot&&(nt=ku[nt]),lt!==nt){switch(nt){case xa:s.depthFunc(s.NEVER);break;case _a:s.depthFunc(s.ALWAYS);break;case ya:s.depthFunc(s.LESS);break;case xs:s.depthFunc(s.LEQUAL);break;case va:s.depthFunc(s.EQUAL);break;case Ma:s.depthFunc(s.GEQUAL);break;case ba:s.depthFunc(s.GREATER);break;case Sa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}lt=nt}},setLocked:function(nt){F=nt},setClear:function(nt){mt!==nt&&(mt=nt,ot&&(nt=1-nt),s.clearDepth(nt))},reset:function(){F=!1,j=null,lt=null,mt=null,ot=!1}}}function i(){let F=!1,ot=null,j=null,lt=null,mt=null,nt=null,Rt=null,St=null,de=null;return{setTest:function(ne){F||(ne?tt(s.STENCIL_TEST):yt(s.STENCIL_TEST))},setMask:function(ne){ot!==ne&&!F&&(s.stencilMask(ne),ot=ne)},setFunc:function(ne,xn,An){(j!==ne||lt!==xn||mt!==An)&&(s.stencilFunc(ne,xn,An),j=ne,lt=xn,mt=An)},setOp:function(ne,xn,An){(nt!==ne||Rt!==xn||St!==An)&&(s.stencilOp(ne,xn,An),nt=ne,Rt=xn,St=An)},setLocked:function(ne){F=ne},setClear:function(ne){de!==ne&&(s.clearStencil(ne),de=ne)},reset:function(){F=!1,ot=null,j=null,lt=null,mt=null,nt=null,Rt=null,St=null,de=null}}}let r=new e,a=new n,o=new i,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,E=null,v=null,T=null,b=null,A=null,x=new vt(0,0,0),w=0,R=!1,P=null,L=null,O=null,C=null,U=null,X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,et=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(B)[1]),Y=et>=1):B.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Y=et>=2);let q=null,K={},ct=s.getParameter(s.SCISSOR_BOX),ft=s.getParameter(s.VIEWPORT),qt=new xe().fromArray(ct),Ht=new xe().fromArray(ft);function Kt(F,ot,j,lt){let mt=new Uint8Array(4),nt=s.createTexture();s.bindTexture(F,nt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<j;Rt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,lt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(ot+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return nt}let J={};J[s.TEXTURE_2D]=Kt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),tt(s.DEPTH_TEST),a.setFunc(xs),Yt(!1),ge(ec),tt(s.CULL_FACE),ee(Fn);function tt(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function yt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function Ut(F,ot){return u[F]!==ot?(s.bindFramebuffer(F,ot),u[F]=ot,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ot),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function xt(F,ot){let j=g,lt=!1;if(F){j=f.get(ot),j===void 0&&(j=[],f.set(ot,j));let mt=F.textures;if(j.length!==mt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let nt=0,Rt=mt.length;nt<Rt;nt++)j[nt]=s.COLOR_ATTACHMENT0+nt;j.length=mt.length,lt=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,lt=!0);lt&&s.drawBuffers(j)}function Vt(F){return _!==F?(s.useProgram(F),_=F,!0):!1}let Ie={[Wi]:s.FUNC_ADD,[su]:s.FUNC_SUBTRACT,[ru]:s.FUNC_REVERSE_SUBTRACT};Ie[au]=s.MIN,Ie[ou]=s.MAX;let Wt={[lu]:s.ZERO,[cu]:s.ONE,[hu]:s.SRC_COLOR,[rc]:s.SRC_ALPHA,[gu]:s.SRC_ALPHA_SATURATE,[pu]:s.DST_COLOR,[du]:s.DST_ALPHA,[uu]:s.ONE_MINUS_SRC_COLOR,[ac]:s.ONE_MINUS_SRC_ALPHA,[mu]:s.ONE_MINUS_DST_COLOR,[fu]:s.ONE_MINUS_DST_ALPHA,[xu]:s.CONSTANT_COLOR,[_u]:s.ONE_MINUS_CONSTANT_COLOR,[yu]:s.CONSTANT_ALPHA,[vu]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(F,ot,j,lt,mt,nt,Rt,St,de,ne){if(F===Fn){m===!0&&(yt(s.BLEND),m=!1);return}if(m===!1&&(tt(s.BLEND),m=!0),F!==iu){if(F!==p||ne!==R){if((M!==Wi||T!==Wi)&&(s.blendEquation(s.FUNC_ADD),M=Wi,T=Wi),ne)switch(F){case Is:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nc:s.blendFunc(s.ONE,s.ONE);break;case ic:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",F);break}else switch(F){case Is:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ic:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",F);break}E=null,v=null,b=null,A=null,x.set(0,0,0),w=0,p=F,R=ne}return}mt=mt||ot,nt=nt||j,Rt=Rt||lt,(ot!==M||mt!==T)&&(s.blendEquationSeparate(Ie[ot],Ie[mt]),M=ot,T=mt),(j!==E||lt!==v||nt!==b||Rt!==A)&&(s.blendFuncSeparate(Wt[j],Wt[lt],Wt[nt],Wt[Rt]),E=j,v=lt,b=nt,A=Rt),(St.equals(x)===!1||de!==w)&&(s.blendColor(St.r,St.g,St.b,de),x.copy(St),w=de),p=F,R=!1}function ue(F,ot){F.side===ye?yt(s.CULL_FACE):tt(s.CULL_FACE);let j=F.side===Le;ot&&(j=!j),Yt(j),F.blending===Is&&F.transparent===!1?ee(Fn):ee(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let lt=F.stencilWrite;o.setTest(lt),lt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),je(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):yt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(F){P!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),P=F)}function ge(F){F!==tu?(tt(s.CULL_FACE),F!==L&&(F===ec?s.cullFace(s.BACK):F===eu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):yt(s.CULL_FACE),L=F}function Ue(F){F!==O&&(Y&&s.lineWidth(F),O=F)}function je(F,ot,j){F?(tt(s.POLYGON_OFFSET_FILL),(C!==ot||U!==j)&&(C=ot,U=j,a.getReversed()&&(ot=-ot),s.polygonOffset(ot,j))):yt(s.POLYGON_OFFSET_FILL)}function _e(F){F?tt(s.SCISSOR_TEST):yt(s.SCISSOR_TEST)}function be(F){F===void 0&&(F=s.TEXTURE0+X-1),q!==F&&(s.activeTexture(F),q=F)}function k(F,ot,j){j===void 0&&(q===null?j=s.TEXTURE0+X-1:j=q);let lt=K[j];lt===void 0&&(lt={type:void 0,texture:void 0},K[j]=lt),(lt.type!==F||lt.texture!==ot)&&(q!==j&&(s.activeTexture(j),q=j),s.bindTexture(F,ot||J[F]),lt.type=F,lt.texture=ot)}function Be(){let F=K[q];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(F){Lt("WebGLState:",F)}}function I(){try{s.compressedTexImage3D(...arguments)}catch(F){Lt("WebGLState:",F)}}function y(){try{s.texSubImage2D(...arguments)}catch(F){Lt("WebGLState:",F)}}function z(){try{s.texSubImage3D(...arguments)}catch(F){Lt("WebGLState:",F)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(F){Lt("WebGLState:",F)}}function Z(){try{s.compressedTexSubImage3D(...arguments)}catch(F){Lt("WebGLState:",F)}}function it(){try{s.texStorage2D(...arguments)}catch(F){Lt("WebGLState:",F)}}function st(){try{s.texStorage3D(...arguments)}catch(F){Lt("WebGLState:",F)}}function $(){try{s.texImage2D(...arguments)}catch(F){Lt("WebGLState:",F)}}function Q(){try{s.texImage3D(...arguments)}catch(F){Lt("WebGLState:",F)}}function rt(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function Et(F,ot){d[F]!==ot&&(s.pixelStorei(F,ot),d[F]=ot)}function ht(F){qt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),qt.copy(F))}function at(F){Ht.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Ht.copy(F))}function At(F,ot){let j=c.get(ot);j===void 0&&(j=new WeakMap,c.set(ot,j));let lt=j.get(F);lt===void 0&&(lt=s.getUniformBlockIndex(ot,F.name),j.set(F,lt))}function It(F,ot){let lt=c.get(ot).get(F);l.get(ot)!==lt&&(s.uniformBlockBinding(ot,lt,F.__bindingPointIndex),l.set(ot,lt))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},q=null,K={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,E=null,v=null,T=null,b=null,A=null,x=new vt(0,0,0),w=0,R=!1,P=null,L=null,O=null,C=null,U=null,qt.set(0,0,s.canvas.width,s.canvas.height),Ht.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:tt,disable:yt,bindFramebuffer:Ut,drawBuffers:xt,useProgram:Vt,setBlending:ee,setMaterial:ue,setFlipSided:Yt,setCullFace:ge,setLineWidth:Ue,setPolygonOffset:je,setScissorTest:_e,activeTexture:be,bindTexture:k,unbindTexture:Be,compressedTexImage2D:re,compressedTexImage3D:I,texImage2D:$,texImage3D:Q,pixelStorei:Et,getParameter:rt,updateUBOMapping:At,uniformBlockBinding:It,texStorage2D:it,texStorage3D:st,texSubImage2D:y,texSubImage3D:z,compressedTexSubImage2D:G,compressedTexSubImage3D:Z,scissor:ht,viewport:at,reset:kt}}function Yx(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,y){return g?new OffscreenCanvas(I,y):tr("canvas")}function m(I,y,z){let G=1,Z=re(I);if((Z.width>z||Z.height>z)&&(G=z/Math.max(Z.width,Z.height)),G<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let it=Math.floor(G*Z.width),st=Math.floor(G*Z.height);u===void 0&&(u=_(it,st));let $=y?_(it,st):u;return $.width=it,$.height=st,$.getContext("2d").drawImage(I,0,0,it,st),Pt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+it+"x"+st+")."),$}else return"data"in I&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),I;return I}function p(I){return I.generateMipmaps}function M(I){s.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(I,y,z,G,Z,it=!1){if(I!==null){if(s[I]!==void 0)return s[I];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let st;G&&(st=t.get("EXT_texture_norm16"),st||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8),z===s.UNSIGNED_SHORT&&st&&($=st.R16_EXT),z===s.SHORT&&st&&($=st.R16_SNORM_EXT)),y===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),y===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8),z===s.UNSIGNED_SHORT&&st&&($=st.RG16_EXT),z===s.SHORT&&st&&($=st.RG16_SNORM_EXT)),y===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),y===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),y===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),y===s.RGB&&(z===s.UNSIGNED_SHORT&&st&&($=st.RGB16_EXT),z===s.SHORT&&st&&($=st.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),y===s.RGBA){let Q=it?Qs:Zt.getTransfer(Z);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=Q===se?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&st&&($=st.RGBA16_EXT),z===s.SHORT&&st&&($=st.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function T(I,y){let z;return I?y===null||y===wn||y===Ls?z=s.DEPTH24_STENCIL8:y===fn?z=s.DEPTH32F_STENCIL8:y===Ps&&(z=s.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===wn||y===Ls?z=s.DEPTH_COMPONENT24:y===fn?z=s.DEPTH_COMPONENT32F:y===Ps&&(z=s.DEPTH_COMPONENT16),z}function b(I,y){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Te&&I.minFilter!==Pe?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function A(I){let y=I.target;y.removeEventListener("dispose",A),w(y),y.isVideoTexture&&h.delete(y),y.isHTMLTexture&&d.delete(y)}function x(I){let y=I.target;y.removeEventListener("dispose",x),P(y)}function w(I){let y=n.get(I);if(y.__webglInit===void 0)return;let z=I.source,G=f.get(z);if(G){let Z=G[y.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(I),Object.keys(G).length===0&&f.delete(z)}n.remove(I)}function R(I){let y=n.get(I);s.deleteTexture(y.__webglTexture);let z=I.source,G=f.get(z);delete G[y.__cacheKey],a.memory.textures--}function P(I){let y=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(y.__webglFramebuffer[G]))for(let Z=0;Z<y.__webglFramebuffer[G].length;Z++)s.deleteFramebuffer(y.__webglFramebuffer[G][Z]);else s.deleteFramebuffer(y.__webglFramebuffer[G]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[G])}else{if(Array.isArray(y.__webglFramebuffer))for(let G=0;G<y.__webglFramebuffer.length;G++)s.deleteFramebuffer(y.__webglFramebuffer[G]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let G=0;G<y.__webglColorRenderbuffer.length;G++)y.__webglColorRenderbuffer[G]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[G]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let z=I.textures;for(let G=0,Z=z.length;G<Z;G++){let it=n.get(z[G]);it.__webglTexture&&(s.deleteTexture(it.__webglTexture),a.memory.textures--),n.remove(z[G])}n.remove(I)}let L=0;function O(){L=0}function C(){return L}function U(I){L=I}function X(){let I=L;return I>=i.maxTextures&&Pt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),L+=1,I}function Y(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function et(I,y){let z=n.get(I);if(I.isVideoTexture&&k(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&z.__version!==I.version){let G=I.image;if(G===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(z,I,y);return}}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+y)}function B(I,y){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){yt(z,I,y);return}else I.isExternalTexture&&(z.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+y)}function q(I,y){let z=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&z.__version!==I.version){yt(z,I,y);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+y)}function K(I,y){let z=n.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&z.__version!==I.version){Ut(z,I,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+y)}let ct={[$s]:s.REPEAT,[In]:s.CLAMP_TO_EDGE,[wa]:s.MIRRORED_REPEAT},ft={[Te]:s.NEAREST,[Su]:s.NEAREST_MIPMAP_NEAREST,[br]:s.NEAREST_MIPMAP_LINEAR,[Pe]:s.LINEAR,[Ja]:s.LINEAR_MIPMAP_NEAREST,[Ti]:s.LINEAR_MIPMAP_LINEAR},qt={[Au]:s.NEVER,[Lu]:s.ALWAYS,[Ru]:s.LESS,[Uo]:s.LEQUAL,[Cu]:s.EQUAL,[Fo]:s.GEQUAL,[Iu]:s.GREATER,[Pu]:s.NOTEQUAL};function Ht(I,y){if(y.type===fn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Pe||y.magFilter===Ja||y.magFilter===br||y.magFilter===Ti||y.minFilter===Pe||y.minFilter===Ja||y.minFilter===br||y.minFilter===Ti)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ct[y.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ct[y.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ct[y.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ft[y.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ft[y.minFilter]),y.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,qt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Te||y.minFilter!==br&&y.minFilter!==Ti||y.type===fn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Kt(I,y){let z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",A));let G=y.source,Z=f.get(G);Z===void 0&&(Z={},f.set(G,Z));let it=Y(y);if(it!==I.__cacheKey){Z[it]===void 0&&(Z[it]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[it].usedTimes++;let st=Z[I.__cacheKey];st!==void 0&&(Z[I.__cacheKey].usedTimes--,st.usedTimes===0&&R(y)),I.__cacheKey=it,I.__webglTexture=Z[it].texture}return z}function J(I,y,z){return Math.floor(Math.floor(I/z)/y)}function tt(I,y,z,G){let it=I.updateRanges;if(it.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,y.width,y.height,z,G,y.data);else{it.sort((Et,ht)=>Et.start-ht.start);let st=0;for(let Et=1;Et<it.length;Et++){let ht=it[st],at=it[Et],At=ht.start+ht.count,It=J(at.start,y.width,4),kt=J(ht.start,y.width,4);at.start<=At+1&&It===kt&&J(at.start+at.count-1,y.width,4)===It?ht.count=Math.max(ht.count,at.start+at.count-ht.start):(++st,it[st]=at)}it.length=st+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),Q=e.getParameter(s.UNPACK_SKIP_PIXELS),rt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,y.width);for(let Et=0,ht=it.length;Et<ht;Et++){let at=it[Et],At=Math.floor(at.start/4),It=Math.ceil(at.count/4),kt=At%y.width,F=Math.floor(At/y.width),ot=It,j=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(s.UNPACK_SKIP_ROWS,F),e.texSubImage2D(s.TEXTURE_2D,0,kt,F,ot,j,z,G,y.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(s.UNPACK_SKIP_ROWS,rt)}}function yt(I,y,z){let G=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(G=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(G=s.TEXTURE_3D);let Z=Kt(I,y),it=y.source;e.bindTexture(G,I.__webglTexture,s.TEXTURE0+z);let st=n.get(it);if(it.version!==st.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let j=Zt.getPrimaries(Zt.workingColorSpace),lt=y.colorSpace===ei?null:Zt.getPrimaries(y.colorSpace),mt=y.colorSpace===ei||j===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=m(y.image,!1,i.maxTextureSize);Q=Be(y,Q);let rt=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),ht=v(y.internalFormat,rt,Et,y.normalized,y.colorSpace,y.isVideoTexture);Ht(G,y);let at,At=y.mipmaps,It=y.isVideoTexture!==!0,kt=st.__version===void 0||Z===!0,F=it.dataReady,ot=b(y,Q);if(y.isDepthTexture)ht=T(y.format===Ei,y.type),kt&&(It?e.texStorage2D(s.TEXTURE_2D,1,ht,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,ht,Q.width,Q.height,0,rt,Et,null));else if(y.isDataTexture)if(At.length>0){It&&kt&&e.texStorage2D(s.TEXTURE_2D,ot,ht,At[0].width,At[0].height);for(let j=0,lt=At.length;j<lt;j++)at=At[j],It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,at.width,at.height,rt,Et,at.data):e.texImage2D(s.TEXTURE_2D,j,ht,at.width,at.height,0,rt,Et,at.data);y.generateMipmaps=!1}else It?(kt&&e.texStorage2D(s.TEXTURE_2D,ot,ht,Q.width,Q.height),F&&tt(y,Q,rt,Et)):e.texImage2D(s.TEXTURE_2D,0,ht,Q.width,Q.height,0,rt,Et,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){It&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,ht,At[0].width,At[0].height,Q.depth);for(let j=0,lt=At.length;j<lt;j++)if(at=At[j],y.format!==We)if(rt!==null)if(It){if(F)if(y.layerUpdates.size>0){let mt=Rc(at.width,at.height,y.format,y.type);for(let nt of y.layerUpdates){let Rt=at.data.subarray(nt*mt/at.data.BYTES_PER_ELEMENT,(nt+1)*mt/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,nt,at.width,at.height,1,rt,Rt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,Q.depth,rt,at.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,ht,at.width,at.height,Q.depth,0,at.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,at.width,at.height,Q.depth,rt,Et,at.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,ht,at.width,at.height,Q.depth,0,rt,Et,at.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{It&&kt&&e.texStorage2D(s.TEXTURE_2D,ot,ht,At[0].width,At[0].height);for(let j=0,lt=At.length;j<lt;j++)at=At[j],y.format!==We?rt!==null?It?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,at.width,at.height,rt,at.data):e.compressedTexImage2D(s.TEXTURE_2D,j,ht,at.width,at.height,0,at.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,at.width,at.height,rt,Et,at.data):e.texImage2D(s.TEXTURE_2D,j,ht,at.width,at.height,0,rt,Et,at.data)}else if(y.isDataArrayTexture)if(It){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,ht,Q.width,Q.height,Q.depth),F)if(y.layerUpdates.size>0){let j=Rc(Q.width,Q.height,y.format,y.type);for(let lt of y.layerUpdates){let mt=Q.data.subarray(lt*j/Q.data.BYTES_PER_ELEMENT,(lt+1)*j/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,lt,Q.width,Q.height,1,rt,Et,mt)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,rt,Et,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ht,Q.width,Q.height,Q.depth,0,rt,Et,Q.data);else if(y.isData3DTexture)It?(kt&&e.texStorage3D(s.TEXTURE_3D,ot,ht,Q.width,Q.height,Q.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,rt,Et,Q.data)):e.texImage3D(s.TEXTURE_3D,0,ht,Q.width,Q.height,Q.depth,0,rt,Et,Q.data);else if(y.isFramebufferTexture){if(kt)if(It)e.texStorage2D(s.TEXTURE_2D,ot,ht,Q.width,Q.height);else{let j=Q.width,lt=Q.height;for(let mt=0;mt<ot;mt++)e.texImage2D(s.TEXTURE_2D,mt,ht,j,lt,0,rt,Et,null),j>>=1,lt>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in s){let j=s.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),Q.parentNode!==j){j.appendChild(Q),d.add(y),j.onpaint=lt=>{let mt=lt.changedElements;for(let nt of d)mt.includes(nt.image)&&(nt.needsUpdate=!0)},j.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,Q);else{let mt=s.RGBA,nt=s.RGBA,Rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,mt,nt,Rt,Q)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(It&&kt){let j=re(At[0]);e.texStorage2D(s.TEXTURE_2D,ot,ht,j.width,j.height)}for(let j=0,lt=At.length;j<lt;j++)at=At[j],It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,rt,Et,at):e.texImage2D(s.TEXTURE_2D,j,ht,rt,Et,at);y.generateMipmaps=!1}else if(It){if(kt){let j=re(Q);e.texStorage2D(s.TEXTURE_2D,ot,ht,j.width,j.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,rt,Et,Q)}else e.texImage2D(s.TEXTURE_2D,0,ht,rt,Et,Q);p(y)&&M(G),st.__version=it.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Ut(I,y,z){if(y.image.length!==6)return;let G=Kt(I,y),Z=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+z);let it=n.get(Z);if(Z.version!==it.__version||G===!0){e.activeTexture(s.TEXTURE0+z);let st=Zt.getPrimaries(Zt.workingColorSpace),$=y.colorSpace===ei?null:Zt.getPrimaries(y.colorSpace),Q=y.colorSpace===ei||st===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let rt=y.isCompressedTexture||y.image[0].isCompressedTexture,Et=y.image[0]&&y.image[0].isDataTexture,ht=[];for(let nt=0;nt<6;nt++)!rt&&!Et?ht[nt]=m(y.image[nt],!0,i.maxCubemapSize):ht[nt]=Et?y.image[nt].image:y.image[nt],ht[nt]=Be(y,ht[nt]);let at=ht[0],At=r.convert(y.format,y.colorSpace),It=r.convert(y.type),kt=v(y.internalFormat,At,It,y.normalized,y.colorSpace),F=y.isVideoTexture!==!0,ot=it.__version===void 0||G===!0,j=Z.dataReady,lt=b(y,at);Ht(s.TEXTURE_CUBE_MAP,y);let mt;if(rt){F&&ot&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,kt,at.width,at.height);for(let nt=0;nt<6;nt++){mt=ht[nt].mipmaps;for(let Rt=0;Rt<mt.length;Rt++){let St=mt[Rt];y.format!==We?At!==null?F?j&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,0,0,St.width,St.height,At,St.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,kt,St.width,St.height,0,St.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,0,0,St.width,St.height,At,It,St.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt,kt,St.width,St.height,0,At,It,St.data)}}}else{if(mt=y.mipmaps,F&&ot){mt.length>0&&lt++;let nt=re(ht[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,kt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(Et){F?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ht[nt].width,ht[nt].height,At,It,ht[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,kt,ht[nt].width,ht[nt].height,0,At,It,ht[nt].data);for(let Rt=0;Rt<mt.length;Rt++){let de=mt[Rt].image[nt].image;F?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,0,0,de.width,de.height,At,It,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,kt,de.width,de.height,0,At,It,de.data)}}else{F?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,At,It,ht[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,kt,At,It,ht[nt]);for(let Rt=0;Rt<mt.length;Rt++){let St=mt[Rt];F?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,0,0,At,It,St.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Rt+1,kt,At,It,St.image[nt])}}}p(y)&&M(s.TEXTURE_CUBE_MAP),it.__version=Z.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function xt(I,y,z,G,Z,it){let st=r.convert(z.format,z.colorSpace),$=r.convert(z.type),Q=v(z.internalFormat,st,$,z.normalized,z.colorSpace),rt=n.get(y),Et=n.get(z);if(Et.__renderTarget=y,!rt.__hasExternalTextures){let ht=Math.max(1,y.width>>it),at=Math.max(1,y.height>>it);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,it,Q,ht,at,y.depth,0,st,$,null):e.texImage2D(Z,it,Q,ht,at,0,st,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,G,Z,Et.__webglTexture,0,_e(y)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,G,Z,Et.__webglTexture,it),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(I,y,z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),y.depthBuffer){let G=y.depthTexture,Z=G&&G.isDepthTexture?G.type:null,it=T(y.stencilBuffer,Z),st=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(y),it,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(y),it,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,it,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,I)}else{let G=y.textures;for(let Z=0;Z<G.length;Z++){let it=G[Z],st=r.convert(it.format,it.colorSpace),$=r.convert(it.type),Q=v(it.internalFormat,st,$,it.normalized,it.colorSpace);be(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(y),Q,y.width,y.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(y),Q,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Q,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(I,y,z){let G=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=n.get(y.depthTexture);if(Z.__renderTarget=y,(!Z.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),G){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,y.depthTexture);let rt=r.convert(y.depthTexture.format),Et=r.convert(y.depthTexture.type),ht;y.depthTexture.format===Pn?ht=s.DEPTH_COMPONENT24:y.depthTexture.format===Ei&&(ht=s.DEPTH24_STENCIL8);for(let at=0;at<6;at++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ht,y.width,y.height,0,rt,Et,null)}}else et(y.depthTexture,0);let it=Z.__webglTexture,st=_e(y),$=G?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,Q=y.depthTexture.format===Ei?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(y.depthTexture.format===Pn)be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,$,it,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Q,$,it,0);else if(y.depthTexture.format===Ei)be(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,$,it,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,Q,$,it,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(I){let y=n.get(I),z=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let G=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),G){let Z=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,G.removeEventListener("dispose",Z)};G.addEventListener("dispose",Z),y.__depthDisposeCallback=Z}y.__boundDepthTexture=G}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let G=0;G<6;G++)Ie(y.__webglFramebuffer[G],I,G);else{let G=I.texture.mipmaps;G&&G.length>0?Ie(y.__webglFramebuffer[0],I,0):Ie(y.__webglFramebuffer,I,0)}else if(z){y.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[G]),y.__webglDepthbuffer[G]===void 0)y.__webglDepthbuffer[G]=s.createRenderbuffer(),Vt(y.__webglDepthbuffer[G],I,!1);else{let Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[G];s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,it)}}else{let G=I.texture.mipmaps;if(G&&G.length>0?e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),Vt(y.__webglDepthbuffer,I,!1);else{let Z=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,it),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,it)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(I,y,z){let G=n.get(I);y!==void 0&&xt(G.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Wt(I)}function ue(I){let y=I.texture,z=n.get(I),G=n.get(y);I.addEventListener("dispose",x);let Z=I.textures,it=I.isWebGLCubeRenderTarget===!0,st=Z.length>1;if(st||(G.__webglTexture===void 0&&(G.__webglTexture=s.createTexture()),G.__version=y.version,a.memory.textures++),it){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let Q=0;Q<y.mipmaps.length;Q++)z.__webglFramebuffer[$][Q]=s.createFramebuffer()}else z.__webglFramebuffer[$]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)z.__webglFramebuffer[$]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(st)for(let $=0,Q=Z.length;$<Q;$++){let rt=n.get(Z[$]);rt.__webglTexture===void 0&&(rt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&be(I)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){let Q=Z[$];z.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let rt=r.convert(Q.format,Q.colorSpace),Et=r.convert(Q.type),ht=v(Q.internalFormat,rt,Et,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),at=_e(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,at,ht,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,z.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(it){e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture),Ht(s.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps&&y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)xt(z.__webglFramebuffer[$][Q],I,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else xt(z.__webglFramebuffer[$],I,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(y)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let $=0,Q=Z.length;$<Q;$++){let rt=Z[$],Et=n.get(rt),ht=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,Et.__webglTexture),Ht(ht,rt),xt(z.__webglFramebuffer,I,rt,s.COLOR_ATTACHMENT0+$,ht,0),p(rt)&&M(ht)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,G.__webglTexture),Ht($,y),y.mipmaps&&y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)xt(z.__webglFramebuffer[Q],I,y,s.COLOR_ATTACHMENT0,$,Q);else xt(z.__webglFramebuffer,I,y,s.COLOR_ATTACHMENT0,$,0);p(y)&&M($),e.unbindTexture()}I.depthBuffer&&Wt(I)}function Yt(I){let y=I.textures;for(let z=0,G=y.length;z<G;z++){let Z=y[z];if(p(Z)){let it=E(I),st=n.get(Z).__webglTexture;e.bindTexture(it,st),M(it),e.unbindTexture()}}}let ge=[],Ue=[];function je(I){if(I.samples>0){if(be(I)===!1){let y=I.textures,z=I.width,G=I.height,Z=s.COLOR_BUFFER_BIT,it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=n.get(I),$=y.length>1;if($)for(let rt=0;rt<y.length;rt++)e.bindFramebuffer(s.FRAMEBUFFER,st.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,st.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer);let Q=I.texture.mipmaps;Q&&Q.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,st.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<y.length;rt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let Et=n.get(y[rt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,z,G,0,0,z,G,Z,s.NEAREST),l===!0&&(ge.length=0,Ue.length=0,ge.push(s.COLOR_ATTACHMENT0+rt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(ge.push(it),Ue.push(it),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let rt=0;rt<y.length;rt++){e.bindFramebuffer(s.FRAMEBUFFER,st.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);let Et=n.get(y[rt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,st.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function _e(I){return Math.min(i.maxSamples,I.samples)}function be(I){let y=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function k(I){let y=a.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Be(I,y){let z=I.colorSpace,G=I.format,Z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||z!==js&&z!==ei&&(Zt.getTransfer(z)===se?(G!==We||Z!==en)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",z)),y}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=O,this.getTextureUnits=C,this.setTextureUnits=U,this.setTexture2D=et,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=K,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function Zx(s,t){function e(n,i=ei){let r,a=Zt.getTransfer(i);if(n===en)return s.UNSIGNED_BYTE;if(n===Ka)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ja)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===gc)return s.BYTE;if(n===xc)return s.SHORT;if(n===Ps)return s.UNSIGNED_SHORT;if(n===$a)return s.INT;if(n===wn)return s.UNSIGNED_INT;if(n===fn)return s.FLOAT;if(n===Tn)return s.HALF_FLOAT;if(n===vc)return s.ALPHA;if(n===Mc)return s.RGB;if(n===We)return s.RGBA;if(n===Pn)return s.DEPTH_COMPONENT;if(n===Ei)return s.DEPTH_STENCIL;if(n===Qa)return s.RED;if(n===to)return s.RED_INTEGER;if(n===Ai)return s.RG;if(n===eo)return s.RG_INTEGER;if(n===no)return s.RGBA_INTEGER;if(n===Sr||n===wr||n===Tr||n===Er)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===Ar||n===fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ho)return r.COMPRESSED_R11_EAC;if(n===uo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ar)return r.COMPRESSED_RG11_EAC;if(n===fo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===po||n===mo||n===go||n===xo||n===_o||n===yo||n===vo||n===Mo||n===bo||n===So||n===wo||n===To||n===Eo||n===Ao)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===So)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===To)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ao)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===Co||n===Io)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ro)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Co)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Po||n===Lo||n===Rr||n===Do)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Po)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$x=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:Jx,fragmentShader:$x,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Ln{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Yc,p={},M=e.getContextAttributes(),E=null,v=null,T=[],b=[],A=new Ft,x=null,w=null,R=new Qe;R.viewport=new xe;let P=new Qe;P.viewport=new xe;let L=[R,P],O=new Xa,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let tt=T[J];return tt===void 0&&(tt=new Ss,T[J]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(J){let tt=T[J];return tt===void 0&&(tt=new Ss,T[J]=tt),tt.getGripSpace()},this.getHand=function(J){let tt=T[J];return tt===void 0&&(tt=new Ss,T[J]=tt),tt.getHandSpace()};function X(J){let tt=b.indexOf(J.inputSource);if(tt===-1)return;let yt=T[tt];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",et);for(let J=0;J<T.length;J++){let tt=b[J];tt!==null&&(b[J]=null,T[J].disconnect(tt))}C=null,U=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(E),f=null,u=null,d=null,i=null,v=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),w!==null){let J=w.camera;J.fov=w.fov,J.zoom=w.zoom,J.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,n.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,n.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,e)),d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(J){if(i=J,i!==null){if(E=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",et),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let yt=null,Ut=null,xt=null;M.depth&&(xt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=M.stencil?Ei:Pn,Ut=M.stencil?Ls:wn);let Vt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Vt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new tn(u.textureWidth,u.textureHeight,{format:We,type:en,depthTexture:new _i(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let yt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new tn(f.framebufferWidth,f.framebufferHeight,{format:We,type:en,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Kt.setContext(i),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(J){for(let tt=0;tt<J.removed.length;tt++){let yt=J.removed[tt],Ut=b.indexOf(yt);Ut>=0&&(b[Ut]=null,T[Ut].disconnect(yt))}for(let tt=0;tt<J.added.length;tt++){let yt=J.added[tt],Ut=b.indexOf(yt);if(Ut===-1){for(let Vt=0;Vt<T.length;Vt++)if(Vt>=b.length){b.push(yt),Ut=Vt;break}else if(b[Vt]===null){b[Vt]=yt,Ut=Vt;break}if(Ut===-1)break}let xt=T[Ut];xt&&xt.connect(yt)}}let B=new D,q=new D;function K(J,tt,yt){B.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(yt.matrixWorld);let Ut=B.distanceTo(q),xt=tt.projectionMatrix.elements,Vt=yt.projectionMatrix.elements,Ie=xt[14]/(xt[10]-1),Wt=xt[14]/(xt[10]+1),ee=(xt[9]+1)/xt[5],ue=(xt[9]-1)/xt[5],Yt=(xt[8]-1)/xt[0],ge=(Vt[8]+1)/Vt[0],Ue=Ie*Yt,je=Ie*ge,_e=Ut/(-Yt+ge),be=_e*-Yt;if(tt.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(be),J.translateZ(_e),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),xt[10]===-1)J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let k=Ie+_e,Be=Wt+_e,re=Ue-be,I=je+(Ut-be),y=ee*Wt/Be*k,z=ue*Wt/Be*k;J.projectionMatrix.makePerspective(re,I,y,z,k,Be),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ct(J,tt){tt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(tt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(i===null)return;let tt=J.near,yt=J.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(yt=m.depthFar)),O.near=P.near=R.near=tt,O.far=P.far=R.far=yt,(C!==O.near||U!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,U=O.far),O.layers.mask=J.layers.mask|6,R.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let Ut=J.parent,xt=O.cameras;ct(O,Ut);for(let Vt=0;Vt<xt.length;Vt++)ct(xt[Vt],Ut);xt.length===2?K(O,R,P):O.projectionMatrix.copy(R.projectionMatrix),w===null&&J.isPerspectiveCamera&&(w={camera:J,fov:J.fov,zoom:J.zoom}),ft(J,O,Ut)};function ft(J,tt,yt){yt===null?J.matrix.copy(tt.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(tt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(tt.projectionMatrix),J.projectionMatrixInverse.copy(tt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=vs*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return p[J]};let qt=null;function Ht(J,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ut=!1;yt.length!==O.cameras.length&&(O.cameras.length=0,Ut=!0);for(let Wt=0;Wt<yt.length;Wt++){let ee=yt[Wt],ue=null;if(f!==null)ue=f.getViewport(ee);else{let ge=d.getViewSubImage(u,ee);ue=ge.viewport,Wt===0&&(t.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(v))}let Yt=L[Wt];Yt===void 0&&(Yt=new Qe,Yt.layers.enable(Wt),Yt.viewport=new xe,L[Wt]=Yt),Yt.matrix.fromArray(ee.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ee.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Wt===0&&(O.matrix.copy(Yt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ut===!0&&O.cameras.push(Yt)}let xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Wt=d.getDepthInformation(yt[0]);Wt&&Wt.isValid&&Wt.texture&&m.init(Wt,i.renderState)}if(xt&&xt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Wt=0;Wt<yt.length;Wt++){let ee=yt[Wt].camera;if(ee){let ue=p[ee];ue||(ue=new lr,p[ee]=ue);let Yt=d.getCameraImage(ee);ue.sourceTexture=Yt}}}}for(let yt=0;yt<T.length;yt++){let Ut=b[yt],xt=T[yt];Ut!==null&&xt!==void 0&&xt.update(Ut,tt,c||a)}qt&&qt(J,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Kt=new cd;Kt.setAnimationLoop(Ht),this.setAnimationLoop=function(J){qt=J},this.dispose=function(){}}},Kx=new Ot,md=new Nt;md.set(-1,0,0,0,1,0,0,0,1);function jx(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Tc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,M,E,v){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,E):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),E=M.envMap,v=M.envMapRotation;E&&(m.envMap.value=E,m.envMapRotation.value.setFromMatrix4(Kx.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qx(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,T){let b=T.program;n.uniformBlockBinding(v,b)}function c(v,T){let b=i[v.id];b===void 0&&(m(v),b=h(v),i[v.id]=b,v.addEventListener("dispose",M));let A=T.program;n.updateUBOMapping(v,A);let x=t.render.frame;r[v.id]!==x&&(u(v),r[v.id]=x)}function h(v){let T=d();v.__bindingPointIndex=T;let b=s.createBuffer(),A=v.__size,x=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,b),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,b),b}function d(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(v){let T=i[v.id],b=v.uniforms,A=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let x=0,w=b.length;x<w;x++){let R=b[x];if(Array.isArray(R))for(let P=0,L=R.length;P<L;P++)f(R[P],x,P,A);else f(R,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(v,T,b,A){if(_(v,T,b,A)===!0){let x=v.__offset,w=v.value;if(Array.isArray(w)){let R=0;for(let P=0;P<w.length;P++){let L=w[P],O=p(L);g(L,v.__data,R),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(R+=O.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(w,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,v.__data)}}function g(v,T,b){typeof v=="number"||typeof v=="boolean"?T[0]=v:v.isMatrix3?(T[0]=v.elements[0],T[1]=v.elements[1],T[2]=v.elements[2],T[3]=0,T[4]=v.elements[3],T[5]=v.elements[4],T[6]=v.elements[5],T[7]=0,T[8]=v.elements[6],T[9]=v.elements[7],T[10]=v.elements[8],T[11]=0):ArrayBuffer.isView(v)?T.set(new v.constructor(v.buffer,v.byteOffset,T.length)):v.toArray(T,b)}function _(v,T,b,A){let x=v.value,w=T+"_"+b;if(A[w]===void 0)return typeof x=="number"||typeof x=="boolean"?A[w]=x:ArrayBuffer.isView(x)?A[w]=x.slice():A[w]=x.clone(),!0;{let R=A[w];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(v){let T=v.uniforms,b=0,A=16;for(let w=0,R=T.length;w<R;w++){let P=Array.isArray(T[w])?T[w]:[T[w]];for(let L=0,O=P.length;L<O;L++){let C=P[L],U=Array.isArray(C.value)?C.value:[C.value];for(let X=0,Y=U.length;X<Y;X++){let et=U[X],B=p(et),q=b%A,K=q%B.boundary,ct=q+K;b+=K,ct!==0&&A-ct<B.storage&&(b+=A-ct),C.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=b,b+=B.storage}}}let x=b%A;return x>0&&(b+=A-x),v.__size=b,v.__cache={},this}function p(v){let T={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(T.boundary=4,T.storage=4):v.isVector2?(T.boundary=8,T.storage=8):v.isVector3||v.isColor?(T.boundary=16,T.storage=12):v.isVector4?(T.boundary=16,T.storage=16):v.isMatrix3?(T.boundary=48,T.storage=48):v.isMatrix4?(T.boundary=64,T.storage=64):v.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(T.boundary=16,T.storage=v.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",v),T}function M(v){let T=v.target;T.removeEventListener("dispose",M);let b=a.indexOf(T.__bindingPointIndex);a.splice(b,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function E(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:l,update:c,dispose:E}}var t_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function e_(){return kn===null&&(kn=new Qn(t_,16,16,Ai,Tn),kn.name="DFG_LUT",kn.minFilter=Pe,kn.magFilter=Pe,kn.wrapS=In,kn.wrapT=In,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var Vo=class{constructor(t={}){let{canvas:e=Nu(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=en}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,m=new Set([no,eo,to]),p=new Set([en,wn,Ps,Ls,Ka,ja]),M=new Uint32Array(4),E=new Int32Array(4),v=new D,T=null,b=null,A=[],x=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,P=!1,L=null,O=null,C=null,U=null;this._outputColorSpace=Ge;let X=0,Y=0,et=null,B=-1,q=null,K=new xe,ct=new xe,ft=null,qt=new vt(0),Ht=0,Kt=e.width,J=e.height,tt=1,yt=null,Ut=null,xt=new xe(0,0,Kt,J),Vt=new xe(0,0,Kt,J),Ie=!1,Wt=new Ts,ee=!1,ue=!1,Yt=new Ot,ge=new D,Ue=new xe,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function be(){return et===null?tt:1}let k=n;function Be(S,N){return e.getContext(S,N)}let re,I,y,z,G,Z,it,st,$,Q,rt,Et,ht,at,At,It,kt,F,ot,j,lt,mt,nt;try{let S={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",xn,!1),k===null){let N="webgl2";if(k=Be(N,S),k===null)throw Be(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(S){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",xn,!1),Lt("WebGLRenderer: "+S.message),S}function Rt(){re=new lg(k),re.init(),lt=new Zx(k,re),I=new j0(k,re,t,lt),y=new qx(k,re),I.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),O=k.createFramebuffer(),C=k.createFramebuffer(),U=k.createFramebuffer(),z=new ug(k),G=new Lx,Z=new Yx(k,re,y,G,I,lt,z),it=new og(R),st=new fp(k),mt=new $0(k,st),$=new cg(k,st,z,mt),Q=new fg(k,$,st,mt,z),F=new dg(k,I,Z),At=new Q0(G),rt=new Px(R,it,re,I,mt,At),Et=new jx(R,G),ht=new Nx,at=new zx(re),kt=new J0(R,it,y,Q,g,l),It=new Xx(R,Q,I),nt=new Qx(k,z,I,y),ot=new K0(k,re,z),j=new hg(k,re,z),z.programs=rt.programs,R.capabilities=I,R.extensions=re,R.properties=G,R.renderLists=ht,R.shadowMap=It,R.state=y,R.info=z}_!==en&&(w=new mg(_,e.width,e.height,o,i,r));let St=new Zc(R,k);this.xr=St,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let S=re.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=re.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(S){S!==void 0&&(tt=S,this.setSize(Kt,J,!1))},this.getSize=function(S){return S.set(Kt,J)},this.setSize=function(S,N,W=!0){if(St.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=S,J=N,e.width=Math.floor(S*tt),e.height=Math.floor(N*tt),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),w!==null&&w.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Kt*tt,J*tt).floor()},this.setDrawingBufferSize=function(S,N,W){Kt=S,J=N,tt=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===en){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(K)},this.getViewport=function(S){return S.copy(xt)},this.setViewport=function(S,N,W,H){S.isVector4?xt.set(S.x,S.y,S.z,S.w):xt.set(S,N,W,H),y.viewport(K.copy(xt).multiplyScalar(tt).round())},this.getScissor=function(S){return S.copy(Vt)},this.setScissor=function(S,N,W,H){S.isVector4?Vt.set(S.x,S.y,S.z,S.w):Vt.set(S,N,W,H),y.scissor(ct.copy(Vt).multiplyScalar(tt).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(S){y.setScissorTest(Ie=S)},this.setOpaqueSort=function(S){yt=S},this.setTransparentSort=function(S){Ut=S},this.getClearColor=function(S){return S.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let H=0;if(S){let V=!1;if(et!==null){let pt=et.texture.format;V=m.has(pt)}if(V){let pt=et.texture.type,_t=p.has(pt),dt=kt.getClearColor(),Mt=kt.getClearAlpha(),Tt=dt.r,Bt=dt.g,Xt=dt.b;_t?(M[0]=Tt,M[1]=Bt,M[2]=Xt,M[3]=Mt,k.clearBufferuiv(k.COLOR,0,M)):(E[0]=Tt,E[1]=Bt,E[2]=Xt,E[3]=Mt,k.clearBufferiv(k.COLOR,0,E))}else H|=k.COLOR_BUFFER_BIT}N&&(H|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),L=S},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",xn,!1),kt.dispose(),ht.dispose(),at.dispose(),G.dispose(),it.dispose(),Q.dispose(),mt.dispose(),nt.dispose(),rt.dispose(),St.dispose(),St.removeEventListener("sessionstart",xh),St.removeEventListener("sessionend",_h),Li.stop()};function de(S){S.preventDefault(),Sc("WebGLRenderer: Context Lost."),P=!0}function ne(){Sc("WebGLRenderer: Context Restored."),P=!1;let S=z.autoReset,N=It.enabled,W=It.autoUpdate,H=It.needsUpdate,V=It.type;Rt(),z.autoReset=S,It.enabled=N,It.autoUpdate=W,It.needsUpdate=H,It.type=V}function xn(S){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function An(S){let N=S.target;N.removeEventListener("dispose",An),lf(N)}function lf(S){cf(S),G.remove(S)}function cf(S){let N=G.get(S).programs;N!==void 0&&(N.forEach(function(W){rt.releaseProgram(W)}),S.isShaderMaterial&&rt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,H,V,pt){N===null&&(N=je);let _t=V.isMesh&&V.matrixWorld.determinantAffine()<0,dt=df(S,N,W,H,V);y.setMaterial(H,_t);let Mt=W.index,Tt=1;if(H.wireframe===!0){if(Mt=$.getWireframeAttribute(W),Mt===void 0)return;Tt=2}let Bt=W.drawRange,Xt=W.attributes.position,bt=Bt.start*Tt,ie=(Bt.start+Bt.count)*Tt;pt!==null&&(bt=Math.max(bt,pt.start*Tt),ie=Math.min(ie,(pt.start+pt.count)*Tt)),Mt!==null?(bt=Math.max(bt,0),ie=Math.min(ie,Mt.count)):Xt!=null&&(bt=Math.max(bt,0),ie=Math.min(ie,Xt.count));let Se=ie-bt;if(Se<0||Se===1/0)return;mt.setup(V,H,dt,W,Mt);let pe,ce=ot;if(Mt!==null&&(pe=st.get(Mt),ce=j,ce.setIndex(pe)),V.isMesh)H.wireframe===!0?(y.setLineWidth(H.wireframeLinewidth*be()),ce.setMode(k.LINES)):ce.setMode(k.TRIANGLES);else if(V.isLine){let ze=H.linewidth;ze===void 0&&(ze=1),y.setLineWidth(ze*be()),V.isLineSegments?ce.setMode(k.LINES):V.isLineLoop?ce.setMode(k.LINE_LOOP):ce.setMode(k.LINE_STRIP)}else V.isPoints?ce.setMode(k.POINTS):V.isSprite&&ce.setMode(k.TRIANGLES);if(V.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ce.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ze=V._multiDrawStarts,gt=V._multiDrawCounts,Ye=V._multiDrawCount,Qt=Mt?st.get(Mt).bytesPerElement:1,hn=G.get(H).currentProgram.getUniforms();for(let Rn=0;Rn<Ye;Rn++)hn.setValue(k,"_gl_DrawID",Rn),ce.render(ze[Rn]/Qt,gt[Rn])}else if(V.isInstancedMesh)ce.renderInstances(bt,Se,V.count);else if(W.isInstancedBufferGeometry){let ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,gt=Math.min(W.instanceCount,ze);ce.renderInstances(bt,Se,gt)}else ce.render(bt,Se)};function gh(S,N,W,H){L!==null&&S.isNodeMaterial&&L.setObject(H,S),ee===!0&&At.setState(S,W,!1),S.transparent===!0&&S.side===ye&&S.forceSinglePass===!1?(S.side=Le,S.needsUpdate=!0,qr(S,N,H),S.side=Un,S.needsUpdate=!0,qr(S,N,H),S.side=ye):qr(S,N,H)}this.compile=function(S,N,W=null){W===null&&(W=S),L!==null&&L.renderStart(S,N,W),b=at.get(W),b.init(N),x.push(b),W.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),S!==W&&S.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(b.pushLight(V),V.castShadow&&b.pushShadow(V))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,ee=At.init(this.clippingPlanes,ue),ee===!0&&At.setGlobalState(this.clippingPlanes,N),L!==null&&It.render(b.state.shadowsArray,W,N);let H=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let _t=0;_t<pt.length;_t++){let dt=pt[_t];gh(dt,W,N,V),H.add(dt)}else gh(pt,W,N,V),H.add(pt)}),b=x.pop(),L!==null&&L.renderEnd(),H},this.compileAsync=function(S,N,W=null){let H=this.compile(S,N,W);return new Promise(V=>{function pt(){if(H.forEach(function(_t){let Mt=G.get(_t).currentProgram;(Mt===void 0||Mt.isReady())&&H.delete(_t)}),H.size===0){V(S);return}setTimeout(pt,10)}re.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Sl=null;function hf(S){Sl&&Sl(S)}function xh(){Li.stop()}function _h(){Li.start()}let Li=new cd;Li.setAnimationLoop(hf),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(S){Sl=S,St.setAnimationLoop(S),S===null?Li.stop():Li.start()},St.addEventListener("sessionstart",xh),St.addEventListener("sessionend",_h),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(S,N);let W=St.enabled===!0&&St.isPresenting===!0,H=w!==null&&(et===null||W)&&w.begin(R,et);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),St.enabled===!0&&St.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(St.cameraAutoUpdate===!0&&St.updateCamera(N),N=St.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,et),b=at.get(S,x.length),b.init(N),b.state.textureUnits=Z.getTextureUnits(),x.push(b),Yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Wt.setFromProjectionMatrix(Yt,bn,N.reversedDepth),ue=this.localClippingEnabled,ee=At.init(this.clippingPlanes,ue),T=ht.get(S,A.length),T.init(),A.push(T),St.enabled===!0&&St.isPresenting===!0){let _t=R.xr.getDepthSensingMesh();_t!==null&&wl(_t,N,-1/0,R.sortObjects)}wl(S,N,0,R.sortObjects),T.finish(),L!==null&&L.updateLights(b.state.lightsArray),R.sortObjects===!0&&T.sort(yt,Ut),_e=St.enabled===!1||St.isPresenting===!1||St.hasDepthSensing()===!1,_e&&kt.addToRenderList(T,S),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&At.beginShadows();let V=b.state.shadowsArray;if(It.render(V,S,N),ee===!0&&At.endShadows(),(H&&w.hasRenderPass())===!1){let _t=T.opaque,dt=T.transmissive;if(b.setupLights(),N.isArrayCamera){let Mt=N.cameras;if(dt.length>0)for(let Tt=0,Bt=Mt.length;Tt<Bt;Tt++){let Xt=Mt[Tt];vh(_t,dt,S,Xt)}_e&&kt.render(S);for(let Tt=0,Bt=Mt.length;Tt<Bt;Tt++){let Xt=Mt[Tt];yh(T,S,Xt,Xt.viewport)}}else dt.length>0&&vh(_t,dt,S,N),_e&&kt.render(S),yh(T,S,N)}et!==null&&Y===0&&(Z.updateMultisampleRenderTarget(et),Z.updateRenderTargetMipmap(et)),H&&w.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),mt.resetDefaultState(),B=-1,q=null,x.pop(),x.length>0?(b=x[x.length-1],Z.setTextureUnits(b.state.textureUnits),ee===!0&&At.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,A.pop(),A.length>0?T=A[A.length-1]:T=null,L!==null&&L.renderEnd()};function wl(S,N,W,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLightProbeGrid)b.pushLightProbeGrid(S);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||S.intersectsFrustum(Wt)){H&&Ue.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Yt);let _t=Q.update(S),dt=S.material;dt.visible&&T.push(S,_t,dt,W,Ue.z,null,N)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||S.intersectsFrustum(Wt))){let _t=Q.update(S),dt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ue.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ue.copy(_t.boundingSphere.center)),Ue.applyMatrix4(S.matrixWorld).applyMatrix4(Yt)),Array.isArray(dt)){let Mt=_t.groups;for(let Tt=0,Bt=Mt.length;Tt<Bt;Tt++){let Xt=Mt[Tt],bt=dt[Xt.materialIndex];bt&&bt.visible&&T.push(S,_t,bt,W,Ue.z,Xt,N)}}else dt.visible&&T.push(S,_t,dt,W,Ue.z,null,N)}}let pt=S.children;for(let _t=0,dt=pt.length;_t<dt;_t++)wl(pt[_t],N,W,H)}function yh(S,N,W,H){let{opaque:V,transmissive:pt,transparent:_t}=S;b.setupLightsView(W),ee===!0&&At.setGlobalState(R.clippingPlanes,W),H&&y.viewport(K.copy(H)),V.length>0&&Xr(V,N,W),pt.length>0&&Xr(pt,N,W),_t.length>0&&Xr(_t,N,W),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function vh(S,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let bt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new tn(1,1,{generateMipmaps:!0,type:bt?Tn:en,minFilter:Ti,samples:Math.max(4,I.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let pt=b.state.transmissionRenderTarget[H.id],_t=H.viewport||K;pt.setSize(_t.z*R.transmissionResolutionScale,_t.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(qt),Ht=R.getClearAlpha(),Ht<1&&R.setClearColor(16777215,.5),R.clear(),_e&&kt.render(W);let Bt=R.toneMapping;R.toneMapping=Sn;let Xt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),ee===!0&&At.setGlobalState(R.clippingPlanes,H),Xr(S,W,H),Z.updateMultisampleRenderTarget(pt),Z.updateRenderTargetMipmap(pt),re.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let ie=0,Se=N.length;ie<Se;ie++){let pe=N[ie],{object:ce,geometry:ze,material:gt,group:Ye}=pe;if(gt.side===ye&&ce.layers.test(H.layers)){let Qt=gt.side;gt.side=Le,gt.needsUpdate=!0,Mh(ce,W,H,ze,gt,Ye),gt.side=Qt,gt.needsUpdate=!0,bt=!0}}bt===!0&&(Z.updateMultisampleRenderTarget(pt),Z.updateRenderTargetMipmap(pt))}R.setRenderTarget(dt,Mt,Tt),R.setClearColor(qt,Ht),Xt!==void 0&&(H.viewport=Xt),R.toneMapping=Bt}function Xr(S,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let V=0,pt=S.length;V<pt;V++){let _t=S[V],{object:dt,geometry:Mt,group:Tt}=_t,Bt=_t.material;Bt.allowOverride===!0&&H!==null&&(Bt=H),dt.layers.test(W.layers)&&Mh(dt,N,W,Mt,Bt,Tt)}}function Mh(S,N,W,H,V,pt){L!==null&&V.isNodeMaterial&&L.setObject(S,V),S.onBeforeRender(R,N,W,H,V,pt),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(R,N,W,H,S,pt),V.transparent===!0&&V.side===ye&&V.forceSinglePass===!1?(V.side=Le,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,S,pt),V.side=Un,V.needsUpdate=!0,R.renderBufferDirect(W,N,H,V,S,pt),V.side=ye):R.renderBufferDirect(W,N,H,V,S,pt),S.onAfterRender(R,N,W,H,V,pt)}function qr(S,N,W){N.isScene!==!0&&(N=je);let H=G.get(S),V=b.state.lights,pt=b.state.shadowsArray,_t=V.state.version,dt=rt.getParameters(S,V.state,pt,N,W,b.state.lightProbeGridArray),Mt=rt.getProgramCacheKey(dt),Tt=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let Bt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=it.get(S.envMap||H.environment,Bt),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Tt===void 0&&(S.addEventListener("dispose",An),Tt=new Map,H.programs=Tt);let Xt=Tt.get(Mt);if(Xt!==void 0){if(H.currentProgram===Xt&&H.lightsStateVersion===_t)return Sh(S,dt),Xt}else dt.uniforms=rt.getUniforms(S),L!==null&&S.isNodeMaterial&&L.build(S,W,dt),S.onBeforeCompile(dt,R),Xt=rt.acquireProgram(dt,Mt),Tt.set(Mt,Xt),H.uniforms=dt.uniforms;let bt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(bt.clippingPlanes=At.uniform),Sh(S,dt),H.needsLights=pf(S),H.lightsStateVersion=_t,H.needsLights&&(bt.ambientLightColor.value=V.state.ambient,bt.lightProbe.value=V.state.probe,bt.sunLights.value=V.state.sun,bt.sunLightShadows.value=V.state.sunShadow,bt.directionalLights.value=V.state.directional,bt.directionalLightShadows.value=V.state.directionalShadow,bt.spotLights.value=V.state.spot,bt.spotLightShadows.value=V.state.spotShadow,bt.rectAreaLights.value=V.state.rectArea,bt.ltc_1.value=V.state.rectAreaLTC1,bt.ltc_2.value=V.state.rectAreaLTC2,bt.pointLights.value=V.state.point,bt.pointLightShadows.value=V.state.pointShadow,bt.hemisphereLights.value=V.state.hemi,bt.sunShadowMatrix.value=V.state.sunShadowMatrix,bt.sunShadowCascade.value=V.state.sunShadowCascade,bt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,bt.spotLightMatrix.value=V.state.spotLightMatrix,bt.spotLightMap.value=V.state.spotLightMap,bt.pointShadowMatrix.value=V.state.pointShadowMatrix),H.lightProbeGrid=b.state.lightProbeGridArray.length>0,H.currentProgram=Xt,H.uniformsList=null,Xt}function bh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Fs.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Sh(S,N){let W=G.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function uf(S,N){if(S.length===0)return null;if(S.length===1)return S[0].texture!==null?S[0]:null;v.setFromMatrixPosition(N.matrixWorld);for(let W=0,H=S.length;W<H;W++){let V=S[W];if(V.texture!==null&&V.boundingBox.containsPoint(v))return V}return null}function df(S,N,W,H,V){N.isScene!==!0&&(N=je),Z.resetTextureUnits();let pt=N.fog,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,dt=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zt.workingColorSpace,Mt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Tt=it.get(H.envMap||_t,Mt),Bt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Xt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),bt=!!W.morphAttributes.position,ie=!!W.morphAttributes.normal,Se=!!W.morphAttributes.color,pe=Sn;H.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(pe=R.toneMapping);let ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ze=ce!==void 0?ce.length:0,gt=G.get(H),Ye=b.state.lights;if(ee===!0&&(ue===!0||S!==q)){let fe=S===q&&H.id===B;At.setState(H,S,fe)}let Qt=!1;H.version===gt.__version?(gt.needsLights&&gt.lightsStateVersion!==Ye.state.version||gt.outputColorSpace!==dt||V.isBatchedMesh&&gt.batching===!1||!V.isBatchedMesh&&gt.batching===!0||V.isBatchedMesh&&gt.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&gt.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&gt.instancing===!1||!V.isInstancedMesh&&gt.instancing===!0||V.isSkinnedMesh&&gt.skinning===!1||!V.isSkinnedMesh&&gt.skinning===!0||V.isInstancedMesh&&gt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&gt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&gt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&gt.instancingMorph===!1&&V.morphTexture!==null||gt.envMap!==Tt||H.fog===!0&&gt.fog!==pt||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==At.numPlanes||gt.numIntersection!==At.numIntersection)||gt.vertexAlphas!==Bt||gt.vertexTangents!==Xt||gt.morphTargets!==bt||gt.morphNormals!==ie||gt.morphColors!==Se||gt.toneMapping!==pe||gt.morphTargetsCount!==ze||!!gt.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,gt.__version=H.version);let hn=gt.currentProgram;Qt===!0&&(hn=qr(H,N,V),L&&H.isNodeMaterial&&L.onUpdateProgram(H,hn,gt));let Rn=!1,oi=!1,Qi=!1,ae=hn.getUniforms(),ve=gt.uniforms;if(y.useProgram(hn.program)&&(Rn=!0,oi=!0,Qi=!0),H.id!==B&&(B=H.id,oi=!0),gt.needsLights){let fe=uf(b.state.lightProbeGridArray,V);gt.lightProbeGrid!==fe&&(gt.lightProbeGrid=fe,oi=!0)}if(Rn||q!==S){y.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ae.setValue(k,"projectionMatrix",S.projectionMatrix),ae.setValue(k,"viewMatrix",S.matrixWorldInverse);let ci=ae.map.cameraPosition;ci!==void 0&&ci.setValue(k,ge.setFromMatrixPosition(S.matrixWorld)),I.logarithmicDepthBuffer&&ae.setValue(k,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ae.setValue(k,"isOrthographic",S.isOrthographicCamera===!0),q!==S&&(q=S,oi=!0,Qi=!0)}if(gt.needsLights&&(Ye.state.sunShadowMap.length>0&&ae.setValue(k,"sunShadowMap",Ye.state.sunShadowMap,Z),Ye.state.directionalShadowMap.length>0&&ae.setValue(k,"directionalShadowMap",Ye.state.directionalShadowMap,Z),Ye.state.spotShadowMap.length>0&&ae.setValue(k,"spotShadowMap",Ye.state.spotShadowMap,Z),Ye.state.pointShadowMap.length>0&&ae.setValue(k,"pointShadowMap",Ye.state.pointShadowMap,Z)),V.isSkinnedMesh){ae.setOptional(k,V,"bindMatrix"),ae.setOptional(k,V,"bindMatrixInverse");let fe=V.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ae.setValue(k,"boneTexture",fe.boneTexture,Z))}V.isBatchedMesh&&(ae.setOptional(k,V,"batchingTexture"),ae.setValue(k,"batchingTexture",V._matricesTexture,Z),ae.setOptional(k,V,"batchingIdTexture"),ae.setValue(k,"batchingIdTexture",V._indirectTexture,Z),ae.setOptional(k,V,"batchingColorTexture"),V._colorsTexture!==null&&ae.setValue(k,"batchingColorTexture",V._colorsTexture,Z));let li=W.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&F.update(V,W,hn),(oi||gt.receiveShadow!==V.receiveShadow)&&(gt.receiveShadow=V.receiveShadow,ae.setValue(k,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(ve.envMapIntensity.value=N.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=e_()),oi){if(ae.setValue(k,"toneMappingExposure",R.toneMappingExposure),gt.needsLights&&ff(ve,Qi),pt&&H.fog===!0&&Et.refreshFogUniforms(ve,pt),Et.refreshMaterialUniforms(ve,H,tt,J,b.state.transmissionRenderTarget[S.id]),gt.needsLights&&gt.lightProbeGrid){let fe=gt.lightProbeGrid;ve.probesSH.value=fe.texture,ve.probesMin.value.copy(fe.boundingBox.min),ve.probesMax.value.copy(fe.boundingBox.max),ve.probesResolution.value.copy(fe.resolution)}Fs.upload(k,bh(gt),ve,Z)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Fs.upload(k,bh(gt),ve,Z),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ae.setValue(k,"center",V.center),ae.setValue(k,"modelViewMatrix",V.modelViewMatrix),ae.setValue(k,"normalMatrix",V.normalMatrix),ae.setValue(k,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){let fe=H.uniformsGroups;for(let ci=0,ts=fe.length;ci<ts;ci++){let Th=fe[ci];nt.update(Th,hn),nt.bind(Th,hn)}}return hn}function ff(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function pf(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(S,N,W){let H=G.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),G.get(S.texture).__webglTexture=N,G.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=G.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){et=S,X=N,Y=W;let H=null,V=!1,pt=!1;if(S){let dt=G.get(S);if(dt.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(k.FRAMEBUFFER,dt.__webglFramebuffer),K.copy(S.viewport),ct.copy(S.scissor),ft=S.scissorTest,y.viewport(K),y.scissor(ct),y.setScissorTest(ft),B=-1;return}else if(dt.__webglFramebuffer===void 0)Z.setupRenderTarget(S);else if(dt.__hasExternalTextures)Z.rebindTextures(S,G.get(S.texture).__webglTexture,G.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Bt=S.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&G.has(Bt)&&(S.width!==Bt.image.width||S.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(S)}}let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);let Tt=G.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Tt[N])?H=Tt[N][W]:H=Tt[N],V=!0):S.samples>0&&Z.useMultisampledRTT(S)===!1?H=G.get(S).__webglMultisampledFramebuffer:Array.isArray(Tt)?H=Tt[W]:H=Tt,K.copy(S.viewport),ct.copy(S.scissor),ft=S.scissorTest}else K.copy(xt).multiplyScalar(tt).floor(),ct.copy(Vt).multiplyScalar(tt).floor(),ft=Ie;if(W!==0&&(H=O),y.bindFramebuffer(k.FRAMEBUFFER,H)&&y.drawBuffers(S,H),y.viewport(K),y.scissor(ct),y.setScissorTest(ft),V){let dt=G.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,W)}else if(pt){let dt=N;for(let Mt=0;Mt<S.textures.length;Mt++){let Tt=G.get(S.textures[Mt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Mt,Tt.__webglTexture,W,dt)}}else if(S!==null&&W!==0){let dt=G.get(S.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,dt.__webglTexture,W)}B=-1};function wh(S){let N=G.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=I.textureFormatReadable(S.format),N.__typeReadable=I.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,H,V,pt,_t,dt=0){if(!(S&&S.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt){y.bindFramebuffer(k.FRAMEBUFFER,Mt);try{let Tt=S.textures[dt],Bt=Tt.format,Xt=Tt.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let bt=wh(Tt);if(bt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&W>=0&&W<=S.height-V&&k.readPixels(N,W,H,V,lt.convert(Bt),lt.convert(Xt),pt)}finally{let Tt=et!==null?G.get(et).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,H,V,pt,_t,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=G.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(Mt=Mt[_t]),Mt)if(N>=0&&N<=S.width-H&&W>=0&&W<=S.height-V){y.bindFramebuffer(k.FRAMEBUFFER,Mt);let Tt=S.textures[dt],Bt=Tt.format,Xt=Tt.type;S.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+dt);let bt=wh(Tt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ie=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.bufferData(k.PIXEL_PACK_BUFFER,pt.byteLength,k.STREAM_READ),k.readPixels(N,W,H,V,lt.convert(Bt),lt.convert(Xt),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let Se=et!==null?G.get(et).__webglFramebuffer:null;y.bindFramebuffer(k.FRAMEBUFFER,Se);let pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Fu(k,pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ie),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,pt),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ie),k.deleteSync(pe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let H=Math.pow(2,-W),V=Math.floor(S.image.width*H),pt=Math.floor(S.image.height*H),_t=N!==null?N.x:0,dt=N!==null?N.y:0;Z.setTexture2D(S,0),k.copyTexSubImage2D(k.TEXTURE_2D,W,0,0,_t,dt,V,pt),y.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,H=null,V=0,pt=0){let _t,dt,Mt,Tt,Bt,Xt,bt,ie,Se,pe=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(W!==null)_t=W.max.x-W.min.x,dt=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,Bt=W.min.y,Xt=W.isBox3?W.min.z:0;else{let ve=Math.pow(2,-V);_t=Math.floor(pe.width*ve),dt=Math.floor(pe.height*ve),S.isDataArrayTexture?Mt=pe.depth:S.isData3DTexture?Mt=Math.floor(pe.depth*ve):Mt=1,Tt=0,Bt=0,Xt=0}H!==null?(bt=H.x,ie=H.y,Se=H.z):(bt=0,ie=0,Se=0);let ce=lt.convert(N.format),ze=lt.convert(N.type),gt;N.isData3DTexture?(Z.setTexture3D(N,0),gt=k.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Z.setTexture2DArray(N,0),gt=k.TEXTURE_2D_ARRAY):(Z.setTexture2D(N,0),gt=k.TEXTURE_2D),y.activeTexture(k.TEXTURE0),y.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,N.flipY),y.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),y.pixelStorei(k.UNPACK_ALIGNMENT,N.unpackAlignment);let Ye=y.getParameter(k.UNPACK_ROW_LENGTH),Qt=y.getParameter(k.UNPACK_IMAGE_HEIGHT),hn=y.getParameter(k.UNPACK_SKIP_PIXELS),Rn=y.getParameter(k.UNPACK_SKIP_ROWS),oi=y.getParameter(k.UNPACK_SKIP_IMAGES);y.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),y.pixelStorei(k.UNPACK_SKIP_PIXELS,Tt),y.pixelStorei(k.UNPACK_SKIP_ROWS,Bt),y.pixelStorei(k.UNPACK_SKIP_IMAGES,Xt);let Qi=S.isDataArrayTexture||S.isData3DTexture,ae=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ve=G.get(S),li=G.get(N),fe=G.get(ve.__renderTarget),ci=G.get(li.__renderTarget);y.bindFramebuffer(k.READ_FRAMEBUFFER,fe.__webglFramebuffer),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let ts=0;ts<Mt;ts++)Qi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get(S).__webglTexture,V,Xt+ts),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,G.get(N).__webglTexture,pt,Se+ts)),k.blitFramebuffer(Tt,Bt,_t,dt,bt,ie,_t,dt,k.DEPTH_BUFFER_BIT,k.NEAREST);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||G.has(S)){let ve=G.get(S),li=G.get(N);y.bindFramebuffer(k.READ_FRAMEBUFFER,C),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,U);for(let fe=0;fe<Mt;fe++)Qi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ve.__webglTexture,V,Xt+fe):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,ve.__webglTexture,V),ae?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,li.__webglTexture,pt,Se+fe):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,li.__webglTexture,pt),V!==0?k.blitFramebuffer(Tt,Bt,_t,dt,bt,ie,_t,dt,k.COLOR_BUFFER_BIT,k.NEAREST):ae?k.copyTexSubImage3D(gt,pt,bt,ie,Se+fe,Tt,Bt,_t,dt):k.copyTexSubImage2D(gt,pt,bt,ie,Tt,Bt,_t,dt);y.bindFramebuffer(k.READ_FRAMEBUFFER,null),y.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ae?S.isDataTexture||S.isData3DTexture?k.texSubImage3D(gt,pt,bt,ie,Se,_t,dt,Mt,ce,ze,pe.data):N.isCompressedArrayTexture?k.compressedTexSubImage3D(gt,pt,bt,ie,Se,_t,dt,Mt,ce,pe.data):k.texSubImage3D(gt,pt,bt,ie,Se,_t,dt,Mt,ce,ze,pe):S.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,pt,bt,ie,_t,dt,ce,ze,pe.data):S.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,pt,bt,ie,pe.width,pe.height,ce,pe.data):k.texSubImage2D(k.TEXTURE_2D,pt,bt,ie,_t,dt,ce,ze,pe);y.pixelStorei(k.UNPACK_ROW_LENGTH,Ye),y.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Qt),y.pixelStorei(k.UNPACK_SKIP_PIXELS,hn),y.pixelStorei(k.UNPACK_SKIP_ROWS,Rn),y.pixelStorei(k.UNPACK_SKIP_IMAGES,oi),pt===0&&N.generateMipmaps&&k.generateMipmap(gt),y.unbindTexture()},this.initRenderTarget=function(S){G.get(S).__webglFramebuffer===void 0&&Z.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Z.setTextureCube(S,0):S.isData3DTexture?Z.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Z.setTexture2DArray(S,0):Z.setTexture2D(S,0),y.unbindTexture()},this.resetState=function(){X=0,Y=0,et=null,y.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var n_=2760984,Ri;function gd(){if(Ri)return Ri;let s=new Uint8Array([105,105,105,255,175,175,175,255,235,235,235,255,255,255,255,255]);return Ri=new Qn(s,4,1,We),Ri.minFilter=Ri.magFilter=Te,Ri.generateMipmaps=!1,Ri.needsUpdate=!0,Ri}function Ct(s,t={}){return new Rs({color:s,gradientMap:gd(),...t})}var Jc=new Map;function i_(s=.03,t=n_){let e=s+":"+t;if(Jc.has(e))return Jc.get(e);let n=new Ee({color:t,side:Le});return n.onBeforeCompile=i=>{i.uniforms.uThick={value:s},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute vec3 oNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += oNormal * uThick;`)},n.customProgramCacheKey=()=>"outline"+e,Jc.set(e,n),n}function s_(s){let t=s.attributes.position,e=s.attributes.normal,n=new Map,i=a=>`${Math.round(t.getX(a)*1e3)},${Math.round(t.getY(a)*1e3)},${Math.round(t.getZ(a)*1e3)}`;for(let a=0;a<t.count;a++){let o=i(a),l=n.get(o);l||n.set(o,l=[0,0,0]),l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=n.get(i(a)),l=Math.hypot(o[0],o[1],o[2])||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}return s.setAttribute("oNormal",new he(r,3)),s}function jc(s){return s&&s.isMeshToonMaterial&&!s.map&&!s.vertexColors&&!s.transparent&&(!s.emissive||s.emissive.getHex()===0)&&!s.userData.live}var $c=new Map;function Ci(s=Un){return $c.has(s)||$c.set(s,new Rs({color:16777215,vertexColors:!0,gradientMap:gd(),side:s})),$c.get(s)}function Lr(s){let t=s.map(([a,o])=>[a,Kc(o)]),e=Dr(t.map(a=>a[1])),n=e.attributes.position.count,i=new Float32Array(n*3),r=0;for(let[a,o]of t){let l=o.attributes.position.count;for(let c=0;c<l;c++)i[(r+c)*3]=a.color.r,i[(r+c)*3+1]=a.color.g,i[(r+c)*3+2]=a.color.b;r+=l,o.dispose()}return e.setAttribute("color",new he(i,3)),e}function Dr(s){let t=new oe,e=Object.keys(s[0].attributes).filter(n=>s.every(i=>i.attributes[n]));for(let n of e){let i=s[0].attributes[n].itemSize,r=0;for(let l of s)r+=l.attributes[n].count;let a=new Float32Array(r*i),o=0;for(let l of s)a.set(l.attributes[n].array,o),o+=l.attributes[n].array.length;t.setAttribute(n,new he(a,i))}return t.computeBoundingSphere(),t}function Kc(s){let t=0,e=s.map(({geo:l,matrix:c})=>{let h=l.index?l.toNonIndexed():l.clone();return h.attributes.normal||h.computeVertexNormals(),c&&h.applyMatrix4(c),t+=h.attributes.position.count,h}),n=new Float32Array(t*3),i=new Float32Array(t*3),r=new Float32Array(t*2),a=0;for(let l of e)n.set(l.attributes.position.array,a*3),i.set(l.attributes.normal.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2),a+=l.attributes.position.count,l.dispose();let o=new oe;return o.setAttribute("position",new he(n,3)),o.setAttribute("normal",new he(i,3)),o.setAttribute("uv",new he(r,2)),o.computeBoundingSphere(),o}var Zi=class{constructor(){this.byMat=new Map,this.all=[]}add(t,e,n=0,i=0,r=0,a=0,o=0,l=0,c=!0){let h=new Ot().compose(new D(n,i,r),new dn().setFromEuler(new Dn(a,o,l,"YXZ")),new D(1,1,1));return this.addM(t,e,h,c)}addM(t,e,n,i=!0){return this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push({geo:t,matrix:n}),i&&this.all.push({geo:t,matrix:n}),this}build(t,{thickness:e=.022,shadows:n=!0}={}){let i=new Map,r=new Map;for(let[a,o]of this.byMat)if(jc(a)){let l=a.side;i.has(l)||i.set(l,[]),i.get(l).push([a,o])}else r.set(a,o);for(let[a,o]of i){let l=new $t(Lr(o),Ci(a));l.castShadow=n,l.receiveShadow=n,t.add(l)}for(let[a,o]of r){let l=new $t(Kc(o),a);l.castShadow=n,l.receiveShadow=n,t.add(l)}if(this.all.length&&e>0){let a=s_(Kc(this.all)),o=new $t(a,i_(e));o.renderOrder=-1,t.add(o)}return t}};var Xo=null;function Yo(){return Xo||(Xo={skin:Ct(15843738),cheek:Ct(16752266),hair:Ct(8014370),hat:Ct(16763904),hatBand:Ct(16740193),suit:Ct(16747069),suitDot:Ct(16774084),black:Ct(2760984),white:Ct(16513780),offwhite:Ct(15659250),orange:Ct(16747039),red:Ct(15289148),gullWing:Ct(12174284),gullBack:Ct(10990268),gullTip:Ct(3422268),beak:Ct(16761370),beakSpot:Ct(14832954),rockGrey:Ct(10725291),rockDark:Ct(8752017),rockTan:Ct(13218703),castle:Ct(14266995),castleDark:Ct(11831888),flag:Ct(15289148,{side:ye}),stick:Ct(15391668),wood:Ct(13209426),woodDark:Ct(9067056),rope:Ct(15258530),pole:Ct(16184302),umbA:Ct(16740193,{side:ye}),umbB:Ct(16774102,{side:ye}),umbC:Ct(6273264,{side:ye}),umbD:Ct(16761370,{side:ye}),bark:Ct(10119740),barkDark:Ct(8213040),leaf:Ct(7520332,{side:ye}),leafDark:Ct(5216821,{side:ye}),coco:Ct(7031338),fence:Ct(16183264),fenceDark:Ct(14208180),chair:Ct(15289148),chairWhite:Ct(16513780),shell:Ct(16767176),shellDark:Ct(15246990),star:Ct(16751178),weed:Ct(6199882),bucket:Ct(6273264),spade:Ct(16761370)},Xo)}var Me=(s,t=1,e=1,n=1,i=14,r=10)=>new dr(s,i,r).scale(t,e,n),le=(s,t,e)=>new yi(s,t,e),Oe=(s,t,e,n=12)=>new Oi(s,t,e,n),qo=(s,t,e=12)=>new Bi(s,t,e),Ii=(s,t=1,e=1,n=1,i=22,r=16)=>Me(s,t,e,n,Math.max(i,Math.round(s*120+8)),Math.max(r,Math.round(s*90+6))),r_=(s,t)=>Ae(s,t);function a_(s,t=.018){let e=new jt;return e.userData.part={fn:s,thick:t},e}function Ae(s,t=.018){let e=new Zi;return s(e,Yo()),e.build(new jt,{thickness:t})}var Qc=null,th=new Map;function Nr(s=.4,t=.28){if(!Qc){let n=document.createElement("canvas");n.width=n.height=64;let i=n.getContext("2d"),r=i.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(60,40,20,1)"),r.addColorStop(.55,"rgba(60,40,20,0.6)"),r.addColorStop(1,"rgba(60,40,20,0)"),i.fillStyle=r,i.fillRect(0,0,64,64),Qc=new xi(n)}th.has(s)||th.set(s,new $e(s*2,s*2).rotateX(-Math.PI/2));let e=new $t(th.get(s),new Ee({map:Qc,transparent:!0,opacity:t,depthWrite:!1}));return e.renderOrder=1,e}function yd(){let s=new jt,t=new jt;s.add(t),t.add(Ae((o,l)=>{o.add(Ii(1,.2,.22,.17),l.suit,0,.42,0),o.add(Me(.035),l.suitDot,-.07,.48,.15,0,0,0,!1),o.add(Me(.03),l.suitDot,.08,.38,.155,0,0,0,!1),o.add(Me(.028),l.suitDot,.02,.56,.12,0,0,0,!1)}));let e=new jt;e.position.set(0,.74,0),t.add(e),e.add(Ae((o,l)=>{o.add(Ii(.2,1,.95,1),l.skin,0,0,0),o.add(Me(.05,1.1,.8,.8),l.skin,0,-.02,.19,0,0,0,!1);for(let c of[-1,1])o.add(Me(.032,.9,1.2,.7),l.black,c*.075,.03,.175,0,0,0,!1),o.add(Me(.01),l.white,c*.075+.01,.045,.2,0,0,0,!1),o.add(Me(.04,1,.6,.4),l.cheek,c*.12,-.04,.15,0,0,0,!1),o.add(Me(.045,.6,1,.8),l.skin,c*.2,0,0,0,0,0,!1);o.add(new Vi(.045,.012,6,12,Math.PI).rotateZ(Math.PI),l.black,0,-.07,.17,0,0,0,!1),o.add(Ii(.18,1.08,.6,1.05),l.hair,0,.05,-.05,0,0,0,!1)}));let n=Ae((o,l)=>{o.add(Oe(.34,.34,.03,20),l.hat,0,0,0),o.add(Ii(.2,1,.75,1,16,8),l.hat,0,.06,0),o.add(Oe(.205,.205,.05,20),l.hatBand,0,.04,0,0,0,0,!1)});n.position.set(0,.12,-.01),n.rotation.x=-.12,e.add(n);let i=[],r=[];for(let o of[-1,1]){let l=new jt;l.position.set(o*.19,.55,0),t.add(l),l.add(Ae((h,d)=>{h.add(Oe(.045,.04,.22,8),d.skin,0,-.1,0),h.add(Me(.055),d.skin,0,-.22,.01)},.014)),l.rotation.z=o*.35,i.push(l);let c=new jt;c.position.set(o*.085,.28,0),s.add(c),c.add(Ae((h,d)=>{h.add(Oe(.055,.05,.22,8),d.skin,0,-.11,0),h.add(Ii(1,.065,.04,.09),d.skin,0,-.24,.03)},.014)),r.push(c)}let a=Nr(.32,.3);return a.position.y=.012,s.add(a),{root:s,body:t,head:e,hat:n,arms:i,legs:r,shadow:a}}function Zo(s=!1){let t=s?a_:r_,e=new jt,n=new jt;e.add(n),n.add(t((h,d)=>{h.add(Ii(1,.17,.16,.36),d.white,0,0,0),h.add(Ii(1,.15,.08,.3),d.gullBack,0,.07,-.04),h.add(le(.2,.03,.18),d.gullWing,0,.02,-.38,-.12,0,0),h.add(le(.14,.032,.08),d.gullTip,0,.02,-.46,-.12,0,0,!1)}));let i=new jt;i.position.set(0,.13,.28),n.add(i),i.add(t((h,d)=>{h.add(Ii(.12,1,.95,1.05),d.white,0,0,0);for(let u of[-1,1])h.add(Me(.026),d.black,u*.075,.035,.06,0,0,0,!1),h.add(Me(.008),d.white,u*.08,.045,.08,0,0,0,!1),h.add(le(.05,.012,.012),d.black,u*.07,.07,.06,0,0,u*-.35,!1)}));let r=t((h,d)=>{h.add(qo(.035,.17,8).rotateX(Math.PI/2).scale(1,.7,1),d.beak,0,0,.08)},.012),a=t((h,d)=>{h.add(qo(.03,.14,8).rotateX(Math.PI/2).scale(1,.5,1),d.beak,0,0,.07),h.add(Me(.016),d.beakSpot,0,-.008,.11,0,0,0,!1)},.012);r.position.set(0,.005,.09),a.position.set(0,-.022,.09),i.add(r,a);let o=[];for(let h of[-1,1]){let d=new jt;d.position.set(h*.13,.05,.04),n.add(d),d.add(t((f,g)=>{f.add(le(.36,.03,.24),g.gullWing,h*.18,0,0)}));let u=new jt;u.position.set(h*.36,0,0),d.add(u),u.add(t((f,g)=>{f.add(le(.3,.026,.19),g.gullWing,h*.15,0,-.02),f.add(le(.13,.028,.15),g.gullTip,h*.32,0,-.04)})),o.push({inner:d,outer:u,s:h})}let l=t((h,d)=>{for(let u of[-1,1])h.add(Oe(.016,.016,.2,5),d.orange,u*.06,-.2,0,0,0,0,!1),h.add(le(.08,.014,.09),d.orange,u*.06,-.3,.03,0,0,0,!1)});n.add(l);let c=Nr(.42,.22);return{root:e,body:n,head:i,beakTop:r,beakBot:a,wings:o,legs:l,shadow:c}}var nh=[()=>new As(.22,2),()=>new pr(.13,.05,96,12,2,3),()=>new ur(.24,0).scale(1,1.35,1),()=>new Hi(.22,0),()=>new Vi(.15,.07,14,32),()=>new cr(.1,.18,6,12).rotateZ(.6),()=>{let s=new As(.22,2),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),r=t.getZ(e),a=1+.22*Math.sin(n*19+i*7)*Math.cos(r*15-i*5);t.setXYZ(e,n*a,i*a,r*a)}return s.computeVertexNormals(),s},()=>new fr(.26,0)],ih=nh.length,eh=new Map;function vd(s=0){let t=s%nh.length;if(!eh.has(t)){let a=new Zi;a.add(nh[t](),Ct(16767322,{emissive:6965776}),0,0,0);let o=a.build(new jt,{thickness:.02,shadows:!1});eh.set(t,o.children.map(l=>[l.geometry,l.material.isMeshToonMaterial?null:l.material,l.renderOrder]))}let e=Ct(16767322,{emissive:6965776}),n=new jt,i=new jt;n.add(i);for(let[a,o,l]of eh.get(t)){let c=new $t(a,o||e);c.renderOrder=l,i.add(c)}let r=Nr(.3,.3);return{root:n,spin:i,mat:e,shadow:r,dispose(){e.dispose(),r.material.dispose()}}}function Md(s=.5,t=1){let e=t*9301+49297,n=()=>(e=(e*9301+49297)%233280)/233280;return Ae((i,r)=>{let a=new Hi(s,0).scale(1,.62,.9+n()*.2);i.add(a,n()<.5?r.rockGrey:r.rockTan,0,s*.32,0,0,n()*6,0),i.add(new Hi(s*.45,0).scale(1,.7,1),r.rockDark,s*.62,s*.18,s*.25,0,n()*6,0)},.022)}function bd(s=1){return Ae((t,e)=>{t.add(Oe(.42,.5,.38,14),e.castle,0,.19,0),t.add(Oe(.3,.34,.26,12),e.castle,0,.5,0);for(let n=0;n<6;n++){let i=n/6*Math.PI*2;t.add(le(.08,.08,.08),e.castle,Math.cos(i)*.27,.67,Math.sin(i)*.27,0,-i,0)}t.add(Oe(.01,.01,.42,4),e.stick,0,.82,0,0,0,0,!1),t.add(new $e(.17,.11).translate(.085,0,0),e.flag,.01,.97,0,0,0,0,!1),t.add(le(.12,.16,.05),e.castleDark,0,.1,.47,0,0,0,!1)},.02*s)}function Sd(s=0){let t=new jt;t.add(Ae((_,m)=>{_.add(Oe(.035,.035,2.5,8),m.pole,0,1.25,0),_.add(Me(.05),m.pole,0,2.52,0)},.016));let e=new jt;e.position.y=2.35,t.add(e);let n=Yo(),i=[[n.umbA,n.umbB],[n.umbC,n.umbB],[n.umbD,n.umbA],[n.umbC,n.umbD]][s%4],r=8,a=1.35,o=Math.PI/r,l=[],c=[];for(let _=0;_<r;_++){let m=new oe,p=[0,0,0,Math.sin(-o)*a,0,Math.cos(-o)*a,Math.sin(o)*a,0,Math.cos(o)*a];m.setAttribute("position",new Gt(p,3)),m.computeVertexNormals(),l.push(Lr([[i[_%2],[{geo:m,matrix:null}]]])),c.push(new Oi(.018,.018,2*Math.sin(o)*a,5).rotateZ(Math.PI/2).translate(0,0,Math.cos(o)*a).toNonIndexed())}let h=_d(l,Ci(ye));h.castShadow=!0,h.receiveShadow=!0;let d=_d(c,o_());e.add(h,d);let u=[],f=new Ot,g=new Ot;for(let _=0;_<r;_++)u.push(new Ot);return{root:t,canopy:e,set(_){let m=te.lerp(1.45,.38,_);f.makeRotationX(m);for(let p=0;p<r;p++)u[p].multiplyMatrices(g.makeRotationY(p/r*Math.PI*2),f);h.pose(u),d.pose(u),e.position.y=te.lerp(2,2.35,_)}}}var xd=null,o_=()=>xd||(xd=new Ee({color:2760984}));function _d(s,t){let e=Dr(s),n=s.map(r=>({p:r.attributes.position.array.slice(),n:r.attributes.normal.array.slice()}));for(let r of s)r.dispose();let i=new $t(e,t);return i.pose=r=>{let a=e.attributes.position.array,o=e.attributes.normal.array,l=0;for(let c=0;c<n.length;c++){let h=r[c].elements,d=n[c].p,u=n[c].n;for(let f=0;f<d.length;f+=3){let g=d[f],_=d[f+1],m=d[f+2];a[l+f]=h[0]*g+h[4]*_+h[8]*m+h[12],a[l+f+1]=h[1]*g+h[5]*_+h[9]*m+h[13],a[l+f+2]=h[2]*g+h[6]*_+h[10]*m+h[14];let p=u[f],M=u[f+1],E=u[f+2];o[l+f]=h[0]*p+h[4]*M+h[8]*E,o[l+f+1]=h[1]*p+h[5]*M+h[9]*E,o[l+f+2]=h[2]*p+h[6]*M+h[10]*E}l+=d.length}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()},i}function wd(s=0){let t=new jt,e=.18+s%3*.06;return t.add(Ae((n,i)=>{for(let o=0;o<9;o++){let l=o/9;n.add(Oe(.13-l*.04,.15-l*.04,.36,9),o%2?i.bark:i.barkDark,Math.sin(l*1.2)*e*2.4,.18+o*.33,0,0,0,-l*e)}let r=Math.sin(1.2)*e*2.4,a=3.1;for(let o=0;o<3;o++)n.add(Me(.09),i.coco,r+Math.cos(o*2.1)*.1,a-.08,Math.sin(o*2.1)*.1);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+s,c=new $e(.42,1.4,1,4),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)+.7;h.setX(d,h.getX(d)*(1-u/1.6)),h.setZ(d,-u*u*.28)}c.rotateX(-Math.PI/2+.25).translate(0,0,.7),n.add(c,o%2?i.leaf:i.leafDark,r,a,0,0,l,0,!1)}},.02)),t}function Td(s=2.6,t=1){let e=new jt;e.add(Ae((i,r)=>{for(let a of[-1,1])i.add(Oe(.06,.07,.9,8),r.woodDark,a*(t/2+.08),.3,0),i.add(Oe(.06,.07,.6,8),r.woodDark,a*(t/2+.08),.15,s);i.add(Oe(.025,.025,t+.2,6).rotateZ(Math.PI/2),r.rope,0,.7,0)}));let n=new jt;return e.add(n),n.add(Ae((i,r)=>{for(let o=0;o<7;o++)i.add(le(t,.07,s/7-.04),o%2?r.wood:r.woodDark,0,.12,(o+.5)*s/7,0,0,(o%3-1)*.015);for(let o of[-1,1])i.add(le(.07,.09,s),r.woodDark,o*(t/2-.05),.07,s/2)})),{root:e,deck:n,set(i){n.rotation.x=te.lerp(-1.25,0,i)}}}function Ed(s){return Ae((t,e)=>{let n=Math.max(2,Math.round(s/.32));for(let i=0;i<=n;i++){let r=-s/2+i/n*s;t.add(le(.1,.62,.06),e.fence,r,.31,0),t.add(qo(.072,.1,4).rotateY(Math.PI/4),e.fence,r,.66,0,0,0,0,!1)}t.add(le(s,.07,.05),e.fenceDark,0,.22,-.05),t.add(le(s,.07,.05),e.fenceDark,0,.48,-.05)},.016)}function Ad(s){let t=new jt;t.add(Ae((n,i)=>{for(let r of[-1,1])n.add(le(.14,.8,.14),i.fenceDark,r*s/2,.4,0),n.add(Me(.09),i.red,r*s/2,.86,0)}));let e=new jt;return e.position.x=-s/2+.08,t.add(e),e.add(Ae((n,i)=>{let r=s-.16,a=4;for(let o=0;o<=a;o++)n.add(le(.09,.58,.05),i.fence,o/a*r,.33,0);n.add(le(r,.07,.05),i.fenceDark,r/2,.2,-.04),n.add(le(r,.07,.05),i.fenceDark,r/2,.5,-.04),n.add(le(Math.hypot(r,.3),.06,.04),i.fenceDark,r/2,.35,-.06,0,0,Math.atan2(.3,r)),n.add(Oe(.04,.04,.1,8).rotateX(Math.PI/2),i.red,r-.06,.4,.06,0,0,0,!1)})),{root:t,leaf:e,set(n){e.rotation.y=-n*1.7}}}function Rd(){return Ae((s,t)=>{for(let e of[-1,1])for(let n of[-1,1])s.add(le(.1,2,.1),t.chairWhite,e*.45,1,n*.45,n*.08,0,-e*.08);s.add(le(1,.1,.9),t.chair,0,1.95,0),s.add(le(1,.7,.1),t.chair,0,2.35,-.42);for(let e=0;e<4;e++)s.add(le(.8,.06,.08),t.chairWhite,0,.35+e*.4,.5);s.add(Oe(.025,.025,1.2,6),t.chairWhite,.45,2.9,-.4),s.add(new $e(.4,.26).translate(.2,0,0),t.flag,.47,3.35,-.4,0,0,0,!1)},.02)}function Cd(s,t=0){return Ae((e,n)=>{if(s==="shell"){e.add(Me(1,.12,.05,.1),n.shell,0,.02,0,0,t,0);for(let i=-2;i<=2;i++)e.add(le(.012,.055,.16),n.shellDark,i*.04,.03,0,0,t+i*.25,0,!1)}else if(s==="star"){for(let i=0;i<5;i++){let r=i/5*Math.PI*2+t;e.add(qo(.05,.2,5).rotateZ(-Math.PI/2).translate(.1,0,0).scale(1,.5,1),n.star,0,.025,0,0,r,0)}e.add(Me(.06,1,.5,1),n.star,0,.025,0)}else if(s==="weed")for(let i=0;i<4;i++)e.add(le(.04,.02,.3),n.weed,0,.01,0,0,t+i*.9,0,!1);else s==="bucket"&&(e.add(Oe(.15,.11,.24,14),n.bucket,0,.12,0),e.add(new Vi(.15,.012,5,14,Math.PI),n.black,0,.24,0,0,t,0,!1),e.add(le(.06,.02,.45),n.spade,.25,.04,.05,0,.5,0),e.add(le(.14,.02,.16),n.spade,.35,.04,.24,0,.5,0))},.012)}function Id(s,t=.8){return Ae((e,n)=>{s.forEach((i,r)=>{if(e.add(le(t,.06,.2),r%2?n.wood:n.woodDark,i.x,i.y,i.z,0,i.a,(r%3-1)*.012),r%6===0||r===s.length-1)for(let a of[-1,1]){let o=Math.cos(i.a)*a*(t/2+.04),l=-Math.sin(i.a)*a*(t/2+.04);e.add(Oe(.045,.05,.22,7),n.woodDark,i.x+o,i.y+.02,i.z+l)}})},.014)}var l_=0,Jo=.26,Ji={wood:1.6,sand:1,soft:.62,water:.45,mud:.36},sh=-.09,$i=11,on=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function rh(s,t,e,n,i,r){let a=i-e,o=r-n,l=a*a+o*o,c=l?((s-e)*a+(t-n)*o)/l:0;c=Math.max(0,Math.min(1,c));let h=e+a*c,d=n+o*c;return{d:Math.hypot(s-h,t-d),t:c,x:h,z:d}}var $o=class{constructor(t){this.scene=t,this.group=new jt,t.add(this.group),this.level=null,this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.sandMat=Ct(16777215,{vertexColors:!0}),this.water=this.makeWater(),t.add(this.water)}coast(t,e){let n=Math.pow(t**4+e**4,.25),i=Math.atan2(e,t);return 7.05+.32*Math.sin(3*i+1)+.18*Math.sin(5*i+2.3)-n}baseHeight(t,e){let n=this.coast(t,e),i=.035*Math.sin(t*1.3+e*.4)*Math.cos(e*1.1-t*.3)+.02*Math.sin(t*3.1+1)*Math.sin(e*2.7);return-.9+1.06*on(-1.6,.6,n)+i*on(-.5,1,n)}heightAt(t,e){let n=this.baseHeight(t,e),i=this.level;if(i&&i.stream){let r=this.streamDist(t,e).d,a=i.stream.w;n=Math.min(n,-.38+(n+.38)*on(a*.42,a*1.08,r))}if(i&&i.pools)for(let r of i.pools){let a=Math.hypot((t-r.x)/r.rx,(e-r.z)/r.rz);n=Math.min(n,-.3+(n+.3)*on(.55,1.15,a))}if(i&&i.soft&&(n+=.16*(1-on(.25,1.15,this.patch(i.soft,t,e)))),i&&i.mud&&(n-=.025*(1-on(.7,1.05,this.patch(i.mud,t,e)))),i&&i.shallows){let r=on(.8,1.2,this.patch(i.shallows,t,e));n=sh+(n-sh)*r}return n}patch(t,e,n){let i=9;for(let r of t){let a=r.a||0,o=Math.cos(a),l=Math.sin(a),c=e-r.x,h=n-r.z,d=(c*o+h*l)/r.rx,u=(-c*l+h*o)/r.rz,f=Math.hypot(d,u)*(1+.07*Math.sin(3*Math.atan2(u,d)+r.x*2.1)+.04*Math.sin(5*Math.atan2(u,d)+r.z));f<i&&(i=f)}return i}onWalk(t,e,n=0){let i=this.level;if(!i||!i.walks)return!1;for(let r of i.walks)for(let a=0;a<r.pts.length-1;a++)if(rh(t,e,r.pts[a][0],r.pts[a][1],r.pts[a+1][0],r.pts[a+1][1]).d<(r.w||.8)/2+n)return!0;return!1}wading(t,e){let n=this.level;return!!(n&&n.shallows)&&this.patch(n.shallows,t,e)<1.12&&this.heightAt(t,e)>sh-.07}groundKind(t,e){for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return"wood";let n=this.level;return n?this.onWalk(t,e)?"wood":n.shallows&&this.patch(n.shallows,t,e)<1&&this.heightAt(t,e)<.02?"water":n.mud&&this.patch(n.mud,t,e)<1?"mud":n.soft&&this.patch(n.soft,t,e)<.95?"soft":"sand":"sand"}speedAt(t,e){let n=this.level;if(!n)return 1;for(let r of this.toggles)if(r.kind==="bridge"&&r.v>.98&&this.onDeck(r,t,e,0))return 1;if(n.walks&&this.onWalk(t,e))return Ji.wood;let i=1;return n.shallows&&(i=Math.min(i,Ji.water+(1-Ji.water)*on(.85,1.12,this.patch(n.shallows,t,e)))),n.mud&&(i=Math.min(i,Ji.mud+(1-Ji.mud)*on(.9,1.08,this.patch(n.mud,t,e)))),n.soft&&(i=Math.min(i,Ji.soft+(1-Ji.soft)*on(.8,1.05,this.patch(n.soft,t,e)))),i}groundAt(t,e){let n=this.heightAt(t,e);for(let i of this.toggles)if(i.kind==="bridge"&&i.v>.98&&this.onDeck(i,t,e,0))return Math.max(n,i.y+.16);return this.level&&this.level.walks&&this.onWalk(t,e,.05)?Math.max(n,.02)+.07:n}streamDist(t,e){let n=this.level.stream.pts,i={d:1e9};for(let r=0;r<n.length-1;r++){let a=rh(t,e,n[r][0],n[r][1],n[r+1][0],n[r+1][1]);a.d<i.d&&(i=a,i.i=r)}return i}onDeck(t,e,n,i){let r=e-t.x,a=n-t.z,o=r*t.dir[0]+a*t.dir[1],l=r*-t.dir[1]+a*t.dir[0];return o>-.2-i&&o<t.len+.2+i&&Math.abs(l)<t.width/2+i}inside(t,e,n=0){return this.coast(t,e)>n}walkable(t,e){for(let o of this.toggles)if(o.kind==="bridge"&&o.v>.98&&this.onDeck(o,t,e,-.12))return!0;if(this.coast(t,e)<.25)return!1;let n=Jo*.7,i=this.level,r=(o,l,c)=>this.heightAt(o,l)<c&&!(i.shallows&&this.wading(o,l));if(!(i.walks&&this.onWalk(t,e,-.1))&&(r(t,e,.045)||r(t+n,e,.03)||r(t-n,e,.03)||r(t,e+n,.03)||r(t,e-n,.03)))return!1;for(let o of this.kidBlocks)if((t-o.x)**2+(e-o.z)**2<(o.r+Jo)**2)return!1;let a=this.fence;if(a){let o=rh(t,e,a.a[0],a.a[1],a.b[0],a.b[1]);if(o.d<.1+Jo){let l=this.gate;if(!(Math.abs(o.t-a.gate)*a.len<a.gw/2-.12-Jo*.4&&l.v>.9))return!1}}return!0}load(t){this.level=t;for(let e of[...this.group.children])this.group.remove(e),e.traverse(n=>{n.geometry&&n.geometry.dispose()});this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.fence=null,this.gate=null,this.group.add(this.makeSand()),this.updateHeightTexture();for(let e of t.things)this.addThing(e);if(t.fence&&this.addFence(t.fence),t.walks)for(let e of t.walks)this.addWalk(e);this.addTufts(),this.batchStatics()}batchStatics(){let t=new Set;for(let l of this.toggles)(l.obj.root||l.obj).traverse(c=>t.add(c));this.group.updateMatrixWorld(!0);let e=new Ot().copy(this.group.matrixWorld).invert(),n=new Map,i=[],r=new Ot,a=new Nt,o=new D;this.group.traverse(l=>{if(!l.isMesh||t.has(l)||l.isInstancedMesh)return;let c=l.material,h,d,u;if(c===Ci(c.side))u="color",d=c;else if(jc(c))u="plain",d=Ci(c.side);else if(c.side===Le&&l.geometry.attributes.oNormal)u="outline",d=c;else return;h=(u==="outline"?"o":"c")+d.uuid,n.has(h)||n.set(h,{target:d,outline:u==="outline",geos:[],cast:!1,recv:!1});let f=n.get(h);r.multiplyMatrices(e,l.matrixWorld);let g=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();if(u==="plain"&&(g=Lr([[c,[{geo:g,matrix:null}]]])),g.applyMatrix4(r),u==="outline"){a.getNormalMatrix(r);let _=g.attributes.oNormal;for(let m=0;m<_.count;m++)o.fromBufferAttribute(_,m).applyMatrix3(a).normalize(),_.setXYZ(m,o.x,o.y,o.z)}for(let _ of Object.keys(g.attributes))["position","normal","color","oNormal"].includes(_)||g.deleteAttribute(_);f.geos.push(g),f.cast=f.cast||l.castShadow,f.recv=f.recv||l.receiveShadow||u!=="outline",i.push(l)});for(let l of i)l.parent.remove(l),l.geometry.dispose();for(let l of n.values()){let c=Dr(l.geos);for(let d of l.geos)d.dispose();let h=new $t(c,l.target);h.castShadow=l.cast,h.receiveShadow=!l.outline&&l.recv,l.outline&&(h.renderOrder=-1),h.name="statics",this.group.add(h)}}addThing(t){let e=this.heightAt(t.x,t.z),n=null;switch(t.t){case"rock":n=Md(t.r,Math.round(t.x*7+t.z*3)),this.kidBlocks.push({x:t.x,z:t.z,r:t.r*.95});break;case"castle":n=bd(),n.rotation.y=Math.atan2(1,1),this.kidBlocks.push({x:t.x,z:t.z,r:.48});break;case"palm":{n=wd(t.seed||0);let i=(t.seed||0)*1.7+.8;n.rotation.y=i,this.kidBlocks.push({x:t.x,z:t.z,r:.2});let r=.18+(t.seed||0)%3*.06,a=Math.sin(1.2)*r*2.4,o=t.x+Math.cos(i)*a,l=t.z-Math.sin(i)*a;this.gullBlocks.push({x:o,z:l,r:1.15,h:3.4,on:()=>!0});break}case"lifeguard":n=Rd(),n.rotation.y=Math.PI/4,this.kidBlocks.push({x:t.x,z:t.z,r:.7}),this.gullBlocks.push({x:t.x,z:t.z,r:.9,h:3.5,on:()=>!0});break;case"deco":n=Cd(t.k,t.x*3+t.z),t.k==="bucket"&&this.kidBlocks.push({x:t.x,z:t.z,r:.18});break;case"umbrella":{let i=Sd(t.c||0);n=i.root,this.kidBlocks.push({x:t.x,z:t.z,r:.08});let r={kind:"umbrella",x:t.x,z:t.z,y:e,obj:i,on:!!t.open,v:t.open?1:0,tapR:1.1,tapY:1.6};i.set(r.v),this.toggles.push(r),this.gullBlocks.push({x:t.x,z:t.z,r:1.35,h:2.7,on:()=>r.v>.5,soft:()=>r.v});break}case"bridge":{let i=this.streamDist(t.x,t.z),r=this.level.stream.pts,a=i.i,o=r[a+1][0]-r[a][0],l=r[a+1][1]-r[a][1],c=Math.hypot(o,l);o/=c,l/=c;let h=-l,d=o;h+d>0&&(h=-h,d=-d);let u=t.len||2.6,f=1,g=i.x-h*u/2,_=i.z-d*u/2,m=Td(u,f);n=m.root,n.position.set(g,0,_),n.rotation.y=Math.atan2(h,d);let p=Math.max(this.heightAt(g,_),this.heightAt(g+h*u,_+d*u),.06)-.02;n.position.y=p;let M={kind:"bridge",x:g,z:_,y:p,dir:[h,d],len:u,width:f,obj:m,on:!!t.down,v:t.down?1:0,tapR:1.4,tapY:.3,tapX:i.x,tapZ:i.z};m.set(M.v),this.toggles.push(M),this.group.add(n);return}}n&&(n.position.set(t.x,e,t.z),this.group.add(n))}addFence(t){let[e,n]=t.a,[i,r]=t.b,a=Math.hypot(i-e,r-n),o=(i-e)/a,l=(r-n)/a,c=Math.atan2(-l,o);this.fence={a:t.a,b:t.b,gate:t.gate,gw:t.gw,len:a};let h=t.gate*a-t.gw/2,d=t.gate*a+t.gw/2;for(let[m,p]of[[0,h],[d,a]]){if(p-m<.2)continue;let M=(m+p)/2,E=Ed(p-m),v=e+o*M,T=n+l*M;E.position.set(v,this.heightAt(v,T),T),E.rotation.y=c,this.group.add(E)}let u=Ad(t.gw),f=e+o*t.gate*a,g=n+l*t.gate*a;u.root.position.set(f,this.heightAt(f,g),g),u.root.rotation.y=c,this.group.add(u.root);let _={kind:"gate",x:f,z:g,y:this.heightAt(f,g),obj:u,on:!1,v:0,tapR:1.1,tapY:.4};u.set(0),this.toggles.push(_),this.gate=_}addWalk(t){let e=[];for(let i=0;i<t.pts.length-1;i++){let[r,a]=t.pts[i],[o,l]=t.pts[i+1],c=Math.hypot(o-r,l-a),h=Math.max(1,Math.round(c/.24)),d=Math.atan2(o-r,l-a);for(let u=i?1:0;u<=h;u++){let f=r+(o-r)*u/h,g=a+(l-a)*u/h;e.push({x:f,z:g,a:d,y:Math.max(this.heightAt(f,g),.02)+.04})}}let n=Id(e,t.w||.8);n.traverse(i=>{i.isMesh&&(i.castShadow=!1)}),this.group.add(n)}addTufts(){let t=Ct(9225829,{side:ye}),e=Ct(6199882,{side:ye}),n=new Bi(.05,.4,3).translate(0,.2,0),i=11,r=()=>(i=i*16807%2147483647)/2147483647,a=[],o=[];for(let l=0;l<60;l++){let c=r()*Math.PI*2,h=Math.cos(c)*6.3,d=Math.sin(c)*6.3;if(h+d>1)continue;let u=0;for(;this.coast(h*(1+u),d*(1+u))>.9&&u<.4;)u+=.02;let f=h*(1+u),g=d*(1+u);if(!(this.heightAt(f,g)<.1))for(let _=0;_<4;_++){let m=n.clone().rotateZ((r()-.5)*.7).rotateY(r()*6).translate(f+(r()-.5)*.25,this.heightAt(f,g)-.02,g+(r()-.5)*.25);(_%2?a:o).push(m)}}for(let[l,c]of[[a,t],[o,e]]){if(!l.length)continue;let h=c_(l),d=new $t(h,c);d.castShadow=!0,this.group.add(d)}}makeSand(){let e=new $e($i*2,$i*2,176,176).rotateX(-Math.PI/2),n=e.attributes.position,i=new Float32Array(n.count*3),r=new vt(15323030),a=new vt(13808762),o=new vt(12162654),l=new vt(13217914),c=new vt,h=new vt,d=new vt(7228462),u=new vt(9924680),f=new vt(9139552),g=new vt(16180148),_=new vt(14862220);for(let p=0;p<n.count;p++){let M=n.getX(p),E=n.getZ(p),v=this.heightAt(M,E);n.setY(p,v),v>.16?c.copy(r):v>.05?c.copy(a).lerp(r,(v-.05)/.11):v>0?c.copy(o).lerp(a,v/.05):c.copy(l).lerp(o,Math.max(0,1+v/.25));let T=this.level;if(T.soft){let x=1-on(.7,1.05,this.patch(T.soft,M,E));x>0&&(h.copy(g).lerp(_,Math.sin(M*7+E*5+Math.sin(E*3)*1.5)>.55?1:0),c.lerp(h,x))}if(T.mud){let x=this.patch(T.mud,M,E);if(x<1.06){h.copy(u).lerp(d,on(.95,.55,x));let w=Math.sin(M*4.1+1.3)*Math.sin(E*3.7-.4);x<.8&&w>.72&&h.copy(f),c.lerp(h,1-on(.97,1.06,x))}}let b=Math.sin(M*12.9898+E*78.233)*43758.5453,A=1-(b-Math.floor(b))*.05;i[p*3]=c.r*A,i[p*3+1]=c.g*A,i[p*3+2]=c.b*A}e.setAttribute("color",new he(i,3)),e.computeVertexNormals();let m=new $t(e,this.sandMat);return m.receiveShadow=!0,m}makeWater(){this.hData=new Uint8Array(256*256*4),this.hTex=new Qn(this.hData,256,256,We),this.hTex.magFilter=this.hTex.minFilter=Pe,this.hTex.needsUpdate=!0,this.waterUniforms={uTime:{value:0},uH:{value:this.hTex},uExt:{value:$i},uTint:{value:new vt(1,1,1)},uDeep:{value:new vt(4169680)},uShallow:{value:new vt(8378086)},uFoam:{value:new vt(16645366)}};let e=new Ke({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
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
          a = max(a, foam);
          gl_FragColor = vec4(c * uTint, a);
        }`}),n=new $t(new $e(400,400).rotateX(-Math.PI/2),e);return n.position.y=l_,n.renderOrder=2,n}updateHeightTexture(){let e=this.hData;for(let n=0;n<256;n++)for(let i=0;i<256;i++){let r=-$i+(i+.5)/256*2*$i,a=-$i+(n+.5)/256*2*$i,o=this.heightAt(r,a),l=Math.max(0,Math.min(255,Math.round((o+1.1)/1.6*255))),c=(n*256+i)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}this.hTex.needsUpdate=!0}update(t,e,n){this.waterUniforms.uTime.value=e,this.waterUniforms.uTint.value.copy(n);let i=!1;for(let r of this.toggles){let a=r.on?1:0;if(Math.abs(r.v-a)>.001){let o=r.kind==="umbrella"?r.on?3.2:2.2:r.kind==="bridge"?1.6:2.2;r.v+=Math.sign(a-r.v)*Math.min(Math.abs(a-r.v),t*o);let l=r.v;r.kind==="umbrella"&&r.on&&(l=Math.min(1.08,l*1.08-(l>.9?(l-.9)*.8:0))),r.obj.set(l),i=!0,Math.abs(r.v-a)<=.001&&(r.v=a,r.obj.set(a),r.settled=!0)}}return i}};function c_(s){let t=0;for(let a of s)t+=(a.index?a.toNonIndexed():a).attributes.position.count;let e=new Float32Array(t*3),n=new Float32Array(t*3),i=0;for(let a of s)a.index&&(a=a.toNonIndexed()),a.computeVertexNormals(),e.set(a.attributes.position.array,i*3),n.set(a.attributes.normal.array,i*3),i+=a.attributes.position.count;let r=new oe;return r.setAttribute("position",new he(e,3)),r.setAttribute("normal",new he(n,3)),r}var wt=Math.round(75),Ko=class{constructor(t){this.world=t,this.n=wt,this.open=new Uint8Array(wt*wt),this.best=new Uint8Array(wt*wt),this.cost=new Float32Array(wt*wt).fill(1)}cx(t){return Math.floor((t- -7.5)/.2)}wx(t){return-7.5+(t+.5)*.2}rebuild(){let t=this.world;for(let n=0;n<wt;n++)for(let i=0;i<wt;i++)this.cost[n*wt+i]=1/t.speedAt(this.wx(i),this.wx(n));this.fill(this.open);let e=[];for(let n of this.world.toggles)(n.kind==="bridge"||n.kind==="gate")&&(e.push([n,n.v]),n.v=1);this.fill(this.best);for(let[n,i]of e)n.v=i}fill(t){let e=this.world;for(let n=0;n<wt;n++)for(let i=0;i<wt;i++)t[n*wt+i]=e.walkable(this.wx(i),this.wx(n))?1:0}free(t,e,n=this.open){let i=this.cx(t),r=this.cx(e);return i<0||r<0||i>=wt||r>=wt?!1:n[r*wt+i]===1}nearestFree(t,e,n=this.open,i=18){let r=this.cx(t),a=this.cx(e),o=null,l=1e9;for(let c=0;c<=i;c++){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){if(Math.max(Math.abs(d),Math.abs(h))!==c)continue;let u=r+d,f=a+h;if(u<0||f<0||u>=wt||f>=wt||n[f*wt+u]!==1)continue;let g=d*d+h*h;g<l&&(l=g,o=[this.wx(u),this.wx(f)])}if(o)return o}return null}clear(t,e,n,i,r=this.open){let a=Math.hypot(n-t,i-e),o=Math.max(1,Math.ceil(a/(.2*.2)));for(let l=1;l<=o;l++){let c=l/o;if(!this.free(t+(n-t)*c,e+(i-e)*c,r))return!1}return!0}path(t,e,n,i,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[n,i];if(!this.free(n,i,r)&&(o=this.nearestFree(n,i,r),!o))return null;if(this.clear(a[0],a[1],o[0],o[1],r))return[o];let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*wt+l,f=d*wt+h,g=new Float32Array(wt*wt).fill(1e9),_=new Int32Array(wt*wt).fill(-1),m=new Uint8Array(wt*wt),p=new jo,M=w=>{let R=w%wt,P=w/wt|0,L=Math.abs(R-h),O=Math.abs(P-d);return Math.max(L,O)+.4142*Math.min(L,O)};g[u]=0,p.push(u,M(u));let E=!1;for(;p.size;){let w=p.pop();if(m[w])continue;if(w===f){E=!0;break}m[w]=1;let R=w%wt,P=w/wt|0;for(let L=-1;L<=1;L++)for(let O=-1;O<=1;O++){if(!O&&!L)continue;let C=R+O,U=P+L;if(C<0||U<0||C>=wt||U>=wt)continue;let X=U*wt+C;if(r[X]!==1||m[X]||O&&L&&(r[P*wt+C]!==1||r[U*wt+R]!==1))continue;let Y=g[w]+(O&&L?1.4142:1);Y<g[X]&&(g[X]=Y,_[X]=w,p.push(X,Y+M(X)))}}if(!E)return null;let v=[];for(let w=f;w!==-1&&w!==u;w=_[w])v.push([this.wx(w%wt),this.wx(w/wt|0)]);v.reverse(),v[v.length-1]=o;let T=[],b=a[0],A=a[1],x=0;for(;x<v.length;){let w=x;for(let R=v.length-1;R>x;R--)if(this.clear(b,A,v[R][0],v[R][1],r)){w=R;break}T.push(v[w]),b=v[w][0],A=v[w][1],x=w+1}return T}costAt(t,e){let n=Math.min(wt-1,Math.max(0,this.cx(t))),i=Math.min(wt-1,Math.max(0,this.cx(e)));return this.cost[i*wt+n]}segTime(t,e,n,i){let r=Math.hypot(n-t,i-e);if(r<1e-6)return 0;let a=Math.max(1,Math.ceil(r/(.2*.5))),o=0;for(let l=0;l<a;l++){let c=(l+.5)/a;o+=this.costAt(t+(n-t)*c,e+(i-e)*c)}return o*r/a}pathTime(t,e,n){if(!n)return 1/0;let i=0,r=t,a=e;for(let o of n)i+=this.segTime(r,a,o[0],o[1]),r=o[0],a=o[1];return i}fastPath(t,e,n,i,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[n,i];if(!this.free(n,i,r)&&(o=this.nearestFree(n,i,r),!o))return null;let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*wt+l,f=d*wt+h,g=this.cost,_=1;for(let P=0;P<g.length;P++)g[P]<_&&(_=g[P]);let m=new Float32Array(wt*wt).fill(1e9),p=new Int32Array(wt*wt).fill(-1),M=new Uint8Array(wt*wt),E=new jo,v=P=>{let L=P%wt,O=P/wt|0,C=Math.abs(L-h),U=Math.abs(O-d);return(Math.max(C,U)+.4142*Math.min(C,U))*_};m[u]=0,E.push(u,v(u));let T=!1;for(;E.size;){let P=E.pop();if(M[P])continue;if(P===f){T=!0;break}M[P]=1;let L=P%wt,O=P/wt|0;for(let C=-1;C<=1;C++)for(let U=-1;U<=1;U++){if(!U&&!C)continue;let X=L+U,Y=O+C;if(X<0||Y<0||X>=wt||Y>=wt)continue;let et=Y*wt+X;if(r[et]!==1||M[et]||U&&C&&(r[O*wt+X]!==1||r[Y*wt+L]!==1))continue;let B=m[P]+(U&&C?1.4142:1)*(g[P]+g[et])*.5;B<m[et]&&(m[et]=B,p[et]=P,E.push(et,B+v(et)))}}if(!T)return null;let b=[a],A=[];for(let P=f;P!==-1&&P!==u;P=p[P])A.push([this.wx(P%wt),this.wx(P/wt|0)]);A.reverse(),A.length?A[A.length-1]=o:A.push(o),b.push(...A);let x=[0];for(let P=1;P<b.length;P++)x.push(x[P-1]+this.segTime(b[P-1][0],b[P-1][1],b[P][0],b[P][1]));let w=[],R=0;for(;R<b.length-1;){let P=b.length-1;for(;P>R+1&&!(this.clear(b[R][0],b[R][1],b[P][0],b[P][1],r)&&this.segTime(b[R][0],b[R][1],b[P][0],b[P][1])<=x[P]-x[R]+.02);P--);w.push(b[P]),R=P}return w}length(t,e,n){if(!n)return 1/0;let i=0,r=t,a=e;for(let o of n)i+=Math.hypot(o[0]-r,o[1]-a),r=o[0],a=o[1];return i}},jo=class{constructor(){this.k=[],this.p=[]}get size(){return this.k.length}push(t,e){let n=this.k,i=this.p,r=n.length;for(n.push(t),i.push(e);r>0;){let a=r-1>>1;if(i[a]<=e)break;n[r]=n[a],i[r]=i[a],r=a}n[r]=t,i[r]=e}pop(){let t=this.k,e=this.p,n=t[0],i=t.pop(),r=e.pop();if(t.length){let a=0;for(;;){let o=2*a+1,l=o+1,c=a,h=r;if(o<t.length&&e[o]<h&&(c=o,h=e[o]),l<t.length&&e[l]<h&&(c=l,h=e[l]),c===a)break;t[a]=t[c],e[a]=e[c],a=c}t[a]=i,e[a]=r}return n}};var ni=2.4,h_=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Qo=class{constructor(t,e,n,i){this.world=e,this.grid=n,this.audio=i,this.m=yd(),this.root=this.m.root,this.root.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(this.root),this.pos=new D,this.heading=Math.PI*1.25,this.speed=0,this.path=[],this.goal=null,this.phase=0,this.lastStep=0,this.mood=null,this.moodT=0,this.holding=null,this.slipT=0,this.avoid=[],this.ground="sand"}get busy(){return this.slipT>0||this.mood==="wipe"}slip(){if(this.slipT>0)return;this.slipT=.85;let t=Math.max(this.speed,1.2)*1.25;this.slideX=Math.sin(this.heading)*t,this.slideZ=Math.cos(this.heading)*t,this.mood=null}place(t,e){let n=this.grid.nearestFree(t,e)||[t,e];this.pos.set(n[0],this.world.groundAt(n[0],n[1]),n[1]),this.path=[],this.goal=null,this.speed=0,this.heading=Math.atan2(-1,-1),this.mood=null,this.sync()}walkTo(t,e){let n=this.grid.path(this.pos.x,this.pos.z,t,e);return!n||!n.length?!1:(this.path=n,this.goal=n[n.length-1],!0)}stop(){this.path=[],this.goal=null}get moving(){return this.path.length>0}remaining(){return this.path.length?this.grid.length(this.pos.x,this.pos.z,this.path):0}replan(){if(this.goal){let t=this.goal;this.walkTo(t[0],t[1])||this.stop()}}setMood(t,e=1.6){this.mood=t,this.moodT=e}update(t,e){if(this.slipT>0)return this.slipping(t,e);let n=0,i=0,r=0;if(this.path.length&&!this.mood){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);for(let m of this.avoid){let p=m.x-this.pos.x,M=m.z-this.pos.z,E=Math.hypot(p,M);if(E>.85||E<.001||(p*f+M*g)/Math.max(_,.001)<-.15)continue;let T=Math.sign(p*g-M*f)||1,b=(.85-E)/.85*1.6;i+=g/Math.max(_,.001)*T*b-p/E*b*.6,r+=-f/Math.max(_,.001)*T*b-M/E*b*.6}if(_<(i||r?.22:.06))this.path.shift(),this.path.length||(this.goal=null);else{n=ni*this.world.speedAt(this.pos.x,this.pos.z)*Math.min(1,.35+_*1.2+(this.path.length>1?1:0));let p=Math.atan2(f,g)-this.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.heading+=p*Math.min(1,t*12),n*=1-Math.min(.7,Math.abs(p)/Math.PI)}}if(this.speed+=(n-this.speed)*Math.min(1,t*10),this.speed>.01&&this.path.length){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);if(i||r){f=f/_+i,g=g/_+r;let v=Math.hypot(f,g)||1;f/=v,g/=v,_=Math.max(_,.3)}else f/=_,g/=_;let m=Math.min(_,this.speed*t),p=this.pos.x+f*m,M=this.pos.z+g*m;(i||r)&&(this.heading+=h_(Math.atan2(f,g)-this.heading)*Math.min(1,t*8));let E=this.grid;E.free(p,M)||!E.free(this.pos.x,this.pos.z)?(this.pos.x=p,this.pos.z=M,this.blocked=0):E.free(p,this.pos.z)?this.pos.x=p:E.free(this.pos.x,M)?this.pos.z=M:++this.blocked>3?(this.blocked=0,this.stop()):this.replan()}else this.path.length||(this.speed*=.8);let a=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(a-this.pos.y)*Math.min(1,t*14);let o=Math.min(1,this.speed/ni),l=this.ground==="mud"||this.ground==="water";this.phase+=t*(4+7*o)*(o>.05?1:0);let c=Math.sin(this.phase*1.5)*.65*(l&&o>.05?Math.min(1,o*2.2):o),h=this.m;h.legs[0].rotation.x=c,h.legs[1].rotation.x=-c,h.arms[0].rotation.x=-c*.8,h.arms[1].rotation.x=c*.8,h.arms[0].rotation.z=-.35,h.arms[1].rotation.z=.35,h.body.position.y=Math.abs(Math.cos(this.phase*1.5))*.05*o,h.body.rotation.z=Math.sin(this.phase*1.5)*.05*o,h.head.rotation.y=0,h.head.rotation.x=0;let d=Math.floor(this.phase*1.5/Math.PI);if(o>.25&&d!==this.lastStep&&(this.lastStep=d,this.ground=this.world.groundKind(this.pos.x,this.pos.z),this.audio.step(this.ground)),o<.05&&!this.mood&&(h.body.position.y=Math.sin(e*2.2)*.008,h.head.rotation.y=Math.sin(e*.7)*.25),this.mood){this.moodT-=t;let u=e*9;if(this.mood==="cheer")h.body.position.y=Math.abs(Math.sin(u*.7))*.16,h.arms[0].rotation.z=-2.7,h.arms[1].rotation.z=2.7,h.arms[0].rotation.x=h.arms[1].rotation.x=0,h.legs[0].rotation.x=h.legs[1].rotation.x=0,this.holding&&this.holding.position.set(this.pos.x,this.pos.y+1.25+h.body.position.y,this.pos.z);else if(this.mood==="wave")h.arms[1].rotation.z=2.4+Math.sin(u)*.45,h.head.rotation.x=-.25;else if(this.mood==="shrug"){let f=Math.sin(Math.min(1,(1.6-this.moodT)*2)*Math.PI);h.arms[0].rotation.z=-.35-f*.9,h.arms[1].rotation.z=.35+f*.9,h.body.position.y=-f*.03,h.head.rotation.z=f*.15}else this.mood==="wipe"?(h.arms[0].rotation.x=h.arms[1].rotation.x=-2.2+Math.sin(u*1.3)*.25,h.arms[0].rotation.z=-.5,h.arms[1].rotation.z=.5,h.head.rotation.y=Math.sin(u*.9)*.35,h.legs[0].rotation.x=h.legs[1].rotation.x=0):this.mood==="dance"&&(h.body.rotation.z=Math.sin(u*.6)*.22,h.body.position.y=Math.abs(Math.sin(u*.6))*.12,h.arms[0].rotation.z=-1.6-Math.sin(u*.6)*.8,h.arms[1].rotation.z=1.6-Math.sin(u*.6)*.8,this.heading+=t*3);this.moodT<=0&&(this.mood=null,h.head.rotation.z=0,h.body.rotation.z=0)}return this.sync(),!0}slipping(t,e){this.slipT-=t;let n=Math.max(0,this.slipT/.85),i=this.pos.x+this.slideX*n*t,r=this.pos.z+this.slideZ*n*t;this.grid.free(i,r)&&(this.pos.x=i,this.pos.z=r),this.heading+=t*13*n+t*2,this.speed=0;let o=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,t*14);let l=this.m;return l.arms[0].rotation.z=-1.5,l.arms[1].rotation.z=1.5,l.arms[0].rotation.x=l.arms[1].rotation.x=0,l.legs[0].rotation.x=.4,l.legs[1].rotation.x=-.4,l.body.rotation.z=Math.sin(e*20)*.18*n,l.body.position.y=0,this.slipT<=0&&(this.slipT=0,l.body.rotation.z=0,this.replan()),this.sync(),!0}sync(){this.root.position.copy(this.pos),this.root.rotation.y=this.heading}};var tl=(s=0)=>(t,e)=>t+e<s,pn=[{name:"First Beach",kid:{x:4.2,z:4.2},gulls:[{x:-9.5,z:-5},{x:-8.2,z:-8.2},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-1.4,z:-2.2,open:!1,c:0},{t:"rock",x:.2,z:1.6,r:.55},{t:"rock",x:-2.6,z:-.6,r:.45},{t:"rock",x:2.2,z:-3.1,r:.5},{t:"deco",k:"bucket",x:3.2,z:1.2},{t:"deco",k:"star",x:-1.2,z:3.6},{t:"deco",k:"shell",x:-4.2,z:1.8},{t:"deco",k:"shell",x:1.4,z:-1},{t:"deco",k:"weed",x:-3.6,z:-4}],spawn:{near:3.5,far:8}},{name:"Castles",kid:{x:4.4,z:4},gulls:[{x:-9.6,z:-5.6},{x:-8.5,z:-9},{x:-5.4,z:-9.8}],things:[{t:"castle",x:-5,z:3.6},{t:"castle",x:-4,z:2.7},{t:"castle",x:-3,z:1.8},{t:"castle",x:-.6,z:-.4},{t:"castle",x:.4,z:-1.3},{t:"castle",x:1.4,z:-2.2},{t:"castle",x:3.8,z:-4.4},{t:"castle",x:4.8,z:-5.3},{t:"palm",x:-2.2,z:-2.8},{t:"palm",x:2.6,z:2.4,seed:2},{t:"rock",x:-4.6,z:-1.4,r:.5},{t:"rock",x:.8,z:-5,r:.45},{t:"deco",k:"star",x:1.8,z:4.4},{t:"deco",k:"shell",x:-3.4,z:-4.6},{t:"deco",k:"bucket",x:-1,z:2}],mud:[{x:-1.75,z:.75,rx:1.5,rz:1,a:.83},{x:2,z:.5,rx:1.4,rz:.95,a:.4},{x:-3.6,z:-2.6,rx:1.2,rz:.85,a:-.5}],spawn:{near:4,far:9,prefer:tl(-.5),preferChance:.75}},{name:"The Stream",kid:{x:4,z:4.4},gulls:[{x:-9.5,z:-6.5},{x:-7.6,z:-9.2},{x:-4.6,z:-9.8}],stream:{pts:[[-9,8.5],[-4.5,4.6],[-1.6,1.4],[1.4,-1],[4.4,-4.6],[9,-8.5]],w:.95},things:[{t:"bridge",x:.1,z:.25,len:2.7},{t:"rock",x:2.6,z:1.6,r:.5},{t:"rock",x:-3.6,z:-2.4,r:.55},{t:"rock",x:-.8,z:-4.6,r:.45},{t:"palm",x:4.6,z:.6,seed:1},{t:"deco",k:"weed",x:-2,z:3},{t:"deco",k:"star",x:-4.6,z:-.6},{t:"deco",k:"shell",x:2,z:-4.4}],shallows:[{x:2.95,z:-2.8,rx:1.45,rz:.62,a:.69}],mud:[{x:-2.6,z:-1.2,rx:1.4,rz:.95,a:.7},{x:1.6,z:2.4,rx:1,rz:.75,a:-.8}],spawn:{near:4,far:9.5,prefer:tl(-1.6),preferChance:.8}},{name:"Umbrellas",kid:{x:4.4,z:4.4},gulls:[{x:-9.5,z:-5},{x:-7.6,z:-7.6},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-2,z:.4,open:!1,c:0},{t:"umbrella",x:.6,z:-2.4,open:!1,c:1},{t:"umbrella",x:-3.4,z:-3.6,open:!1,c:2},{t:"rock",x:1.6,z:1.8,r:.5},{t:"castle",x:-.6,z:3.2},{t:"castle",x:3,z:-.8},{t:"deco",k:"bucket",x:-.7,z:-2.9},{t:"deco",k:"star",x:2.6,z:-3.6},{t:"deco",k:"shell",x:-4.4,z:1.2}],walks:[{pts:[[3.7,2.3],[.6,-.2],[-3.2,-1.6]],w:.8}],soft:[{x:-2.8,z:2.2,rx:1.6,rz:1,a:-.6},{x:1.8,z:-3.9,rx:1.5,rz:.95,a:-.7}],spawn:{near:4,far:9}},{name:"Garden Gate",kid:{x:4.6,z:4.6},gulls:[{x:-9.5,z:-4.5},{x:-7.4,z:-7.4},{x:-4.5,z:-9.5}],stream:{pts:[[-9,12.2],[-3.4,6.4],[.6,2.6],[3.8,-.4],[6.4,-3],[12,-8.5]],w:.85},fence:{a:[-7.2,3.4],b:[3.4,-7.2],gate:.5,gw:1.5},things:[{t:"bridge",x:1.95,z:1.3,len:2.5},{t:"lifeguard",x:-4.2,z:-4.4},{t:"palm",x:-.4,z:4.6,seed:2},{t:"rock",x:.4,z:-.6,r:.45},{t:"rock",x:-1.6,z:-3.8,r:.5},{t:"deco",k:"shell",x:4.8,z:1.4},{t:"deco",k:"star",x:-2.6,z:-1.6},{t:"deco",k:"weed",x:1.6,z:-4.4}],walks:[{pts:[[.7,.2],[-1.4,-1.4]],w:.8}],mud:[{x:-1.9,z:1,rx:1.3,rz:.95,a:.8},{x:1,z:-1.9,rx:1.3,rz:.95,a:.8}],soft:[{x:-1.2,z:-5.6,rx:1.7,rz:1,a:.3},{x:-5.6,z:-1.4,rx:1,rz:1.6,a:.2}],spawn:{near:4,far:10,prefer:tl(-4.4),preferChance:.7}},{name:"Windy Day",kid:{x:4.2,z:4.4},gulls:[{x:-9.5,z:-7.5},{x:-7.5,z:-9.5},{x:-10,z:-2.5}],wind:{x:.9,z:-.9,strength:1.5,gust:.8},stream:{pts:[[-9,8.2],[-4.2,4],[-1.2,1.4],[1.6,-1.6],[4.6,-4.2],[9,-8.6]],w:.9},pools:[{x:-3.8,z:-1.8,rx:.9,rz:.7}],things:[{t:"bridge",x:.35,z:-.05,len:2.7},{t:"umbrella",x:-1.8,z:-2.6,open:!1,c:3},{t:"umbrella",x:-4.2,z:.6,open:!1,c:0},{t:"umbrella",x:.8,z:-4.6,open:!1,c:1},{t:"palm",x:3.6,z:.6},{t:"rock",x:1.6,z:3.2,r:.5},{t:"castle",x:-2.6,z:-5},{t:"deco",k:"star",x:3,z:-2},{t:"deco",k:"shell",x:-5,z:-3.8},{t:"deco",k:"bucket",x:2.6,z:2}],shallows:[{x:-2.7,z:2.7,rx:1.4,rz:.6,a:.86}],mud:[{x:-.3,z:-2.7,rx:1.3,rz:.9,a:.5},{x:2.6,z:-4.4,rx:1.2,rz:.8,a:-.6},{x:-5,z:.9,rx:1,rz:.75,a:.9}],soft:[{x:-4.8,z:-3.4,rx:1.3,rz:.9,a:.5}],spawn:{near:4,far:10,prefer:tl(-1.8),preferChance:.75}}],u_=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:3,speed:1.03,poop:4,aim:0,block:0,shoo:!1,dive:.25},{gulls:4,speed:1.06,poop:4,aim:0,block:0,shoo:!0,dive:.3},{gulls:4,speed:1.09,poop:5,aim:.45,block:0,shoo:!0,dive:.35},{gulls:5,speed:1.12,poop:5,aim:.5,block:.5,shoo:!0,dive:.4},{gulls:5,speed:1.15,poop:6,aim:.6,block:.6,shoo:!0,dive:.45}];function ah(s,t){return t?{gulls:Math.min(6,5+t),speed:Math.min(1.3,1.15+.05*t),poop:Math.min(9,6+t),aim:Math.min(.8,.6+.1*t),block:Math.min(.8,.6+.1*t),shoo:!0,dive:Math.min(.6,.45+.05*t),n:s+6*t}:{...u_[s],n:s}}var Pd=[{x:-7,z:-3},{x:-3,z:-7},{x:-6.6,z:-6.6}];var Ld=9,d_=16,f_=9,p_=`
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;function m_(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");if(!t||!t.beginPath)return null;t.translate(64,64);let e=(n,i,r,a)=>{t.beginPath();for(let o=0;o<=i;o++){let l=o/i*Math.PI*2,c=n*(1+r*Math.sin(l*5+a)*Math.cos(l*3-a));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}t.closePath()};t.lineWidth=5,t.strokeStyle="#2a2118",t.fillStyle="#fbfaf4",e(40,60,.18,1.3),t.fill(),t.stroke();for(let[n,i,r]of[[44,-10,9],[-38,26,7],[12,46,8],[-30,-38,6]])t.beginPath(),t.arc(n,i,r,0,Math.PI*2),t.fill(),t.stroke();return t.fillStyle="#d8dccf",e(20,40,.25,4.1),t.fill(),t.fillStyle="#8a8f7a",t.beginPath(),t.arc(4,-2,6,0,Math.PI*2),t.fill(),new xi(s)}var g_=s=>{let t=[];for(let e=0;e<24;e++){let n=e/24*Math.PI*2,i=40*(1+.2*Math.sin(n*5+s)*Math.cos(n*3-s));t.push(`${(50+Math.cos(n)*i).toFixed(1)},${(50+Math.sin(n)*i).toFixed(1)}`)}return`<svg viewBox="0 0 100 100"><polygon points="${t.join(" ")}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44+s*3)%60+20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`},Ur=class s{constructor(t,e,n,i){this.scene=t,this.world=e,this.audio=n,this.fx=i,this.drops=[],this.splats=[],this.tex=m_(),this.splatGeo=new $e(.62,.62).rotateX(-Math.PI/2);let r=document.createElement("style");r.textContent=p_,document.head.appendChild(r),this.eyes=document.createElement("div"),this.eyes.id="eyes",document.body.appendChild(this.eyes),this.eyesT=0,this.onSplat=null}clear(){for(let t of this.drops)this.scene.remove(t.m),this.scene.remove(t.sh),t.sh.material.dispose();for(let t of this.splats)this.scene.remove(t.m),t.m.material.dispose();this.drops=[],this.splats=[]}static fallTime(t){return Math.sqrt(2*Math.max(.2,t)/Ld)}drop(t,e,n,i,r,a=0){let o=Math.max(this.world.heightAt(t,n),0),l=s.fallTime(e-o),c=t+i*l,h=n+r*l;this.dropProto||(this.dropProto=Ae((f,g)=>{f.add(Me(.09,1,1.25,1),g.white,0,0,0),f.add(Me(.035),g.rockDark,.03,.04,.06,0,0,0,!1)},.012));let d=this.dropProto.clone();d.position.set(t,e,n),this.scene.add(d);let u=Nr(.26,0);u.position.set(c,Math.max(this.world.heightAt(c,h),0)+.02,h),this.scene.add(u),this.drops.push({m:d,sh:u,x:t,y:e,z:n,vx:i,vz:r,vy:0,t:0,T:l,lx:c,lz:h}),this.audio.poopWhistle(l,a)}splatAt(t,e,n){for(let i of this.splats)if(i.t>.15&&Math.hypot(i.x-t,i.z-e)<n)return i;return null}smear(t){t.gone=!0,t.life=Math.min(t.life,t.t+.35),this.fx.burst(t.x,t.y+.05,t.z,6,16513780)}eyesHit(){this.eyes.innerHTML="";let t=3+Math.floor(Math.random()*2);for(let e=0;e<t;e++){let n=22+Math.random()*14,i=12+Math.random()*64,r=10+Math.random()*56,a=document.createElement("div");a.innerHTML=g_(e*2.3+Math.random()*3);let o=a.firstElementChild;o&&(o.style.cssText=`left:${i}vw;top:${r}vh;width:${n}vmin;height:${n}vmin;transform:rotate(${(Math.random()*60-30).toFixed(0)}deg)`,this.eyes.appendChild(o))}this.eyes.classList.remove("wipe"),this.eyes.classList.add("on"),this.eyesT=1.9}update(t,e){let n=[],i=this.world;for(let r=this.drops.length-1;r>=0;r--){let a=this.drops[r];a.t+=t,a.vy-=Ld*t,a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,a.m.position.set(a.x,a.y,a.z),a.m.rotation.x+=t*4;let o=Math.min(1,a.t/a.T);a.sh.material.opacity=.12+.3*o,a.sh.scale.setScalar(.5+.7*o);let l=null;for(let h of i.gullBlocks)if(h.on()&&Math.hypot(a.x-h.x,a.z-h.z)<h.r&&a.y<(h.h||2.2)+.1&&a.y>(h.h||2.2)-.5){l="shield";break}!l&&e&&a.y<e.pos.y+1.05&&a.y>e.pos.y+.4&&Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<.42&&(l="kid");let c=i.heightAt(a.x,a.z);if(!l&&a.y<=Math.max(c,0)+.03&&(l=c>.02?"splat":"sea"),!!l){if(this.scene.remove(a.m),this.scene.remove(a.sh),a.sh.material.dispose(),this.drops.splice(r,1),l==="splat"){let h=c+.012+this.splats.length*5e-4,d=new $t(this.splatGeo,new Ee({map:this.tex,transparent:!0,depthWrite:!1,opacity:1}));d.position.set(a.x,h,a.z),d.rotation.y=Math.random()*Math.PI*2,d.scale.setScalar(.2),d.renderOrder=2,this.scene.add(d),this.splats.push({m:d,x:a.x,y:h,z:a.z,t:0,life:d_}),this.splats.length>f_&&(this.splats[0].life=Math.min(this.splats[0].life,this.splats[0].t+.5)),this.audio.splat(0)}else l==="shield"?(this.fx.burst(a.x,a.y,a.z,5,16513780),this.audio.plip()):l==="sea"?this.fx.ring(a.x,.02,a.z):l==="kid"&&(this.eyesHit(),this.audio.splat(0,1.4));n.push({kind:l,x:a.x,z:a.z})}}for(let r=this.splats.length-1;r>=0;r--){let a=this.splats[r];a.t+=t;let o=Math.min(1,a.t/.12);a.m.scale.set(o*(a.gone?1.35:1),1,o*(a.gone?.8:1)),a.m.material.opacity=Math.max(0,Math.min(1,(a.life-a.t)/1.5)),a.t>=a.life&&(this.scene.remove(a.m),a.m.material.dispose(),this.splats.splice(r,1))}return this.eyesT>0&&(this.eyesT-=t,this.eyesT<.8&&!this.eyes.classList.contains("wipe")&&this.eyes.classList.add("wipe"),this.eyesT<=0&&(this.eyes.classList.remove("on","wipe"),this.eyes.innerHTML="")),n}};var x_=new Ot().makeScale(0,0,0),oh=new WeakMap;function el(s){return oh.has(s)||oh.set(s,new lh(s)),oh.get(s)}var lh=class{constructor(t,e=8){this.scene=t,this.cap=e,this.members=[],this.kinds=[],Zo(!0).root.traverse(i=>{if(!i.userData.part)return;let{fn:r,thick:a}=i.userData.part,o=new Zi;r(o,Yo());let l=o.build(new jt,{thickness:a,shadows:!1}),c=[];for(let h of l.children){let d=new gi(h.geometry,h.material,e);d.instanceMatrix.setUsage(ko),d.frustumCulled=!1,d.renderOrder=h.renderOrder,d.receiveShadow=h.material===Ci(h.material.side),d.count=0,t.add(d),c.push(d)}this.kinds.push(c)})}add(t){let e=[];t.root.traverse(n=>{n.userData.part&&e.push(n)}),this.members.push({m:t,parts:e})}remove(t){this.members=this.members.filter(e=>e.m!==t)}sync(){let t=[];for(let e of this.members)__(e.m.root,this.scene)&&t.push(e);t.length>this.cap&&this.grow(t.length);for(let e of t)e.m.root.updateMatrixWorld(!0);for(let e=0;e<this.kinds.length;e++){let n=this.kinds[e];for(let i=0;i<t.length;i++){let r=t[i].parts[e],a=y_(r,t[i].m.root)?r.matrixWorld:x_;for(let o of n)o.setMatrixAt(i,a)}for(let i of n)i.count=t.length,i.instanceMatrix.needsUpdate=!0}}grow(t){this.cap=Math.max(t,this.cap*2);for(let e of this.kinds)for(let n=0;n<e.length;n++){let i=e[n],r=new gi(i.geometry,i.material,this.cap);r.instanceMatrix.setUsage(ko),r.frustumCulled=!1,r.renderOrder=i.renderOrder,r.receiveShadow=i.receiveShadow,this.scene.remove(i),i.dispose(),this.scene.add(r),e[n]=r}}};function __(s,t){for(;s;){if(!s.visible)return!1;if(s===t)return!0;s=s.parent}return!1}function y_(s,t){for(let e=s;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}var Dd=2.2,ii=3.1,v_=.85,Nd=3.6,ch=2.6,hh=6.2,Ud=.5,M_=`
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`,Fd=!1,si=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},nl=class{constructor(t,e,n,i,r){if(this.i=e,this.audio=i,this.grid=r,this.m=Zo(!0),this.root=this.m.root,this.flock=el(t),this.flock.add(this.m),this.root.scale.setScalar(1.15),t.add(this.root),this.shadow=this.m.shadow,t.add(this.shadow),this.perch=n,this.voice=[1,1.12,.9][e%3],this.pos=new D(n.x,ii,n.z),this.heading=Math.atan2(-n.x,-n.z),this.speed=1.6,this.vy=0,this.turn=0,this.state="roam",this.spinT=0,this.windT=0,this.vx=0,this.vz=0,this.bomb=!1,this.wp=null,this.roamWalkT=0,this.idleT=0,this.t=0,this.flapPhase=Math.random()*6,this.flapAmp=.3,this.squawkT=0,this.circleA=e*2.1,this.carrying=null,this.hoverT=0,this.plan=null,this.walking=!1,this.flyScale=1,this.walkScale=1,this.fold=0,this.waddle=0,this.landedNow=!1,this.landSeen=!1,!Fd){Fd=!0;let a=document.createElement("style");a.textContent=M_,document.head.appendChild(a)}this.bubble=document.createElement("div"),this.bubble.className="bubble",this.bubble.textContent="MINE!",document.body.appendChild(this.bubble),this.bubbleT=0}dispose(t){t.remove(this.root),t.remove(this.shadow),this.shadow.material.dispose(),this.flock.remove(this.m),this.bubble.remove()}spot(t){this.state="chase",this.t=0,this.stoop=null;let e=this.plan,n=!1;if(e&&e.walk&&e.fromGround&&this.walking&&t){let i=this.grid.path(this.pos.x,this.pos.z,t.pos.x,t.pos.z),r=i&&i[i.length-1];r&&Math.hypot(r[0]-t.pos.x,r[1]-t.pos.z)<.3&&(this.path=i,n=!0)}n||(e&&(e.fromGround=!1),this.takeOff(),e&&e.walk&&!e.land&&(e.walk=!1)),this.say("MINE!")}say(t){this.bubble.textContent=t,this.bubbleT=1.15,this.squawkT=.55,this.audio.mine(this.voice,this.pan||0,this.i)}goHome(){this.stoop=null,this.state="roam",this.t=0,this.wp=null,this.bomb=!1,this.circleT=0,this.paced=!1,this.takeOff()}pace(t,e,n){this.circleT=0,this.paced=!1,this.diving=!1;let i=this.plan;if(!i||t<=0)return;if(i.walk&&i.fromGround&&this.walking){let c=this.timeLeftNoSpin(e,n);if(t>c*2)i.fromGround=!1;else{this.walkScale=Math.max(.5,c/t);return}}let r=i.walk&&i.land?i.land[0]:e.pos.x,a=i.walk&&i.land?i.land[1]:e.pos.z,o=Math.hypot(r-this.pos.x,a-this.pos.z)/n+.5,l=t-this.timeLeftNoSpin(e,n);l<=0||(this.flyScale=Math.max(.62,o/(o+l)),this.circleT=Math.max(0,l-(o/this.flyScale-o)),this.circleDir=Math.random()<.5?-1:1,this.paced=!0)}spinOut(t,e,n="bump"){if(this.spinT>0||this.state==="away"||this.state==="cheer"||this.carrying)return!1;let i=Math.hypot(t,e)||1;return this.stoop=null,this.spinT=.8,this.spinDir=Math.random()<.5?-1:1,this.pvx=t/i*2.4,this.pvz=e/i*2.4,this.speed*=.3,this.turn=0,this.windT=0,this.spun=n,this.audio.gullCall(this.voice*1.25,this.pan||0,.55,this.i),!0}blockAt(t,e,n){this.state="block",this.t=0,this.blockT=0,this.blockSaid=!1,this.bomb=!1,this.home=[t,e],this.wp={x:t,z:e,y:n.groundAt(t,e)+.05,land:!0},this.takeOff()}takeOff(){this.stoop=null,this.landSeen=!1,this.walking&&(this.walking=!1,this.vy=1.6,this.speed=1.2,this.path=[])}pickRoam(t){let{world:e,kid:n,item:i}=t,r=this.grid,a=i&&(i.state==="ready"||i.state==="pop");if(this.bomb){let c=n.speed||0;return{x:n.pos.x+Math.sin(n.heading)*c*1.2,z:n.pos.z+Math.cos(n.heading)*c*1.2,y:ii-.7,land:!1}}let o=(c,h)=>Math.hypot(c-n.pos.x,h-n.pos.z)>2.2&&(!a||Math.hypot(c-i.pos.x,h-i.pos.z)>Math.max(2.5,this.keepOff||0)),l=Math.random()<.6;for(let c=0;c<40;c++){let h=Math.random()*Math.PI*2,d=l?1+Math.random()*5.5:2+Math.random()*7.5,u=Math.cos(h)*d,f=Math.sin(h)*d;if(o(u,f)){if(l){if(!r||!r.free(u,f)||e.coast(u,f)<.7||e.gullBlocks.some(g=>g.on()&&Math.hypot(u-g.x,f-g.z)<g.r+.3))continue;return{x:u,z:f,y:e.groundAt(u,f)+.05,land:!0}}if(!(e.coast(u,f)<-1&&!(u+f<-6&&d<9.5)))return{x:u,z:f,y:ii+(Math.random()-.5)*.6,land:!1}}}return{x:this.perch.x,z:this.perch.z,y:ii,land:!1}}timeLeft(t,e){return this.timeLeftNoSpin(t,e)+this.spinT+(this.state==="chase"&&this.circleT||0)}timeLeftNoSpin(t,e){let n=this.plan;if(this.state==="chase"&&this.walking)return(this.grid.length(this.pos.x,this.pos.z,this.path)+.2)/n.walkSpeed;let i=this.walking?.5:0;if(n&&n.walk&&n.fromGround&&this.walking)return(Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)*(n.walkLen/Math.max(.5,n.straight))+.2)/n.walkSpeed;if(n&&n.walk&&n.land)return i+Math.hypot(n.land[0]-this.pos.x,n.land[1]-this.pos.z)/e+.5+n.walkLen/n.walkSpeed;let r=Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z);if(n&&n.dive&&!this.walking){let a=this.stoop;return a?Math.max(0,a.pause-a.t)+Math.hypot(r,this.pos.y-t.pos.y)/hh:i+Math.max(0,r-ch)/e+Ud+Math.hypot(ch,Nd-t.pos.y)/hh}return i+r/e}update(t,e,n){let{world:i,item:r,kid:a,gulls:o,wind:l,speedScale:c}=n;if(this.spinT>0)return this.spinning(t,n);this.t+=t;let h,d,u,f,g=2.6;if((this.state==="roam"||this.state==="block")&&this.walking){this.walk(t,n);return}else if(this.state==="roam"||this.state==="block"){this.state==="block"&&(this.blockT+=t,this.blockT>6?this.goHome():this.wp||(this.wp={x:this.home[0],z:this.home[1],y:i.groundAt(this.home[0],this.home[1])+.05,land:!0})),(!this.wp||this.t>9)&&(this.wp=this.pickRoam(n),this.t=0);let B=this.wp,q=Math.hypot(B.x-this.pos.x,B.z-this.pos.z);if(h=B.x,d=B.z,f=this.state==="block"?n.cruise*.9:this.bomb?2.8:1.9,g=this.bomb?3:2,B.land){if(u=q>2.4?ii:B.y+.25+Math.max(0,q-.4)*.8,q<2.2?(g=9,this.landing=!0,f=Math.min(f,.5+q*1.2)):this.landing=!1,q<.3&&this.pos.y-B.y<.5){this.land(i),this.roamWalkT=this.state==="block"?99:7+Math.random()*10,this.idleT=.6;return}}else u=B.y+Math.sin(e*.7+this.i)*.15,this.landing=!1,q<1&&(this.wp=null);Math.random()<t*.04&&this.audio.gullCall(this.voice,this.pan||0,.35,this.i)}else if(this.state==="away"){if(!this.awayTo){let B=Math.atan2(this.pos.z,this.pos.x)+(Math.random()-.5);this.awayTo=[Math.cos(B)*8.5,Math.sin(B)*8.5]}h=this.awayTo[0],d=this.awayTo[1],u=ii+.3,f=3.4,(this.t>2.2||Math.hypot(h-this.pos.x,d-this.pos.z)<1.2)&&(this.carrying&&(this.carrying.visible=!1,this.carrying=null),this.awayTo=null,this.goHome())}else if(this.state==="chase"&&this.walking){this.walk(t,n);return}else if(this.state==="chase"&&this.stoop){this.stooping(t,n);return}else if(this.state==="chase"){f=n.cruise*c*this.flyScale;let B=this.plan&&this.plan.walk,q=B?this.plan.land[0]:r.pos.x,K=B?this.plan.land[1]:r.pos.z,ct=B?i.groundAt(q,K)+.05:r.pos.y,ft=Math.hypot(q-this.pos.x,K-this.pos.z);if(this.circleT>0)if(Math.hypot(this.pos.x-q,this.pos.z-K)<1.8+1){this.circleT-=t;let Kt=Math.atan2(this.pos.z-K,this.pos.x-q)+this.circleDir*.8;h=q+Math.cos(Kt)*1.8,d=K+Math.sin(Kt)*1.8,u=ii,g=3.2,this.landing=!1}else h=q,d=K,u=ii,this.landing=!1;else{let qt=this.detour(i,q,K);h=qt[0],d=qt[1],u=ft>2.4||qt.detour?Dd:ct+.25+Math.max(0,ft-.4)*.8;let Ht=Math.hypot(a.pos.x-q,a.pos.z-K);if(!B&&this.plan&&this.plan.dive){if(!qt.detour&&!this.underCover(i,q,K)&&ft<ch+.3&&Ht>.8&&this.pos.y>ct+1.6)return this.stoop={t:0,pause:Ud,go:!1},this.speed*=.5,this.diveSeen=!0,this.bubble.textContent="!!",this.bubbleT=.9,this.audio.diveWarn(this.pan||0),this.stooping(t,n);Ht>.8&&(u=Math.max(u,Nd))}if(!B&&Ht<.6&&ft<1.6&&this.hoverT<1.5&&(u=Math.max(u,ct+1.1),f*=.5,this.hoverT+=t),ft<2.2&&!qt.detour?(g=9,this.landing=!0,f=Math.min(f,.6+ft*1.4)):this.landing=!1,B){if(this.landing&&!this.landSeen&&(this.landSeen=!0,this.landedNow=!0),ft<.3&&this.pos.y-ct<.5){this.land(i);return}}else ft<.4&&this.pos.y-ct<.55&&n.grab(this)}}else this.state==="cheer"&&(this.circleA+=t*1.4,h=n.center.x+Math.cos(this.circleA+this.i*2)*3,d=n.center.z+Math.sin(this.circleA+this.i*2)*3,u=Dd+.6,f=3.2);{let B=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z),q=i.groundAt(a.pos.x,a.pos.z);B<.85&&this.pos.y-q<1.4&&(u=Math.max(u,q+1.4),f*=.6)}let _=h-this.pos.x,m=d-this.pos.z,p=0,M=0;for(let B of o){if(B===this||B.carrying)continue;let q=this.pos.x-B.pos.x,K=this.pos.z-B.pos.z,ct=Math.hypot(q,K),ft=this.pos.y-B.pos.y;if(ct<1&&ct>.001&&Math.abs(ft)<.8&&!this.landing&&(_+=q/ct*(1-ct)*3,m+=K/ct*(1-ct)*3),ct<.75&&Math.abs(ft)<.6){let qt=ct>.001?(.75-ct)/ct:0;p+=q*qt,M+=K*qt,(ft>.02||Math.abs(ft)<=.02&&this.i>B.i)&&(u=Math.max(u,B.pos.y+.75))}}let E=Math.atan2(_,m),v=si(E-this.heading),T=this.landing?7:3.2,b=te.clamp(v*g,-T,T);this.turn+=(b-this.turn)*Math.min(1,t*(this.landing?14:6)),this.heading=si(this.heading+this.turn*t);let A=f*(1-Math.min(.45,Math.abs(v)*.25));this.speed+=(A-this.speed)*Math.min(1,t*(this.landing?4:1.8));let x=Math.sin(this.heading)*this.speed,w=Math.cos(this.heading)*this.speed;if(l){let B=.6+l.gust*.4*Math.sin(e*.9+this.i*1.3)+.2*Math.sin(e*2.3),q=this.state==="chase"?l.strength:l.strength*.4;x+=l.x*q*B,w+=l.z*q*B}if(this.pos.x+=(x+p*2.5)*t,this.pos.z+=(w+M*2.5)*t,this.vx=x,this.vz=w,this.landing){let B=this.state==="chase"&&this.plan&&this.plan.walk?this.plan.land:[r.pos.x,r.pos.z],q=B[0]-this.pos.x,K=B[1]-this.pos.z,ct=Math.hypot(q,K);if(ct>.001){let ft=Math.min(ct,t*.9);this.pos.x+=q/ct*ft,this.pos.z+=K/ct*ft}}let R=te.clamp((u-this.pos.y)*2.4,-2.6,1.8);this.vy+=(R-this.vy)*Math.min(1,t*4),this.pos.y+=this.vy*t;let P=i.heightAt(this.pos.x,this.pos.z);this.pos.y<Math.max(P,0)+.32&&(this.pos.y=Math.max(P,0)+.32,this.vy=Math.max(0,this.vy));let L=this.m;L.body.rotation.z=te.clamp(-this.turn*.3,-.75,.75),L.body.rotation.x=te.clamp(-this.vy*.18,-.5,.45);let O=te.clamp(.25+Math.max(0,this.vy)*.5+Math.abs(this.speed-A)*.4+(this.state==="chase"&&this.t<1?.6:0)+(this.carrying?.5:0),.15,1);this.flapAmp+=(O-this.flapAmp)*Math.min(1,t*3);let C=Math.sin(this.flapPhase);this.flapPhase+=t*(7+6*this.flapAmp);let U=Math.sin(this.flapPhase);C>0&&U<=0&&this.flapAmp>.45&&this.audio.flap(this.flapAmp*.6,this.pan||0);let X=.12;if(this.fold=Math.max(0,this.fold-t*4),this.wingPose(U,X),this.windT>0&&(this.windT-=t,L.body.rotation.x+=Math.sin(this.t*40)*.25,L.body.rotation.z+=Math.sin(this.t*31)*.2),L.legs.visible=this.pos.y-P<1,this.squawkT>0){this.squawkT-=t;let B=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);L.beakBot.rotation.x=.55*B,L.beakTop.rotation.x=-.18*B,L.head.rotation.x=-.3*B}else L.beakBot.rotation.x=0,L.beakTop.rotation.x=0,L.head.rotation.x=0;this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let Y=Math.max(P,0)+.015,et=this.pos.y-Y;this.shadow.position.set(this.pos.x,Y,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-et*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-et*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}stooping(t,e){let{world:n,item:i,kid:r,speedScale:a}=e,o=this.m,l=this.stoop;l.t+=t;let c=i.pos.x,h=i.pos.z,d=i.pos.y+.25,u=this.detour(n,c,h).detour||this.underCover(n,c,h),f=n.groundAt(r.pos.x,r.pos.z),g=Math.hypot(r.pos.x-c,r.pos.z-h)<.7||Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<.6&&this.pos.y-f<1.4,_=Math.atan2(c-this.pos.x,h-this.pos.z);if(this.heading=si(this.heading+te.clamp(si(_-this.heading),-6*t,6*t)),this.turn=0,l.t<l.pause){if(u||g){this.stoop=null,this.plan.dive=!1;return}this.speed*=Math.max(0,1-t*6),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.pos.y+=Math.sin(l.t*18)*.25*t+.35*t,this.vx=this.vz=0,this.vy=0,this.flapAmp=1,this.flapPhase+=t*20,this.fold=0,this.wingPose(Math.sin(this.flapPhase),.35),o.body.rotation.x=-.35,o.body.rotation.z=0,o.beakBot.rotation.x=.4,o.head.rotation.x=.35}else{if(l.go||(l.go=!0,this.audio.diveDrop(this.pan||0)),u){let w=this.pos.x-c,R=this.pos.z-h;this.plan.dive=!1,this.spinOut(w,R,"umbrella"),this.audio.bonk(this.pan||0);return}if(g){this.stoop=null,this.plan.dive=!1,this.vy=1.2;return}let E=c-this.pos.x,v=d-this.pos.y,T=h-this.pos.z,b=Math.hypot(E,v,T),A=hh*Math.min(1,.35+(l.t-l.pause)*3)*(a||1),x=Math.min(b,A*t);this.pos.x+=E/b*x,this.pos.y+=v/b*x,this.pos.z+=T/b*x,this.vx=E/b*A,this.vz=T/b*A,this.vy=v/b*A,this.speed=Math.hypot(this.vx,this.vz),this.fold=Math.min(.8,this.fold+t*6),this.flapAmp=.1,this.wingPose(0,.05),o.body.rotation.x=.85,o.body.rotation.z=0,o.beakBot.rotation.x=0,o.head.rotation.x=-.2,b-x<.3&&(this.stoop=null,this.vy=0,this.speed=1,this.fold=0,o.body.rotation.x=0,this.pos.y=Math.max(this.pos.y,i.pos.y+.3),e.grab(this))}let m=Math.max(n.heightAt(this.pos.x,this.pos.z),0);this.pos.y<m+.32&&(this.pos.y=m+.32),o.legs.visible=this.pos.y-m<1,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let p=m+.015,M=this.pos.y-p;this.shadow.position.set(this.pos.x,p,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-M*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-M*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t),this.squawkT>0&&(this.squawkT-=t)}underCover(t,e,n){for(let i of t.gullBlocks)if(i.on()&&Math.hypot(e-i.x,n-i.z)<i.r+.1)return!0;return!1}detour(t,e,n){let i=this.pos.x,r=this.pos.z,a=e-i,o=n-r,l=Math.hypot(a,o);if(l<.5)return[e,n];let c=a/l,h=o/l,d=null,u=1e9;for(let T of t.gullBlocks){if(!T.on()||Math.hypot(e-T.x,n-T.z)<T.r+.1)continue;let b=T.r+.45,A=T.x-i,x=T.z-r,w=A*c+x*h;if(w<-b*.5||w>l+b*.3)continue;let R=A*-h+x*c;Math.abs(R)>b||w<u&&(u=w,d={b:T,side:R,r:b,cx:A,cz:x})}if(!d)return[e,n];let{b:f,side:g,r:_}=d,m=Math.abs(g)<.05?this.i%2?1:-1:-Math.sign(g),p=-h*m,M=c*m,E=[f.x+p*(_+.25),f.z+M*(_+.25)];return Math.hypot(i-f.x,r-f.z)<_+.6&&(E[0]+=c*_,E[1]+=h*_),E.detour=!0,E}wingPose(t,e=.12){let n=this.fold;for(let i of this.m.wings){let r=i.s;i.inner.rotation.set(0,r*1.75*n,r*((e+t*.75*this.flapAmp)*(1-n)+.1*n)),i.outer.rotation.set(0,r*2.4*n,r*(Math.sin(this.flapPhase-.7)*.6*this.flapAmp-.05)*(1-n))}}land(t){let e=this.plan;this.walking=!0,this.path=this.state==="chase"&&e&&e.path?e.path.slice():[],this.pos.y=t.groundAt(this.pos.x,this.pos.z)+.34,this.vy=0,this.speed=0,this.turn=0,this.audio.flap(.4,this.pan||0)}walk(t,e){let{world:n,item:i,speedScale:r,kid:a}=e,o=this.plan,l=this.m,c=this.state==="chase",h=this.state==="block",d=c?o.walkSpeed*r*this.walkScale:h?1.5:v_,u=!1;if(this.vx=0,this.vz=0,h){this.blockT+=t;let m=i.pos.x-a.pos.x,p=i.pos.z-a.pos.z,M=Math.hypot(m,p)||1,E=((a.pos.x-this.home[0])*m+(a.pos.z-this.home[1])*p)/M>.3,v=!(i.state==="ready"||i.state==="pop");if(E||v||this.blockT>12)this.state="roam",this.roamWalkT=1+Math.random()*2,this.path=[];else{let T=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z);T<1.7&&!this.blockSaid&&(this.blockSaid=!0,this.say("MINE!"));let b=a.pos.x+m/M*1,A=a.pos.z+p/M*1,x=b-this.home[0],w=A-this.home[1],R=Math.hypot(x,w);R>.7&&(b=this.home[0]+x/R*.7,A=this.home[1]+w/R*.7),T>3&&(b=this.home[0],A=this.home[1]),this.path=Math.hypot(b-this.pos.x,A-this.pos.z)>.12&&this.grid.free(b,A)?[[b,A]]:[],this.path.length||(this.heading=si(this.heading+si(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.heading)*Math.min(1,t*6)))}}if(!c&&!h){this.roamWalkT-=t;let m=this.pos.x-a.pos.x,p=this.pos.z-a.pos.z,M=Math.hypot(m,p);if(this.roamWalkT<=0||M<1.3){if(this.roamWalkT>0&&Math.random()<.6&&this.audio.gullCall(this.voice*1.1,this.pan||0,.45,this.i),this.takeOff(),this.wp=null,this.t=0,M<1.3){let E=M>.001?m/M:1,v=M>.001?p/M:0;this.heading=Math.atan2(E,v),this.wp={x:this.pos.x+E*3.5,z:this.pos.z+v*3.5,y:ii}}return}if(!this.path.length&&(this.idleT-=t,this.idleT<=0)){this.idleT=.8+Math.random()*2.2;for(let E=0;E<12;E++){let v=Math.random()*Math.PI*2,T=.6+Math.random()*1.8,b=this.pos.x+Math.cos(v)*T,A=this.pos.z+Math.sin(v)*T;if(!this.grid.free(b,A)||n.coast(b,A)<.5||Math.hypot(b-a.pos.x,A-a.pos.z)<1.8||(i.state==="ready"||i.state==="pop")&&Math.hypot(b-i.pos.x,A-i.pos.z)<Math.max(2.5,this.keepOff||0))continue;let w=this.grid.path(this.pos.x,this.pos.z,b,A);if(w&&w.length){this.path=w;break}}}}if(this.path.length){let m=this.path[0],p=m[0]-this.pos.x,M=m[1]-this.pos.z,E=Math.hypot(p,M),v=0,T=0,b=h?[]:[{x:a.pos.x,z:a.pos.z,r:.8}];for(let A of e.gulls)A!==this&&A.walking&&b.push({x:A.pos.x,z:A.pos.z,r:.55});for(let A of b){let x=A.x-this.pos.x,w=A.z-this.pos.z,R=Math.hypot(x,w);if(R>A.r||R<.001||(x*p+w*M)/Math.max(E,.001)<-.1)continue;let P=Math.sign(x*M-w*p)||1,L=(A.r-R)/A.r*1.5;v+=M/Math.max(E,.001)*P*L-x/R*L*.5,T+=-p/Math.max(E,.001)*P*L-w/R*L*.5}if(E<(v||T?.2:.06))this.path.shift();else{if(v||T){let O=p/E+v,C=M/E+T,U=Math.hypot(O,C)||1;p=O/U,M=C/U,E=Math.max(E,.3)}else p/=E,M/=E;let A=Math.atan2(p,M),x=si(A-this.heading);this.heading=si(this.heading+x*Math.min(1,t*10));let w=d*(1-Math.min(.6,Math.abs(x)/Math.PI));this.speed+=(w-this.speed)*Math.min(1,t*8);let R=Math.min(E,this.speed*t),P=this.pos.x+p*R,L=this.pos.z+M*R;this.grid.free(P,L)||!this.grid.free(this.pos.x,this.pos.z)?(this.pos.x=P,this.pos.z=L):this.grid.free(P,this.pos.z)?this.pos.x=P:this.grid.free(this.pos.x,L)&&(this.pos.z=L),this.vx=p*this.speed,this.vz=M*this.speed,u=!0}}if(c&&!this.path.length){let m=i.pos.x-this.pos.x,p=i.pos.z-this.pos.z,M=Math.hypot(m,p);if(M>.05){let E=Math.min(M,d*t);this.pos.x+=m/M*E,this.pos.z+=p/M*E,this.heading=Math.atan2(m,p),u=!0}}c&&Math.hypot(i.pos.x-this.pos.x,i.pos.z-this.pos.z)<.4&&e.grab(this);let f=n.groundAt(this.pos.x,this.pos.z),g=Math.sin(this.waddle);u&&(this.waddle+=t*(9+this.speed*3));let _=Math.sin(this.waddle);if(u&&g>0!=_>0&&this.audio.patter(this.pan||0),this.pos.y=f+.34+(u?Math.abs(_)*.05:0),l.body.rotation.z=u?_*.16:0,l.body.rotation.x=u?.12:0,l.legs.visible=!0,h?(this.fold=Math.max(.15,this.fold-t*5),this.flapAmp+=(.7-this.flapAmp)*Math.min(1,t*4),this.flapPhase+=t*11,this.wingPose(Math.sin(this.flapPhase)),l.body.rotation.x=-.15):(this.fold=Math.min(1,this.fold+t*5),this.flapAmp+=(.15-this.flapAmp)*Math.min(1,t*3),this.wingPose(0)),this.squawkT>0){this.squawkT-=t;let m=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);l.beakBot.rotation.x=.55*m,l.beakTop.rotation.x=-.18*m,l.head.rotation.x=-.3*m}else{l.beakBot.rotation.x=0,l.beakTop.rotation.x=0;let m=!u&&!c?Math.max(0,Math.sin(this.t*5+this.i))**6*.9:0;l.head.rotation.x=u?Math.sin(this.waddle*2)*.12:m}this.root.position.copy(this.pos),this.root.rotation.y=this.heading,this.shadow.position.set(this.pos.x,f+.015,this.pos.z),this.shadow.scale.setScalar(1.05),this.shadow.material.opacity=.3,this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}spinning(t,e){let{world:n,item:i}=e,r=this.m;this.t+=t,this.spinT-=t;let a=Math.max(0,this.spinT/.8),o=this.pos.x+this.pvx*a*t,l=this.pos.z+this.pvz*a*t;(!this.walking||this.grid.free(o,l))&&(this.pos.x=o,this.pos.z=l),this.heading=si(this.heading+t*16*this.spinDir*(.3+a));let c=Math.max(n.heightAt(this.pos.x,this.pos.z),0);this.walking?this.pos.y=n.groundAt(this.pos.x,this.pos.z)+.34:(this.vy=0,this.pos.y=Math.max(c+.32,this.pos.y-t*.4)),this.vx=this.pvx*a,this.vz=this.pvz*a,r.body.rotation.z=Math.sin(this.t*30)*.5*a,r.body.rotation.x=.3*a,this.flapAmp=1,this.flapPhase+=t*22,this.fold=this.walking?Math.max(.3,this.fold-t*4):0,this.wingPose(Math.sin(this.flapPhase),.12),r.beakBot.rotation.x=.45*a,r.head.rotation.x=-.2*a,r.legs.visible=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let h=c+.015,d=this.pos.y-h;this.shadow.position.set(this.pos.x,h,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-d*.12,.6,1.1)),this.bubbleT>0&&(this.bubbleT-=t),this.spinT<=0&&(this.spinT=0,r.body.rotation.z=0,r.beakBot.rotation.x=0,this.walking&&this.state==="chase"?this.path=this.grid.path(this.pos.x,this.pos.z,i.pos.x,i.pos.z)||[]:this.walking&&(this.path=[]))}placeBubble(t,e,n){let i=this.bubbleT>0;this.bubble.classList.toggle("on",i);let r=new D(this.pos.x,this.pos.y+.55,this.pos.z).project(t);if(this.pan=te.clamp(r.x*.7,-.8,.8),!i)return;let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*n,l=1.15-this.bubbleT,c=l<.18?.4+l/.18*.75:l<.3?1.15-(l-.18)/.12*.15:1,h=this.bubble.offsetWidth,d=this.bubble.offsetHeight,u=te.clamp(a,h/2+6,e-h/2-6),f=Math.max(d+8,o-14);this.bubble.style.transform=`translate(${(u-h/2).toFixed(1)}px, ${(f-d-12).toFixed(1)}px) scale(${c.toFixed(3)}) rotate(${this.i%2?4:-4}deg)`}};var b_=`<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`,S_=`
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
`,w_={walk:"Tap the sand to walk there",item:"Get the mystery thing before the gulls do!",mine:'The gulls shout "MINE!" when they want it. Hurry!',umbrella:"Tap the umbrella. Flying gulls have to go round it.",walker:"Watch this gull: it lands and walks. Walkers have to go round rocks.",poop:"Eww, gull poop! It is slippery, so walk round it.",shoo:"Tap a gull to shoo it away!",shield:"Gulls can poop on you! Open an umbrella and stand under it.",blocker:"A cheeky gull is in your way! Walk round it, or tap it to shoo it.",castle:"Sandcastles are in the way. Find a gap to get through!",palm:"Flying gulls have to go round palm trees.",bridge:"You cannot walk in the water. Tap the bridge to put it down!",gate:"The fence is in the way. Tap the gate to open it!",lifeguard:"Flying gulls have to go round the lifeguard chair.",pool:"Tide pools are too deep to walk through. Go round!",wind:"It is windy! The wind blows the gulls about.",mud:"Mud is sticky and slow! Tap the sand to go round it.",wade:"You can splash through shallow water, but it is slow.",boardwalk:"Wooden paths are fast! Walk along them.",dune:"Soft sand is a bit slow. Hard sand is quicker.",dive:"Look out, a gull is diving! When one stops in the air, hurry!",diveShield:"An open umbrella over the prize bounces a diving gull off!"},il=class{constructor(){let t=document.createElement("style");t.textContent=S_,document.head.appendChild(t),this.el=document.createElement("div"),this.el.className="coach",this.el.innerHTML=`<div class="dim"></div><div class="ping"></div><div class="hand">${b_}</div><div class="say"></div>`,document.body.appendChild(this.el),this.dim=this.el.querySelector(".dim"),this.hand=this.el.querySelector(".hand"),this.ping=this.el.querySelector(".ping"),this.sayEl=this.el.querySelector(".say"),this.v=new D,this.target=null}show(t,e){this.sayEl.textContent=w_[t]||"",this.target=e,this.el.classList.add("on")}hide(){this.el.classList.remove("on"),this.target=null}place(t,e,n){if(!this.target)return;let i=this.target();if(!i)return;this.v.copy(i).project(t);let r=(this.v.x*.5+.5)*e,a=(-this.v.y*.5+.5)*n,o=Math.max(60,Math.min(e,n)*.13);this.dim.style.background=`radial-gradient(circle at ${r.toFixed(0)}px ${a.toFixed(0)}px, rgba(30,20,10,0) ${o.toFixed(0)}px, rgba(30,20,10,.42) ${(o+40).toFixed(0)}px)`,this.ping.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;let l=this.hand.offsetWidth||64;this.hand.style.left=`${(r-l*.44).toFixed(1)}px`,this.hand.style.top=`${(a-l*.07-10).toFixed(1)}px`}};var T_=1.5,E_=[1,.8,.65,.5,.4,.3],A_=.2,R_=.8,C_=.1,kd={little:{reaction:1.6,margin:[1.9,1.05],minD:.8,cruise:[3.2,4],walk:[1.3,1.7],walkChance:.35,toggle:1.8,rubber:.85,win:.08,loss:.18,mercy:1.5,spot:[.6,.35]},big:{reaction:.8,margin:[1.75,.7],minD:.3,cruise:[4,5.6],walk:[1.7,2.2],walkChance:.45,toggle:1.2,rubber:0,win:.1,loss:.18,mercy:.6,spot:[.3,.22]}},sl=class{constructor({scene:t,world:e,grid:n,kid:i,audio:r,hud:a,fx:o}){this.scene=t,this.world=e,this.grid=n,this.kid=i,this.audio=r,this.hud=a,this.fx=o,this.mode="little",this.d=.3,this.beach=0,this.gulls=[],this.item={m:null,pos:new D,state:"none",t:0,shape:0},this.kidScore=0,this.streak=0,this.phase="idle",this.wait=0,this.lastSpot=null,this.hints=[],this.tapped=!1,this.running=!1,this.coach=new il,this.tut={active:!1,done:new Set,step:null,round:0},this.poop=new Ur(t,e,r,o),this.lap=0,this.tier=ah(0,0),this.assist=0}get paused(){return!!this.tut.step}get waitsForToggle(){return!!this.wantToggle}get wantToggle(){let t=this.tut.step&&this.tut.step.id;return t==="umbrella"||t==="shield"||t==="diveShield"?"umbrella":t==="bridge"||t==="gate"?t:null}nextIntro(){let t=pn[this.beach],e=this.tut.done,n=this.world,i=(l,c,h=.8)=>{let d=new D(l,Math.max(n.heightAt(l,c),0)+h,c);return()=>d},r=l=>t.things.find(c=>c.t===l),a=l=>n.toggles.find(c=>c.kind===l&&!c.on),o=[];if(r("castle")){let l=r("castle");o.push(["castle",i(l.x,l.z)])}if(t.stream&&a("bridge")){let l=a("bridge");o.push(["bridge",i(l.tapX??l.x,l.tapZ??l.z,l.tapY||.3)])}if(t.fence&&a("gate")){let l=a("gate");o.push(["gate",i(l.x,l.z,l.tapY||.4)])}if(r("palm")){let l=r("palm");o.push(["palm",i(l.x,l.z,1.6)])}if(r("lifeguard")){let l=r("lifeguard");o.push(["lifeguard",i(l.x,l.z,1.4)])}if(t.pools){let l=t.pools[0];o.push(["pool",i(l.x,l.z,.1)])}if(t.mud){let l=t.mud[0];o.push(["mud",i(l.x,l.z,.1)])}if(t.shallows){let l=t.shallows[0];o.push(["wade",i(l.x,l.z,.05)])}if(t.walks){let l=t.walks[0].pts,c=l[0],h=l[1];o.push(["boardwalk",i((c[0]+h[0])/2,(c[1]+h[1])/2,.15)])}if(t.soft){let l=t.soft[0];o.push(["dune",i(l.x,l.z,.2)])}return t.wind&&o.push(["wind",()=>this.gulls[0]?this.gulls[0].pos:null]),o.find(([l])=>!e.has(l))}get waitsForGull(){return!!this.tut.step&&this.tut.step.id==="shoo"}get tipFresh(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)<T_}teach(t,e,n=!1){return!(this.tut.active||n)||this.tut.done.has(t)||this.tut.step||n&&!this.running?!1:(this.tut.step={id:t,target:e},this.tut.shown=0,this.coach.show(t,e),this.audio.tap(),!0)}learned(...t){let e=this.tut.step;!e||!t.includes(e.id)||(this.tut.done.add(e.id),this.tut.step=null,this.coach.hide())}onWalk(){this.learned("walk","item","mine","walker","poop","blocker","castle","palm","lifeguard","pool","wind","mud","wade","boardwalk","dune","dive","diveShield")}replayTips(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}resetHowTo(){this.tut.done.clear(),this.tut.step=null,this.coach.hide(),this.lap=0}get M(){return kd[this.mode]}get level(){return pn[this.beach]}setMode(t){kd[t]&&(this.mode=t)}loadBeach(t){t>=pn.length&&(this.lap+=Math.floor(t/pn.length)),this.beach=(t%pn.length+pn.length)%pn.length;let e=this.level;this.tier=ah(this.beach,this.lap),this.poop.clear(),this.world.load(e),this.grid.rebuild(),this.kid.place(e.kid.x,e.kid.z);for(let i of this.gulls)i.dispose(this.scene);let n=e.gulls.concat(Pd).slice(0,Math.max(3,this.tier.gulls));this.gulls=n.map((i,r)=>new nl(this.scene,r,{x:i.x*.82,z:i.z*.82},this.audio,this.grid)),this.gulls.forEach(i=>this.nextPoop(i,!0)),this.tut.step=null,this.coach.hide(),this.tut.active=this.beach===0&&!this.lap&&["walk","item","mine","umbrella","walker"].some(i=>!this.tut.done.has(i)),this.tut.round=0,this.clearItem(),this.kidScore=0,this.streak=0,this.hud.score(0,0),this.hud.beach(this.beach,pn.length),this.audio.setWind(!!e.wind),this.makeHints(),this.phase="after",this.wait=1.2}clearItem(){let t=this.item;t.m&&(this.scene.remove(t.m.root),this.scene.remove(t.m.shadow),t.m.dispose()),t.m=null,t.state="none"}pickSpot(){let t=this.level,e=t.spawn,n=this.kid.pos,i=this.grid,r=this.world,a=this.terrain&&!this.tut.active&&Math.random()<.8?6:1,o=[];for(let c=0;c<160&&o.length<a;c++){let h=(Math.random()*2-1)*6.4,d=(Math.random()*2-1)*6.4;if(!i.free(h,d,i.best)||r.coast(h,d)<.9||e.prefer&&Math.random()<(e.preferChance||0)&&!e.prefer(h,d)&&c<120)continue;let u=Math.hypot(h-n.x,d-n.z);if(u<e.near||u>e.far||this.lastSpot&&Math.hypot(h-this.lastSpot[0],d-this.lastSpot[1])<2||c<130&&this.gulls.some(m=>Math.hypot(h-m.pos.x,d-m.pos.z)<2.6)||r.toggles.some(m=>m.kind==="umbrella"&&Math.hypot(h-m.x,d-m.z)<1.6)||r.speedAt(h,d)<.95&&c<140)continue;let f=i.path(n.x,n.z,h,d,i.best);if(!f)continue;let g=f[f.length-1];if(Math.hypot(g[0]-h,g[1]-d)>.2)continue;let _=0;if(a>1){let m=i.fastPath(n.x,n.z,h,d,i.best);_=i.pathTime(n.x,n.z,f)-i.pathTime(n.x,n.z,m)}o.push({x:h,z:d,gap:_})}if(o.length){let c=o.reduce((h,d)=>d.gap>h.gap?d:h);return c.gap>.6?[c.x,c.z]:[o[0].x,o[0].z]}return i.nearestFree(0,0,i.best)||[0,0]}luckSpot(){let t=this.mode,e=this.level.spawn,n=this.kid.pos,i=this.grid,r=this.world;if(t!=="big"||this.tut.active||this.tier.n<2||this.streak>=2||this.lastLuck||Math.random()>C_)return null;let a=this.gulls.filter(l=>l.state==="roam"&&l.walking&&l.spinT<=0&&r.coast(l.pos.x,l.pos.z)>.8);if(!a.length)return null;let o=a[Math.floor(Math.random()*a.length)];for(let l=0;l<40;l++){let c=Math.random()*Math.PI*2,h=.8+Math.random()*.7,d=o.pos.x+Math.cos(c)*h,u=o.pos.z+Math.sin(c)*h;if(!(!i.free(d,u,i.best)||r.coast(d,u)<.9||r.speedAt(d,u)<.95)&&!(Math.hypot(d-n.x,u-n.z)<e.near)&&!r.toggles.some(f=>f.kind==="umbrella"&&Math.hypot(d-f.x,u-f.z)<1.6))return{x:d,z:u,g:o}}return null}get slack(){if(this.tut.active)return 1;let t=this.lap?A_:E_[this.beach];return this.mode==="little"&&(t=Math.max(t,R_)),this.streak===2&&(t=Math.min(1,t+.3)),t}get terrain(){let t=this.level;return!!(t.mud||t.shallows||t.soft||t.walks)}spawn(){this.clearItem();let t=this.item,e=this.luckSpot();this.luck=e?e.g:null,this.lastLuck=!!e;let[n,i]=e?[e.x,e.z]:this.pickSpot();this.lastSpot=[n,i],t.shape=(t.shape+1+Math.floor(Math.random()*(ih-1)))%ih,t.m=vd(t.shape),t.m.mat.color.setHSL(Math.random(),.85,.62),t.m.mat.emissive.copy(t.m.mat.color).multiplyScalar(.35),this.scene.add(t.m.root),this.scene.add(t.m.shadow),t.ground=this.world.groundAt(n,i),t.pos.set(n,t.ground+.35,i),t.state="pop",t.t=0,t.m.root.scale.setScalar(.01),t.m.root.position.copy(t.pos),t.m.shadow.position.set(n,t.ground+.014,i),this.audio.pop(),this.fx.ring(n,t.ground+.03,i);let r=this.M,a=this.d,o=this.grid,l=this.kid.pos,c=C=>C&&Math.hypot(C[C.length-1][0]-n,C[C.length-1][1]-i)<.3,h=this.world.toggles.filter(C=>(C.kind==="bridge"||C.kind==="gate")&&!C.on).length||1,d,u=0,f,g=o.path(l.x,l.z,n,i);if(c(g))d=o.length(l.x,l.z,g),f=o.pathTime(l.x,l.z,g)/ni;else{let C=o.path(l.x,l.z,n,i,o.best);d=o.length(l.x,l.z,C),u=h,f=o.pathTime(l.x,l.z,C)/ni+r.toggle*u}let _=f;if(this.terrain){let C=o.fastPath(l.x,l.z,n,i);if(c(C)&&(_=Math.min(_,o.pathTime(l.x,l.z,C)/ni)),this.world.toggles.some(U=>(U.kind==="bridge"||U.kind==="gate")&&!U.on)){let U=o.fastPath(l.x,l.z,n,i,o.best);c(U)&&(_=Math.min(_,o.pathTime(l.x,l.z,U)/ni+r.toggle*h))}}let m=this.slack,p=r.reaction+_+(f-_)*m,M=1+(this.tier.speed-1)*(this.mode==="little"?.5:1);this.cruise=te.lerp(r.cruise[0],r.cruise[1],a)*M;let E=te.lerp(r.walk[0],r.walk[1],a)*M,v=this.tut.active?++this.tut.round:0,T=v>=3&&!this.tut.done.has("walker");this.planGulls(n,i,E,v,T);let b=te.lerp(r.margin[0],r.margin[1],a)*(this.mode==="big"?1-Math.min(.1,.02*this.tier.n):1),A=p*b,x=v?null:this.pickBlocker(n,i,g||o.path(l.x,l.z,n,i,o.best));x&&(A+=.4),this.streak===2&&(A+=r.mercy),A+=this.assist,v===1?A+=6:v===2?A+=1.5:T&&(A+=2.5);let w=this.gulls.map(C=>C===x?99:C.timeLeft(t,this.cruise)+.6);this.spotAt=w.map((C,U)=>this.gulls[U]===this.luck?0:te.clamp(A-C,r.minD,9));for(let C of this.gulls)C.flyScale=1,C.walkScale=1,C.fixedSpot=!1;v>=2&&this.teachingGull(A,w,T,E),this.spotAt.map((C,U)=>U).sort((C,U)=>this.spotAt[C]-this.spotAt[U]).forEach((C,U)=>{U&&this.gulls[C]!==this.luck&&(this.spotAt[C]+=U*(.3+Math.random()*.5))}),this.arriveAt=this.spotAt.map((C,U)=>C+w[U]);let P=this.gulls.map((C,U)=>U).sort((C,U)=>this.arriveAt[C]-this.arriveAt[U]);this.reactAt=[],P.forEach((C,U)=>{this.reactAt[C]=r.spot[0]+Math.random()*.15+U*(r.spot[1]+Math.random()*.2)}),this.luck&&(this.reactAt[this.gulls.indexOf(this.luck)]=.25),this.gulls.forEach(C=>{C.keepOff=Math.hypot(C.pos.x-n,C.pos.z-i),C.wp&&Math.hypot(C.wp.x-n,C.wp.z-i)<Math.max(2.5,C.keepOff)&&(C.wp=null)});let L=Math.min(...this.spotAt),O=Math.min(...w);this.roundT=0,this.phase="round";for(let C of this.gulls)C.hoverT=0;this.debug={kidETA:+p.toFixed(2),gullETA:+O.toFixed(2),D:+L.toFixed(2),d:+a.toFixed(2),toggles:u,naive:+f.toFixed(2),quick:+_.toFixed(2),slack:m,luck:!!this.luck,walkers:this.gulls.filter(C=>C.plan.walk).length,gulls:this.gulls.length,tier:this.tier.n,blocker:!!x}}pickBlocker(t,e,n){let i=this.tier.block*(this.mode==="little"?.6:1);if(!i||Math.random()>i||!n||n.length<3||this.gulls.length<4)return null;let r=this.kid.pos,a=this.grid.length(r.x,r.z,n);if(a<3.5)return null;let o=0,l=r.x,c=r.z,h=null,d=a*(.4+Math.random()*.15);for(let _ of n)if(o+=Math.hypot(_[0]-l,_[1]-c),l=_[0],c=_[1],o>=d){h=_;break}if(!h||!this.grid.free(h[0],h[1]))return null;let u=o/ni+this.M.reaction*.5,f=null,g=1e9;for(let _ of this.gulls){if(_.spinT>0||_.state!=="roam"||_===this.luck)continue;let m=Math.hypot(h[0]-_.pos.x,h[1]-_.pos.z)/(this.cruise*.9)+.8;m<u-.4&&m<g&&(g=m,f=_)}return f&&(f.plan={walk:!1},f.blockAt(h[0],h[1],this.world)),f}nextPoop(t,e=!1){let n=this.tier.poop*(this.mode==="little"?.55:1);t.poopT=n?60/n*(e?.3+Math.random():.6+Math.random()*.8):1e9,t.aimNext=Math.random()<this.tier.aim*(this.mode==="little"?.5:1),t.aimWait=0,t.bomb=!1,t.poopArmed=!1}poopTick(t,e){if(!this.tier.poop||this.tut.active)return;let n=!t.walking&&(t.state==="roam"||t.state==="chase")&&!t.carrying;if(t.spinT>0||!n){t.poopArmed&&this.nextPoop(t);return}if(t.poopArmed){if(t.windT>0)return;this.poop.drop(t.pos.x,t.pos.y-.15,t.pos.z,t.vx*.6,t.vz*.6,t.pan||0),this.nextPoop(t);return}if(t.poopT-=e,t.poopT>0)return;let i=t.pos.y-Math.max(this.world.heightAt(t.pos.x,t.pos.z),0);if(i<1)return;let r=Ur.fallTime(i),a=.45,o=r+a,l=t.pos.x+t.vx*a+t.vx*.6*r,c=t.pos.z+t.vz*a+t.vz*.6*r,h=this.kid,d=h.moving?h.speed:0,u=h.pos.x+Math.sin(h.heading)*d*o,f=h.pos.z+Math.cos(h.heading)*d*o,g=this.item,_=!1;t.aimNext?Math.hypot(l-u,c-f)<.45?_=!0:(t.aimWait+=e,t.state==="roam"&&!t.bomb&&this.tier.n>=3&&t.aimWait>.5&&(t.bomb=!0,t.wp=null),t.aimWait>6&&this.nextPoop(t)):this.world.heightAt(l,c)>.05&&Math.hypot(l-u,c-f)>1&&Math.hypot(l-h.pos.x,c-h.pos.z)>1&&!(g.m&&Math.hypot(l-g.pos.x,c-g.pos.z)<.8)?_=!0:t.poopT=.3,_&&(t.poopArmed=!0,t.windT=a,this.audio.hmm(t.pan||0))}setback(t){if(this.phase!=="round"||!this.arriveAt)return;let e=this.mode==="little"?1:.5;this.gulls.forEach((n,i)=>{(n.state==="roam"||n.state==="chase"&&n.paced&&!n.diving)&&(this.arriveAt[i]+=t*e)})}get canShoo(){return this.tier.shoo||this.waitsForGull}gullAt(t,e,n,i,r,a){let o=null,l=a,c=new D;for(let h of this.gulls){if(h.state==="away"||h.state==="cheer")continue;c.set(h.pos.x,h.pos.y+.1,h.pos.z).project(n);let d=Math.hypot((c.x*.5+.5)*i-t,(-c.y*.5+.5)*r-e);d<l&&(l=d,o=h)}return o}shoo(t){if(!this.canShoo||t.shooAt&&this.clock-t.shooAt<2.5||this.paused&&!this.waitsForGull)return!1;t.shooAt=this.clock;let e=t.pos.x-this.kid.pos.x,n=t.pos.z-this.kid.pos.z;return Math.hypot(e,n)<.1&&(e=Math.random()-.5,n=Math.random()-.5),t.state==="block"&&(t.state="roam",t.roamWalkT=.5),t.spinOut(e,n,"shoo")?(this.audio.tap(),this.learned("shoo","blocker"),!0):!1}contacts(){let t=this.kid;for(let e of this.gulls){if(e.spinT>0||e.carrying||e.state==="away"||e.state==="cheer"||e.pos.y-this.world.groundAt(e.pos.x,e.pos.z)>1)continue;let n=e.pos.x-t.pos.x,i=e.pos.z-t.pos.z,r=Math.hypot(n,i);if(r<.4){let a=r>.001?n/r:1,o=r>.001?i/r:0,l=t.pos.x+a*.45,c=t.pos.z+o*.45;(!e.walking||this.grid.free(l,c))&&(e.pos.x=l,e.pos.z=c),e.state==="block"&&(e.state="roam",e.roamWalkT=.8),e.spinOut(a,o,"bump"),this.audio.bonk(e.pan||0)}}for(let e=0;e<this.gulls.length;e++)for(let n=e+1;n<this.gulls.length;n++){let i=this.gulls[e],r=this.gulls[n];if(i.carrying||r.carrying||Math.abs(i.pos.y-r.pos.y)>.35)continue;let a=r.pos.x-i.pos.x,o=r.pos.z-i.pos.z,l=Math.hypot(a,o);if(l>=.38)continue;let c=l>.001?a/l:1,h=l>.001?o/l:0,d=(.4-l)/2,u=(g,_)=>{let m=g.pos.x+c*d*_,p=g.pos.z+h*d*_;(!g.walking||this.grid.free(m,p))&&(g.pos.x=m,g.pos.z=p)};u(i,-1),u(r,1),(Math.hypot(i.vx-r.vx,i.vz-r.vz)>1||i.state==="chase"||r.state==="chase")&&i.spinOut(-c,-h,"bump")|r.spinOut(c,h,"bump")&&this.audio.bonk(((i.pan||0)+(r.pan||0))/2)}}teachingGull(t,e,n,i){let r=n?this.gulls.findIndex(c=>c.plan.walk):-1;if(r<0&&!this.tut.done.has("mine")&&(r=e.indexOf(Math.min(...e))),r<0)return;let a=this.gulls[r],o=a.plan,l=.3;if(this.spotAt[r]=l,a.fixedSpot=!0,o.walk&&o.fromGround)a.walkScale=te.clamp(o.walkLen/Math.max(.5,t-l)/i,.35,1);else if(o.walk){a.flyScale=1.5;let c=Math.hypot(o.land[0]-a.pos.x,o.land[1]-a.pos.z)/(this.cruise*1.5)+.6,h=Math.max(.5,t-l-c);a.walkScale=te.clamp(o.walkLen/h/i,.35,1)}else{let c=Math.hypot(this.item.pos.x-a.pos.x,this.item.pos.z-a.pos.z)/this.cruise;a.flyScale=te.clamp(c/Math.max(.5,t-l),.35,1)}}planGulls(t,e,n,i,r){let a=this.M,o=this.gulls.map(h=>h.walking&&this.groundPlan(h,t,e,n)||this.walkPlan(h,t,e,n));for(let h of this.gulls)h.plan={walk:!1};if(i===1||i===2)return;let l=this.gulls.map((h,d)=>d).sort(()=>Math.random()-.5);if(r){let h=l.find(d=>o[d]);h!==void 0&&(this.gulls[h].plan=o[h]);return}for(let h of l)o[h]&&Math.random()<(o[h].fromGround?.75:a.walkChance)&&(this.gulls[h].plan=o[h]);let c=(this.tier.dive||0)*(this.mode==="little"?.6:1);for(let h of this.gulls)!h.plan.walk&&!h.walking&&Math.random()<c&&(h.plan.dive=!0)}groundPlan(t,e,n,i){let r=this.grid.path(t.pos.x,t.pos.z,e,n);if(!r||!r.length)return null;let a=r[r.length-1];if(Math.hypot(a[0]-e,a[1]-n)>.3)return null;let o=this.grid.length(t.pos.x,t.pos.z,r);return o>7?null:{walk:!0,fromGround:!0,path:r,walkLen:o,straight:Math.hypot(e-t.pos.x,n-t.pos.z),walkSpeed:i}}walkPlan(t,e,n,i){let r=this.grid,a=this.world,o=Math.hypot(t.pos.x-e,t.pos.z-n),l=(t.pos.x-e)/o,c=(t.pos.z-n)/o;for(let h of[4,3.5,4.5,3,5,2.5,5.5])for(let d of[0,.35,-.35]){let u=Math.cos(d),f=Math.sin(d),g=e+(l*u-c*f)*h,_=n+(c*u+l*f)*h;if(!r.free(g,_)||a.coast(g,_)<.5||a.gullBlocks.some(E=>E.on()&&Math.hypot(g-E.x,_-E.z)<E.r+.3))continue;let m=r.path(g,_,e,n);if(!m||!m.length)continue;let p=m[m.length-1];if(Math.hypot(p[0]-e,p[1]-n)>.3)continue;let M=r.length(g,_,m);if(!(M>8))return{walk:!0,land:[g,_],path:m,walkLen:M,walkSpeed:i}}return null}grab(t){if(this.item.state!=="ready")return;let e=this.item;e.state="taken",t.carrying=e.m.root,e.m.shadow.visible=!1,t.takeOff(),t.state="away",t.say("MINE!"),setTimeout(()=>this.audio.laugh(t.voice,t.pan||0,t.i),450);for(let i of this.gulls)i!==t&&(i.state==="chase"||i.state==="roam"||i.state==="block")&&i.goHome();this.kid.stop();let n=!!this.luck;this.kid.setMood(n?"shrug":"wave",1.6),this.streak++,n||(this.d=Math.max(0,this.d-this.M.loss)),this.hud.score(this.kidScore,this.streak),this.phase="after",this.streak>=3?(this.wait=3.2,this.endKind="lost",setTimeout(()=>this.audio.beachLost(),900)):this.wait=2.4}caught(){let t=this.item;t.state="held",t.m.shadow.visible=!1,this.kid.stop(),this.kid.holding=t.m.root,this.kid.setMood("cheer",1.3),this.audio.catchIt(),this.fx.burst(t.pos.x,t.pos.y+.6,t.pos.z,26);for(let e of this.gulls)(e.state==="chase"||e.state==="roam"||e.state==="block")&&e.state==="chase"&&(e.goHome(),Math.random()<.5&&setTimeout(()=>this.audio.gullCall(e.voice*.9,e.pan||0,.5,e.i),300));if(this.kidScore++,this.streak=0,this.d=Math.min(1,this.d+this.M.win),this.hud.score(this.kidScore,0),this.phase="after",this.kidScore>=3){this.wait=3.6,this.endKind="won",setTimeout(()=>{this.audio.beachWon(),this.kid.setMood("dance",2.4),this.fx.burst(this.kid.pos.x,this.kid.pos.y+1,this.kid.pos.z,60)},1200);for(let e of this.gulls)setTimeout(()=>{e.takeOff(),e.state="cheer"},1400)}else this.wait=2}toggleAt(t){let e=null,n=1e9,i=new D;for(let r of this.world.toggles){let a=r.tapR;if((r.kind==="bridge"||r.kind==="gate")&&r.on)continue;r.kind==="umbrella"&&!r.on&&(a=.75),i.set(r.tapX??r.x,r.y+(r.kind==="umbrella"?r.on?2.3:1.4:r.tapY),r.tapZ??r.z);let o=t.distanceToPoint(i);o<a&&o<n&&(n=o,e=r)}return e}flip(t){this.tipFresh||t.kind==="gate"&&this.kid&&Math.hypot(this.kid.pos.x-t.x,this.kid.pos.z-t.z)<.6||this.waitsForGull||this.waitsForToggle&&t.kind!==this.wantToggle||(this.paused&&!this.waitsForToggle&&this.onWalk(),t.on=!t.on,t.settled=!1,this.audio.toggle(t.kind,t.on),this.tapped=!0,t.kind==="umbrella"&&this.learned("umbrella","shield","dive","diveShield"),(t.kind==="bridge"||t.kind==="gate")&&this.learned(t.kind),t.hint&&(t.hint.visible=!1),t.kind==="umbrella"&&this.fx.burst(t.x,t.y+2.2,t.z,8))}makeHints(){for(let e of this.hints)this.scene.remove(e),e.material.dispose();this.hints=[];let t=this.hintGeo||(this.hintGeo=new ti(.55,.68,40).rotateX(-Math.PI/2));for(let e of this.world.toggles){let n=new $t(t,new Ee({color:16774864,transparent:!0,opacity:0,depthWrite:!1})),i=e.tapX??e.x,r=e.tapZ??e.z;n.position.set(i,Math.max(this.world.heightAt(i,r),0)+.04,r),e.kind==="umbrella"&&n.scale.setScalar(1.2),n.renderOrder=3,e.hint=n,this.scene.add(n),this.hints.push(n)}}update(t,e,{playing:n,ending:i}){let r=this.item;if(this.tut.active&&this.phase!=="beachEnd"&&!this.tut.round&&!this.kid.moving&&this.teach("walk",()=>new D(this.kid.pos.x-1.3,this.kid.pos.y,this.kid.pos.z-1.3)),this.tut.step&&(this.tut.shown=(this.tut.shown||0)+t),this.paused)return;this.clock=(this.clock||0)+t,this.kid.avoid=this.gulls.filter(o=>o.spinT<=0&&!o.carrying&&(o.walking||o.pos.y-this.world.groundAt(o.pos.x,o.pos.z)<1)).map(o=>o.pos);let a={world:this.world,item:r,kid:this.kid,gulls:this.gulls,wind:this.level.wind,cruise:this.cruise||3.5,speedScale:1,center:this.kid.pos,grab:o=>this.grab(o)};for(let o of this.gulls){if(a.speedScale=1,o.state==="chase"&&this.M.rubber&&this.kid.moving&&r.state==="ready"){let l=this.kid.remaining()/ni+.2,c=o.timeLeft(r,a.cruise);c<l*this.M.rubber&&(a.speedScale=te.clamp(c/(l*this.M.rubber),.55,1))}if(o.update(t,e,a),this.running&&this.poopTick(o,t),o.spun&&(this.fx.burst(o.pos.x,o.pos.y+.1,o.pos.z,o.spun==="shoo"?8:12,16513780),o.spun=null),o.walking&&o.spinT<=0&&(o.vx||o.vz)){let l=this.poop.splatAt(o.pos.x,o.pos.z,.22);l&&(this.poop.smear(l),o.spinOut(o.vx,o.vz,"slip"),this.audio.slip())}o.state==="block"&&o.walking&&this.phase==="round"&&this.teach("blocker",()=>o.pos,!0)}this.contacts();for(let o of this.poop.update(t,this.kid))if(o.kind==="kid")(!this.kid.mood||this.kid.mood==="wipe")&&this.kid.setMood("wipe",1),setTimeout(()=>this.audio.yuck(),150),this.setback(1.2);else if(o.kind==="splat"){let l=this.poop.splats[this.poop.splats.length-1];l&&this.teach("poop",()=>new D(l.x,l.y,l.z),!0)}if(!this.kid.busy&&this.kid.moving&&this.kid.speed>.5){let o=this.poop.splatAt(this.kid.pos.x,this.kid.pos.z,.3);o&&(this.poop.smear(o),this.kid.slip(),this.audio.slip(),this.setback(1))}if(r.m){if(r.t+=t,r.state==="pop"){let o=Math.min(1,r.t/.45);r.m.root.scale.setScalar(o<.7?o/.7*1.25:1.25-(o-.7)/.3*.25),o>=1&&(r.state="ready")}if((r.state==="pop"||r.state==="ready")&&(r.pos.y=r.ground+.38+Math.sin(e*3)*.06,r.m.root.position.copy(r.pos),r.m.spin.rotation.y+=t*1.8,r.m.spin.rotation.x=Math.sin(e*1.3)*.3,r.m.mat.emissiveIntensity=.8+.4*Math.sin(e*5)),r.state==="held"&&(r.m.spin.rotation.y+=t*6,!this.kid.mood)){let o=r.m.root.scale.x-t*3;o<=.02?this.clearItem():r.m.root.scale.setScalar(o)}r.state==="taken"&&(r.m.spin.rotation.y+=t*3)}for(let o of this.world.toggles)if(o.hint&&o.hint.visible){let l=(Math.sin(e*3)+1)/2;o.hint.material.opacity=this.tapped?0:.15+.4*l,o.hint.scale.setScalar((o.kind==="umbrella"?1.2:1)*(.9+.15*l))}if(this.running){if(this.phase==="round")this.roundT+=t,r.state==="ready"&&this.tut.round===1&&this.teach("item",()=>r.pos),this.gulls.forEach((o,l)=>{let c=o.fixedSpot?this.spotAt[l]:Math.min(this.reactAt[l],Math.max(this.M.minD,this.arriveAt[l]-(o.timeLeft(r,this.cruise)+.6)));if(o.state==="roam"&&this.roundT>=c&&r.state==="ready"&&(o.fixedSpot||o.pace(this.arriveAt[l]-this.roundT-.6,r,this.cruise),o.spot(r),this.tut.round>=2&&this.teach("mine",()=>o.pos),this.tier.shoo&&this.teach("shoo",()=>o.pos,!0),o.plan.walk&&this.teach("walker",()=>o.pos)),o.state==="chase"&&o.paced&&!o.diving&&!o.walking&&r.state==="ready"){let h=this.arriveAt[l]-this.roundT-(o.timeLeftNoSpin(r,this.cruise*o.flyScale)+.55);h<=0?(o.circleT=0,o.diving=!0):o.circleT=h}if(o.landedNow&&(o.landedNow=!1,this.teach("walker",()=>o.pos)),o.diveSeen){o.diveSeen=!1;let h=this.world.toggles.find(d=>d.kind==="umbrella");this.tut.done.has("dive")?h&&this.teach("diveShield",()=>new D(h.x,h.y+1.4,h.z),!0):this.teach("dive",()=>o.pos,!0)}}),r.state==="ready"&&Math.hypot(this.kid.pos.x-r.pos.x,this.kid.pos.z-r.pos.z)<.55&&this.caught();else if(this.phase==="after"&&(this.wait-=t,this.wait<=0)){if(this.endKind){let o=this.endKind;this.endKind=null,this.assist=o==="lost"?Math.min(3,this.assist+.7):Math.max(0,this.assist-.7),this.phase="beachEnd",this.hud.fade(()=>this.loadBeach(o==="won"?this.beach+1:this.beach))}else if(!n||i)this.phase="over";else{for(let o of this.gulls)o.state==="block"&&o.goHome();if(this.afterT=(this.afterT||0)+t,this.afterT>5)for(let o of this.gulls)o.state!=="roam"&&!o.carrying&&o.spinT<=0&&o.goHome()}if(this.phase==="after"&&!this.endKind&&n&&!i&&this.wait<=0&&this.gulls.every(o=>o.state==="roam")){let o=this.tut.active&&this.tut.round===2&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on),l=null,c=this.tier.aim&&!this.tut.done.has("shield")&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on);o&&this.teach("umbrella",()=>new D(o.x,o.y+1.4,o.z))||c&&this.teach("shield",()=>new D(c.x,c.y+1.4,c.z),!0)||!this.tut.active&&(l=this.nextIntro())&&this.teach(l[0],l[1],!0)||(this.afterT=0,this.spawn())}}if(i&&this.phase==="round"&&r.state==="ready"){this.clearItem();for(let o of this.gulls)o.goHome();this.phase="over"}}}placeBubbles(t,e,n){for(let i of this.gulls)i.placeBubble(t,e,n);this.coach.place(t,e,n)}};var rl=64,Od=.3,uh={sand:16774864,wood:16769899,soft:15980442,water:3114696,mud:5913118},al=class{constructor(t,e){this.world=e;let n=new hr(.06,10).rotateX(-Math.PI/2);this.mat=new Ee({transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new gi(n,this.mat,rl),this.mesh.count=0,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1;for(let i=0;i<rl;i++)this.mesh.setColorAt(i,new vt(uh.sand));t.add(this.mesh),this.dist=new Float32Array(rl),this.total=0,this.t=9,this.m4=new Ot,this.c=new vt}show(t,e,n){let i=this.world,r=0,a=0,o=t,l=e,c=Od*.8;for(let h of n){let d=h[0]-o,u=h[1]-l,f=Math.hypot(d,u);for(;c<=a+f&&r<rl;){let g=(c-a)/f,_=o+d*g,m=l+u*g,p=i.speedAt(_,m)<.9?1.35:1;this.m4.makeScale(p,1,p).setPosition(_,Math.max(i.groundAt(_,m),0)+.035,m),this.mesh.setMatrixAt(r,this.m4),this.mesh.setColorAt(r,this.c.setHex(uh[i.groundKind(_,m)]||uh.sand)),this.dist[r++]=c,c+=Od}a+=f,o=h[0],l=h[1]}this.mesh.count=r,this.total=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.t=0}hide(){this.mesh.count=0,this.t=9}update(t,e,n){if(!this.mesh.count)return;this.t+=t;let i=this.total-e,r=0;for(;r<this.mesh.count&&this.dist[r]<i+.15;)r++;if(r&&n){let o=this.mesh.count-r;for(let l=0;l<o;l++)this.mesh.getMatrixAt(l+r,this.m4),this.mesh.setMatrixAt(l,this.m4),this.mesh.getColorAt(l+r,this.c),this.mesh.setColorAt(l,this.c),this.dist[l]=this.dist[l+r];this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let a=this.t<.25?this.t/.25*.9:Math.max(.55,.9-(this.t-.25)*.3);this.mat.opacity=n?a:Math.max(0,this.mat.opacity-t*2.5),!n&&this.mat.opacity<=0&&this.hide()}};var I_={squawk:7,"step-sand":5,"step-wood":5,waves:0,catch:0,"beach-won":0,"beach-lost":0,"item-pop":0,tap:0,"umbrella-open":0,"umbrella-fold":0,gate:0,"bridge-thump":0},Fr=[[0,1],[2,5],[3,4,6]],P_={"item-pop":.25,tap:.09,catch:.5,"beach-won":2,"beach-lost":2,"umbrella-open":.15,"umbrella-fold":.15,gate:.2,"bridge-thump":.3,squawk:.25,"step-sand":.07,"step-wood":.07},L_={squawk:3,"step-sand":3,"step-wood":2},ol=class{constructor(){this.ctx=null,this.volume=.55,this.buf={},this.turn=0,this.turns=[0,0,0],this.lastFlap=0,this.lastStep=-1,this.bags={},this.lastTake={},this.lastAt={},this.playing={},this.toneAt=new Map}gate(t,e,n=2,i=.3){let r=this.ctx.currentTime;if(r-(this.lastAt[t]??-9)<e)return!1;let a=(this.live||(this.live={}))[t]=(this.live[t]||[]).filter(o=>o>r);return a.length>=n?!1:(a.push(r+i),this.lastAt[t]=r,!0)}take(t,e){let n=this.bags[t];return(!n||!n.length)&&(n=this.bags[t]=[...Array(e).keys()].sort(()=>Math.random()-.5),e>1&&n[n.length-1]===this.lastTake[t]&&n.unshift(n.pop())),this.lastTake[t]=n.pop()}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.build(),this.load()}this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx}suspend(){try{this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}catch{}}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.2)}build(){let t=this.ctx;this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-16,this.limiter.knee.value=10,this.limiter.ratio.value=8,this.limiter.attack.value=.005,this.limiter.release.value=.25,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(this.limiter).connect(t.destination),this.master.gain.setTargetAtTime(this.volume*.8,t.currentTime,.3);let e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let a=0;a<e;a++)i[a]=Math.random()*2-1;this.noise=n,this.seaG=t.createGain(),this.seaG.gain.value=0,this.seaG.connect(this.master);let r=t.createBufferSource();r.buffer=n,r.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=t.createGain(),this.windG.gain.value=0,r.connect(this.windF).connect(this.windG).connect(this.master),r.start()}load(){let t=new URL("sfx/",document.baseURI);for(let[e,n]of Object.entries(I_)){let i=n?Array.from({length:n},(r,a)=>`${e}-${a+1}`):[e];for(let r of i)fetch(new URL(r+".mp3",t)).then(a=>a.ok?a.arrayBuffer():Promise.reject(a.status)).then(a=>new Promise((o,l)=>this.ctx.decodeAudioData(a,o,l))).then(a=>{(this.buf[e]=this.buf[e]||[]).push(a),e==="waves"&&this.startSea()}).catch(()=>{})}}startSea(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.buf.waves[0],e.loop=!0,e.connect(this.seaG),e.start(),this.seaG.gain.setTargetAtTime(.5,t.currentTime,2)}setWind(t){this.ctx&&this.windG.gain.setTargetAtTime(t?.05:0,this.ctx.currentTime,1.2)}windTick(t){this.ctx&&this.windG.gain.value>.001&&this.windF.frequency.setTargetAtTime(380+260*Math.sin(t*.37)+120*Math.sin(t*1.3),this.ctx.currentTime,.3)}play(t,{vol:e=1,rate:n=1,pan:i=0,pick:r=-1,lp:a=0,key:o=t}={}){if(!this.ctx||this.ctx.state!=="running")return!0;let l=this.buf[t];if(!l||!l.length)return!1;let c=this.ctx,h=c.currentTime;if(h-(this.lastAt[o]??-9)<(P_[t]??.05))return!0;let d=this.playing[t]=(this.playing[t]||[]).filter(m=>m>h);if(d.length>=(L_[t]??2))return!0;this.lastAt[o]=h;let u=r>=0?r%l.length:this.take(t,l.length);r>=0&&(this.lastTake[t]=u);let f=c.createBufferSource();f.buffer=l[u],f.playbackRate.value=n*(.97+Math.random()*.06);let g=c.createGain();g.gain.value=e*(.88+Math.random()*.12),d.push(h+(l[u].duration||1)/f.playbackRate.value);let _=f;if(a){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=a,_.connect(m),_=m}if(c.createStereoPanner){let m=c.createStereoPanner();m.pan.value=i,_.connect(m),_=m}return _.connect(g).connect(this.master),f.start(),!0}voiceOf(t){return Fr[(t%Fr.length+Fr.length)%Fr.length]}nextSquawk(t){let e=this.voiceOf(t),n=t%Fr.length;return e[this.turns[n]++%e.length]}mine(t=1,e=0,n=0){if(!this.ctx)return;let i=this.nextSquawk(n);this.play("squawk",{vol:.9,rate:t*(.97+Math.random()*.06),pan:e,pick:i,key:"squawk"+n})||this.synthMine(t,e)}gullCall(t=1,e=0,n=.35,i=0){if(!this.ctx)return;let r=this.voiceOf(i);this.play("squawk",{vol:n*.6,rate:t*(.92+Math.random()*.1),pan:e,lp:2600,pick:this.nextSquawk(i),key:"squawk"+i})}laugh(t=1,e=0,n=0){this.ctx&&(this.play("squawk",{vol:.75,rate:t*1.12,pan:e,pick:this.nextSquawk(n),key:"squawk"+n})||this.synthMine(t*1.2,e))}flap(t=.3,e=0){if(!this.ctx||this.ctx.state!=="running")return;let n=this.ctx,i=n.currentTime;if(i-this.lastFlap<.07)return;this.lastFlap=i;let r=n.createBufferSource();r.buffer=this.noise;let a=n.createBiquadFilter();a.type="bandpass",a.frequency.value=420+Math.random()*180,a.Q.value=.9;let o=n.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.12*t+1e-4,i+.03),o.gain.exponentialRampToValueAtTime(1e-4,i+.14);let l=r.connect(a);if(n.createStereoPanner){let c=n.createStereoPanner();c.pan.value=e,l=l.connect(c)}l.connect(o).connect(this.master),r.start(i,Math.random()*1.5,.16)}synthMine(t=1,e=0){let n=this.ctx,i=n.currentTime+.01,r=.55,a=n.createOscillator();a.type="sawtooth";let o=[[0,620],[.15,820],[.35,760],[r,560]];a.frequency.setValueAtTime(o[0][1]*t,i);for(let[u,f]of o.slice(1))a.frequency.linearRampToValueAtTime(f*t,i+u);let l=n.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(.25,i+.05),l.gain.linearRampToValueAtTime(1,i+.12),l.gain.setValueAtTime(1,i+.34),l.gain.linearRampToValueAtTime(.4,i+.42),l.gain.linearRampToValueAtTime(1e-4,i+r);let c=n.createGain();c.gain.value=.22;let h=[{q:8,g:1,pts:[[0,280],[.07,280],[.16,850],[.28,850],[.38,380],[.5,300]]},{q:10,g:.6,pts:[[0,1100],[.16,1300],[.36,2300],[.5,1800]]},{q:12,g:.3,pts:[[0,2500],[.2,2700],[.45,3e3]]}];a.connect(l);for(let u of h){let f=n.createBiquadFilter();f.type="bandpass",f.Q.value=u.q,f.frequency.setValueAtTime(u.pts[0][1],i);for(let[_,m]of u.pts.slice(1))f.frequency.linearRampToValueAtTime(m,i+_);let g=n.createGain();g.gain.value=u.g,l.connect(f).connect(g).connect(c)}let d=c;if(n.createStereoPanner){let u=n.createStereoPanner();u.pan.value=e,d.connect(u),d=u}d.connect(this.master),a.start(i),a.stop(i+r+.05)}step(t="sand"){if(!this.ctx)return;t===!0&&(t="wood");let e=t==="wood",n=Math.random();if(t==="mud"){this.play("step-sand",{vol:.3,rate:.62+n*.08}),this.wet(380,.16,.22);return}if(t==="water"){this.wet(1600,.2,.16,"highpass"),this.tone(500+n*200,.08,.025,"sine",900);return}let i=e?.45:t==="soft"?.3:.4,r=(t==="soft"?.8:.95)+n*.12;this.play(e?"step-wood":"step-sand",{vol:i,rate:r})||this.tone(e?180:120,.05,.04,"triangle")}wet(t,e,n,i="lowpass"){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("wet"+i,.08,2,e))return;t*=.85+Math.random()*.3;let r=this.ctx,a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;let l=r.createBiquadFilter();l.type=i,l.frequency.setValueAtTime(t,a),i==="lowpass"&&l.frequency.exponentialRampToValueAtTime(t*.4,a+e);let c=r.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(n,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()),o.stop(a+e+.02)}patter(t=0){this.ctx&&!this.play("step-sand",{vol:.16,rate:1.7+Math.random()*.2,pan:t})&&this.tone(240,.03,.02,"triangle")}pop(){this.ctx&&!this.play("item-pop",{vol:.7,rate:1.1})&&this.tone(660,.12,.12,"sine",990)}tap(){this.ctx&&!this.play("tap",{vol:.35})&&this.tone(520,.06,.06)}catchIt(){this.ctx&&!this.play("catch",{vol:.8})&&this.arp([523,659,784],.1)}beachWon(){this.ctx&&!this.play("beach-won",{vol:.85})&&this.arp([523,659,784,1046],.13)}beachLost(){this.ctx&&!this.play("beach-lost",{vol:.6})&&this.arp([523,440,392],.16)}toggle(t,e){if(!this.ctx)return;if(t==="bridge"){this.play("tap",{vol:.5,rate:.75})||this.tone(300,.1,.08);return}let n=t==="umbrella"?e?"umbrella-open":"umbrella-fold":t==="gate"?"gate":"bridge-thump";this.play(n,{vol:.6})||this.tone(e?440:330,.12,.1)}poopWhistle(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("whistle",.2,2,t))return;let n=this.ctx,i=n.currentTime,r=n.createOscillator(),a=n.createGain();r.type="sine",r.frequency.setValueAtTime(1500,i),r.frequency.exponentialRampToValueAtTime(420,i+t),a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.07,i+.05),a.gain.setValueAtTime(.07,i+t*.8),a.gain.exponentialRampToValueAtTime(1e-4,i+t);let o=r.connect(a);if(n.createStereoPanner){let l=n.createStereoPanner();l.pan.value=e,o=o.connect(l)}o.connect(this.master),r.start(i),r.stop(i+t+.05)}splat(t=0,e=1){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("splat",.1,2,.2))return;let n=this.ctx,i=n.currentTime,r=n.createBufferSource();r.buffer=this.noise;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,i),a.frequency.exponentialRampToValueAtTime(300,i+.14);let o=n.createGain();o.gain.setValueAtTime(1e-4,i),o.gain.exponentialRampToValueAtTime(.35*e,i+.01),o.gain.exponentialRampToValueAtTime(1e-4,i+.18);let l=r.connect(a).connect(o);if(n.createStereoPanner){let c=n.createStereoPanner();c.pan.value=t,l=l.connect(c)}l.connect(this.master),r.start(i,Math.random()),r.stop(i+.2),this.tone(240,.12,.12*e,"sine",90)}diveWarn(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("divewarn",.3,2,.5))return;let e=this.ctx,n=e.currentTime,i=e.createOscillator(),r=e.createGain();i.type="sine",i.frequency.setValueAtTime(700,n),i.frequency.exponentialRampToValueAtTime(1700,n+.45),r.gain.setValueAtTime(1e-4,n),r.gain.exponentialRampToValueAtTime(.06,n+.05),r.gain.exponentialRampToValueAtTime(1e-4,n+.5);let a=i.connect(r);if(e.createStereoPanner){let o=e.createStereoPanner();o.pan.value=t,a=a.connect(o)}a.connect(this.master),i.start(n),i.stop(n+.55)}diveDrop(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("divedrop",.3,2,.6))return;let e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.2,r.frequency.setValueAtTime(2400,n),r.frequency.exponentialRampToValueAtTime(500,n+.55);let a=e.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.16,n+.12),a.gain.exponentialRampToValueAtTime(1e-4,n+.6);let o=i.connect(r).connect(a);if(e.createStereoPanner){let l=e.createStereoPanner();l.pan.value=t,o=o.connect(l)}o.connect(this.master),i.start(n,Math.random()),i.stop(n+.65)}plip(){this.tone(900,.08,.06,"sine",1400)}slip(){this.splat(0,.7),this.tone(330,.5,.08,"triangle",990)}yuck(){!this.ctx||!this.gate("yuck",1.2,1,.5)||(this.tone(520,.18,.07,"triangle",300),setTimeout(()=>this.tone(440,.28,.06,"triangle",220),180))}bonk(t=0){this.tone(300,.12,.1,"sine",160),this.flap(.5,t)}hmm(t=0){!this.ctx||!this.gate("hmm",.35,1,.2)||(this.tone(1200,.07,.035,"triangle",1500),setTimeout(()=>this.tone(1500,.07,.035,"triangle",1700),90))}tone(t,e,n=.1,i="sine",r=0){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx,o=a.currentTime,l=Math.round(t/20)+i+Math.round(r/40);if(o-(this.toneAt.get(l)??-9)<.06)return;this.toneAt.set(l,o),this.toneAt.size>200&&this.toneAt.clear(),t*=.98+Math.random()*.04,r&&(r*=.98+Math.random()*.04);let c=a.createOscillator(),h=a.createGain();c.type=i,c.frequency.setValueAtTime(t,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(n,o+.01),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(h).connect(this.master),c.start(o),c.stop(o+e+.02)}arp(t,e){t.forEach((n,i)=>setTimeout(()=>this.tone(n,.25,.12,"triangle"),i*e*1e3))}};var D_='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>',N_='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',Bd='<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',U_=`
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
#dots{position:fixed;top:calc(env(safe-area-inset-top,0px) + 66px);left:50%;transform:translateX(-50%);z-index:5;display:flex;gap:7px;pointer-events:none}
#dots i{width:10px;height:10px;border-radius:50%;background:rgba(42,33,24,.25)}
#dots i.on{background:#2a2118;transform:scale(1.3)}
#dots i.done{background:#ffb21f}
#fade{position:fixed;inset:0;z-index:8;background:#fff3d6;opacity:0;pointer-events:none;transition:opacity .55s ease}
#fade.on{opacity:1}
@media (max-height:500px){#hud{padding:4px 10px;gap:9px;border-radius:18px}#hud .face{width:30px;height:30px}#hud .slot{width:26px;height:26px}
  #hud .slot svg{width:24px;height:24px}#hud .slot.gull svg{width:20px;height:20px}#hud .mid{height:26px}#dots{top:calc(env(safe-area-inset-top,0px) + 52px)}}
`,ll=class{constructor(){let t=document.createElement("style");t.textContent=U_,document.head.appendChild(t);let e=document.createElement("div");e.id="hud",e.innerHTML=`<div class="side"><div class="face">${N_}</div>${('<div class="slot kid">'+D_+"</div>").repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">'+Bd+"</div>").repeat(3)}<div class="face">${Bd}</div></div>`,document.body.appendChild(e),this.kidSlots=[...e.querySelectorAll(".slot.kid")],this.gullSlots=[...e.querySelectorAll(".slot.gull")],this.dots=document.createElement("div"),this.dots.id="dots",document.body.appendChild(this.dots),this.fadeEl=document.createElement("div"),this.fadeEl.id="fade",document.body.appendChild(this.fadeEl)}score(t,e){this.kidSlots.forEach((n,i)=>n.classList.toggle("on",i<t)),this.gullSlots.forEach((n,i)=>n.classList.toggle("on",i<e))}beach(t,e){this.dots.innerHTML="";for(let n=0;n<e;n++){let i=document.createElement("i");n===t?i.className="on":n<t&&(i.className="done"),this.dots.appendChild(i)}}fade(t){this.fadeEl.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>this.fadeEl.classList.remove("on"),120)},600)}},cl=class{constructor(t){this.scene=t,this.rings=[],this.parts=[];let e=300;this.N=e,this.geo=new oe,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.geo.setAttribute("position",new he(this.p,3)),this.geo.setAttribute("color",new he(this.c,3)),this.points=new ar(this.geo,new Es({size:9,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.next=0;for(let n=0;n<e;n++)this.p[n*3+1]=-99;this.colors=[16765503,16740193,6273264,8376719,11967728,16747069].map(n=>new vt(n))}setSize(t){this.points.material.size=t}ring(t,e,n){this.ringGeo||(this.ringGeo=new ti(.3,.42,40).rotateX(-Math.PI/2));let i=new $t(this.ringGeo,new Ee({color:16776168,transparent:!0,opacity:.9,depthWrite:!1}));i.position.set(t,e,n),i.renderOrder=3,this.scene.add(i),this.rings.push({m:i,t:0})}burst(t,e,n,i,r=null){for(let a=0;a<i;a++){let o=this.next++%this.N,l=Math.random()*Math.PI*2,c=1.2+Math.random()*2.2;this.p[o*3]=t,this.p[o*3+1]=e,this.p[o*3+2]=n,this.v[o*3]=Math.cos(l)*c*.6,this.v[o*3+1]=2.5+Math.random()*2.5,this.v[o*3+2]=Math.sin(l)*c*.6;let h=r!==null?(this._c||(this._c=new vt)).set(r):this.colors[a%this.colors.length];this.c[o*3]=h.r,this.c[o*3+1]=h.g,this.c[o*3+2]=h.b,this.life[o]=1.1+Math.random()*.6}}update(t){for(let n=this.rings.length-1;n>=0;n--){let i=this.rings[n];i.t+=t;let r=1+i.t*5;i.m.scale.set(r,1,r),i.m.material.opacity=Math.max(0,.9-i.t*1.3),i.t>.7&&(this.scene.remove(i.m),i.m.material.dispose(),this.rings.splice(n,1))}let e=!1;for(let n=0;n<this.N;n++)this.life[n]<=0||(e=!0,this.life[n]-=t,this.v[n*3+1]-=7*t,this.p[n*3]+=this.v[n*3]*t,this.p[n*3+1]+=this.v[n*3+1]*t,this.p[n*3+2]+=this.v[n*3+2]*t,this.life[n]<=0&&(this.p[n*3+1]=-99));(e||this.wasAny)&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0),this.wasAny=e}};var Bn={day:{sun:"#fff3df",sunI:2.2,elev:55,sky:"#dfeeff",ground:"#c9b48a",hemiI:1.4,bg:"#bfe3f5",tint:"#ffffff"},golden:{sun:"#ffc46b",sunI:2,elev:25,sky:"#ffd9a8",ground:"#b08060",hemiI:1.1,bg:"#f6c98f",tint:"#fff0d8"},dusk:{sun:"#ff7a4a",sunI:.6,elev:6,sky:"#5a5f9a",ground:"#3a2f3a",hemiI:.9,bg:"#4a4f7e",tint:"#b9b2d8"}};for(let s of Object.values(Bn))for(let t of["sun","sky","ground","bg","tint"])s[t]=new vt(s[t]);var dh=120,kr=25,hl=class{constructor(t,e){this.scene=t,this.size=e,this.hemi=new xr(14675711,13218954,1.4),t.add(this.hemi),this.sun=new yr(16774111,2.2),this.sun.castShadow=!0;let n=this.sun.shadow;n.mapSize.set(2048,2048),n.bias=-6e-4,n.normalBias=.02;let i=n.camera;i.left=-10,i.right=10,i.top=10,i.bottom=-10,i.near=.5,i.far=60,t.add(this.sun),t.add(this.sun.target),this.bg=new vt,this.tint=new vt(1,1,1),this.focus=new D,this.sessionLength=600,this.reset()}reset(){this.elapsed=0,this.running=!1,this.over=!1,this.sunrise=1,this.mix=0}start(){this.running=!0}setFocus(t,e){this.focus.set(t,0,e)}update(t){this.running&&!this.over&&!this.paused&&(this.elapsed+=t),this.sunrise<1&&(this.sunrise=Math.min(1,this.sunrise+t/4));let e=this.sessionLength-this.elapsed,n,i,r;e>dh?(n=Bn.day,i=Bn.day,r=0):e>kr?(n=Bn.day,i=Bn.golden,r=1-(e-kr)/(dh-kr),r=r*r*(3-2*r)):(n=Bn.golden,i=Bn.dusk,r=1-Math.max(0,e)/kr,r=r*r*(3-2*r)),e<=0&&!this.over&&(this.over=!0,this.justEnded=!0),this.mix=e>dh?0:e>kr?.5*r:.5+.5*r;let a=_=>n[_].clone().lerp(i[_],r),o=_=>n[_]+(i[_]-n[_])*r,l=this.sunrise,c=(_,m)=>l<1?Bn.dusk[m].clone().lerp(_,l):_,h=(_,m)=>l<1?Bn.dusk[m]+(_-Bn.dusk[m])*l:_;this.sun.color.copy(c(a("sun"),"sun")),this.sun.intensity=h(o("sunI"),"sunI"),this.hemi.color.copy(c(a("sky"),"sky")),this.hemi.groundColor.copy(c(a("ground"),"ground")),this.hemi.intensity=h(o("hemiI"),"hemiI"),this.bg.copy(c(a("bg"),"bg")),this.tint.copy(c(a("tint"),"tint"));let d=te.degToRad(h(o("elev"),"elev")),u=te.degToRad(-35+40*this.mix),f=25,g=this.focus;return this.sun.position.set(g.x+Math.cos(d)*Math.sin(u)*f,Math.sin(d)*f,g.z+Math.cos(d)*Math.cos(u)*f),this.sun.target.position.copy(g),this.sun.target.updateMatrixWorld(),this.mix>0&&!this.over||l<1}};var F_=`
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
`,k_=`<svg viewBox="0 0 300 300" aria-hidden="true">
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
</svg>`,ul=class{constructor(){let t=document.createElement("style");t.textContent=F_,document.head.appendChild(t);let e=this.el=document.createElement("div");e.className="goodnight",e.hidden=!0,e.setAttribute("role","img"),e.setAttribute("aria-label","All done for today. Time to stop."),e.innerHTML='<div class="glow"></div>'+k_,document.body.appendChild(e),this.timer=null}show(t=1500){clearTimeout(this.timer),this.el.hidden=!1,this.timer=setTimeout(()=>this.el.classList.add("on"),t)}hide(){clearTimeout(this.timer),this.el.classList.remove("on"),this.timer=setTimeout(()=>{this.el.hidden=!0},2500)}};var zd="mine.v1",dl=class{constructor(){this.data={minutes:10,volume:.55,mode:"little"};try{let t=localStorage.getItem(zd);t&&Object.assign(this.data,JSON.parse(t))}catch{}}save(){try{localStorage.setItem(zd,JSON.stringify(this.data))}catch{}}},O_=`
#parent{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:rgba(30,24,18,.45);z-index:10;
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
`,fl=class{constructor(t,e){this.store=t,this.actions=e;let n=document.createElement("style");n.textContent=O_,document.head.appendChild(n);let i=this.el=document.createElement("div");i.id="parent",i.innerHTML=`<div class="card" role="dialog" aria-label="Grown-up settings">
      <h2>Grown-ups</h2>
      <p class="sub">Tap the sand to walk there, or drag to lead the way. Tap umbrellas, bridges and gates to change them. Get the mystery thing before the gulls: 3 catches clears a beach. The gulls need 3 in a row to win one. Some gulls land and walk: umbrellas only stop the flyers, rocks and water only stop the walkers. First Beach teaches all of this and waits at each step.</p>
      <div class="row"><div class="lbl">Who is playing</div><div class="seg" data-k="mode">
        <button data-v="little">Little (2 to 3)</button><button data-v="big">Big (5 and up)</button></div></div>
      <div class="row"><div class="lbl">Play time before sunset</div><div class="seg" data-k="minutes">
        <button data-v="5">5 min</button><button data-v="10">10 min</button><button data-v="15">15 min</button></div></div>
      <div class="row"><div class="lbl">Sound</div><div class="seg" data-k="volume">
        <button data-v="0">Off</button><button data-v="0.3">Quiet</button><button data-v="0.55">Normal</button></div></div>
      <div class="row">
        <button class="wide" data-a="nextBeach">Skip to the next beach</button>
        <button class="wide" data-a="replayBeach">Start this beach again</button>
        <button class="wide" data-a="replayTips">Show the tips again (starts this beach over)</button>
        <button class="wide" data-a="newSession">Start a new play session (sunrise)</button>
        <button class="wide done" data-a="close">Back to the beach</button>
      </div>
      <p class="note">No ads, no accounts, nothing sent anywhere. Gull voices are Eddie's own recordings; other sounds are CC0 (see CREDITS.md). Uses three.js (MIT licence).</p>
      <div class="dbg"></div>
    </div>`,document.body.appendChild(i);for(let r of["pointerdown","touchstart","wheel"])i.addEventListener(r,a=>a.stopPropagation(),{passive:!0});i.addEventListener("pointerdown",r=>{r.target===i&&this.close()}),i.querySelectorAll(".seg").forEach(r=>r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=r.dataset.k,c=o.dataset.v;l!=="mode"&&(c=Number(c)),this.store.data[l]=c,this.store.save(),this.actions.setting(l,c),this.refresh()})),i.querySelectorAll("[data-a]").forEach(r=>r.addEventListener("click",()=>{let a=r.dataset.a;a!=="close"&&this.actions[a](),this.close()}))}refresh(){this.el.querySelectorAll(".seg").forEach(e=>{let n=String(this.store.data[e.dataset.k]);e.querySelectorAll("button").forEach(i=>i.classList.toggle("on",i.dataset.v===n))});let t=this.actions.info?this.actions.info():"";this.el.querySelector(".dbg").textContent=t}get isOpen(){return this.el.classList.contains("open")}open(){this.refresh(),this.el.classList.add("open")}close(){this.el.classList.remove("open")}};var B_=`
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
`,z_=`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
</svg>`,pl=class s{constructor(t){let e=document.createElement("style");e.textContent=B_,document.head.appendChild(e);let n=document.querySelector?document.querySelector(".turnme"):null;n||(n=document.createElement("div"),n.className="turnme",n.innerHTML=z_+"<p>Turn sideways to play</p>",document.body.appendChild(n)),n.classList.remove("early"),this.el=n;for(let r of["pointerdown","touchstart","wheel"])n.addEventListener(r,a=>a.stopPropagation(),{passive:!0});this.on=!1;let i=()=>this.check();window.addEventListener("resize",i),window.addEventListener("orientationchange",()=>setTimeout(i,250)),this.check(),this.onChange=t}static wants(t,e){return(typeof matchMedia!="function"||matchMedia("(pointer: coarse)").matches)&&e>t*1.1&&Math.min(t,e)<600}check(){let t=s.wants(window.innerWidth,window.innerHeight);t!==this.on&&(this.on=t,this.el.classList.toggle("on",t),this.onChange&&this.onChange(t))}};var H_=`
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
`,V_=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12V5h7M27 12V5h-7M5 20v7h7M27 20v7h-7"/></svg>`,G_=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v7H5M20 5v7h7M12 27v-7H5M20 27v-7h7"/></svg>`,Re=document,W_=()=>Re.fullscreenElement||Re.webkitFullscreenElement||null,Vd=()=>{let s=Re.documentElement;return!!(s&&(s.requestFullscreen||s.webkitRequestFullscreen))},Hd=()=>Vd()&&Re.fullscreenEnabled!==!1&&Re.webkitFullscreenEnabled!==!1,X_=()=>{try{return window.top!==window.self}catch{return!0}},ml=class{constructor(){let t=Re.createElement("style");t.textContent=H_,Re.head.appendChild(t);let e=this.btn=Re.createElement("button");e.id="fsBtn",e.setAttribute("aria-label","Full screen");let n=this.pop=Re.createElement("div");n.id="fsPop",n.setAttribute("role","status"),Re.body.appendChild(e),Re.body.appendChild(n),this.count=0,this.timer=null,this.popTimer=null,this.away=!Hd()&&Vd()&&X_(),!Hd()&&!this.away&&e.classList.add("hide");for(let i of["pointerdown","touchstart","wheel"])e.addEventListener(i,r=>r.stopPropagation(),{passive:!0});e.addEventListener("click",i=>{i.preventDefault(),this.tap()});for(let i of["fullscreenchange","webkitfullscreenchange"])Re.addEventListener(i,()=>this.refresh());this.refresh()}get isFull(){return!!W_()}refresh(){let t=this.isFull;t&&!this.wasFull&&this.say("Full screen. Grown-ups: tap this button 5 times to leave.",0,!1),this.wasFull=t,this.btn.innerHTML=t?G_:V_,this.btn.classList.toggle("in",t),this.btn.setAttribute("aria-label",t?"Leave full screen (tap 5 times)":"Full screen"),t||(this.count=0,clearTimeout(this.timer))}tap(){if(!this.isFull){this.enter();return}if(this.count++,clearTimeout(this.timer),this.count>=5){this.count=0,this.say("Leaving full screen",0,!1),this.exit();return}let t=5-this.count;this.say(`Grown-ups: tap ${t} more ${t===1?"time":"times"} to leave full screen`,this.count,!0),this.timer=setTimeout(()=>{this.count=0},2500)}enter(){let t=Re.documentElement;if(this.away){let e=null;try{e=window.open(location.href,"_blank")}catch{e=null}this.say(e?"Opened the game on its own page. Tap this button there for full screen.":"Full screen works when the game is on its own page. Open its own link, then tap here.",0,!1);return}try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen();e&&e.then&&e.then(()=>{try{let n=screen.orientation;n&&n.lock&&n.lock("landscape").catch(()=>{})}catch{}}),e&&e.catch&&e.catch(()=>this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1))}catch{this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1)}}exit(){try{let t=Re.exitFullscreen?Re.exitFullscreen():Re.webkitExitFullscreen&&Re.webkitExitFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}say(t,e,n){this.pop.innerHTML="";let i=Re.createElement("div");if(i.textContent=t,this.pop.appendChild(i),n){let r=Re.createElement("div");r.className="dots";for(let a=0;a<5;a++){let o=Re.createElement("i");a<e&&(o.className="on"),r.appendChild(o)}this.pop.appendChild(r)}this.pop.classList.add("on"),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>this.pop.classList.remove("on"),n?2500:3500)}};var Ml=s=>{window.__loadStep&&window.__loadStep(s)};Ml(.78);var Vn=Math.PI/4,Os=te.degToRad(40),zs=new dl,Gn=document.getElementById("game"),mn=new Vo({canvas:Gn,antialias:!0,powerPreference:"high-performance"});mn.shadowMap.enabled=!0;mn.shadowMap.type=Gi;mn.shadowMap.autoUpdate=!1;mn.shadowMap.needsUpdate=!0;mn.outputColorSpace=Ge;var q_=42e5,Kd=()=>Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(q_/(window.innerWidth*window.innerHeight)))),jd="mine-quality-v1",ai=0;try{ai=Math.min(1,Math.max(0,+localStorage.getItem(jd)||0))}catch{}var Vr=Math.max(1,Kd()-ai);mn.setPixelRatio(Vr);var Wn=new nr,ln=new Si(-1,1,1,-1,.1,260),Ce=new hl(Wn,16);Ce.sessionLength=zs.data.minutes*60;var cn=new ol;cn.setVolume(zs.data.volume);var gn=new $o(Wn),bl=new Ko(gn),qe=new Qo(Wn,gn,bl,cn),Br=new ll,mh=new cl(Wn),Dt=new sl({scene:Wn,world:gn,grid:bl,kid:qe,audio:cn,hud:Br,fx:mh}),Qd=new al(Wn,gn);Dt.setMode(zs.data.mode);Ml(.85);Dt.loadBeach(0);Ml(.95);var Y_=new D(Math.cos(Vn),0,-Math.sin(Vn)),Z_=new D(-Math.sin(Os)*Math.sin(Vn),Math.cos(Os),-Math.sin(Os)*Math.cos(Vn)),ri={x0:0,x1:0,y0:0,y1:0};(function(){let t=[];for(let a=0;a<Math.PI*2;a+=.05){let o=4;for(;gn.coast(Math.cos(a)*o,Math.sin(a)*o)>-.2&&o<12;)o+=.05;t.push(new D(Math.cos(a)*o,0,Math.sin(a)*o))}for(let a of pn)for(let o of a.gulls)t.push(new D(o.x*.82,3.2,o.z*.82));t.push(new D(5.5,1.1,5.5));let e=1e9,n=-1e9,i=1e9,r=-1e9;for(let a of t){let o=a.dot(Y_),l=a.dot(Z_);e=Math.min(e,o),n=Math.max(n,o),i=Math.min(i,l),r=Math.max(r,l)}Object.assign(ri,{x0:e-.4,x1:n+.4,y0:i-.3,y1:r+.9})})();var zn=1,Hn=1,zr=40;function Pi(){zn=window.innerWidth,Hn=window.innerHeight;let s=Math.max(1,Kd()-ai);Math.abs(s-Vr)>.001&&(Vr=s,mn.setPixelRatio(Vr)),mn.setSize(zn,Hn,!1),Gn.style.width=zn+"px",Gn.style.height=Hn+"px";let t=ri.x1-ri.x0,e=ri.y1-ri.y0;zr=Math.min(zn/t,Hn/(e*(zn/Hn>1.9?.86:1)));let n=(ri.x0+ri.x1)/2,i=(ri.y0+ri.y1)/2-(zn/Hn>1.9?e*.05:0),r=zn/2/zr,a=Hn/2/zr;ln.left=n-r,ln.right=n+r,ln.top=i+a,ln.bottom=i-a,ln.updateProjectionMatrix();let o=60;ln.position.set(Math.sin(Vn)*Math.cos(Os)*o,Math.sin(Os)*o,Math.cos(Vn)*Math.cos(Os)*o),ln.lookAt(0,0,0),ln.updateMatrixWorld();let l=Ce.sun.shadow.camera;l.left=-13,l.right=13,l.top=13,l.bottom=-13,l.far=80,l.updateProjectionMatrix(),Ce.setFocus(0,0),mn.shadowMap.needsUpdate=!0,mh.setSize(Math.max(6,Math.min(12,zr*.2)))}Pi();window.addEventListener("resize",Pi);window.addEventListener("orientationchange",()=>setTimeout(Pi,200));for(let s of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(s,()=>{Pi(),setTimeout(Pi,250)});window.visualViewport&&window.visualViewport.addEventListener("resize",Pi);var tf=new ul,yl=new pl(s=>{Ce.paused=s});Ce.paused=yl.on;new ml;var Gr=!1;function ef(){cn.unlock(),Gr||(Gr=!0,Ce.start(),Dt.running=!0)}var Bs=new fl(zs,{setting(s,t){s==="minutes"&&(Ce.sessionLength=t*60),s==="volume"&&cn.setVolume(t),s==="mode"&&(Dt.setMode(t),Dt.d=.3)},nextBeach(){Br.fade(()=>Dt.loadBeach(Dt.beach+1))},replayBeach(){Br.fade(()=>Dt.loadBeach(Dt.beach))},replayTips(){Dt.replayTips(),Br.fade(()=>Dt.loadBeach(Dt.beach))},newSession(){Ce.reset(),Ce.sunrise=0,Ce.sessionLength=zs.data.minutes*60,tf.hide(),Gr=!1,Dt.running=!1,Dt.d=.3,Dt.resetHowTo(),Br.fade(()=>Dt.loadBeach(0))},info(){let s=Dt.debug;return`Beach ${Dt.beach+1} of ${pn.length}${Dt.lap?` (round ${Dt.lap+1})`:""}: ${Dt.level.name}. ${Dt.gulls.length} gulls. Difficulty ${Dt.d.toFixed(2)}.`+(s?`
Last item: kid about ${s.kidETA}s, gulls about ${s.gullETA}s, gull head start ${s.D}s.`:"")}}),Gd=new vr,Wd=new Ft;function nf(s){return Wd.set(s.clientX/zn*2-1,-(s.clientY/Hn)*2+1),Gd.setFromCamera(Wd,ln),Gd}function sf(s){let t=s.ray.origin,e=s.ray.direction,n=(.1-t.y)/e.y;for(let i=0;i<6;i++){let r=t.x+e.x*n,a=t.z+e.z*n;n=(Math.max(gn.heightAt(r,a),-.1)-t.y)/e.y}return[t.x+e.x*n,t.z+e.z*n]}var ji=new Map,Hs=null,fh=0,ph=null,Wr=new $t(new ti(.16,.26,28).rotateX(-Math.PI/2),new Ee({color:2760984,transparent:!0,opacity:0,depthWrite:!1}));Wr.renderOrder=3;Wn.add(Wr);var Hr=9;function rf(s,t){if(!(qe.mood==="cheer"||qe.mood==="dance"||Dt.waitsForToggle||Dt.waitsForGull)){if(!qe.walkTo(s,t)){Dt.paused&&Dt.onWalk();return}{Dt.onWalk(),Qd.show(qe.pos.x,qe.pos.z,qe.path);let e=qe.goal;Wr.position.set(e[0],gn.groundAt(e[0],e[1])+.03,e[1]),Hr=0}}}Gn.addEventListener("pointerdown",s=>{if(s.preventDefault(),ef(),ji.set(s.pointerId,{x:s.clientX,y:s.clientY}),[...ji.values()].filter(a=>a.x<120&&a.y<120).length>=2){clearTimeout(ph),ph=setTimeout(()=>Bs.open(),2e3);return}if(ji.size>1||Bs.isOpen||yl.on)return;if(Dt.tipFresh){Hs=null;return}let e=nf(s);if(Dt.canShoo){let a=Dt.gullAt(s.clientX,s.clientY,ln,zn,Hn,Math.max(36,zr*.6));if(a&&Dt.shoo(a))return}if(Dt.waitsForGull)return;let n=Dt.toggleAt(e.ray);if(n){Dt.flip(n);return}if(Dt.waitsForToggle)return;let[i,r]=sf(e);cn.tap(),rf(i,r),Hs=s.pointerId,fh=0,Gn.setPointerCapture&&Gn.setPointerCapture(s.pointerId)});Gn.addEventListener("pointermove",s=>{if(ji.has(s.pointerId)&&ji.set(s.pointerId,{x:s.clientX,y:s.clientY}),s.pointerId!==Hs)return;if(Dt.paused){Hs=null;return}let t=performance.now();if(t-fh<120)return;fh=t;let[e,n]=sf(nf(s));rf(e,n)});var af=s=>{ji.delete(s.pointerId),s.pointerId===Hs&&(Hs=null),ji.size<2&&clearTimeout(ph)};Gn.addEventListener("pointerup",af);Gn.addEventListener("pointercancel",af);Gn.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerup",()=>{Gr&&cn.unlock()});window.addEventListener("click",()=>{Gr&&cn.unlock()});var En=new Set;window.addEventListener("keydown",s=>{let t=s.key.toLowerCase();if(t==="p"){Bs.isOpen?Bs.close():Bs.open();return}["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(t)&&(En.add(t),ef(),s.preventDefault())});window.addEventListener("keyup",s=>En.delete(s.key.toLowerCase()));function J_(){if(!En.size)return;let s=0,t=0;if((En.has("arrowup")||En.has("w"))&&(t+=1),(En.has("arrowdown")||En.has("s"))&&(t-=1),(En.has("arrowleft")||En.has("a"))&&(s-=1),(En.has("arrowright")||En.has("d"))&&(s+=1),!s&&!t||Dt.tipFresh)return;let e=s*Math.cos(Vn)-t*Math.sin(Vn),n=-s*Math.sin(Vn)-t*Math.cos(Vn),i=Math.hypot(e,n);!Dt.waitsForToggle&&!Dt.waitsForGull&&qe.walkTo(qe.pos.x+e/i*.8,qe.pos.z+n/i*.8)&&Dt.onWalk()}var vl=performance.now(),Ki=0,Or=16,gl=0,xl=!1;document.addEventListener("visibilitychange",()=>{document.hidden?cn.suspend():(cn.resume(),vl=performance.now())});function of(s){requestAnimationFrame(of);let t=Math.min(.05,(s-vl)/1e3);if(vl=s,Bs.isOpen||yl.on){Yd();return}Ki+=t,J_(),Ce.paused=yl.on||Dt.paused,Ce.update(t);let e=Ce.over;Ce.justEnded&&(Ce.justEnded=!1),e&&!xl&&Dt.phase!=="round"?(xl=!0,tf.show()):!e&&xl&&(xl=!1);let n=!1;gn.update(t,Ki,Ce.tint)&&(mn.shadowMap.needsUpdate=!0);for(let i of gn.toggles)i.settled&&(i.settled=!1,(i.kind==="bridge"||i.kind==="gate")&&(n=!0,i.kind==="bridge"&&cn.toggle("bridge-land",!0)));n&&(bl.rebuild(),qe.replan()),Dt.paused||qe.update(t,Ki),Dt.update(t,Ki,{playing:Dt.running,ending:e}),mh.update(t),Qd.update(t,qe.remaining(),qe.moving),cn.windTick(Ki),Hr+=t,Wr.material.opacity=Hr<.6?.5*(1-Hr/.6):0,Wr.scale.setScalar(1+Hr*.8),Wn.background=Ce.bg,Yd(),Dt.placeBubbles(ln,zn,Hn),$_(t)}var Xd=new D,qd={v:null};function Yd(){(Xd.distanceToSquared(Ce.sun.position)>.01||qd.v!==gn.level)&&(Xd.copy(Ce.sun.position),qd.v=gn.level,mn.shadowMap.needsUpdate=!0),el(Wn).sync(),mn.render(Wn,ln)}var _l=0,Zd=!1,Jd=-1e9;function $_(s){document.hidden||!Dt.running||(Or+=(s*1e3-Or)*.05,Or>22&&Vr>1?(_l=0,++gl>120&&(Ki-Jd<20&&(Zd=!0),ai=Math.min(1,ai+.25),Pi(),gl=0,Or=16,$d())):Or<17.5&&ai>0&&!Zd?(gl=0,++_l>480&&(ai=Math.max(0,ai-.25),Jd=Ki,Pi(),_l=0,$d())):(gl=0,_l=0))}function $d(){try{localStorage.setItem(jd,String(ai))}catch{}}requestAnimationFrame(s=>{vl=s,of(s)});Ml(1);document.body.classList.add("ready");try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}window.mine={game:Dt,world:gn,grid:bl,kid:qe,audio:cn,daylight:Ce,camera:ln,store:zs};
/*! For license information please see mine.js.LEGAL.txt */
