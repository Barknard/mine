var nu=0,ec=1,su=2;var Gn=1,ru=2,Is=3,Ui=0,Le=1,ye=2,Fi=0,Ps=1,ic=2,nc=3,sc=4,au=5;var Wn=100,ou=101,lu=102,cu=103,hu=104,uu=200,du=201,fu=202,pu=203,rc=204,ac=205,mu=206,gu=207,xu=208,_u=209,yu=210,vu=211,Mu=212,bu=213,Su=214,ya=0,va=1,Ma=2,_s=3,ba=4,Sa=5,wa=6,Ta=7,oc=0,wu=1,Tu=2,Si=0,lc=1,cc=2,hc=3,uc=4,dc=5,fc=6,pc=7;var mc=300,wn=301,Xn=302,Ja=303,$a=304,Sr=306,js=1e3,Ii=1001,Ea=1002,Te=1003,Eu=1004;var wr=1005;var Pe=1006,Ka=1007;var Tn=1008;var ei=1009,gc=1010,xc=1011,Ls=1012,ja=1013,wi=1014,di=1015,Ti=1016,Qa=1017,to=1018,Ds=1020,_c=35902,yc=35899,vc=1021,Mc=1022,We=1023,Pi=1026,En=1027,eo=1028,io=1029,An=1030,no=1031;var so=1033,Tr=33776,Er=33777,Ar=33778,Rr=33779,ro=35840,ao=35841,oo=35842,lo=35843,co=36196,ho=37492,uo=37496,fo=37488,po=37489,Cr=37490,mo=37491,go=37808,xo=37809,_o=37810,yo=37811,vo=37812,Mo=37813,bo=37814,So=37815,wo=37816,To=37817,Eo=37818,Ao=37819,Ro=37820,Co=37821,Io=36492,Po=36494,Lo=36495,Do=36283,No=36284,Ir=36285,Uo=36286;var Qs=2300,Aa=2301,xa=2302,ql=2303,Yl=2400,Zl=2401,Jl=2402;var Au=3200;var Fo=0,Ru=1,en="",Ge="srgb",tr="srgb-linear",er="linear",se="srgb";var _a=7680;var Cu=519,Iu=512,Pu=513,Lu=514,ko=515,Du=516,Nu=517,Oo=518,Uu=519,Fu=35044,Bo=35048;var bc="300 es",bi=2e3,ys=2001;function bf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Sf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ir(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ku(){let s=ir("canvas");return s.style.display="block",s}var Ch={},vs=null;function Sc(...s){let t="THREE."+s.shift();vs?vs("log",t,...s):console.log(t,...s)}function Ou(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Pt(...s){s=Ou(s);let t="THREE."+s.shift();if(vs)vs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Lt(...s){s=Ou(s);let t="THREE."+s.shift();if(vs)vs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function kn(...s){let t=s.join(" ");t in Ch||(Ch[t]=!0,Pt(...s))}function Bu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zu={[ya]:va,[Ma]:wa,[ba]:Ta,[_s]:Sa,[va]:ya,[wa]:Ma,[Ta]:ba,[Sa]:_s},Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=1234567,$s=Math.PI/180,Ms=180/Math.PI;function Ns(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function wc(s,t){return(s%t+t)%t}function wf(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Tf(s,t,e){return s!==t?(e-s)/(t-s):0}function Ks(s,t,e){return(1-e)*s+e*t}function Ef(s,t,e,i){return Ks(s,t,1-Math.exp(-e*i))}function Af(s,t=1){return t-Math.abs(wc(s,t*2)-t)}function Rf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Cf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function If(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Pf(s,t){return s+Math.random()*(t-s)}function Lf(s){return s*(.5-Math.random())}function Df(s){s!==void 0&&(Ih=s);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nf(s){return s*$s}function Uf(s){return s*Ms}function Ff(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function kf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Of(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bf(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*d,l*u,o*c);break;case"YZY":s.set(l*u,o*h,l*d,o*c);break;case"ZXZ":s.set(l*d,l*u,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:Pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function gs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:case Uint8ClampedArray:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}var te={DEG2RAD:$s,RAD2DEG:Ms,generateUUID:Ns,clamp:Jt,euclideanModulo:wc,mapLinear:wf,inverseLerp:Tf,lerp:Ks,damp:Ef,pingpong:Af,smoothstep:Rf,smootherstep:Cf,randInt:If,randFloat:Pf,randFloatSpread:Lf,seededRandom:Df,degToRad:Nf,radToDeg:Uf,isPowerOfTwo:Ff,ceilPowerOfTwo:kf,floorPowerOfTwo:Of,setQuaternionFromProperEuler:Bf,normalize:Ze,denormalize:gs},Cc=class Cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cc.prototype.isVector2=!0;var Ft=Cc,ui=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let m=l*u+c*f+h*g+d*_;m<0&&(u=-u,f=-f,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let M=Math.acos(m),b=Math.sin(M);p=Math.sin(p*M)/b,o=Math.sin(o*M)/b,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),u=l(i/2),f=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ic=class Ic{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ph.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Tl.copy(this).projectOnVector(t),this.sub(Tl)}reflect(t){return this.sub(Tl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ic.prototype.isVector3=!0;var N=Ic,Tl=new N,Ph=new ui,Pc=class Pc{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],_=n[0],m=n[3],p=n[6],M=n[1],b=n[4],y=n[7],w=n[2],S=n[5],A=n[8];return r[0]=a*_+o*M+l*w,r[3]=a*m+o*b+l*S,r[6]=a*p+o*y+l*A,r[1]=c*_+h*M+d*w,r[4]=c*m+h*b+d*S,r[7]=c*p+h*y+d*A,r[2]=u*_+f*M+g*w,r[5]=u*m+f*b+g*S,r[8]=u*p+f*y+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+i*u+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(n*c-h*i)*_,t[2]=(o*i-n*a)*_,t[3]=u*_,t[4]=(h*e-n*l)*_,t[5]=(n*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(El.makeScale(t,e)),this}rotate(t){return kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(El.makeRotation(-t)),this}translate(t,e){return kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(El.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var Nt=Pc,El=new Nt,Lh=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zf(){let s={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(n.r=xs(n.r),n.g=xs(n.g),n.b=xs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===en?er:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return kn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return kn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[tr]:{primaries:t,whitePoint:i,transfer:er,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}var Zt=zf();function $i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var is,Ra=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{is===void 0&&(is=ir("canvas")),is.width=t.width,is.height=t.height;let n=is.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=is}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ir("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($i(e[i]/255)*255):e[i]=$i(e[i]);return{data:e,width:t.width,height:t.height}}else return Pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Al(n[a].image)):r.push(Al(n[a]))}else r=Al(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Al(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ra.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Pt("Texture: Unable to serialize Texture."),{})}var Vf=0,Rl=new N,Je=class s extends Li{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ii,n=Ii,r=Pe,a=Tn,o=We,l=ei,c=s.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Ns(),this.name="",this.source=new bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Rl).x}get height(){return this.source.getSize(Rl).y}get depth(){return this.source.getSize(Rl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Pt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=mc;Je.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,y=(f+1)/2,w=(p+1)/2,S=(h+u)/4,A=(d+_)/4,x=(g+m)/4;return b>y&&b>w?b<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(b),n=S/i,r=A/i):y>w?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=S/n,r=x/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=A/r,n=x/r),this.set(i,n,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var xe=Lc,Ca=class extends Li{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e),this.textures=[];let n={width:t,height:e,depth:i.depth},r=new Je(n),a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new bs(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ti=class extends Ca{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nr=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ia=class extends Je{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Te,this.minFilter=Te,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Za=class Za{constructor(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,m)}set(t,e,i,n,r,a,o,l,c,h,d,u,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Za().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gf,t,Wf)}lookAt(t,e,i){let n=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),hn.crossVectors(i,ii),hn.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),hn.crossVectors(i,ii)),hn.normalize(),Jr.crossVectors(ii,hn),n[0]=hn.x,n[4]=Jr.x,n[8]=ii.x,n[1]=hn.y,n[5]=Jr.y,n[9]=ii.y,n[2]=hn.z,n[6]=Jr.z,n[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],_=i[6],m=i[10],p=i[14],M=i[3],b=i[7],y=i[11],w=i[15],S=n[0],A=n[4],x=n[8],E=n[12],R=n[1],I=n[5],P=n[9],U=n[13],D=n[2],L=n[6],H=n[10],Y=n[14],Q=n[3],B=n[7],W=n[11],K=n[15];return r[0]=a*S+o*R+l*D+c*Q,r[4]=a*A+o*I+l*L+c*B,r[8]=a*x+o*P+l*H+c*W,r[12]=a*E+o*U+l*Y+c*K,r[1]=h*S+d*R+u*D+f*Q,r[5]=h*A+d*I+u*L+f*B,r[9]=h*x+d*P+u*H+f*W,r[13]=h*E+d*U+u*Y+f*K,r[2]=g*S+_*R+m*D+p*Q,r[6]=g*A+_*I+m*L+p*B,r[10]=g*x+_*P+m*H+p*W,r[14]=g*E+_*U+m*Y+p*K,r[3]=M*S+b*R+y*D+w*Q,r[7]=M*A+b*I+y*L+w*B,r[11]=M*x+b*P+y*H+w*W,r[15]=M*E+b*U+y*Y+w*K,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15],M=l*f-c*u,b=o*f-c*d,y=o*u-l*d,w=a*f-c*h,S=a*u-l*h,A=a*d-o*h;return e*(_*M-m*b+p*y)-i*(g*M-m*w+p*S)+n*(g*b-_*w+p*A)-r*(g*y-_*S+m*A)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=e*o-i*a,b=e*l-n*a,y=e*c-r*a,w=i*l-n*o,S=i*c-r*o,A=n*c-r*l,x=h*_-d*g,E=h*m-u*g,R=h*p-f*g,I=d*m-u*_,P=d*p-f*_,U=u*p-f*m,D=M*U-b*P+y*I+w*R-S*E+A*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(o*U-l*P+c*I)*L,t[1]=(n*P-i*U-r*I)*L,t[2]=(_*A-m*S+p*w)*L,t[3]=(u*S-d*A-f*w)*L,t[4]=(l*R-a*U-c*E)*L,t[5]=(e*U-n*R+r*E)*L,t[6]=(m*y-g*A-p*b)*L,t[7]=(h*A-u*y+f*b)*L,t[8]=(a*P-o*R+c*x)*L,t[9]=(i*R-e*P-r*x)*L,t[10]=(g*S-_*y+p*M)*L,t[11]=(d*y-h*S-f*M)*L,t[12]=(o*E-a*I-l*x)*L,t[13]=(e*I-i*E+n*x)*L,t[14]=(_*b-g*w-m*M)*L,t[15]=(h*w-d*b+u*M)*L,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,m=a*d,p=o*d,M=l*c,b=l*h,y=l*d,w=i.x,S=i.y,A=i.z;return n[0]=(1-(_+p))*w,n[1]=(f+y)*w,n[2]=(g-b)*w,n[3]=0,n[4]=(f-y)*S,n[5]=(1-(u+p))*S,n[6]=(m+M)*S,n[7]=0,n[8]=(g+b)*A,n[9]=(m-M)*A,n[10]=(1-(u+_))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ns.set(n[0],n[1],n[2]).length(),o=ns.set(n[4],n[5],n[6]).length(),l=ns.set(n[8],n[9],n[10]).length();r<0&&(a=-a),_i.copy(this);let c=1/a,h=1/o,d=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=h,_i.elements[5]*=h,_i.elements[6]*=h,_i.elements[8]*=d,_i.elements[9]*=d,_i.elements[10]*=d,e.setFromRotationMatrix(_i),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=bi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),u=(e+t)/(e-t),f=(i+n)/(i-n),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===bi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ys)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=bi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),u=-(e+t)/(e-t),f=-(i+n)/(i-n),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===bi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ys)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Za.prototype.isMatrix4=!0;var Ot=Za,ns=new N,_i=new Ot,Gf=new N(0,0,0),Wf=new N(1,1,1),hn=new N,Jr=new N,ii=new N,Nh=new Ot,Uh=new ui,Di=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],u=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Nh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,Fh=new N,ss=new ui,Xi=new Ot,$r=new N,Ws=new N,qf=new N,Yf=new ui,kh=new N(1,0,0),Oh=new N(0,1,0),Bh=new N(0,0,1),zh={type:"added"},Zf={type:"removed"},rs={type:"childadded",child:null},Cl={type:"childremoved",child:null},ke=class s extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Di,i=new ui,n=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Nt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.multiply(ss),this}rotateOnWorldAxis(t,e){return ss.setFromAxisAngle(t,e),this.quaternion.premultiply(ss),this}rotateX(t){return this.rotateOnAxis(kh,t)}rotateY(t){return this.rotateOnAxis(Oh,t)}rotateZ(t){return this.rotateOnAxis(Bh,t)}translateOnAxis(t,e){return Fh.copy(t).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(kh,t)}translateY(t){return this.translateOnAxis(Oh,t)}translateZ(t){return this.translateOnAxis(Bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?$r.copy(t):$r.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ws,$r,this.up):Xi.lookAt($r,Ws,this.up),this.quaternion.setFromRotationMatrix(Xi),n&&(Xi.extractRotation(n.matrixWorld),ss.setFromRotationMatrix(Xi),this.quaternion.premultiply(ss.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zh),rs.child=t,this.dispatchEvent(rs),rs.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zf),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zh),rs.child=t,this.dispatchEvent(rs),rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Yf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ke.DEFAULT_UP=new N(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jt=class extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jf={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},un={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function Il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Mt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=wc(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Il(a,r,t+1/3),this.g=Il(a,r,t),this.b=Il(a,r,t-1/3)}return Zt.colorSpaceToWorking(this,n),this}setStyle(t,e=Ge){function i(r){r!==void 0&&parseFloat(r)<1&&Pt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Pt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Pt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){let i=Hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Pt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$i(t.r),this.g=$i(t.g),this.b=$i(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Zt.workingToColorSpace(Ve.copy(this),t),Math.round(Jt(Ve.r*255,0,255))*65536+Math.round(Jt(Ve.g*255,0,255))*256+Math.round(Jt(Ve.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(Ve.copy(this),e);let i=Ve.r,n=Ve.g,r=Ve.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ge){Zt.workingToColorSpace(Ve.copy(this),t);let e=Ve.r,i=Ve.g,n=Ve.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(un),this.setHSL(un.h+t,un.s+e,un.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(un),t.getHSL(Kr);let i=Ks(un.h,Kr.h,e),n=Ks(un.s,Kr.s,e),r=Ks(un.l,Kr.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ve=new Mt;Mt.NAMES=Hu;var sr=class extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new N,qi=new N,Pl=new N,Yi=new N,as=new N,os=new N,Hh=new N,Ll=new N,Dl=new N,Nl=new N,Ul=new xe,Fl=new xe,kl=new xe,mn=class s{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),yi.subVectors(t,e),n.cross(yi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){yi.subVectors(n,e),qi.subVectors(i,e),Pl.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(qi),l=yi.dot(Pl),c=qi.dot(qi),h=qi.dot(Pl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ul.setScalar(0),Fl.setScalar(0),kl.setScalar(0),Ul.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,i),kl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ul,r.x),a.addScaledVector(Fl,r.y),a.addScaledVector(kl,r.z),a}static isFrontFacing(t,e,i,n){return yi.subVectors(i,e),qi.subVectors(t,e),yi.cross(qi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),yi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;as.subVectors(n,i),os.subVectors(r,i),Ll.subVectors(t,i);let l=as.dot(Ll),c=os.dot(Ll);if(l<=0&&c<=0)return e.copy(i);Dl.subVectors(t,n);let h=as.dot(Dl),d=os.dot(Dl);if(h>=0&&d<=h)return e.copy(n);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(as,a);Nl.subVectors(t,r);let f=as.dot(Nl),g=os.dot(Nl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(os,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Hh.subVectors(r,n),o=(d-h)/(d-h+(f-g)),e.copy(n).addScaledVector(Hh,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(as,a).addScaledVector(os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vi):vi.fromBufferAttribute(r,a),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jr.copy(i.boundingBox)),jr.applyMatrix4(t.matrixWorld),this.union(jr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),Qr.subVectors(this.max,Xs),ls.subVectors(t.a,Xs),cs.subVectors(t.b,Xs),hs.subVectors(t.c,Xs),dn.subVectors(cs,ls),fn.subVectors(hs,cs),Dn.subVectors(ls,hs);let e=[0,-dn.z,dn.y,0,-fn.z,fn.y,0,-Dn.z,Dn.y,dn.z,0,-dn.x,fn.z,0,-fn.x,Dn.z,0,-Dn.x,-dn.y,dn.x,0,-fn.y,fn.x,0,-Dn.y,Dn.x,0];return!Ol(e,ls,cs,hs,Qr)||(e=[1,0,0,0,1,0,0,0,1],!Ol(e,ls,cs,hs,Qr))?!1:(ta.crossVectors(dn,fn),e=[ta.x,ta.y,ta.z],Ol(e,ls,cs,hs,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zi=[new N,new N,new N,new N,new N,new N,new N,new N],vi=new N,jr=new Ni,ls=new N,cs=new N,hs=new N,dn=new N,fn=new N,Dn=new N,Xs=new N,Qr=new N,ta=new N,Nn=new N;function Ol(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Nn.fromArray(s,r);let o=n.x*Math.abs(Nn.x)+n.y*Math.abs(Nn.y)+n.z*Math.abs(Nn.z),l=t.dot(Nn),c=e.dot(Nn),h=i.dot(Nn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new N,ea=new Ft,$f=0,he=class extends Li{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$f++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Fu,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),n=Ze(n,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}};var rr=class extends he{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ar=class extends he{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Wt=class extends he{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kf=new Ni,qs=new N,Bl=new N,Ki=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Kf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(qs,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Bl)),this.expandByPoint(qs.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jf=0,hi=new Ot,zl=new ke,us=new N,ni=new Ni,Ys=new Ni,Fe=new N,oe=class s extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Nt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return zl.lookAt(t),zl.updateMatrix(),this.applyMatrix4(zl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(ni.min,Ys.min),ni.expandByPoint(Fe),Fe.addVectors(ni.max,Ys.max),ni.expandByPoint(Fe)):(ni.expandByPoint(Ys.min),ni.expandByPoint(Ys.max))}ni.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(us.fromBufferAttribute(t,c),Fe.add(us)),n=Math.max(n,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new he(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new N,l[x]=new N;let c=new N,h=new N,d=new N,u=new Ft,f=new Ft,g=new Ft,_=new N,m=new N;function p(x,E,R){c.fromBufferAttribute(i,x),h.fromBufferAttribute(i,E),d.fromBufferAttribute(i,R),u.fromBufferAttribute(r,x),f.fromBufferAttribute(r,E),g.fromBufferAttribute(r,R),h.sub(c),d.sub(c),f.sub(u),g.sub(u);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(I),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[x].add(_),o[E].add(_),o[R].add(_),l[x].add(m),l[E].add(m),l[R].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let x=0,E=M.length;x<E;++x){let R=M[x],I=R.start,P=R.count;for(let U=I,D=I+P;U<D;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new N,y=new N,w=new N,S=new N;function A(x){w.fromBufferAttribute(n,x),S.copy(w);let E=o[x];b.copy(E),b.sub(w.multiplyScalar(w.dot(E))).normalize(),y.crossVectors(S,E);let I=y.dot(l[x])<0?-1:1;a.setXYZW(x,b.x,b.y,b.z,I)}for(let x=0,E=M.length;x<E;++x){let R=M[x],I=R.start,P=R.count;for(let U=I,D=I+P;U<D;U+=3)A(t.getX(U+0)),A(t.getX(U+1)),A(t.getX(U+2))}this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new he(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let n=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new he(u,h,d)}if(this.index===null)return Pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hl=new N,Qf=new N,tp=new Nt,Mi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Hl.subVectors(i,e).cross(Qf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Hl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tp.getNormalMatrix(t),n=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ep=0,ji=class extends Li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Ps,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=Wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_a,this.stencilZFail=_a,this.stencilZPass=_a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Pt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Pt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Mi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ft().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ji=new N,Vl=new N,ia=new N,na=new N,Ts=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ji)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ji.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ji.copy(this.origin).addScaledVector(this.direction,e),Ji.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Vl.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),na.copy(this.origin).sub(Vl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ia),o=na.dot(this.direction),l=-na.dot(ia),c=na.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(Vl).addScaledVector(ia,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ji.subVectors(t.center,this.origin);let i=Ji.dot(this.direction),n=Ji.dot(Ji)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ji)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,m=e.z-a.z,p=i.x-a.x,M=i.y-a.y,b=i.z-a.z,y=Math.abs(l),w=Math.abs(c),S=Math.abs(h),A,x,E,R,I,P,U,D,L,H,Y,Q;if(y>=w&&y>=S?(E=l,P=d,L=g,Q=p,l>=0?(A=c,x=h,R=u,I=f,U=_,D=m,H=M,Y=b):(A=h,x=c,R=f,I=u,U=m,D=_,H=b,Y=M)):w>=S?(E=c,P=u,L=_,Q=M,c>=0?(A=h,x=l,R=f,I=d,U=m,D=g,H=b,Y=p):(A=l,x=h,R=d,I=f,U=g,D=m,H=p,Y=b)):(E=h,P=f,L=m,Q=b,h>=0?(A=l,x=c,R=d,I=u,U=g,D=_,H=p,Y=M):(A=c,x=l,R=u,I=d,U=_,D=g,H=M,Y=p)),E===0)return null;let B=A/E,W=x/E,K=1/E,ht=R-B*P,pt=I-W*P,Ht=U-B*L,Vt=D-W*L,Kt=H-B*Q,J=Y-W*Q,et=Kt*Vt-J*Ht,vt=ht*J-pt*Kt,Ut=Ht*pt-Vt*ht;if(n){if(et<0||vt<0||Ut<0)return null}else if((et<0||vt<0||Ut<0)&&(et>0||vt>0||Ut>0))return null;let _t=et+vt+Ut;if(_t===0)return null;let Gt=K*(et*P+vt*L+Ut*Q);return(_t>0?Gt<0:Gt>0)?null:this.at(Gt/_t,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vh=new Ot,Un=new Ts,sa=new Ki,Gh=new N,ra=new N,aa=new N,oa=new N,Gl=new N,la=new N,Wh=new N,ca=new N,$t=class extends ke{constructor(t=new oe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Gl.fromBufferAttribute(d,t),a?la.addScaledVector(Gl,h):la.addScaledVector(Gl.sub(e),h))}e.add(la)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),sa.copy(i.boundingSphere),sa.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(sa.containsPoint(Un.origin)===!1&&(Un.intersectSphere(sa,Gh)===null||Un.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(Vh.copy(r).invert(),Un.copy(t.ray).applyMatrix4(Vh),!(i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=b;y<w;y+=3){let S=o.getX(y),A=o.getX(y+1),x=o.getX(y+2);n=ha(this,p,t,i,c,h,d,S,A,x),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),b=o.getX(m+1),y=o.getX(m+2);n=ha(this,a,t,i,c,h,d,M,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let m=u[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,w=b;y<w;y+=3){let S=y,A=y+1,x=y+2;n=ha(this,p,t,i,c,h,d,S,A,x),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,b=m+1,y=m+2;n=ha(this,a,t,i,c,h,d,M,b,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function ip(s,t,e,i,n,r,a,o){let l;if(t.side===Le?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Ui,o),l===null)return null;ca.copy(o),ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:s}}function ha(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ra),s.getVertexPosition(l,aa),s.getVertexPosition(c,oa);let h=ip(s,t,e,i,ra,aa,oa,Wh);if(h){let d=new N;mn.getBarycoord(Wh,ra,aa,oa,d),n&&(h.uv=mn.getInterpolatedAttribute(n,o,l,c,d,new Ft)),r&&(h.uv1=mn.getInterpolatedAttribute(r,o,l,c,d,new Ft)),a&&(h.normal=mn.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};mn.getNormal(ra,aa,oa,u.normal),h.face=u,h.barycoord=d}return h}var Qi=class extends Je{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Te,h=Te,d,u){super(null,a,o,l,c,h,n,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var or=class extends he{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new Ot,Xh=new Ot,ua=[],qh=new Ni,np=new Ot,Zs=new $t,Js=new Ki,gn=class extends $t{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new or(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),qh.copy(t.boundingBox).applyMatrix4(ds),this.boundingBox.union(qh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ds),Js.copy(t.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Zs.geometry=this.geometry,Zs.material=this.material,Zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(i),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ds),Xh.multiplyMatrices(i,ds),Zs.matrixWorld=Xh,Zs.raycast(t,ua);for(let a=0,o=ua.length;a<o;a++){let l=ua[a];l.instanceId=r,l.object=this,e.push(l)}ua.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new or(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(n*this.count),n,this.count,eo,di));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Fn=new Ki,sp=new Ft(.5,.5),da=new N,Es=class{constructor(t=new Mi,e=new Mi,i=new Mi,n=new Mi,r=new Mi,a=new Mi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=bi,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],b=r[13],y=r[14],w=r[15];if(n[0].setComponents(c-a,f-h,p-g,w-M).normalize(),n[1].setComponents(c+a,f+h,p+g,w+M).normalize(),n[2].setComponents(c+o,f+d,p+_,w+b).normalize(),n[3].setComponents(c-o,f-d,p-_,w-b).normalize(),i)n[4].setComponents(l,u,m,y).normalize(),n[5].setComponents(c-l,f-u,p-m,w-y).normalize();else if(n[4].setComponents(c-l,f-u,p-m,w-y).normalize(),e===bi)n[5].setComponents(c+l,f+u,p+m,w+y).normalize();else if(e===ys)n[5].setComponents(l,u,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=sp.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(da.x=n.normal.x>0?t.max.x:t.min.x,da.y=n.normal.y>0?t.max.y:t.min.y,da.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yh=new Ot,$l=new Ts,fa=new Ki,pa=new N,lr=class extends ke{constructor(t=new oe,e=new As){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(n),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;Yh.copy(n).invert(),$l.copy(t.ray).applyMatrix4(Yh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let m=c.getX(g);pa.fromBufferAttribute(d,m),Zh(pa,m,l,n,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)pa.fromBufferAttribute(d,g),Zh(pa,g,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zh(s,t,e,i,n,r,a){let o=$l.distanceSqToPoint(s);if(o<e){let l=new N;$l.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends Je{constructor(t=[],e=wn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xn=class extends Je{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends Je{constructor(t,e,i=wi,n,r,a,o=Te,l=Te,c,h=Pi,d=1){if(h!==Pi&&h!==En)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Pa=class extends _n{constructor(t,e=wi,i=wn,n,r,a=Te,o=Te,l,c=Pi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},hr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yn=class s extends oe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2));function g(_,m,p,M,b,y,w,S,A,x,E){let R=y/A,I=w/x,P=y/2,U=w/2,D=S/2,L=A+1,H=x+1,Y=0,Q=0,B=new N;for(let W=0;W<H;W++){let K=W*I-U;for(let ht=0;ht<L;ht++){let pt=ht*R-P;B[_]=pt*M,B[m]=K*b,B[p]=D,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[p]=S>0?1:-1,h.push(B.x,B.y,B.z),d.push(ht/A),d.push(1-W/x),Y+=1}}for(let W=0;W<x;W++)for(let K=0;K<A;K++){let ht=u+K+L*W,pt=u+K+L*(W+1),Ht=u+(K+1)+L*(W+1),Vt=u+(K+1)+L*W;l.push(ht,pt,Vt),l.push(pt,Ht,Vt),Q+=6}o.addGroup(f,Q,E),f+=Q,u+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ur=class s extends oe{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,d=Math.PI/2*t,u=e,f=2*d+u,g=i*2+r,_=n+1,m=new N,p=new N;for(let M=0;M<=g;M++){let b=0,y=0,w=0,S=0;if(M<=i){let E=M/i,R=E*Math.PI/2;y=-h-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),b=E*d}else if(M<=i+r){let E=(M-i)/r;y=-h+E*e,w=t,S=0,b=d+E*u}else{let E=(M-i-r)/i,R=E*Math.PI/2;y=h+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),b=d+u+E*d}let A=Math.max(0,Math.min(1,b/f)),x=0;M===0?x=.5/n:M===g&&(x=-.5/n);for(let E=0;E<=n;E++){let R=E/n,I=R*Math.PI*2,P=Math.sin(I),U=Math.cos(I);p.x=-w*U,p.y=y,p.z=w*P,o.push(p.x,p.y,p.z),m.set(-w*U,S,w*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+x,A)}if(M>0){let E=(M-1)*_;for(let R=0;R<n;R++){let I=E+R,P=E+R+1,U=M*_+R,D=M*_+R+1;a.push(I,P,U),a.push(P,D,U)}}}this.setIndex(a),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},dr=class s extends oe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=i+d/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},On=class s extends oe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],m=i/2,p=0;M(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function M(){let y=new N,w=new N,S=0,A=(e-t)/i;for(let x=0;x<=r;x++){let E=[],R=x/r,I=R*(e-t)+t;for(let P=0;P<=n;P++){let U=P/n,D=U*l+o,L=Math.sin(D),H=Math.cos(D);w.x=I*L,w.y=-R*i+m,w.z=I*H,d.push(w.x,w.y,w.z),y.set(L,A,H).normalize(),u.push(y.x,y.y,y.z),f.push(U,1-R),E.push(g++)}_.push(E)}for(let x=0;x<n;x++)for(let E=0;E<r;E++){let R=_[E][x],I=_[E+1][x],P=_[E+1][x+1],U=_[E][x+1];(t>0||E!==0)&&(h.push(R,I,U),S+=3),(e>0||E!==r-1)&&(h.push(I,P,U),S+=3)}c.addGroup(p,S,0),p+=S}function b(y){let w=g,S=new Ft,A=new N,x=0,E=y===!0?t:e,R=y===!0?1:-1;for(let P=1;P<=n;P++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),g++;let I=g;for(let P=0;P<=n;P++){let D=P/n*l+o,L=Math.cos(D),H=Math.sin(D);A.x=E*H,A.y=m*R,A.z=E*L,d.push(A.x,A.y,A.z),u.push(0,R,0),S.x=L*.5+.5,S.y=H*.5*R+.5,f.push(S.x,S.y),g++}for(let P=0;P<n;P++){let U=w+P,D=I+P;y===!0?h.push(D,D+1,U):h.push(D+1,D,U),x+=3}c.addGroup(p,x,y===!0?1:2),p+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bn=class s extends On{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zn=class s extends oe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let b=new N,y=new N,w=new N;for(let S=0;S<e.length;S+=3)f(e[S+0],b),f(e[S+1],y),f(e[S+2],w),l(b,y,w,M)}function l(M,b,y,w){let S=w+1,A=[];for(let x=0;x<=S;x++){A[x]=[];let E=M.clone().lerp(y,x/S),R=b.clone().lerp(y,x/S),I=S-x;for(let P=0;P<=I;P++)P===0&&x===S?A[x][P]=E:A[x][P]=E.clone().lerp(R,P/I)}for(let x=0;x<S;x++)for(let E=0;E<2*(S-x)-1;E++){let R=Math.floor(E/2);E%2===0?(u(A[x][R+1]),u(A[x+1][R]),u(A[x][R])):(u(A[x][R+1]),u(A[x+1][R+1]),u(A[x+1][R]))}}function c(M){let b=new N;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(M),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){let M=new N;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];let y=m(M)/2/Math.PI+.5,w=p(M)/Math.PI+.5;a.push(y,1-w)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let b=a[M+0],y=a[M+2],w=a[M+4],S=Math.max(b,y,w),A=Math.min(b,y,w);S>.9&&A<.1&&(b<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),w<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){let y=M*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){let M=new N,b=new N,y=new N,w=new N,S=new Ft,A=new Ft,x=new Ft;for(let E=0,R=0;E<r.length;E+=9,R+=6){M.set(r[E+0],r[E+1],r[E+2]),b.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),S.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),x.set(a[R+4],a[R+5]),w.copy(M).add(b).add(y).divideScalar(3);let I=m(w);_(S,R+0,M,I),_(A,R+2,b,I),_(x,R+4,y,I)}}function _(M,b,y,w){w<0&&M.x===1&&(a[b]=M.x-1),y.x===0&&y.z===0&&(a[b]=w/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}},Hn=class s extends zn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-n,-i,0,-n,i,0,n,-i,0,n,i,-n,-i,0,-n,i,0,n,-i,0,n,i,0,-i,0,-n,i,0,-n,-i,0,n,i,0,n],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Rs=class s extends zn{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var fr=class s extends zn{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},$e=class s extends oe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*u-a;for(let b=0;b<c;b++){let y=b*d-r;g.push(y,-M,0),_.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let b=M+c*p,y=M+c*(p+1),w=M+1+c*(p+1),S=M+1+c*p;f.push(b,y,S),f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},tn=class s extends oe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/n,f=new N,g=new Ft;for(let _=0;_<=n;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<n;_++){let m=_*(i+1);for(let p=0;p<i;p++){let M=p+m,b=M,y=M+i+1,w=M+i+2,S=M+1;o.push(b,y,S),o.push(y,w,S)}}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pr=class s extends oe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new N,u=new N,f=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){let M=[],b=p/i,y=a+b*o,w=t*Math.cos(y),S=Math.sqrt(t*t-w*w),A=0;p===0&&a===0?A=.5/e:p===i&&l===Math.PI&&(A=-.5/e);for(let x=0;x<=e;x++){let E=x/e,R=n+E*r;d.x=-S*Math.cos(R),d.y=w,d.z=S*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(E+A,1-b),M.push(c++)}h.push(M)}for(let p=0;p<i;p++)for(let M=0;M<e;M++){let b=h[p][M+1],y=h[p][M],w=h[p+1][M],S=h[p+1][M+1];(p!==0||a>0)&&f.push(b,y,S),(p!==i-1||l<Math.PI)&&f.push(y,w,S)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mr=class s extends zn{constructor(t=1,e=0){let i=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],n=[2,1,0,0,3,2,1,3,0,2,3,1];super(i,n,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Vn=class s extends oe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],d=[],u=new N,f=new N,g=new N;for(let _=0;_<=i;_++){let m=a+_/i*o;for(let p=0;p<=n;p++){let M=p/n*r;f.x=(t+e*Math.cos(m))*Math.cos(M),f.y=(t+e*Math.cos(m))*Math.sin(M),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(p/n),d.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=n;m++){let p=(n+1)*_+m-1,M=(n+1)*(_-1)+m-1,b=(n+1)*(_-1)+m,y=(n+1)*_+m;l.push(p,M,y),l.push(M,b,y)}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},gr=class s extends oe{constructor(t=1,e=.4,i=64,n=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:n,p:r,q:a},i=Math.floor(i),n=Math.floor(n);let o=[],l=[],c=[],h=[],d=new N,u=new N,f=new N,g=new N,_=new N,m=new N,p=new N;for(let b=0;b<=i;++b){let y=b/i*r*Math.PI*2;M(y,r,a,t,f),M(y+.01,r,a,t,g),m.subVectors(g,f),p.addVectors(g,f),_.crossVectors(m,p),p.crossVectors(_,m),_.normalize(),p.normalize();for(let w=0;w<=n;++w){let S=w/n*Math.PI*2,A=-e*Math.cos(S),x=e*Math.sin(S);d.x=f.x+(A*p.x+x*_.x),d.y=f.y+(A*p.y+x*_.y),d.z=f.z+(A*p.z+x*_.z),l.push(d.x,d.y,d.z),u.subVectors(d,f).normalize(),c.push(u.x,u.y,u.z),h.push(b/i),h.push(w/n)}}for(let b=1;b<=i;b++)for(let y=1;y<=n;y++){let w=(n+1)*(b-1)+(y-1),S=(n+1)*b+(y-1),A=(n+1)*b+y,x=(n+1)*(b-1)+y;o.push(w,S,x),o.push(S,A,x)}this.setIndex(o),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(h,2));function M(b,y,w,S,A){let x=Math.cos(b),E=Math.sin(b),R=w/y*b,I=Math.cos(R);A.x=S*(2+I)*.5*x,A.y=S*(2+I)*E*.5,A.z=S*Math.sin(R)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function qn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Jh(n))n.isRenderTargetTexture?(Pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Jh(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Xe(s){let t={};for(let e=0;e<s.length;e++){let i=qn(s[e]);for(let n in i)t[n]=i[n]}return t}function Jh(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Tc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Vu={clone:qn,merge:Xe},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qn(t.uniforms),this.uniformsGroups=rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Mt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"v3":this.uniforms[i].value=new N().fromArray(n.value);break;case"v4":this.uniforms[i].value=new xe().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Nt().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},La=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Cs=class extends ji{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Mt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fo,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Da=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Au,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Na=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wl(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var vn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ua=class extends vn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,o=2*e-i;break;case Jl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:a=t,l=2*i-e;break;case Jl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),_=g*g,m=_*g,p=-u*m+2*u*_-u*g,M=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*g+1,b=(-1-f)*m+(1.5+f)*_+.5*g,y=f*m-f*_;for(let w=0;w!==o;++w)r[w]=p*a[h+w]+M*a[c+w]+b*a[l+w]+y*a[d+w];return r}},Fa=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},ka=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Oa=class extends vn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(i-e)/(n-e),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=f*u+g*2,M=d[p],b=d[p+1],y=t*u+g*2,w=h[y],S=h[y+1],A=cp(i,e,M,w,n);r[g]=Gu(A,_,b,S,m)}return r}};function Gu(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function lp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function cp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Gu(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=lp(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var si=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Wl(t.settings)&&(i.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Oa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case Aa:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break;case ql:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Pt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Aa;case this.InterpolantFactoryMethodSmooth:return xa;case this.InterpolantFactoryMethodBezier:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Wl(this.settings)&&($h(this.settings.inTangents,t),$h(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Sf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===xa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Wl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $h(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}si.prototype.ValueTypeName="";si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=Aa;var Mn=class extends si{constructor(t,e,i){super(t,e,i)}};Mn.prototype.ValueTypeName="bool";Mn.prototype.ValueBufferType=Array;Mn.prototype.DefaultInterpolation=Qs;Mn.prototype.InterpolantFactoryMethodLinear=void 0;Mn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};Ba.prototype.ValueTypeName="color";var za=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};za.prototype.ValueTypeName="number";var Ha=class extends vn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)ui.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends si{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ha(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var bn=class extends si{constructor(t,e,i){super(t,e,i)}};bn.prototype.ValueTypeName="string";bn.prototype.ValueBufferType=Array;bn.prototype.DefaultInterpolation=Qs;bn.prototype.InterpolantFactoryMethodLinear=void 0;bn.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends si{constructor(t,e,i,n){super(t,e,i,n)}};Va.prototype.ValueTypeName="vector";var Ga=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wu=new Ga,Wa=class{constructor(t){this.manager=t!==void 0?t:Wu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Wa.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},yr=class extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xl=new Ot,Kh=new N,jh=new N,Xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Es,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Xl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Xl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ys||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ma=new N,ga=new ui,Ci=new N,vr=class extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ma,ga,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ma,ga,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ma,ga,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},pn=new N,Qh=new Ft,tu=new Ft,Qe=class extends vr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($s*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan($s*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pn.x,pn.y).multiplyScalar(-t/pn.z),pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pn.x,pn.y).multiplyScalar(-t/pn.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($s*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sn=class extends vr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Kl=class extends Xa{constructor(){super(new Sn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new Kl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ps=-90,ms=1,qa=class extends ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Qe(ps,ms,t,e);n.layers=this.layers,this.add(n);let r=new Qe(ps,ms,t,e);r.layers=this.layers,this.add(r);let a=new Qe(ps,ms,t,e);a.layers=this.layers,this.add(a);let o=new Qe(ps,ms,t,e);o.layers=this.layers,this.add(o);let l=new Qe(ps,ms,t,e);l.layers=this.layers,this.add(l);let c=new Qe(ps,ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===bi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ya=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Ec="\\[\\]\\.:\\/",hp=new RegExp("["+Ec+"]","g"),Ac="[^"+Ec+"]",up="[^"+Ec.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Ac),fp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),gp=new RegExp("^"+dp+fp+pp+mp+"$"),xp=["material","materials","bones","map"],jl=class{constructor(t,e,i){let n=i||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},me=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){let e=gp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);xp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=jl;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uy=new Float32Array(1);var eu=new Ot,br=class{constructor(t,e,i=0,n=1/0){this.ray=new Ts(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eu),this}intersectObject(t,e=!0,i=[]){return Ql(t,this,i,e),i.sort(iu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)Ql(t[n],this,i,e);return i.sort(iu),i}};function iu(s,t){return s.distance-t.distance}function Ql(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],t,e,!0)}}var Dc=class Dc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Dc.prototype.isMatrix2=!0;var tc=Dc;function Rc(s,t,e,i){let n=_p(i);switch(e){case vc:return s*t;case eo:return s*t/n.components*n.byteLength;case io:return s*t/n.components*n.byteLength;case An:return s*t*2/n.components*n.byteLength;case no:return s*t*2/n.components*n.byteLength;case Mc:return s*t*3/n.components*n.byteLength;case We:return s*t*4/n.components*n.byteLength;case so:return s*t*4/n.components*n.byteLength;case Tr:case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ar:case Rr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ao:case lo:return Math.max(s,16)*Math.max(t,8)/4;case ro:case oo:return Math.max(s,8)*Math.max(t,8)/2;case co:case ho:case fo:case po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case Cr:case mo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _o:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case yo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case So:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case To:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ao:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Co:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Io:case Po:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Do:case No:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ir:case Uo:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _p(s){switch(s){case ei:case gc:return{byteLength:1,components:1};case Ls:case xc:case Ti:return{byteLength:2,components:1};case Qa:case to:return{byteLength:2,components:4};case wi:case ja:case di:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"186"}}));typeof window<"u"&&(window.__THREE__?Pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="186");function dd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function vp(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,o),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){let g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){let _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pp=`vec3 transformed = vec3( position );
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
} // validated`,Np=`#ifdef USE_IRIDESCENCE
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
#endif`,Up=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kp="gl_FragColor = linearToOutputTexel( gl_FragColor );",jp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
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
#endif`,ym=`uniform sampler2D dfgLUT;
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
}`,vm=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Im=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,km=`#ifdef USE_MORPHTARGETS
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
#endif`,Om=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jm=`#ifdef OPAQUE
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
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a0=`float getShadowMask() {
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
}`,o0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l0=`#ifdef USE_SKINNING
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
#endif`,c0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h0=`#ifdef USE_SKINNING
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
#endif`,u0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,d0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M0=`varying vec2 vUv;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`#include <common>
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
}`,R0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,I0=`#define DISTANCE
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
}`,L0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D0=`uniform float scale;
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
}`,N0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,F0=`uniform vec3 diffuse;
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
}`,k0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,H0=`#define NORMAL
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
}`,V0=`#define NORMAL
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
}`,G0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,X0=`#define STANDARD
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
}`,q0=`#define STANDARD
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
}`,Y0=`#define TOON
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
}`,Z0=`#define TOON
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
}`,J0=`uniform float size;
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
}`,K0=`#include <common>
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
}`,j0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,tg=`uniform vec3 diffuse;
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
}`,zt={alphahash_fragment:Mp,alphahash_pars_fragment:bp,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Tp,alphatest_pars_fragment:Ep,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Ip,begin_vertex:Pp,beginnormal_vertex:Lp,bsdfs:Dp,iridescence_fragment:Np,bumpmap_pars_fragment:Up,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:kp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:zp,color_pars_fragment:Hp,color_pars_vertex:Vp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:Zp,emissivemap_fragment:Jp,emissivemap_pars_fragment:$p,colorspace_fragment:Kp,colorspace_pars_fragment:jp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:im,envmap_physical_pars_fragment:fm,envmap_vertex:nm,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:ym,lights_fragment_begin:vm,lights_fragment_maps:Mm,lights_fragment_end:bm,lightprobes_pars_fragment:Sm,logdepthbuf_fragment:wm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Im,map_particle_pars_fragment:Pm,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Nm,morphcolor_vertex:Um,morphnormal_vertex:Fm,morphtarget_pars_vertex:km,morphtarget_vertex:Om,normal_fragment_begin:Bm,normal_fragment_maps:zm,normal_pars_fragment:Hm,normal_pars_vertex:Vm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:Jm,packing:$m,premultiplied_alpha_fragment:Km,project_vertex:jm,dithering_fragment:Qm,dithering_pars_fragment:t0,roughnessmap_fragment:e0,roughnessmap_pars_fragment:i0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:s0,shadowmap_vertex:r0,shadowmask_pars_fragment:a0,skinbase_vertex:o0,skinning_pars_vertex:l0,skinning_vertex:c0,skinnormal_vertex:h0,specularmap_fragment:u0,specularmap_pars_fragment:d0,tonemapping_fragment:f0,tonemapping_pars_fragment:p0,transmission_fragment:m0,transmission_pars_fragment:g0,uv_pars_fragment:x0,uv_pars_vertex:_0,uv_vertex:y0,worldpos_vertex:v0,background_vert:M0,background_frag:b0,backgroundCube_vert:S0,backgroundCube_frag:w0,cube_vert:T0,cube_frag:E0,depth_vert:A0,depth_frag:R0,distance_vert:C0,distance_frag:I0,equirect_vert:P0,equirect_frag:L0,linedashed_vert:D0,linedashed_frag:N0,meshbasic_vert:U0,meshbasic_frag:F0,meshlambert_vert:k0,meshlambert_frag:O0,meshmatcap_vert:B0,meshmatcap_frag:z0,meshnormal_vert:H0,meshnormal_frag:V0,meshphong_vert:G0,meshphong_frag:W0,meshphysical_vert:X0,meshphysical_frag:q0,meshtoon_vert:Y0,meshtoon_frag:Z0,points_vert:J0,points_frag:$0,shadow_vert:K0,shadow_frag:j0,sprite_vert:Q0,sprite_frag:tg},dt={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new N},probesMax:{value:new N},probesResolution:{value:new N}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},Oi={basic:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:zt.meshbasic_vert,fragmentShader:zt.meshbasic_frag},lambert:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:zt.meshlambert_vert,fragmentShader:zt.meshlambert_frag},phong:{uniforms:Xe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:zt.meshphong_vert,fragmentShader:zt.meshphong_frag},standard:{uniforms:Xe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag},toon:{uniforms:Xe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Mt(0)}}]),vertexShader:zt.meshtoon_vert,fragmentShader:zt.meshtoon_frag},matcap:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:zt.meshmatcap_vert,fragmentShader:zt.meshmatcap_frag},points:{uniforms:Xe([dt.points,dt.fog]),vertexShader:zt.points_vert,fragmentShader:zt.points_frag},dashed:{uniforms:Xe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:zt.linedashed_vert,fragmentShader:zt.linedashed_frag},depth:{uniforms:Xe([dt.common,dt.displacementmap]),vertexShader:zt.depth_vert,fragmentShader:zt.depth_frag},normal:{uniforms:Xe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:zt.meshnormal_vert,fragmentShader:zt.meshnormal_frag},sprite:{uniforms:Xe([dt.sprite,dt.fog]),vertexShader:zt.sprite_vert,fragmentShader:zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:zt.background_vert,fragmentShader:zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:zt.backgroundCube_vert,fragmentShader:zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:zt.cube_vert,fragmentShader:zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:zt.equirect_vert,fragmentShader:zt.equirect_frag},distance:{uniforms:Xe([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:zt.distance_vert,fragmentShader:zt.distance_frag},shadow:{uniforms:Xe([dt.lights,dt.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:zt.shadow_vert,fragmentShader:zt.shadow_frag}};Oi.physical={uniforms:Xe([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:zt.meshphysical_vert,fragmentShader:zt.meshphysical_frag};var zo={r:0,b:0,g:0},eg=new Ot,fd=new Nt;fd.set(-1,0,0,0,1,0,0,0,1);function ig(s,t,e,i,n,r){let a=new Mt(0),o=n===!0?0:1,l,c,h=null,d=0,u=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){let y=M.backgroundBlurriness>0;b=t.get(b,y)}return b}function g(M){let b=!1,y=f(M);y===null?m(a,o):y&&y.isColor&&(m(y,1),b=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(M,b){let y=f(b);y&&(y.isCubeTexture||y.mapping===Sr)?(c===void 0&&(c=new $t(new yn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:qn(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Le,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fd),c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==se,(h!==y||d!==y.version||u!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $t(new $e(2,2),new Ke({name:"BackgroundMaterial",uniforms:qn(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==se,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=s.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,b){M.getRGB(zo,Tc(s)),e.buffers.color.setClear(zo.r,zo.g,zo.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:g,addToRenderList:_,dispose:p}}function ng(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(I,P,U,D,L){let H=!1,Y=d(I,D,U,P);r!==Y&&(r=Y,c(r.object)),H=f(I,D,U,L),H&&g(I,D,U,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(I,P,U,D),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,P,U,D){let L=D.wireframe===!0,H=i[P.id];H===void 0&&(H={},i[P.id]=H);let Y=I.isInstancedMesh===!0?I.id:0,Q=H[Y];Q===void 0&&(Q={},H[Y]=Q);let B=Q[U.id];B===void 0&&(B={},Q[U.id]=B);let W=B[L];return W===void 0&&(W=u(l()),B[L]=W),W}function u(I){let P=[],U=[],D=[];for(let L=0;L<e;L++)P[L]=0,U[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:D,object:I,attributes:{},index:null}}function f(I,P,U,D){let L=r.attributes,H=P.attributes,Y=0,Q=U.getAttributes();for(let B in Q)if(Q[B].location>=0){let K=L[B],ht=H[B];if(ht===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(ht=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(ht=I.instanceColor)),K===void 0||K.attribute!==ht||ht&&K.data!==ht.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function g(I,P,U,D){let L={},H=P.attributes,Y=0,Q=U.getAttributes();for(let B in Q)if(Q[B].location>=0){let K=H[B];K===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let ht={};ht.attribute=K,K&&K.data&&(ht.data=K.data),L[B]=ht,Y++}r.attributes=L,r.attributesNum=Y,r.index=D}function _(){let I=r.newAttributes;for(let P=0,U=I.length;P<U;P++)I[P]=0}function m(I){p(I,0)}function p(I,P){let U=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;U[I]=1,D[I]===0&&(s.enableVertexAttribArray(I),D[I]=1),L[I]!==P&&(s.vertexAttribDivisor(I,P),L[I]=P)}function M(){let I=r.newAttributes,P=r.enabledAttributes;for(let U=0,D=P.length;U<D;U++)P[U]!==I[U]&&(s.disableVertexAttribArray(U),P[U]=0)}function b(I,P,U,D,L,H,Y){Y===!0?s.vertexAttribIPointer(I,P,U,L,H):s.vertexAttribPointer(I,P,U,D,L,H)}function y(I,P,U,D){_();let L=D.attributes,H=U.getAttributes(),Y=P.defaultAttributeValues;for(let Q in H){let B=H[Q];if(B.location>=0){let W=L[Q];if(W===void 0&&(Q==="instanceMatrix"&&I.instanceMatrix&&(W=I.instanceMatrix),Q==="instanceColor"&&I.instanceColor&&(W=I.instanceColor)),W!==void 0){let K=W.normalized,ht=W.itemSize,pt=t.get(W);if(pt===void 0)continue;let Ht=pt.buffer,Vt=pt.type,Kt=pt.bytesPerElement,J=Vt===s.INT||Vt===s.UNSIGNED_INT||W.gpuType===ja;if(W.isInterleavedBufferAttribute){let et=W.data,vt=et.stride,Ut=W.offset;if(et.isInstancedInterleavedBuffer){for(let _t=0;_t<B.locationSize;_t++)p(B.location+_t,et.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let _t=0;_t<B.locationSize;_t++)m(B.location+_t);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let _t=0;_t<B.locationSize;_t++)b(B.location+_t,ht/B.locationSize,Vt,K,vt*Kt,(Ut+ht/B.locationSize*_t)*Kt,J)}else{if(W.isInstancedBufferAttribute){for(let et=0;et<B.locationSize;et++)p(B.location+et,W.meshPerAttribute);I.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let et=0;et<B.locationSize;et++)m(B.location+et);s.bindBuffer(s.ARRAY_BUFFER,Ht);for(let et=0;et<B.locationSize;et++)b(B.location+et,ht/B.locationSize,Vt,K,ht*Kt,ht/B.locationSize*et*Kt,J)}}else if(Y!==void 0){let K=Y[Q];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(B.location,K);break;case 3:s.vertexAttrib3fv(B.location,K);break;case 4:s.vertexAttrib4fv(B.location,K);break;default:s.vertexAttrib1fv(B.location,K)}}}}M()}function w(){E();for(let I in i){let P=i[I];for(let U in P){let D=P[U];for(let L in D){let H=D[L];for(let Y in H)h(H[Y].object),delete H[Y];delete D[L]}}delete i[I]}}function S(I){if(i[I.id]===void 0)return;let P=i[I.id];for(let U in P){let D=P[U];for(let L in D){let H=D[L];for(let Y in H)h(H[Y].object),delete H[Y];delete D[L]}}delete i[I.id]}function A(I){for(let P in i){let U=i[P];for(let D in U){let L=U[D];if(L[I.id]===void 0)continue;let H=L[I.id];for(let Y in H)h(H[Y].object),delete H[Y];delete L[I.id]}}}function x(I){for(let P in i){let U=i[P],D=I.isInstancedMesh===!0?I.id:0,L=U[D];if(L!==void 0){for(let H in L){let Y=L[H];for(let Q in Y)h(Y[Q].object),delete Y[Q];delete L[H]}delete U[D],Object.keys(U).length===0&&delete i[P]}}}function E(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:x,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function sg(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(A){return!(A!==We&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let x=A===Ti&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ei&&A!==di&&!x&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Pt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control");e.reversedDepthBuffer===!0&&u===!1&&Pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:y,maxSamples:w,samples:S}}function ag(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Mi,o=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||n;return n=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,b=M*4,y=p.clippingState||null;l.value=y,y=h(g,u,b,f);for(let w=0;w!==b;++w)y[w]=e[w];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Fs=4,og=6,lg=20,cg=256,Pr=new Sn,Xu=new Mt,Nc=null,Uc=0,Fc=0,kc=!1,hg=new N,Yn=new N,Vo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=hg}=r;Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Nc,Uc,Fc),this._renderer.xr.enabled=kc,t.scissorTest=!1,Us(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===wn||t.mapping===Xn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Nc=this._renderer.getRenderTarget(),Uc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),kc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Pe,minFilter:Pe,generateMipmaps:!1,type:Ti,format:We,colorSpace:tr,depthBuffer:!1},n=qu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qu(t,e,i);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=ug(r)),this._blurMaterial=fg(r,t,e),this._ggxMaterial=dg(r,t,e)}return n}_compileMaterial(t){let e=new $t(new oe,t);this._renderer.compile(e,Pr)}_sceneToCubeUV(t,e,i,n,r){let l=new Qe(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(Xu),d.toneMapping=Si,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(n),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $t(new yn,new Ee({name:"PMREM.Background",side:Le,depthWrite:!1,depthTest:!1})));let _=this._backgroundBox,m=_.material,p=!1,M=t.background;M?M.isColor&&(m.color.copy(M),t.background=null,p=!0):(m.color.copy(Xu),p=!0);for(let b=0;b<6;b++){let y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[b],r.y,r.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[b],r.z)):(l.up.set(0,c[b],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[b]));let w=this._cubeSize;Us(n,y*w,b>2?w:0,w,w),d.setRenderTarget(n),p&&d.render(_,l),d.render(t,l)}d.toneMapping=f,d.autoClear=u,t.background=M}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===wn||t.mapping===Xn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yu());let r=n?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=r;let o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Us(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Pr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodMeshes.length;for(let r=1;r<n;r++)this._applyGGXFilter(t,r-1,r);e.autoClear=i}_applyGGXFilter(t,e,i){let n=this._renderer,r=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;let l=a.uniforms,c=i/(this._lodMeshes.length-1),h=e/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=c*1.25,f=d*u,{_lodMax:g}=this,_=this._sizeLods[i],m=3*_*(i>g-Fs?i-g+Fs:0),p=4*(this._cubeSize-_);l.envMap.value=t.texture,l.roughness.value=f,l.mipInt.value=g-e,Us(r,m,p,3*_,2*_),n.setRenderTarget(r),n.render(o,Pr),l.envMap.value=r.texture,l.roughness.value=0,l.mipInt.value=g-i,Us(t,m,p,3*_,2*_),n.setRenderTarget(t),n.render(o,Pr)}_blur(t,e,i,n){let r=this._pingPongRenderTarget,a=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(t,r,e,i,a),this._blurPass(r,t,i,i,a)}_blurPass(t,e,i,n,r){let a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;let c=o.uniforms;c.envMap.value=t.texture,c.sigma.value=r,c.mipInt.value=this._lodMax-i;let h=this._sizeLods[n],d=3*h*(n>this._lodMax-Fs?n-this._lodMax+Fs:0),u=4*(this._cubeSize-h);Us(e,d,u,3*h,2*h),a.setRenderTarget(e),a.render(l,Pr)}};function ug(s){let t=[],e=[],i=s,n=s-Fs+1+og;for(let r=0;r<n;r++){let a=Math.pow(2,i);t.push(a);let o=1/(a-2),l=-o,c=1+o,h=[l,l,c,l,c,c,l,l,c,c,l,c],d=6,u=6,f=3,g=new Float32Array(f*u*d),_=new Float32Array(f*u*d);for(let p=0;p<d;p++){let M=p%3*2/3-1,b=p>2?0:-1,y=[M,b,0,M+2/3,b,0,M+2/3,b+1,0,M,b,0,M+2/3,b+1,0,M,b+1,0];g.set(y,f*u*p);for(let w=0;w<u;w++){let S=h[w*2]*2-1,A=h[w*2+1]*2-1;p===0?Yn.set(1,A,S):p===1?Yn.set(-S,1,-A):p===2?Yn.set(-S,A,1):p===3?Yn.set(-1,A,-S):p===4?Yn.set(-S,-1,A):Yn.set(S,A,-1),Yn.toArray(_,(p*u+w)*f)}}let m=new oe;m.setAttribute("position",new he(g,f)),m.setAttribute("outputDirection",new he(_,f)),e.push(new $t(m,null)),i>Fs&&i--}return{lodMeshes:e,sizeLods:t}}function qu(s,t,e){let i=new ti(s,t,e);return i.texture.mapping=Sr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Us(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function dg(s,t,e){return new Ke({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:cg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function fg(s,t,e){return new Ke({name:"SphericalGaussianBlur",defines:{SAMPLES:lg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Yu(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xo(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Zu(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Xo(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Go=class extends ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new cr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new yn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:qn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Le,blending:Fi});r.uniforms.tEquirect.value=e;let a=new $t(n,r),o=e.minFilter;return e.minFilter===Tn&&(e.minFilter=Pe),new qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}};function pg(s){let t=new WeakMap,e=new WeakMap,i=null;function n(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Ja||f===$a)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Go(g.height);return _.fromEquirectangularTexture(s,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture){let f=u.mapping,g=f===Ja||f===$a,_=f===wn||f===Xn;if(g||_){let m=e.get(u),p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new Vo(s)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Vo(s)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===Ja?u.mapping=wn:f===$a&&(u.mapping=Xn),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function mg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&kn("WebGLRenderer: "+i+" extension not supported."),n}}}function gg(s,t,e,i){let n={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",a),delete n[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){let u=[],f=d.index,g=d.attributes.position,_=0;if(g===void 0)return;if(f!==null){let M=f.array;_=f.version;for(let b=0,y=M.length;b<y;b+=3){let w=M[b+0],S=M[b+1],A=M[b+2];u.push(w,S,S,A,A,w)}}else{let M=g.array;_=g.version;for(let b=0,y=M.length/3-1;b<y;b+=3){let w=b+0,S=b+1,A=b+2;u.push(w,S,S,A,A,w)}}let m=new(g.count>=65535?ar:rr)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function xg(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){s.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,f){f!==0&&(s.drawElementsInstanced(i,u,r,d*a,f),e.update(u,i,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];e.update(_,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yg(s,t,e){let i=new WeakMap,n=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let E=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let y=o.attributes.position.count*b,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*w*4*d),A=new nr(S,y,w,d);A.type=di,A.needsUpdate=!0;let x=b*4;for(let R=0;R<d;R++){let I=m[R],P=p[R],U=M[R],D=y*w*4*R;for(let L=0;L<I.count;L++){let H=L*x;f===!0&&(n.fromBufferAttribute(I,L),S[D+H+0]=n.x,S[D+H+1]=n.y,S[D+H+2]=n.z,S[D+H+3]=0),g===!0&&(n.fromBufferAttribute(P,L),S[D+H+4]=n.x,S[D+H+5]=n.y,S[D+H+6]=n.z,S[D+H+7]=0),_===!0&&(n.fromBufferAttribute(U,L),S[D+H+8]=n.x,S[D+H+9]=n.y,S[D+H+10]=n.z,S[D+H+11]=U.itemSize===4?n.w:1)}}u={count:d,texture:A,size:new Ft(y,w)},i.set(o,u),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function vg(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Mg={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[fc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function bg(s,t,e,i,n,r){let a=new ti(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=new oe;c.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let h=new La({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new $t(c,h),u=new Sn(-1,1,1,-1,0,1),f=null,g=null,_=!1,m,p=null,M=[],b=!1;this.setSize=function(y,w){a.setSize(y,w),o!==null&&o.setSize(y,w),l!==null&&l.setSize(y,w);for(let S=0;S<M.length;S++){let A=M[S];A.setSize&&A.setSize(y,w)}},this.setEffects=function(y){M=y,b=M.length>0&&M[0].isRenderPass===!0;let w=a.width,S=a.height;M.length>0&&o===null&&(o=new ti(w,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}),l=new ti(w,S,{type:Ti,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){let x=M[A];x.setSize&&x.setSize(w,S)}},this.begin=function(y,w){if(_||y.toneMapping===Si&&M.length===0)return!1;if(p=w,w!==null){let S=w.width,A=w.height;(a.width!==S||a.height!==A)&&this.setSize(S,A)}return b===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=Si,!0},this.hasRenderPass=function(){return b},this.end=function(y,w){y.toneMapping=m,_=!0;let S=a,A=o;for(let x=0;x<M.length;x++){let E=M[x];E.enabled!==!1&&(E.render(y,A,S,w),E.needsSwap!==!1&&(S=A,A=A===o?l:o))}if(f!==y.outputColorSpace||g!==y.toneMapping){f=y.outputColorSpace,g=y.toneMapping,h.defines={},Zt.getTransfer(f)===se&&(h.defines.SRGB_TRANSFER="");let x=Mg[g];x&&(h.defines[x]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=S.texture,y.setRenderTarget(p),y.render(d,u),p=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),h.dispose()}}var pd=new Je,zc=new _n(1,1),md=new nr,gd=new Ia,xd=new cr,Ju=[],$u=[],Ku=new Float32Array(16),ju=new Float32Array(9),Qu=new Float32Array(4);function Os(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ju[n];if(r===void 0&&(r=new Float32Array(n),Ju[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function De(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ne(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function qo(s,t){let e=$u[t];e===void 0&&(e=new Int32Array(t),$u[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Sg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2fv(this.addr,t),Ne(e,t)}}function Tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;s.uniform3fv(this.addr,t),Ne(e,t)}}function Eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4fv(this.addr,t),Ne(e,t)}}function Ag(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Qu.set(i),s.uniformMatrix2fv(this.addr,!1,Qu),Ne(e,i)}}function Rg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;ju.set(i),s.uniformMatrix3fv(this.addr,!1,ju),Ne(e,i)}}function Cg(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(De(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(De(e,i))return;Ku.set(i),s.uniformMatrix4fv(this.addr,!1,Ku),Ne(e,i)}}function Ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Pg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2iv(this.addr,t),Ne(e,t)}}function Lg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3iv(this.addr,t),Ne(e,t)}}function Dg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4iv(this.addr,t),Ne(e,t)}}function Ng(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Ug(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;s.uniform2uiv(this.addr,t),Ne(e,t)}}function Fg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;s.uniform3uiv(this.addr,t),Ne(e,t)}}function kg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;s.uniform4uiv(this.addr,t),Ne(e,t)}}function Og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(zc.compareFunction=e.isReversedDepthBuffer()?Oo:ko,r=zc):r=pd,e.setTexture2D(t||r,n)}function Bg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||gd,n)}function zg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||xd,n)}function Hg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||md,n)}function Vg(s){switch(s){case 5126:return Sg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Ig;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ng;case 36294:return Ug;case 36295:return Fg;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(s,t){s.uniform1fv(this.addr,t)}function Wg(s,t){let e=Os(t,this.size,2);s.uniform2fv(this.addr,e)}function Xg(s,t){let e=Os(t,this.size,3);s.uniform3fv(this.addr,e)}function qg(s,t){let e=Os(t,this.size,4);s.uniform4fv(this.addr,e)}function Yg(s,t){let e=Os(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Zg(s,t){let e=Os(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Jg(s,t){let e=Os(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function $g(s,t){s.uniform1iv(this.addr,t)}function Kg(s,t){s.uniform2iv(this.addr,t)}function jg(s,t){s.uniform3iv(this.addr,t)}function Qg(s,t){s.uniform4iv(this.addr,t)}function tx(s,t){s.uniform1uiv(this.addr,t)}function ex(s,t){s.uniform2uiv(this.addr,t)}function ix(s,t){s.uniform3uiv(this.addr,t)}function nx(s,t){s.uniform4uiv(this.addr,t)}function sx(s,t,e){let i=this.cache,n=t.length,r=qo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zc:a=pd;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function rx(s,t,e){let i=this.cache,n=t.length,r=qo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||gd,r[a])}function ax(s,t,e){let i=this.cache,n=t.length,r=qo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||xd,r[a])}function ox(s,t,e){let i=this.cache,n=t.length,r=qo(e,n);De(i,r)||(s.uniform1iv(this.addr,r),Ne(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||md,r[a])}function lx(s){switch(s){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return $g;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return ix;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}var Hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}},Vc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lx(e.type)}},Gc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function td(s,t){s.seq.push(t),s.map[t.id]=t}function cx(s,t,e){let i=s.name,n=i.length;for(Oc.lastIndex=0;;){let r=Oc.exec(i),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){td(e,c===void 0?new Hc(o,s,t):new Vc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Gc(o),td(e,d)),e=d}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);cx(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ed(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var hx=37297,ux=0;function dx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var id=new Nt;function fx(s){Zt._getMatrix(id,Zt.workingColorSpace,s);let t=`mat3( ${id.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case er:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return Pt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function nd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+dx(s.getShaderSource(t),o)}else return r}function px(s,t){let e=fx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}var mx={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[fc]:"AgX",[pc]:"Neutral",[dc]:"Custom"};function gx(s,t){let e=mx[t];return e===void 0?(Pt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ho=new N;function xx(){Zt.getLuminanceCoefficients(Ho);let s=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _x(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function yx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function vx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Dr(s){return s!==""}function sd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wc(s){return s.replace(Mx,Sx)}var bx=new Map;function Sx(s,t){let e=zt[t];if(e===void 0){let i=bx.get(t);if(i!==void 0)e=zt[i],Pt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">")}return Wc(e)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ad(s){return s.replace(wx,Tx)}function Tx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function od(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Ex={[Gn]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Ax(s){return Ex[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[wn]:"ENVMAP_TYPE_CUBE",[Xn]:"ENVMAP_TYPE_CUBE",[Sr]:"ENVMAP_TYPE_CUBE_UV"};function Cx(s){return s.envMap===!1?"ENVMAP_TYPE_CUBE":Rx[s.envMapMode]||"ENVMAP_TYPE_CUBE"}var Ix={[Xn]:"ENVMAP_MODE_REFRACTION"};function Px(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[oc]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Tu]:"ENVMAP_BLENDING_ADD"};function Dx(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[s.combine]||"ENVMAP_BLENDING_NONE"}function Nx(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Ux(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Ax(e),c=Cx(e),h=Px(e),d=Dx(e),u=Nx(e),f=_x(e),g=yx(r),_=n.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[od(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?zt.tonemapping_pars_fragment:"",e.toneMapping!==Si?gx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",zt.colorspace_pars_fragment,px("linearToOutputTexel",e.outputColorSpace),xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),a=Wc(a),a=sd(a,e),a=rd(a,e),o=Wc(o),o=sd(o,e),o=rd(o,e),a=ad(a),o=ad(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=M+m+a,y=M+p+o,w=ed(n,n.VERTEX_SHADER,b),S=ed(n,n.FRAGMENT_SHADER,y);n.attachShader(_,w),n.attachShader(_,S),e.index0AttributeName!==void 0?n.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(_,0,"position"),n.linkProgram(_);function A(I){if(s.debug.checkShaderErrors){let P=n.getProgramInfoLog(_)||"",U=n.getShaderInfoLog(w)||"",D=n.getShaderInfoLog(S)||"",L=P.trim(),H=U.trim(),Y=D.trim(),Q=!0,B=!0;if(n.getProgramParameter(_,n.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,_,w,S);else{let W=nd(n,w,"vertex"),K=nd(n,S,"fragment");Lt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(_,n.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+W+`
`+K)}else L!==""?Pt("WebGLProgram: Program Info Log:",L):(H===""||Y==="")&&(B=!1);B&&(I.diagnostics={runnable:Q,programLog:L,vertexShader:{log:H,prefix:m},fragmentShader:{log:Y,prefix:p}})}n.deleteShader(w),n.deleteShader(S),x=new ks(n,_),E=vx(n,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=n.getProgramParameter(_,hx)),R},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ux++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=w,this.fragmentShader=S,this}var Fx=0,Xc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qc(t),e.set(t,i)),i}},qc=class{constructor(t){this.id=Fx++,this.code=t,this.usedTimes=0}};function kx(s){return s===An||s===Cr||s===Ir}function Ox(s,t,e,i,n,r){let a=new Ss,o=new Xc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u=i.precision,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,R,I,P,U){let D=I.fog,L=P.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=t.get(x.envMap||H,Y),B=Q&&Q.mapping===Sr?Q.image.height:null,W=f[x.type];x.precision!==null&&(u=i.getMaxPrecision(x.precision),u!==x.precision&&Pt("WebGLProgram.getParameters:",x.precision,"not supported, using",u,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ht=K!==void 0?K.length:0,pt=0;L.morphAttributes.position!==void 0&&(pt=1),L.morphAttributes.normal!==void 0&&(pt=2),L.morphAttributes.color!==void 0&&(pt=3);let Ht,Vt,Kt,J;if(W){let de=Oi[W];Ht=de.vertexShader,Vt=de.fragmentShader}else{Ht=x.vertexShader,Vt=x.fragmentShader;let de=o.getVertexShaderStage(x),ie=o.getFragmentShaderStage(x);o.update(x,de,ie),Kt=de.id,J=ie.id}let et=s.getRenderTarget(),vt=s.state.buffers.depth.getReversed(),Ut=P.isInstancedMesh===!0,_t=P.isBatchedMesh===!0,Gt=!!x.map,Ie=!!x.matcap,Xt=!!Q,ee=!!x.aoMap,ue=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,ge=!!x.normalMap,Ue=!!x.displacementMap,je=!!x.emissiveMap,_e=!!x.metalnessMap,be=!!x.roughnessMap,O=x.anisotropy>0,Be=x.clearcoat>0,re=x.dispersion>0,C=x.retroreflectivity>0,v=x.iridescence>0,z=x.sheen>0,X=x.transmission>0,Z=O&&!!x.anisotropyMap,nt=Be&&!!x.clearcoatMap,rt=Be&&!!x.clearcoatNormalMap,$=Be&&!!x.clearcoatRoughnessMap,tt=v&&!!x.iridescenceMap,at=v&&!!x.iridescenceThicknessMap,Et=z&&!!x.sheenColorMap,ut=z&&!!x.sheenRoughnessMap,ot=!!x.specularMap,At=!!x.specularColorMap,It=!!x.specularIntensityMap,kt=X&&!!x.transmissionMap,k=X&&!!x.thicknessMap,lt=!!x.gradientMap,j=!!x.alphaMap,ct=x.alphaTest>0,gt=!!x.alphaHash,it=!!x.extensions,Rt=Si;x.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(Rt=s.toneMapping);let wt={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ht,fragmentShader:Vt,defines:x.defines,customVertexShaderID:Kt,customFragmentShaderID:J,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:u,batching:_t,batchingColor:_t&&P._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&P.instanceColor!==null,instancingMorph:Ut&&P.morphTexture!==null,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Gt,matcap:Ie,envMap:Xt,envMapMode:Xt&&Q.mapping,envMapCubeUVHeight:B,aoMap:ee,lightMap:ue,bumpMap:Yt,normalMap:ge,displacementMap:Ue,emissiveMap:je,normalMapObjectSpace:ge&&x.normalMapType===Ru,normalMapTangentSpace:ge&&x.normalMapType===Fo,packedNormalMap:ge&&x.normalMapType===Fo&&kx(x.normalMap.format),metalnessMap:_e,roughnessMap:be,anisotropy:O,anisotropyMap:Z,clearcoat:Be,clearcoatMap:nt,clearcoatNormalMap:rt,clearcoatRoughnessMap:$,dispersion:re,retroreflection:C,iridescence:v,iridescenceMap:tt,iridescenceThicknessMap:at,sheen:z,sheenColorMap:Et,sheenRoughnessMap:ut,specularMap:ot,specularColorMap:At,specularIntensityMap:It,transmission:X,transmissionMap:kt,thicknessMap:k,gradientMap:lt,opaque:x.transparent===!1&&x.blending===Ps&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:ct,alphaHash:gt,combine:x.combine,mapUv:Gt&&g(x.map.channel),aoMapUv:ee&&g(x.aoMap.channel),lightMapUv:ue&&g(x.lightMap.channel),bumpMapUv:Yt&&g(x.bumpMap.channel),normalMapUv:ge&&g(x.normalMap.channel),displacementMapUv:Ue&&g(x.displacementMap.channel),emissiveMapUv:je&&g(x.emissiveMap.channel),metalnessMapUv:_e&&g(x.metalnessMap.channel),roughnessMapUv:be&&g(x.roughnessMap.channel),anisotropyMapUv:Z&&g(x.anisotropyMap.channel),clearcoatMapUv:nt&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:rt&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(x.clearcoatRoughnessMap.channel),iridescenceMapUv:tt&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ut&&g(x.sheenRoughnessMap.channel),specularMapUv:ot&&g(x.specularMap.channel),specularColorMapUv:At&&g(x.specularColorMap.channel),specularIntensityMapUv:It&&g(x.specularIntensityMap.channel),transmissionMapUv:kt&&g(x.transmissionMap.channel),thicknessMapUv:k&&g(x.thicknessMap.channel),alphaMapUv:j&&g(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ge||O),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Gt||j),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&ge===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:vt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:U.length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Rt,decodeVideoTexture:Gt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===se,decodeVideoTextureEmissive:je&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===Le,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:it&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&x.extensions.multiDraw===!0||_t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function m(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)E.push(R),E.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(E,x),M(E,x),E.push(s.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function p(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function M(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function b(x){let E=f[x.type],R;if(E){let I=Oi[E];R=Vu.clone(I.uniforms)}else R=x.uniforms;return R}function y(x,E){let R=h.get(E);return R!==void 0?++R.usedTimes:(R=new Ux(s,E,x,n),c.push(R),h.set(E,R)),R}function w(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function A(){o.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:b,acquireProgram:y,releaseProgram:w,releaseShaderCache:S,programs:c,dispose:A}}function Bx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function zx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ld(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function cd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,m,p){let M=s[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:p},s[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=m,M.group=p),t++,M}function l(u,f,g,_,m,p,M){M.reversedDepth===!0&&(m=-m);let b=o(u,f,g,_,m,p);g.transmission>0?i.push(b):g.transparent===!0?n.push(b):e.push(b)}function c(u,f,g,_,m,p){let M=o(u,f,g,_,m,p);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||zx),i.length>1&&i.sort(f||ld),n.length>1&&n.sort(f||ld)}function d(){for(let u=t,f=s.length;u<f;u++){let g=s[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function Hx(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new cd,s.set(i,[a])):n>=r.length?(a=new cd,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Vx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Mt};break;case"SpotLight":e={position:new N,direction:new N,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":e={color:new Mt,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Gx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Wx=0;function Xx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function qx(s){let t=new Vx,e=Gx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);let n=new N,r=new Ot,a=new Ot;function o(c){let h=0,d=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,b=0,y=0,w=0,S=0,A=0,x=0,E=0,R=0;c.sort(Xx);for(let P=0,U=c.length;P<U;P++){let D=c[P],L=D.color,H=D.intensity,Y=D.distance,Q=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===An?Q=D.shadow.map.texture:Q=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=L.r*H,d+=L.g*H,u+=L.b*H;else if(D.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(D.sh.coefficients[B],H);R++}else if(D.isSunLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,K=e.get(D);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=K,i.sunShadowMap[g]=Q;let ht=W.getViewportCount();for(let pt=0;pt<ht;pt++)i.sunShadowMatrix[_+pt]=W.getMatrix(pt),i.sunShadowCascade[_+pt]=W._cascadeData[pt];_+=ht,g++}i.sun[f]=B,f++}else if(D.isDirectionalLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,K=e.get(D);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=B,m++}else if(D.isSpotLight){let B=t.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(L).multiplyScalar(H),B.distance=Y,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,i.spot[M]=B;let W=D.shadow;if(D.map&&(i.spotLightMap[x]=D.map,x++,W.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[M]=W.matrix,D.castShadow){let K=e.get(D);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=Q,A++}M++}else if(D.isRectAreaLight){let B=t.get(D);B.color.copy(L).multiplyScalar(H),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=B,b++}else if(D.isPointLight){let B=t.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let W=D.shadow,K=e.get(D);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,i.pointShadow[p]=K,i.pointShadowMap[p]=Q,i.pointShadowMatrix[p]=D.shadow.matrix,S++}i.point[p]=B,p++}else if(D.isHemisphereLight){let B=t.get(D);B.skyColor.copy(D.color).multiplyScalar(H),B.groundColor.copy(D.groundColor).multiplyScalar(H),i.hemi[y]=B,y++}}b>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==p||I.spotLength!==M||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==A||I.numSpotMaps!==x||I.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+x-E,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.sunLength=f,I.directionalLength=m,I.pointLength=p,I.spotLength=M,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=A,I.numSpotMaps=x,I.numLightProbes=R,i.version=Wx++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let M=0,b=c.length;M<b;M++){let y=c[M];if(y.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),d++}else if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),u++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function hd(s){let t=new qx(s),e=[],i=[],n=[];function r(u){d.camera=u,e.length=0,i.length=0,n.length=0}function a(u){e.push(u)}function o(u){i.push(u)}function l(u){n.push(u)}function c(){t.setup(e)}function h(u){t.setupView(e,u)}let d={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function Yx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new hd(s),t.set(n,[o])):r>=a.length?(o=new hd(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jx=`uniform sampler2D shadow_pass;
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
}`,$x=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Kx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],ud=new Ot,Lr=new N,Bc=new N;function jx(s,t,e){let i=new Es,n=new Ft,r=new Ft,a=new xe,o=new Da,l=new Na,c={},h=e.maxTextureSize,d={[Ui]:Le,[Le]:Ui,[ye]:ye},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Zx,fragmentShader:Jx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new oe;g.setAttribute("position",new he(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new $t(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gn;let p=this.type;this.render=function(S,A,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ru&&(Pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gn);let E=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Fi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=p!==this.type;U&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=S.length;D<L;D++){let H=S[D],Y=H.shadow;if(Y===void 0){Pt("WebGLShadowMap:",H,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;n.copy(Y.mapSize);let Q=Y.getFrameExtents();n.multiply(Q),r.copy(Y.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/Q.x),n.x=r.x*Q.x,Y.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/Q.y),n.y=r.y*Q.y,Y.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=B,Y.map===null||U===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Is){if(H.isPointLight){Pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ti(n.x,n.y,{format:An,type:Ti,minFilter:Pe,magFilter:Pe,generateMipmaps:!1}),Y.map.texture.name=H.name+".shadowMap",Y.map.depthTexture=new _n(n.x,n.y,di),Y.map.depthTexture.name=H.name+".shadowMapDepth",Y.map.depthTexture.format=Pi,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Te,Y.map.depthTexture.magFilter=Te}else H.isPointLight?(Y.map=new Go(n.x),Y.map.depthTexture=new Pa(n.x,wi)):(Y.map=new ti(n.x,n.y),Y.map.depthTexture=new _n(n.x,n.y,wi)),Y.map.depthTexture.name=H.name+".shadowMap",Y.map.depthTexture.format=Pi,this.type===Gn?(Y.map.depthTexture.compareFunction=B?Oo:ko,Y.map.depthTexture.minFilter=Pe,Y.map.depthTexture.magFilter=Pe):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Te,Y.map.depthTexture.magFilter=Te);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==n.x||Y.map.height!==n.y)&&Y.map.setSize(n.x,n.y);let W=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();H.isPointLight!==!0&&Y.updateMatrices(H,x);for(let K=0;K<W;K++){let ht=Y.getCamera(K);if(H.isPointLight){let pt=Y.camera,Ht=Y.matrix,Vt=H.distance||pt.far;Vt!==pt.far&&(pt.far=Vt,pt.updateProjectionMatrix()),Lr.setFromMatrixPosition(H.matrixWorld),pt.position.copy(Lr),Bc.copy(pt.position),Bc.add($x[K]),pt.up.copy(Kx[K]),pt.lookAt(Bc),pt.updateMatrixWorld(),Ht.makeTranslation(-Lr.x,-Lr.y,-Lr.z),ud.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ud,pt.coordinateSystem,pt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)s.setRenderTarget(Y.map,K),s.clear();else{K===0&&(s.setRenderTarget(Y.map),s.clear());let pt=Y.getViewport(K);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),P.viewport(a)}i=Y.getFrustum(K),y(A,x,ht,H,this.type)}Y.isPointLightShadow!==!0&&this.type===Is&&M(Y,x),Y.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(E,R,I)};function M(S,A){let x=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ti(n.x,n.y,{format:An,type:Ti}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(A,null,x,u,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(A,null,x,f,_,null)}function b(S,A,x,E){let R=null,I=x.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(I!==void 0)R=I;else if(R=x.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=R.uuid,U=A.uuid,D=c[P];D===void 0&&(D={},c[P]=D);let L=D[U];L===void 0&&(L=R.clone(),D[U]=L,A.addEventListener("dispose",w)),R=L}if(R.visible=A.visible,R.wireframe=A.wireframe,E===Is?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,x.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=s.properties.get(R);P.light=x}return R}function y(S,A,x,E,R){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&R===Is)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,S.matrixWorld);let U=t.update(S),D=S.material;if(Array.isArray(D)){let L=U.groups;for(let H=0,Y=L.length;H<Y;H++){let Q=L[H],B=D[Q.materialIndex];if(B&&B.visible){let W=b(S,B,E,R);S.onBeforeShadow(s,S,A,x,U,W,Q),s.renderBufferDirect(x,null,U,W,S,Q),S.onAfterShadow(s,S,A,x,U,W,Q)}}}else if(D.visible){let L=b(S,D,E,R);S.onBeforeShadow(s,S,A,x,U,L,null),s.renderBufferDirect(x,null,U,L,S,null),S.onAfterShadow(s,S,A,x,U,L,null)}}let P=S.children;for(let U=0,D=P.length;U<D;U++)y(P[U],A,x,E,R)}function w(S){S.target.removeEventListener("dispose",w);for(let x in c){let E=c[x],R=S.target.uuid;R in E&&(E[R].dispose(),delete E[R])}}}function Qx(s,t){function e(){let k=!1,lt=new xe,j=null,ct=new xe(0,0,0,0);return{setMask:function(gt){j!==gt&&!k&&(s.colorMask(gt,gt,gt,gt),j=gt)},setLocked:function(gt){k=gt},setClear:function(gt,it,Rt,wt,de){de===!0&&(gt*=wt,it*=wt,Rt*=wt),lt.set(gt,it,Rt,wt),ct.equals(lt)===!1&&(s.clearColor(gt,it,Rt,wt),ct.copy(lt))},reset:function(){k=!1,j=null,ct.set(-1,0,0,0)}}}function i(){let k=!1,lt=!1,j=null,ct=null,gt=null;return{setReversed:function(it){if(lt!==it){let Rt=t.get("EXT_clip_control");it?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT),lt=it;let wt=gt;gt=null,this.setClear(wt)}},getReversed:function(){return lt},setTest:function(it){it?et(s.DEPTH_TEST):vt(s.DEPTH_TEST)},setMask:function(it){j!==it&&!k&&(s.depthMask(it),j=it)},setFunc:function(it){if(lt&&(it=zu[it]),ct!==it){switch(it){case ya:s.depthFunc(s.NEVER);break;case va:s.depthFunc(s.ALWAYS);break;case Ma:s.depthFunc(s.LESS);break;case _s:s.depthFunc(s.LEQUAL);break;case ba:s.depthFunc(s.EQUAL);break;case Sa:s.depthFunc(s.GEQUAL);break;case wa:s.depthFunc(s.GREATER);break;case Ta:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=it}},setLocked:function(it){k=it},setClear:function(it){gt!==it&&(gt=it,lt&&(it=1-it),s.clearDepth(it))},reset:function(){k=!1,j=null,ct=null,gt=null,lt=!1}}}function n(){let k=!1,lt=null,j=null,ct=null,gt=null,it=null,Rt=null,wt=null,de=null;return{setTest:function(ie){k||(ie?et(s.STENCIL_TEST):vt(s.STENCIL_TEST))},setMask:function(ie){lt!==ie&&!k&&(s.stencilMask(ie),lt=ie)},setFunc:function(ie,xi,Ai){(j!==ie||ct!==xi||gt!==Ai)&&(s.stencilFunc(ie,xi,Ai),j=ie,ct=xi,gt=Ai)},setOp:function(ie,xi,Ai){(it!==ie||Rt!==xi||wt!==Ai)&&(s.stencilOp(ie,xi,Ai),it=ie,Rt=xi,wt=Ai)},setLocked:function(ie){k=ie},setClear:function(ie){de!==ie&&(s.clearStencil(ie),de=ie)},reset:function(){k=!1,lt=null,j=null,ct=null,gt=null,it=null,Rt=null,wt=null,de=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,y=null,w=null,S=null,A=null,x=new Mt(0,0,0),E=0,R=!1,I=null,P=null,U=null,D=null,L=null,H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Q=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(B)[1]),Y=Q>=1):B.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Y=Q>=2);let W=null,K={},ht=s.getParameter(s.SCISSOR_BOX),pt=s.getParameter(s.VIEWPORT),Ht=new xe().fromArray(ht),Vt=new xe().fromArray(pt);function Kt(k,lt,j,ct){let gt=new Uint8Array(4),it=s.createTexture();s.bindTexture(k,it),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<j;Rt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(lt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return it}let J={};J[s.TEXTURE_2D]=Kt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=Kt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=Kt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=Kt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(_s),Yt(!1),ge(ec),et(s.CULL_FACE),ee(Fi);function et(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function vt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function Ut(k,lt){return u[k]!==lt?(s.bindFramebuffer(k,lt),u[k]=lt,k===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),k===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function _t(k,lt){let j=g,ct=!1;if(k){j=f.get(lt),j===void 0&&(j=[],f.set(lt,j));let gt=k.textures;if(j.length!==gt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let it=0,Rt=gt.length;it<Rt;it++)j[it]=s.COLOR_ATTACHMENT0+it;j.length=gt.length,ct=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ct=!0);ct&&s.drawBuffers(j)}function Gt(k){return _!==k?(s.useProgram(k),_=k,!0):!1}let Ie={[Wn]:s.FUNC_ADD,[ou]:s.FUNC_SUBTRACT,[lu]:s.FUNC_REVERSE_SUBTRACT};Ie[cu]=s.MIN,Ie[hu]=s.MAX;let Xt={[uu]:s.ZERO,[du]:s.ONE,[fu]:s.SRC_COLOR,[rc]:s.SRC_ALPHA,[yu]:s.SRC_ALPHA_SATURATE,[xu]:s.DST_COLOR,[mu]:s.DST_ALPHA,[pu]:s.ONE_MINUS_SRC_COLOR,[ac]:s.ONE_MINUS_SRC_ALPHA,[_u]:s.ONE_MINUS_DST_COLOR,[gu]:s.ONE_MINUS_DST_ALPHA,[vu]:s.CONSTANT_COLOR,[Mu]:s.ONE_MINUS_CONSTANT_COLOR,[bu]:s.CONSTANT_ALPHA,[Su]:s.ONE_MINUS_CONSTANT_ALPHA};function ee(k,lt,j,ct,gt,it,Rt,wt,de,ie){if(k===Fi){m===!0&&(vt(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),k!==au){if(k!==p||ie!==R){if((M!==Wn||w!==Wn)&&(s.blendEquation(s.FUNC_ADD),M=Wn,w=Wn),ie)switch(k){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ic:s.blendFunc(s.ONE,s.ONE);break;case nc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ic:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case nc:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sc:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",k);break}b=null,y=null,S=null,A=null,x.set(0,0,0),E=0,p=k,R=ie}return}gt=gt||lt,it=it||j,Rt=Rt||ct,(lt!==M||gt!==w)&&(s.blendEquationSeparate(Ie[lt],Ie[gt]),M=lt,w=gt),(j!==b||ct!==y||it!==S||Rt!==A)&&(s.blendFuncSeparate(Xt[j],Xt[ct],Xt[it],Xt[Rt]),b=j,y=ct,S=it,A=Rt),(wt.equals(x)===!1||de!==E)&&(s.blendColor(wt.r,wt.g,wt.b,de),x.copy(wt),E=de),p=k,R=!1}function ue(k,lt){k.side===ye?vt(s.CULL_FACE):et(s.CULL_FACE);let j=k.side===Le;lt&&(j=!j),Yt(j),k.blending===Ps&&k.transparent===!1?ee(Fi):ee(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let ct=k.stencilWrite;o.setTest(ct),ct&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),je(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):vt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(k){I!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),I=k)}function ge(k){k!==nu?(et(s.CULL_FACE),k!==P&&(k===ec?s.cullFace(s.BACK):k===su?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):vt(s.CULL_FACE),P=k}function Ue(k){k!==U&&(Y&&s.lineWidth(k),U=k)}function je(k,lt,j){k?(et(s.POLYGON_OFFSET_FILL),(D!==lt||L!==j)&&(D=lt,L=j,a.getReversed()&&(lt=-lt),s.polygonOffset(lt,j))):vt(s.POLYGON_OFFSET_FILL)}function _e(k){k?et(s.SCISSOR_TEST):vt(s.SCISSOR_TEST)}function be(k){k===void 0&&(k=s.TEXTURE0+H-1),W!==k&&(s.activeTexture(k),W=k)}function O(k,lt,j){j===void 0&&(W===null?j=s.TEXTURE0+H-1:j=W);let ct=K[j];ct===void 0&&(ct={type:void 0,texture:void 0},K[j]=ct),(ct.type!==k||ct.texture!==lt)&&(W!==j&&(s.activeTexture(j),W=j),s.bindTexture(k,lt||J[k]),ct.type=k,ct.texture=lt)}function Be(){let k=K[W];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(k){Lt("WebGLState:",k)}}function C(){try{s.compressedTexImage3D(...arguments)}catch(k){Lt("WebGLState:",k)}}function v(){try{s.texSubImage2D(...arguments)}catch(k){Lt("WebGLState:",k)}}function z(){try{s.texSubImage3D(...arguments)}catch(k){Lt("WebGLState:",k)}}function X(){try{s.compressedTexSubImage2D(...arguments)}catch(k){Lt("WebGLState:",k)}}function Z(){try{s.compressedTexSubImage3D(...arguments)}catch(k){Lt("WebGLState:",k)}}function nt(){try{s.texStorage2D(...arguments)}catch(k){Lt("WebGLState:",k)}}function rt(){try{s.texStorage3D(...arguments)}catch(k){Lt("WebGLState:",k)}}function $(){try{s.texImage2D(...arguments)}catch(k){Lt("WebGLState:",k)}}function tt(){try{s.texImage3D(...arguments)}catch(k){Lt("WebGLState:",k)}}function at(k){return d[k]!==void 0?d[k]:s.getParameter(k)}function Et(k,lt){d[k]!==lt&&(s.pixelStorei(k,lt),d[k]=lt)}function ut(k){Ht.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),Ht.copy(k))}function ot(k){Vt.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),Vt.copy(k))}function At(k,lt){let j=c.get(lt);j===void 0&&(j=new WeakMap,c.set(lt,j));let ct=j.get(k);ct===void 0&&(ct=s.getUniformBlockIndex(lt,k.name),j.set(k,ct))}function It(k,lt){let ct=c.get(lt).get(k);l.get(lt)!==ct&&(s.uniformBlockBinding(lt,ct,k.__bindingPointIndex),l.set(lt,ct))}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},W=null,K={},u={},f=new WeakMap,g=[],_=null,m=!1,p=null,M=null,b=null,y=null,w=null,S=null,A=null,x=new Mt(0,0,0),E=0,R=!1,I=null,P=null,U=null,D=null,L=null,Ht.set(0,0,s.canvas.width,s.canvas.height),Vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:vt,bindFramebuffer:Ut,drawBuffers:_t,useProgram:Gt,setBlending:ee,setMaterial:ue,setFlipSided:Yt,setCullFace:ge,setLineWidth:Ue,setPolygonOffset:je,setScissorTest:_e,activeTexture:be,bindTexture:O,unbindTexture:Be,compressedTexImage2D:re,compressedTexImage3D:C,texImage2D:$,texImage3D:tt,pixelStorei:Et,getParameter:at,updateUBOMapping:At,uniformBlockBinding:It,texStorage2D:nt,texStorage3D:rt,texSubImage2D:v,texSubImage3D:z,compressedTexSubImage2D:X,compressedTexSubImage3D:Z,scissor:ut,viewport:ot,reset:kt}}function t_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,h=new WeakMap,d=new Set,u,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,v){return g?new OffscreenCanvas(C,v):ir("canvas")}function m(C,v,z){let X=1,Z=re(C);if((Z.width>z||Z.height>z)&&(X=z/Math.max(Z.width,Z.height)),X<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let nt=Math.floor(X*Z.width),rt=Math.floor(X*Z.height);u===void 0&&(u=_(nt,rt));let $=v?_(nt,rt):u;return $.width=nt,$.height=rt,$.getContext("2d").drawImage(C,0,0,nt,rt),Pt("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+nt+"x"+rt+")."),$}else return"data"in C&&Pt("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function p(C){return C.generateMipmaps}function M(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(C,v,z,X,Z,nt=!1){if(C!==null){if(s[C]!==void 0)return s[C];Pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt;X&&(rt=t.get("EXT_texture_norm16"),rt||Pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===s.RED&&(z===s.FLOAT&&($=s.R32F),z===s.HALF_FLOAT&&($=s.R16F),z===s.UNSIGNED_BYTE&&($=s.R8),z===s.UNSIGNED_SHORT&&rt&&($=rt.R16_EXT),z===s.SHORT&&rt&&($=rt.R16_SNORM_EXT)),v===s.RED_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.R8UI),z===s.UNSIGNED_SHORT&&($=s.R16UI),z===s.UNSIGNED_INT&&($=s.R32UI),z===s.BYTE&&($=s.R8I),z===s.SHORT&&($=s.R16I),z===s.INT&&($=s.R32I)),v===s.RG&&(z===s.FLOAT&&($=s.RG32F),z===s.HALF_FLOAT&&($=s.RG16F),z===s.UNSIGNED_BYTE&&($=s.RG8),z===s.UNSIGNED_SHORT&&rt&&($=rt.RG16_EXT),z===s.SHORT&&rt&&($=rt.RG16_SNORM_EXT)),v===s.RG_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RG8UI),z===s.UNSIGNED_SHORT&&($=s.RG16UI),z===s.UNSIGNED_INT&&($=s.RG32UI),z===s.BYTE&&($=s.RG8I),z===s.SHORT&&($=s.RG16I),z===s.INT&&($=s.RG32I)),v===s.RGB_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGB8UI),z===s.UNSIGNED_SHORT&&($=s.RGB16UI),z===s.UNSIGNED_INT&&($=s.RGB32UI),z===s.BYTE&&($=s.RGB8I),z===s.SHORT&&($=s.RGB16I),z===s.INT&&($=s.RGB32I)),v===s.RGBA_INTEGER&&(z===s.UNSIGNED_BYTE&&($=s.RGBA8UI),z===s.UNSIGNED_SHORT&&($=s.RGBA16UI),z===s.UNSIGNED_INT&&($=s.RGBA32UI),z===s.BYTE&&($=s.RGBA8I),z===s.SHORT&&($=s.RGBA16I),z===s.INT&&($=s.RGBA32I)),v===s.RGB&&(z===s.UNSIGNED_SHORT&&rt&&($=rt.RGB16_EXT),z===s.SHORT&&rt&&($=rt.RGB16_SNORM_EXT),z===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),z===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),v===s.RGBA){let tt=nt?er:Zt.getTransfer(Z);z===s.FLOAT&&($=s.RGBA32F),z===s.HALF_FLOAT&&($=s.RGBA16F),z===s.UNSIGNED_BYTE&&($=tt===se?s.SRGB8_ALPHA8:s.RGBA8),z===s.UNSIGNED_SHORT&&rt&&($=rt.RGBA16_EXT),z===s.SHORT&&rt&&($=rt.RGBA16_SNORM_EXT),z===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),z===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function w(C,v){let z;return C?v===null||v===wi||v===Ds?z=s.DEPTH24_STENCIL8:v===di?z=s.DEPTH32F_STENCIL8:v===Ls&&(z=s.DEPTH24_STENCIL8,Pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===wi||v===Ds?z=s.DEPTH_COMPONENT24:v===di?z=s.DEPTH_COMPONENT32F:v===Ls&&(z=s.DEPTH_COMPONENT16),z}function S(C,v){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==Pe?Math.log2(Math.max(v.width,v.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?v.mipmaps.length:1}function A(C){let v=C.target;v.removeEventListener("dispose",A),E(v),v.isVideoTexture&&h.delete(v),v.isHTMLTexture&&d.delete(v)}function x(C){let v=C.target;v.removeEventListener("dispose",x),I(v)}function E(C){let v=i.get(C);if(v.__webglInit===void 0)return;let z=C.source,X=f.get(z);if(X){let Z=X[v.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&R(C),Object.keys(X).length===0&&f.delete(z)}i.remove(C)}function R(C){let v=i.get(C);s.deleteTexture(v.__webglTexture);let z=C.source,X=f.get(z);delete X[v.__cacheKey],a.memory.textures--}function I(C){let v=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(v.__webglFramebuffer[X]))for(let Z=0;Z<v.__webglFramebuffer[X].length;Z++)s.deleteFramebuffer(v.__webglFramebuffer[X][Z]);else s.deleteFramebuffer(v.__webglFramebuffer[X]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[X])}else{if(Array.isArray(v.__webglFramebuffer))for(let X=0;X<v.__webglFramebuffer.length;X++)s.deleteFramebuffer(v.__webglFramebuffer[X]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let X=0;X<v.__webglColorRenderbuffer.length;X++)v.__webglColorRenderbuffer[X]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[X]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let z=C.textures;for(let X=0,Z=z.length;X<Z;X++){let nt=i.get(z[X]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),a.memory.textures--),i.remove(z[X])}i.remove(C)}let P=0;function U(){P=0}function D(){return P}function L(C){P=C}function H(){let C=P;return C>=n.maxTextures&&Pt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),P+=1,C}function Y(C){let v=[];return v.push(C.wrapS),v.push(C.wrapT),v.push(C.wrapR||0),v.push(C.magFilter),v.push(C.minFilter),v.push(C.anisotropy),v.push(C.internalFormat),v.push(C.format),v.push(C.type),v.push(C.generateMipmaps),v.push(C.premultiplyAlpha),v.push(C.flipY),v.push(C.unpackAlignment),v.push(C.colorSpace),v.join()}function Q(C,v){let z=i.get(C);if(C.isVideoTexture&&O(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let X=C.image;if(X===null)Pt("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)Pt("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(z,C,v);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,z.__webglTexture,s.TEXTURE0+v)}function B(C,v){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){vt(z,C,v);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,z.__webglTexture,s.TEXTURE0+v)}function W(C,v){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){vt(z,C,v);return}e.bindTexture(s.TEXTURE_3D,z.__webglTexture,s.TEXTURE0+v)}function K(C,v){let z=i.get(C);if(C.isCubeDepthTexture!==!0&&C.version>0&&z.__version!==C.version){Ut(z,C,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture,s.TEXTURE0+v)}let ht={[js]:s.REPEAT,[Ii]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},pt={[Te]:s.NEAREST,[Eu]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[Pe]:s.LINEAR,[Ka]:s.LINEAR_MIPMAP_NEAREST,[Tn]:s.LINEAR_MIPMAP_LINEAR},Ht={[Iu]:s.NEVER,[Uu]:s.ALWAYS,[Pu]:s.LESS,[ko]:s.LEQUAL,[Lu]:s.EQUAL,[Oo]:s.GEQUAL,[Du]:s.GREATER,[Nu]:s.NOTEQUAL};function Vt(C,v){if(v.type===di&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Pe||v.magFilter===Ka||v.magFilter===wr||v.magFilter===Tn||v.minFilter===Pe||v.minFilter===Ka||v.minFilter===wr||v.minFilter===Tn)&&Pt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,ht[v.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,ht[v.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,ht[v.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,pt[v.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Te||v.minFilter!==wr&&v.minFilter!==Tn||v.type===di&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,n.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(C,v){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,v.addEventListener("dispose",A));let X=v.source,Z=f.get(X);Z===void 0&&(Z={},f.set(X,Z));let nt=Y(v);if(nt!==C.__cacheKey){Z[nt]===void 0&&(Z[nt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Z[nt].usedTimes++;let rt=Z[C.__cacheKey];rt!==void 0&&(Z[C.__cacheKey].usedTimes--,rt.usedTimes===0&&R(v)),C.__cacheKey=nt,C.__webglTexture=Z[nt].texture}return z}function J(C,v,z){return Math.floor(Math.floor(C/z)/v)}function et(C,v,z,X){let nt=C.updateRanges;if(nt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,v.width,v.height,z,X,v.data);else{nt.sort((Et,ut)=>Et.start-ut.start);let rt=0;for(let Et=1;Et<nt.length;Et++){let ut=nt[rt],ot=nt[Et],At=ut.start+ut.count,It=J(ot.start,v.width,4),kt=J(ut.start,v.width,4);ot.start<=At+1&&It===kt&&J(ot.start+ot.count-1,v.width,4)===It?ut.count=Math.max(ut.count,ot.start+ot.count-ut.start):(++rt,nt[rt]=ot)}nt.length=rt+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),at=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,v.width);for(let Et=0,ut=nt.length;Et<ut;Et++){let ot=nt[Et],At=Math.floor(ot.start/4),It=Math.ceil(ot.count/4),kt=At%v.width,k=Math.floor(At/v.width),lt=It,j=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,kt),e.pixelStorei(s.UNPACK_SKIP_ROWS,k),e.texSubImage2D(s.TEXTURE_2D,0,kt,k,lt,j,z,X,v.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,at)}}function vt(C,v,z){let X=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(X=s.TEXTURE_3D);let Z=Kt(C,v),nt=v.source;e.bindTexture(X,C.__webglTexture,s.TEXTURE0+z);let rt=i.get(nt);if(nt.version!==rt.__version||Z===!0){if(e.activeTexture(s.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let j=Zt.getPrimaries(Zt.workingColorSpace),ct=v.colorSpace===en?null:Zt.getPrimaries(v.colorSpace),gt=v.colorSpace===en||j===ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment);let tt=m(v.image,!1,n.maxTextureSize);tt=Be(v,tt);let at=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),ut=y(v.internalFormat,at,Et,v.normalized,v.colorSpace,v.isVideoTexture);Vt(X,v);let ot,At=v.mipmaps,It=v.isVideoTexture!==!0,kt=rt.__version===void 0||Z===!0,k=nt.dataReady,lt=S(v,tt);if(v.isDepthTexture)ut=w(v.format===En,v.type),kt&&(It?e.texStorage2D(s.TEXTURE_2D,1,ut,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,ut,tt.width,tt.height,0,at,Et,null));else if(v.isDataTexture)if(At.length>0){It&&kt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,At[0].width,At[0].height);for(let j=0,ct=At.length;j<ct;j++)ot=At[j],It?k&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ot.width,ot.height,at,Et,ot.data):e.texImage2D(s.TEXTURE_2D,j,ut,ot.width,ot.height,0,at,Et,ot.data);v.generateMipmaps=!1}else It?(kt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,tt.width,tt.height),k&&et(v,tt,at,Et)):e.texImage2D(s.TEXTURE_2D,0,ut,tt.width,tt.height,0,at,Et,tt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){It&&kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ut,At[0].width,At[0].height,tt.depth);for(let j=0,ct=At.length;j<ct;j++)if(ot=At[j],v.format!==We)if(at!==null)if(It){if(k)if(v.layerUpdates.size>0){let gt=Rc(ot.width,ot.height,v.format,v.type);for(let it of v.layerUpdates){let Rt=ot.data.subarray(it*gt/ot.data.BYTES_PER_ELEMENT,(it+1)*gt/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,it,ot.width,ot.height,1,at,Rt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ot.width,ot.height,tt.depth,at,ot.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,ut,ot.width,ot.height,tt.depth,0,ot.data,0,0);else Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,ot.width,ot.height,tt.depth,at,Et,ot.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,ut,ot.width,ot.height,tt.depth,0,at,Et,ot.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{It&&kt&&e.texStorage2D(s.TEXTURE_2D,lt,ut,At[0].width,At[0].height);for(let j=0,ct=At.length;j<ct;j++)ot=At[j],v.format!==We?at!==null?It?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,ot.width,ot.height,at,ot.data):e.compressedTexImage2D(s.TEXTURE_2D,j,ut,ot.width,ot.height,0,ot.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?k&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ot.width,ot.height,at,Et,ot.data):e.texImage2D(s.TEXTURE_2D,j,ut,ot.width,ot.height,0,at,Et,ot.data)}else if(v.isDataArrayTexture)if(It){if(kt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,ut,tt.width,tt.height,tt.depth),k)if(v.layerUpdates.size>0){let j=Rc(tt.width,tt.height,v.format,v.type);for(let ct of v.layerUpdates){let gt=tt.data.subarray(ct*j/tt.data.BYTES_PER_ELEMENT,(ct+1)*j/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,tt.width,tt.height,1,at,Et,gt)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,at,Et,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ut,tt.width,tt.height,tt.depth,0,at,Et,tt.data);else if(v.isData3DTexture)It?(kt&&e.texStorage3D(s.TEXTURE_3D,lt,ut,tt.width,tt.height,tt.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,at,Et,tt.data)):e.texImage3D(s.TEXTURE_3D,0,ut,tt.width,tt.height,tt.depth,0,at,Et,tt.data);else if(v.isFramebufferTexture){if(kt)if(It)e.texStorage2D(s.TEXTURE_2D,lt,ut,tt.width,tt.height);else{let j=tt.width,ct=tt.height;for(let gt=0;gt<lt;gt++)e.texImage2D(s.TEXTURE_2D,gt,ut,j,ct,0,at,Et,null),j>>=1,ct>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in s){let j=s.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),tt.parentNode!==j){j.appendChild(tt),d.add(v),j.onpaint=ct=>{let gt=ct.changedElements;for(let it of d)gt.includes(it.image)&&(it.needsUpdate=!0)},j.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let gt=s.RGBA,it=s.RGBA,Rt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,gt,it,Rt,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(It&&kt){let j=re(At[0]);e.texStorage2D(s.TEXTURE_2D,lt,ut,j.width,j.height)}for(let j=0,ct=At.length;j<ct;j++)ot=At[j],It?k&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,at,Et,ot):e.texImage2D(s.TEXTURE_2D,j,ut,at,Et,ot);v.generateMipmaps=!1}else if(It){if(kt){let j=re(tt);e.texStorage2D(s.TEXTURE_2D,lt,ut,j.width,j.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,at,Et,tt)}else e.texImage2D(s.TEXTURE_2D,0,ut,at,Et,tt);p(v)&&M(X),rt.__version=nt.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function Ut(C,v,z){if(v.image.length!==6)return;let X=Kt(C,v),Z=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+z);let nt=i.get(Z);if(Z.version!==nt.__version||X===!0){e.activeTexture(s.TEXTURE0+z);let rt=Zt.getPrimaries(Zt.workingColorSpace),$=v.colorSpace===en?null:Zt.getPrimaries(v.colorSpace),tt=v.colorSpace===en||rt===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,Et=v.image[0]&&v.image[0].isDataTexture,ut=[];for(let it=0;it<6;it++)!at&&!Et?ut[it]=m(v.image[it],!0,n.maxCubemapSize):ut[it]=Et?v.image[it].image:v.image[it],ut[it]=Be(v,ut[it]);let ot=ut[0],At=r.convert(v.format,v.colorSpace),It=r.convert(v.type),kt=y(v.internalFormat,At,It,v.normalized,v.colorSpace),k=v.isVideoTexture!==!0,lt=nt.__version===void 0||X===!0,j=Z.dataReady,ct=S(v,ot);Vt(s.TEXTURE_CUBE_MAP,v);let gt;if(at){k&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,kt,ot.width,ot.height);for(let it=0;it<6;it++){gt=ut[it].mipmaps;for(let Rt=0;Rt<gt.length;Rt++){let wt=gt[Rt];v.format!==We?At!==null?k?j&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,0,0,wt.width,wt.height,At,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,kt,wt.width,wt.height,0,wt.data):Pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,0,0,wt.width,wt.height,At,It,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt,kt,wt.width,wt.height,0,At,It,wt.data)}}}else{if(gt=v.mipmaps,k&&lt){gt.length>0&&ct++;let it=re(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,kt,it.width,it.height)}for(let it=0;it<6;it++)if(Et){k?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,ut[it].width,ut[it].height,At,It,ut[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,ut[it].width,ut[it].height,0,At,It,ut[it].data);for(let Rt=0;Rt<gt.length;Rt++){let de=gt[Rt].image[it].image;k?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,0,0,de.width,de.height,At,It,de.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,kt,de.width,de.height,0,At,It,de.data)}}else{k?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,At,It,ut[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,kt,At,It,ut[it]);for(let Rt=0;Rt<gt.length;Rt++){let wt=gt[Rt];k?j&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,0,0,At,It,wt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Rt+1,kt,At,It,wt.image[it])}}}p(v)&&M(s.TEXTURE_CUBE_MAP),nt.__version=Z.version,v.onUpdate&&v.onUpdate(v)}C.__version=v.version}function _t(C,v,z,X,Z,nt){let rt=r.convert(z.format,z.colorSpace),$=r.convert(z.type),tt=y(z.internalFormat,rt,$,z.normalized,z.colorSpace),at=i.get(v),Et=i.get(z);if(Et.__renderTarget=v,!at.__hasExternalTextures){let ut=Math.max(1,v.width>>nt),ot=Math.max(1,v.height>>nt);Z===s.TEXTURE_3D||Z===s.TEXTURE_2D_ARRAY?e.texImage3D(Z,nt,tt,ut,ot,v.depth,0,rt,$,null):e.texImage2D(Z,nt,tt,ut,ot,0,rt,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),be(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,Z,Et.__webglTexture,0,_e(v)):(Z===s.TEXTURE_2D||Z>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,Z,Et.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(C,v,z){if(s.bindRenderbuffer(s.RENDERBUFFER,C),v.depthBuffer){let X=v.depthTexture,Z=X&&X.isDepthTexture?X.type:null,nt=w(v.stencilBuffer,Z),rt=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;be(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(v),nt,v.width,v.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(v),nt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,nt,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,C)}else{let X=v.textures;for(let Z=0;Z<X.length;Z++){let nt=X[Z],rt=r.convert(nt.format,nt.colorSpace),$=r.convert(nt.type),tt=y(nt.internalFormat,rt,$,nt.normalized,nt.colorSpace);be(v)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,_e(v),tt,v.width,v.height):z?s.renderbufferStorageMultisample(s.RENDERBUFFER,_e(v),tt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,tt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ie(C,v,z){let X=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(v.depthTexture);if(Z.__renderTarget=v,(!Z.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),X){if(Z.__webglInit===void 0&&(Z.__webglInit=!0,v.depthTexture.addEventListener("dispose",A)),Z.__webglTexture===void 0){Z.__webglTexture=s.createTexture(),e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,v.depthTexture);let at=r.convert(v.depthTexture.format),Et=r.convert(v.depthTexture.type),ut;v.depthTexture.format===Pi?ut=s.DEPTH_COMPONENT24:v.depthTexture.format===En&&(ut=s.DEPTH24_STENCIL8);for(let ot=0;ot<6;ot++)s.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ut,v.width,v.height,0,at,Et,null)}}else Q(v.depthTexture,0);let nt=Z.__webglTexture,rt=_e(v),$=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+z:s.TEXTURE_2D,tt=v.depthTexture.format===En?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(v.depthTexture.format===Pi)be(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,$,nt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,tt,$,nt,0);else if(v.depthTexture.format===En)be(v)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,$,nt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,tt,$,nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(C){let v=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==C.depthTexture){let X=C.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),X){let Z=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,X.removeEventListener("dispose",Z)};X.addEventListener("dispose",Z),v.__depthDisposeCallback=Z}v.__boundDepthTexture=X}if(C.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let X=0;X<6;X++)Ie(v.__webglFramebuffer[X],C,X);else{let X=C.texture.mipmaps;X&&X.length>0?Ie(v.__webglFramebuffer[0],C,0):Ie(v.__webglFramebuffer,C,0)}else if(z){v.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[X]),v.__webglDepthbuffer[X]===void 0)v.__webglDepthbuffer[X]=s.createRenderbuffer(),Gt(v.__webglDepthbuffer[X],C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,nt)}}else{let X=C.texture.mipmaps;if(X&&X.length>0?e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),Gt(v.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,Z,s.RENDERBUFFER,nt)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ee(C,v,z){let X=i.get(C);v!==void 0&&_t(X.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),z!==void 0&&Xt(C)}function ue(C){let v=C.texture,z=i.get(C),X=i.get(v);C.addEventListener("dispose",x);let Z=C.textures,nt=C.isWebGLCubeRenderTarget===!0,rt=Z.length>1;if(rt||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=v.version,a.memory.textures++),nt){z.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer[$]=[];for(let tt=0;tt<v.mipmaps.length;tt++)z.__webglFramebuffer[$][tt]=s.createFramebuffer()}else z.__webglFramebuffer[$]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){z.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)z.__webglFramebuffer[$]=s.createFramebuffer()}else z.__webglFramebuffer=s.createFramebuffer();if(rt)for(let $=0,tt=Z.length;$<tt;$++){let at=i.get(Z[$]);at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&be(C)===!1){z.__webglMultisampledFramebuffer=s.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let $=0;$<Z.length;$++){let tt=Z[$];z.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,z.__webglColorRenderbuffer[$]);let at=r.convert(tt.format,tt.colorSpace),Et=r.convert(tt.type),ut=y(tt.internalFormat,at,Et,tt.normalized,tt.colorSpace,C.isXRRenderTarget===!0),ot=_e(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,ut,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,z.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=s.createRenderbuffer(),Gt(z.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps&&v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)_t(z.__webglFramebuffer[$][tt],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,tt);else _t(z.__webglFramebuffer[$],C,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);p(v)&&M(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let $=0,tt=Z.length;$<tt;$++){let at=Z[$],Et=i.get(at),ut=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ut=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ut,Et.__webglTexture),Vt(ut,at),_t(z.__webglFramebuffer,C,at,s.COLOR_ATTACHMENT0+$,ut,0),p(at)&&M(ut)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&($=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,X.__webglTexture),Vt($,v),v.mipmaps&&v.mipmaps.length>0)for(let tt=0;tt<v.mipmaps.length;tt++)_t(z.__webglFramebuffer[tt],C,v,s.COLOR_ATTACHMENT0,$,tt);else _t(z.__webglFramebuffer,C,v,s.COLOR_ATTACHMENT0,$,0);p(v)&&M($),e.unbindTexture()}C.depthBuffer&&Xt(C)}function Yt(C){let v=C.textures;for(let z=0,X=v.length;z<X;z++){let Z=v[z];if(p(Z)){let nt=b(C),rt=i.get(Z).__webglTexture;e.bindTexture(nt,rt),M(nt),e.unbindTexture()}}}let ge=[],Ue=[];function je(C){if(C.samples>0){if(be(C)===!1){let v=C.textures,z=C.width,X=C.height,Z=s.COLOR_BUFFER_BIT,nt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=i.get(C),$=v.length>1;if($)for(let at=0;at<v.length;at++)e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer);let tt=C.texture.mipmaps;tt&&tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,rt.__webglColorRenderbuffer[at]);let Et=i.get(v[at]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Et,0)}s.blitFramebuffer(0,0,z,X,0,0,z,X,Z,s.NEAREST),l===!0&&(ge.length=0,Ue.length=0,ge.push(s.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&(ge.push(nt),Ue.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ue)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let at=0;at<v.length;at++){e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,rt.__webglColorRenderbuffer[at]);let Et=i.get(v[at]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,Et,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let v=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function _e(C){return Math.min(n.maxSamples,C.samples)}function be(C){let v=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function O(C){let v=a.render.frame;h.get(C)!==v&&(h.set(C,v),C.update())}function Be(C,v){let z=C.colorSpace,X=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==tr&&z!==en&&(Zt.getTransfer(z)===se?(X!==We||Z!==ei)&&Pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",z)),v}function re(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.getTextureUnits=D,this.setTextureUnits=L,this.setTexture2D=Q,this.setTexture2DArray=B,this.setTexture3D=W,this.setTextureCube=K,this.rebindTextures=ee,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Yt,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=be,this.isReversedDepthBuffer=function(){return e.buffers.depth.getReversed()}}function e_(s,t){function e(i,n=en){let r,a=Zt.getTransfer(n);if(i===ei)return s.UNSIGNED_BYTE;if(i===Qa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===to)return s.UNSIGNED_SHORT_5_5_5_1;if(i===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===gc)return s.BYTE;if(i===xc)return s.SHORT;if(i===Ls)return s.UNSIGNED_SHORT;if(i===ja)return s.INT;if(i===wi)return s.UNSIGNED_INT;if(i===di)return s.FLOAT;if(i===Ti)return s.HALF_FLOAT;if(i===vc)return s.ALPHA;if(i===Mc)return s.RGB;if(i===We)return s.RGBA;if(i===Pi)return s.DEPTH_COMPONENT;if(i===En)return s.DEPTH_STENCIL;if(i===eo)return s.RED;if(i===io)return s.RED_INTEGER;if(i===An)return s.RG;if(i===no)return s.RG_INTEGER;if(i===so)return s.RGBA_INTEGER;if(i===Tr||i===Er||i===Ar||i===Rr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ar)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ro||i===ao||i===oo||i===lo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===co||i===ho||i===uo||i===fo||i===po||i===Cr||i===mo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===co||i===ho)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===fo)return r.COMPRESSED_R11_EAC;if(i===po)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Cr)return r.COMPRESSED_RG11_EAC;if(i===mo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===go||i===xo||i===_o||i===yo||i===vo||i===Mo||i===bo||i===So||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===bo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===So)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===To)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ao)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ro)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===Po||i===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Io)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Po)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Do||i===No||i===Ir||i===Uo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Do)return r.COMPRESSED_RED_RGTC1_EXT;if(i===No)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ir)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ds?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new hr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:i_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new $e(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends Li{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Yc,p={},M=e.getContextAttributes(),b=null,y=null,w=[],S=[],A=new Ft,x=null,E=null,R=new Qe;R.viewport=new xe;let I=new Qe;I.viewport=new xe;let P=[R,I],U=new Ya,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let et=w[J];return et===void 0&&(et=new ws,w[J]=et),et.getTargetRaySpace()},this.getControllerGrip=function(J){let et=w[J];return et===void 0&&(et=new ws,w[J]=et),et.getGripSpace()},this.getHand=function(J){let et=w[J];return et===void 0&&(et=new ws,w[J]=et),et.getHandSpace()};function H(J){let et=S.indexOf(J.inputSource);if(et===-1)return;let vt=w[et];vt!==void 0&&(vt.update(J.inputSource,J.frame,c||a),vt.dispatchEvent({type:J.type,data:J.inputSource}))}function Y(){n.removeEventListener("select",H),n.removeEventListener("selectstart",H),n.removeEventListener("selectend",H),n.removeEventListener("squeeze",H),n.removeEventListener("squeezestart",H),n.removeEventListener("squeezeend",H),n.removeEventListener("end",Y),n.removeEventListener("inputsourceschange",Q);for(let J=0;J<w.length;J++){let et=S[J];et!==null&&(S[J]=null,w[J].disconnect(et))}D=null,L=null,m.reset();for(let J in p)delete p[J];if(t.setRenderTarget(b),f=null,u=null,d=null,n=null,y=null,Kt.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(A.width,A.height,!1),E!==null){let J=E.camera;J.fov=E.fov,J.zoom=E.zoom,J.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(b=t.getRenderTarget(),n.addEventListener("select",H),n.addEventListener("selectstart",H),n.addEventListener("selectend",H),n.addEventListener("squeeze",H),n.addEventListener("squeezestart",H),n.addEventListener("squeezeend",H),n.addEventListener("end",Y),n.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,Ut=null,_t=null;M.depth&&(_t=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=M.stencil?En:Pi,Ut=M.stencil?Ds:wi);let Gt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Gt),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ti(u.textureWidth,u.textureHeight,{format:We,type:ei,depthTexture:new _n(u.textureWidth,u.textureHeight,Ut,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,vt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ti(f.framebufferWidth,f.framebufferHeight,{format:We,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Kt.setContext(n),Kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let et=0;et<J.removed.length;et++){let vt=J.removed[et],Ut=S.indexOf(vt);Ut>=0&&(S[Ut]=null,w[Ut].disconnect(vt))}for(let et=0;et<J.added.length;et++){let vt=J.added[et],Ut=S.indexOf(vt);if(Ut===-1){for(let Gt=0;Gt<w.length;Gt++)if(Gt>=S.length){S.push(vt),Ut=Gt;break}else if(S[Gt]===null){S[Gt]=vt,Ut=Gt;break}if(Ut===-1)break}let _t=w[Ut];_t&&_t.connect(vt)}}let B=new N,W=new N;function K(J,et,vt){B.setFromMatrixPosition(et.matrixWorld),W.setFromMatrixPosition(vt.matrixWorld);let Ut=B.distanceTo(W),_t=et.projectionMatrix.elements,Gt=vt.projectionMatrix.elements,Ie=_t[14]/(_t[10]-1),Xt=_t[14]/(_t[10]+1),ee=(_t[9]+1)/_t[5],ue=(_t[9]-1)/_t[5],Yt=(_t[8]-1)/_t[0],ge=(Gt[8]+1)/Gt[0],Ue=Ie*Yt,je=Ie*ge,_e=Ut/(-Yt+ge),be=_e*-Yt;if(et.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(be),J.translateZ(_e),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),_t[10]===-1)J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let O=Ie+_e,Be=Xt+_e,re=Ue-be,C=je+(Ut-be),v=ee*Xt/Be*O,z=ue*Xt/Be*O;J.projectionMatrix.makePerspective(re,C,v,z,O,Be),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ht(J,et){et===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(et.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let et=J.near,vt=J.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(vt=m.depthFar)),U.near=I.near=R.near=et,U.far=I.far=R.far=vt,(D!==U.near||L!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),D=U.near,L=U.far),U.layers.mask=J.layers.mask|6,R.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let Ut=J.parent,_t=U.cameras;ht(U,Ut);for(let Gt=0;Gt<_t.length;Gt++)ht(_t[Gt],Ut);_t.length===2?K(U,R,I):U.projectionMatrix.copy(R.projectionMatrix),E===null&&J.isPerspectiveCamera&&(E={camera:J,fov:J.fov,zoom:J.zoom}),pt(J,U,Ut)};function pt(J,et,vt){vt===null?J.matrix.copy(et.matrixWorld):(J.matrix.copy(vt.matrixWorld),J.matrix.invert(),J.matrix.multiply(et.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(et.projectionMatrix),J.projectionMatrixInverse.copy(et.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ms*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(J){return p[J]};let Ht=null;function Vt(J,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;vt.length!==U.cameras.length&&(U.cameras.length=0,Ut=!0);for(let Xt=0;Xt<vt.length;Xt++){let ee=vt[Xt],ue=null;if(f!==null)ue=f.getViewport(ee);else{let ge=d.getViewSubImage(u,ee);ue=ge.viewport,Xt===0&&(t.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(y))}let Yt=P[Xt];Yt===void 0&&(Yt=new Qe,Yt.layers.enable(Xt),Yt.viewport=new xe,P[Xt]=Yt),Yt.matrix.fromArray(ee.transform.matrix),Yt.matrix.decompose(Yt.position,Yt.quaternion,Yt.scale),Yt.projectionMatrix.fromArray(ee.projectionMatrix),Yt.projectionMatrixInverse.copy(Yt.projectionMatrix).invert(),Yt.viewport.set(ue.x,ue.y,ue.width,ue.height),Xt===0&&(U.matrix.copy(Yt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ut===!0&&U.cameras.push(Yt)}let _t=n.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Xt=d.getDepthInformation(vt[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,n.renderState)}if(_t&&_t.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let Xt=0;Xt<vt.length;Xt++){let ee=vt[Xt].camera;if(ee){let ue=p[ee];ue||(ue=new hr,p[ee]=ue);let Yt=d.getCameraImage(ee);ue.sourceTexture=Yt}}}}for(let vt=0;vt<w.length;vt++){let Ut=S[vt],_t=w[vt];Ut!==null&&_t!==void 0&&_t.update(Ut,et,c||a)}Ht&&Ht(J,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let Kt=new dd;Kt.setAnimationLoop(Vt),this.setAnimationLoop=function(J){Ht=J},this.dispose=function(){}}},s_=new Ot,_d=new Nt;_d.set(-1,0,0,0,1,0,0,0,1);function r_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Tc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,M,b,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Le&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Le&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),b=M.envMap,y=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(_d),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Le&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function a_(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,w){let S=w.program;i.uniformBlockBinding(y,S)}function c(y,w){let S=n[y.id];S===void 0&&(m(y),S=h(y),n[y.id]=S,y.addEventListener("dispose",M));let A=w.program;i.updateUBOMapping(y,A);let x=t.render.frame;r[y.id]!==x&&(u(y),r[y.id]=x)}function h(y){let w=d();y.__bindingPointIndex=w;let S=s.createBuffer(),A=y.__size,x=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,A,x),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,S),S}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return Lt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let w=n[y.id],S=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let x=0,E=S.length;x<E;x++){let R=S[x];if(Array.isArray(R))for(let I=0,P=R.length;I<P;I++)f(R[I],x,I,A);else f(R,x,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,w,S,A){if(_(y,w,S,A)===!0){let x=y.__offset,E=y.value;if(Array.isArray(E)){let R=0;for(let I=0;I<E.length;I++){let P=E[I],U=p(P);g(P,y.__data,R),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(R+=U.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(E,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,x,y.__data)}}function g(y,w,S){typeof y=="number"||typeof y=="boolean"?w[0]=y:y.isMatrix3?(w[0]=y.elements[0],w[1]=y.elements[1],w[2]=y.elements[2],w[3]=0,w[4]=y.elements[3],w[5]=y.elements[4],w[6]=y.elements[5],w[7]=0,w[8]=y.elements[6],w[9]=y.elements[7],w[10]=y.elements[8],w[11]=0):ArrayBuffer.isView(y)?w.set(new y.constructor(y.buffer,y.byteOffset,w.length)):y.toArray(w,S)}function _(y,w,S,A){let x=y.value,E=w+"_"+S;if(A[E]===void 0)return typeof x=="number"||typeof x=="boolean"?A[E]=x:ArrayBuffer.isView(x)?A[E]=x.slice():A[E]=x.clone(),!0;{let R=A[E];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return A[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function m(y){let w=y.uniforms,S=0,A=16;for(let E=0,R=w.length;E<R;E++){let I=Array.isArray(w[E])?w[E]:[w[E]];for(let P=0,U=I.length;P<U;P++){let D=I[P],L=Array.isArray(D.value)?D.value:[D.value];for(let H=0,Y=L.length;H<Y;H++){let Q=L[H],B=p(Q),W=S%A,K=W%B.boundary,ht=W+K;S+=K,ht!==0&&A-ht<B.storage&&(S+=A-ht),D.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=S,S+=B.storage}}}let x=S%A;return x>0&&(S+=A-x),y.__size=S,y.__cache={},this}function p(y){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?Pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):Pt("WebGLRenderer: Unsupported uniform value type.",y),w}function M(y){let w=y.target;w.removeEventListener("dispose",M);let S=a.indexOf(w.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(n[w.id]),delete n[w.id],delete r[w.id]}function b(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:b}}var o_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function l_(){return ki===null&&(ki=new Qi(o_,16,16,An,Ti),ki.name="DFG_LUT",ki.minFilter=Pe,ki.magFilter=Pe,ki.wrapS=Ii,ki.wrapT=Ii,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var Wo=class{constructor(t={}){let{canvas:e=ku(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=ei}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,m=new Set([so,no,io]),p=new Set([ei,wi,Ls,Ds,Qa,to]),M=new Uint32Array(4),b=new Int32Array(4),y=new N,w=null,S=null,A=[],x=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,P=null,U=null,D=null,L=null;this._outputColorSpace=Ge;let H=0,Y=0,Q=null,B=-1,W=null,K=new xe,ht=new xe,pt=null,Ht=new Mt(0),Vt=0,Kt=e.width,J=e.height,et=1,vt=null,Ut=null,_t=new xe(0,0,Kt,J),Gt=new xe(0,0,Kt,J),Ie=!1,Xt=new Es,ee=!1,ue=!1,Yt=new Ot,ge=new N,Ue=new xe,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function be(){return Q===null?et:1}let O=i;function Be(T,F){return e.getContext(T,F)}let re,C,v,z,X,Z,nt,rt,$,tt,at,Et,ut,ot,At,It,kt,k,lt,j,ct,gt,it;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"186"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",xi,!1),O===null){let F="webgl2";if(O=Be(F,T),O===null)throw Be(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Rt()}catch(T){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",xi,!1),Lt("WebGLRenderer: "+T.message),T}function Rt(){re=new mg(O),re.init(),ct=new e_(O,re),C=new rg(O,re,t,ct),v=new Qx(O,re),C.reversedDepthBuffer&&u&&v.buffers.depth.setReversed(!0),U=O.createFramebuffer(),D=O.createFramebuffer(),L=O.createFramebuffer(),z=new _g(O),X=new Bx,Z=new t_(O,re,v,X,C,ct,z),nt=new pg(R),rt=new vp(O),gt=new ng(O,rt),$=new gg(O,rt,z,gt),tt=new vg(O,$,rt,gt,z),k=new yg(O,C,Z),At=new ag(X),at=new Ox(R,nt,re,C,gt,At),Et=new r_(R,X),ut=new Hx,ot=new Yx(re),kt=new ig(R,nt,v,tt,g,l),It=new jx(R,tt,C),it=new a_(O,z,C,v),lt=new sg(O,re,z),j=new xg(O,re,z),z.programs=at.programs,R.capabilities=C,R.extensions=re,R.properties=X,R.renderLists=ut,R.shadowMap=It,R.state=v,R.info=z}_!==ei&&(E=new bg(_,e.width,e.height,o,n,r));let wt=new Zc(R,O);this.xr=wt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(T){T!==void 0&&(et=T,this.setSize(Kt,J,!1))},this.getSize=function(T){return T.set(Kt,J)},this.setSize=function(T,F,q=!0){if(wt.isPresenting){Pt("WebGLRenderer: Can't change size while VR device is presenting.");return}Kt=T,J=F,e.width=Math.floor(T*et),e.height=Math.floor(F*et),q===!0&&(e.style.width=T+"px",e.style.height=F+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(Kt*et,J*et).floor()},this.setDrawingBufferSize=function(T,F,q){Kt=T,J=F,et=q,e.width=Math.floor(T*q),e.height=Math.floor(F*q),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(_===ei){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){Pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(_t)},this.setViewport=function(T,F,q,V){T.isVector4?_t.set(T.x,T.y,T.z,T.w):_t.set(T,F,q,V),v.viewport(K.copy(_t).multiplyScalar(et).round())},this.getScissor=function(T){return T.copy(Gt)},this.setScissor=function(T,F,q,V){T.isVector4?Gt.set(T.x,T.y,T.z,T.w):Gt.set(T,F,q,V),v.scissor(ht.copy(Gt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ie},this.setScissorTest=function(T){v.setScissorTest(Ie=T)},this.setOpaqueSort=function(T){vt=T},this.setTransparentSort=function(T){Ut=T},this.getClearColor=function(T){return T.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,q=!0){let V=0;if(T){let G=!1;if(Q!==null){let mt=Q.texture.format;G=m.has(mt)}if(G){let mt=Q.texture.type,yt=p.has(mt),ft=kt.getClearColor(),bt=kt.getClearAlpha(),Tt=ft.r,Bt=ft.g,qt=ft.b;yt?(M[0]=Tt,M[1]=Bt,M[2]=qt,M[3]=bt,O.clearBufferuiv(O.COLOR,0,M)):(b[0]=Tt,b[1]=Bt,b[2]=qt,b[3]=bt,O.clearBufferiv(O.COLOR,0,b))}else V|=O.COLOR_BUFFER_BIT}F&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),P=T},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",xi,!1),kt.dispose(),ut.dispose(),ot.dispose(),X.dispose(),nt.dispose(),tt.dispose(),gt.dispose(),it.dispose(),at.dispose(),wt.dispose(),wt.removeEventListener("sessionstart",vh),wt.removeEventListener("sessionend",Mh),Ln.stop()};function de(T){T.preventDefault(),Sc("WebGLRenderer: Context Lost."),I=!0}function ie(){Sc("WebGLRenderer: Context Restored."),I=!1;let T=z.autoReset,F=It.enabled,q=It.autoUpdate,V=It.needsUpdate,G=It.type;Rt(),z.autoReset=T,It.enabled=F,It.autoUpdate=q,It.needsUpdate=V,It.type=G}function xi(T){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ai(T){let F=T.target;F.removeEventListener("dispose",Ai),mf(F)}function mf(T){gf(T),X.remove(T)}function gf(T){let F=X.get(T).programs;F!==void 0&&(F.forEach(function(q){at.releaseProgram(q)}),T.isShaderMaterial&&at.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,q,V,G,mt){F===null&&(F=je);let yt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ft=yf(T,F,q,V,G);v.setMaterial(V,yt);let bt=q.index,Tt=1;if(V.wireframe===!0){if(bt=$.getWireframeAttribute(q),bt===void 0)return;Tt=2}let Bt=q.drawRange,qt=q.attributes.position,St=Bt.start*Tt,ne=(Bt.start+Bt.count)*Tt;mt!==null&&(St=Math.max(St,mt.start*Tt),ne=Math.min(ne,(mt.start+mt.count)*Tt)),bt!==null?(St=Math.max(St,0),ne=Math.min(ne,bt.count)):qt!=null&&(St=Math.max(St,0),ne=Math.min(ne,qt.count));let Se=ne-St;if(Se<0||Se===1/0)return;gt.setup(G,V,ft,q,bt);let pe,ce=lt;if(bt!==null&&(pe=rt.get(bt),ce=j,ce.setIndex(pe)),G.isMesh)V.wireframe===!0?(v.setLineWidth(V.wireframeLinewidth*be()),ce.setMode(O.LINES)):ce.setMode(O.TRIANGLES);else if(G.isLine){let ze=V.linewidth;ze===void 0&&(ze=1),v.setLineWidth(ze*be()),G.isLineSegments?ce.setMode(O.LINES):G.isLineLoop?ce.setMode(O.LINE_LOOP):ce.setMode(O.LINE_STRIP)}else G.isPoints?ce.setMode(O.POINTS):G.isSprite&&ce.setMode(O.TRIANGLES);if(G.isBatchedMesh)if(re.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,xt=G._multiDrawCounts,Ye=G._multiDrawCount,Qt=bt?rt.get(bt).bytesPerElement:1,ci=X.get(V).currentProgram.getUniforms();for(let Ri=0;Ri<Ye;Ri++)ci.setValue(O,"_gl_DrawID",Ri),ce.render(ze[Ri]/Qt,xt[Ri])}else if(G.isInstancedMesh)ce.renderInstances(St,Se,G.count);else if(q.isInstancedBufferGeometry){let ze=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,xt=Math.min(q.instanceCount,ze);ce.renderInstances(St,Se,xt)}else ce.render(St,Se)};function yh(T,F,q,V){P!==null&&T.isNodeMaterial&&P.setObject(V,T),ee===!0&&At.setState(T,q,!1),T.transparent===!0&&T.side===ye&&T.forceSinglePass===!1?(T.side=Le,T.needsUpdate=!0,Zr(T,F,V),T.side=Ui,T.needsUpdate=!0,Zr(T,F,V),T.side=ye):Zr(T,F,V)}this.compile=function(T,F,q=null){q===null&&(q=T),P!==null&&P.renderStart(T,F,q),S=ot.get(q),S.init(F),x.push(S),q.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(F.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),P!==null&&P.updateLights(S.state.lightsArray),ue=this.localClippingEnabled,ee=At.init(this.clippingPlanes,ue),ee===!0&&At.setGlobalState(this.clippingPlanes,F),P!==null&&It.render(S.state.shadowsArray,q,F);let V=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let yt=0;yt<mt.length;yt++){let ft=mt[yt];yh(ft,q,F,G),V.add(ft)}else yh(mt,q,F,G),V.add(mt)}),S=x.pop(),P!==null&&P.renderEnd(),V},this.compileAsync=function(T,F,q=null){let V=this.compile(T,F,q);return new Promise(G=>{function mt(){if(V.forEach(function(yt){let bt=X.get(yt).currentProgram;(bt===void 0||bt.isReady())&&V.delete(yt)}),V.size===0){G(T);return}setTimeout(mt,10)}re.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let Sl=null;function xf(T){Sl&&Sl(T)}function vh(){Ln.stop()}function Mh(){Ln.start()}let Ln=new dd;Ln.setAnimationLoop(xf),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(T){Sl=T,wt.setAnimationLoop(T),T===null?Ln.stop():Ln.start()},wt.addEventListener("sessionstart",vh),wt.addEventListener("sessionend",Mh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;P!==null&&P.renderStart(T,F);let q=wt.enabled===!0&&wt.isPresenting===!0,V=E!==null&&(Q===null||q)&&E.begin(R,Q);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),wt.enabled===!0&&wt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(wt.cameraAutoUpdate===!0&&wt.updateCamera(F),F=wt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,F,Q),S=ot.get(T,x.length),S.init(F),S.state.textureUnits=Z.getTextureUnits(),x.push(S),Yt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Xt.setFromProjectionMatrix(Yt,bi,F.reversedDepth),ue=this.localClippingEnabled,ee=At.init(this.clippingPlanes,ue),w=ut.get(T,A.length),w.init(),A.push(w),wt.enabled===!0&&wt.isPresenting===!0){let yt=R.xr.getDepthSensingMesh();yt!==null&&wl(yt,F,-1/0,R.sortObjects)}wl(T,F,0,R.sortObjects),w.finish(),P!==null&&P.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(vt,Ut),_e=wt.enabled===!1||wt.isPresenting===!1||wt.hasDepthSensing()===!1,_e&&kt.addToRenderList(w,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ee===!0&&At.beginShadows();let G=S.state.shadowsArray;if(It.render(G,T,F),ee===!0&&At.endShadows(),(V&&E.hasRenderPass())===!1){let yt=w.opaque,ft=w.transmissive;if(S.setupLights(),F.isArrayCamera){let bt=F.cameras;if(ft.length>0)for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++){let qt=bt[Tt];Sh(yt,ft,T,qt)}_e&&kt.render(T);for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++){let qt=bt[Tt];bh(w,T,qt,qt.viewport)}}else ft.length>0&&Sh(yt,ft,T,F),_e&&kt.render(T),bh(w,T,F)}Q!==null&&Y===0&&(Z.updateMultisampleRenderTarget(Q),Z.updateRenderTargetMipmap(Q)),V&&E.end(R),T.isScene===!0&&T.onAfterRender(R,T,F),gt.resetDefaultState(),B=-1,W=null,x.pop(),x.length>0?(S=x[x.length-1],Z.setTextureUnits(S.state.textureUnits),ee===!0&&At.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?w=A[A.length-1]:w=null,P!==null&&P.renderEnd()};function wl(T,F,q,V){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLightProbeGrid)S.pushLightProbeGrid(T);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Xt)){V&&Ue.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Yt);let yt=tt.update(T),ft=T.material;ft.visible&&w.push(T,yt,ft,q,Ue.z,null,F)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Xt))){let yt=tt.update(T),ft=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ue.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Ue.copy(yt.boundingSphere.center)),Ue.applyMatrix4(T.matrixWorld).applyMatrix4(Yt)),Array.isArray(ft)){let bt=yt.groups;for(let Tt=0,Bt=bt.length;Tt<Bt;Tt++){let qt=bt[Tt],St=ft[qt.materialIndex];St&&St.visible&&w.push(T,yt,St,q,Ue.z,qt,F)}}else ft.visible&&w.push(T,yt,ft,q,Ue.z,null,F)}}let mt=T.children;for(let yt=0,ft=mt.length;yt<ft;yt++)wl(mt[yt],F,q,V)}function bh(T,F,q,V){let{opaque:G,transmissive:mt,transparent:yt}=T;S.setupLightsView(q),ee===!0&&At.setGlobalState(R.clippingPlanes,q),V&&v.viewport(K.copy(V)),G.length>0&&Yr(G,F,q),mt.length>0&&Yr(mt,F,q),yt.length>0&&Yr(yt,F,q),v.buffers.depth.setTest(!0),v.buffers.depth.setMask(!0),v.buffers.color.setMask(!0),v.setPolygonOffset(!1)}function Sh(T,F,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[V.id]===void 0){let St=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[V.id]=new ti(1,1,{generateMipmaps:!0,type:St?Ti:ei,minFilter:Tn,samples:Math.max(4,C.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let mt=S.state.transmissionRenderTarget[V.id],yt=V.viewport||K;mt.setSize(yt.z*R.transmissionResolutionScale,yt.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),bt=R.getActiveCubeFace(),Tt=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Ht),Vt=R.getClearAlpha(),Vt<1&&R.setClearColor(16777215,.5),R.clear(),_e&&kt.render(q);let Bt=R.toneMapping;R.toneMapping=Si;let qt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),S.setupLightsView(V),ee===!0&&At.setGlobalState(R.clippingPlanes,V),Yr(T,q,V),Z.updateMultisampleRenderTarget(mt),Z.updateRenderTargetMipmap(mt),re.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let ne=0,Se=F.length;ne<Se;ne++){let pe=F[ne],{object:ce,geometry:ze,material:xt,group:Ye}=pe;if(xt.side===ye&&ce.layers.test(V.layers)){let Qt=xt.side;xt.side=Le,xt.needsUpdate=!0,wh(ce,q,V,ze,xt,Ye),xt.side=Qt,xt.needsUpdate=!0,St=!0}}St===!0&&(Z.updateMultisampleRenderTarget(mt),Z.updateRenderTargetMipmap(mt))}R.setRenderTarget(ft,bt,Tt),R.setClearColor(Ht,Vt),qt!==void 0&&(V.viewport=qt),R.toneMapping=Bt}function Yr(T,F,q){let V=F.isScene===!0?F.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){let yt=T[G],{object:ft,geometry:bt,group:Tt}=yt,Bt=yt.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),ft.layers.test(q.layers)&&wh(ft,F,q,bt,Bt,Tt)}}function wh(T,F,q,V,G,mt){P!==null&&G.isNodeMaterial&&P.setObject(T,G),T.onBeforeRender(R,F,q,V,G,mt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(R,F,q,V,T,mt),G.transparent===!0&&G.side===ye&&G.forceSinglePass===!1?(G.side=Le,G.needsUpdate=!0,R.renderBufferDirect(q,F,V,G,T,mt),G.side=Ui,G.needsUpdate=!0,R.renderBufferDirect(q,F,V,G,T,mt),G.side=ye):R.renderBufferDirect(q,F,V,G,T,mt),T.onAfterRender(R,F,q,V,G,mt)}function Zr(T,F,q){F.isScene!==!0&&(F=je);let V=X.get(T),G=S.state.lights,mt=S.state.shadowsArray,yt=G.state.version,ft=at.getParameters(T,G.state,mt,F,q,S.state.lightProbeGridArray),bt=at.getProgramCacheKey(ft),Tt=V.programs;V.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Bt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;V.envMap=nt.get(T.envMap||V.environment,Bt),V.envMapRotation=V.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Tt===void 0&&(T.addEventListener("dispose",Ai),Tt=new Map,V.programs=Tt);let qt=Tt.get(bt);if(qt!==void 0){if(V.currentProgram===qt&&V.lightsStateVersion===yt)return Eh(T,ft),qt}else ft.uniforms=at.getUniforms(T),P!==null&&T.isNodeMaterial&&P.build(T,q,ft),T.onBeforeCompile(ft,R),qt=at.acquireProgram(ft,bt),Tt.set(bt,qt),V.uniforms=ft.uniforms;let St=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=At.uniform),Eh(T,ft),V.needsLights=Mf(T),V.lightsStateVersion=yt,V.needsLights&&(St.ambientLightColor.value=G.state.ambient,St.lightProbe.value=G.state.probe,St.sunLights.value=G.state.sun,St.sunLightShadows.value=G.state.sunShadow,St.directionalLights.value=G.state.directional,St.directionalLightShadows.value=G.state.directionalShadow,St.spotLights.value=G.state.spot,St.spotLightShadows.value=G.state.spotShadow,St.rectAreaLights.value=G.state.rectArea,St.ltc_1.value=G.state.rectAreaLTC1,St.ltc_2.value=G.state.rectAreaLTC2,St.pointLights.value=G.state.point,St.pointLightShadows.value=G.state.pointShadow,St.hemisphereLights.value=G.state.hemi,St.sunShadowMatrix.value=G.state.sunShadowMatrix,St.sunShadowCascade.value=G.state.sunShadowCascade,St.directionalShadowMatrix.value=G.state.directionalShadowMatrix,St.spotLightMatrix.value=G.state.spotLightMatrix,St.spotLightMap.value=G.state.spotLightMap,St.pointShadowMatrix.value=G.state.pointShadowMatrix),V.lightProbeGrid=S.state.lightProbeGridArray.length>0,V.currentProgram=qt,V.uniformsList=null,qt}function Th(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Eh(T,F){let q=X.get(T);q.outputColorSpace=F.outputColorSpace,q.batching=F.batching,q.batchingColor=F.batchingColor,q.instancing=F.instancing,q.instancingColor=F.instancingColor,q.instancingMorph=F.instancingMorph,q.skinning=F.skinning,q.morphTargets=F.morphTargets,q.morphNormals=F.morphNormals,q.morphColors=F.morphColors,q.morphTargetsCount=F.morphTargetsCount,q.numClippingPlanes=F.numClippingPlanes,q.numIntersection=F.numClipIntersection,q.vertexAlphas=F.vertexAlphas,q.vertexTangents=F.vertexTangents,q.toneMapping=F.toneMapping}function _f(T,F){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;y.setFromMatrixPosition(F.matrixWorld);for(let q=0,V=T.length;q<V;q++){let G=T[q];if(G.texture!==null&&G.boundingBox.containsPoint(y))return G}return null}function yf(T,F,q,V,G){F.isScene!==!0&&(F=je),Z.resetTextureUnits();let mt=F.fog,yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ft=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Zt.workingColorSpace,bt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Tt=nt.get(V.envMap||yt,bt),Bt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,qt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),St=!!q.morphAttributes.position,ne=!!q.morphAttributes.normal,Se=!!q.morphAttributes.color,pe=Si;V.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(pe=R.toneMapping);let ce=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ze=ce!==void 0?ce.length:0,xt=X.get(V),Ye=S.state.lights;if(ee===!0&&(ue===!0||T!==W)){let fe=T===W&&V.id===B;At.setState(V,T,fe)}let Qt=!1;V.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==Ye.state.version||xt.outputColorSpace!==ft||G.isBatchedMesh&&xt.batching===!1||!G.isBatchedMesh&&xt.batching===!0||G.isBatchedMesh&&xt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&xt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&xt.instancing===!1||!G.isInstancedMesh&&xt.instancing===!0||G.isSkinnedMesh&&xt.skinning===!1||!G.isSkinnedMesh&&xt.skinning===!0||G.isInstancedMesh&&xt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&xt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&xt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&xt.instancingMorph===!1&&G.morphTexture!==null||xt.envMap!==Tt||V.fog===!0&&xt.fog!==mt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==At.numPlanes||xt.numIntersection!==At.numIntersection)||xt.vertexAlphas!==Bt||xt.vertexTangents!==qt||xt.morphTargets!==St||xt.morphNormals!==ne||xt.morphColors!==Se||xt.toneMapping!==pe||xt.morphTargetsCount!==ze||!!xt.lightProbeGrid!=S.state.lightProbeGridArray.length>0)&&(Qt=!0):(Qt=!0,xt.__version=V.version);let ci=xt.currentProgram;Qt===!0&&(ci=Zr(V,F,G),P&&V.isNodeMaterial&&P.onUpdateProgram(V,ci,xt));let Ri=!1,on=!1,ts=!1,ae=ci.getUniforms(),ve=xt.uniforms;if(v.useProgram(ci.program)&&(Ri=!0,on=!0,ts=!0),V.id!==B&&(B=V.id,on=!0),xt.needsLights){let fe=_f(S.state.lightProbeGridArray,G);xt.lightProbeGrid!==fe&&(xt.lightProbeGrid=fe,on=!0)}if(Ri||W!==T){v.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ae.setValue(O,"projectionMatrix",T.projectionMatrix),ae.setValue(O,"viewMatrix",T.matrixWorldInverse);let cn=ae.map.cameraPosition;cn!==void 0&&cn.setValue(O,ge.setFromMatrixPosition(T.matrixWorld)),C.logarithmicDepthBuffer&&ae.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ae.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,on=!0,ts=!0)}if(xt.needsLights&&(Ye.state.sunShadowMap.length>0&&ae.setValue(O,"sunShadowMap",Ye.state.sunShadowMap,Z),Ye.state.directionalShadowMap.length>0&&ae.setValue(O,"directionalShadowMap",Ye.state.directionalShadowMap,Z),Ye.state.spotShadowMap.length>0&&ae.setValue(O,"spotShadowMap",Ye.state.spotShadowMap,Z),Ye.state.pointShadowMap.length>0&&ae.setValue(O,"pointShadowMap",Ye.state.pointShadowMap,Z)),G.isSkinnedMesh){ae.setOptional(O,G,"bindMatrix"),ae.setOptional(O,G,"bindMatrixInverse");let fe=G.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),ae.setValue(O,"boneTexture",fe.boneTexture,Z))}G.isBatchedMesh&&(ae.setOptional(O,G,"batchingTexture"),ae.setValue(O,"batchingTexture",G._matricesTexture,Z),ae.setOptional(O,G,"batchingIdTexture"),ae.setValue(O,"batchingIdTexture",G._indirectTexture,Z),ae.setOptional(O,G,"batchingColorTexture"),G._colorsTexture!==null&&ae.setValue(O,"batchingColorTexture",G._colorsTexture,Z));let ln=q.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&k.update(G,q,ci),(on||xt.receiveShadow!==G.receiveShadow)&&(xt.receiveShadow=G.receiveShadow,ae.setValue(O,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null&&(ve.envMapIntensity.value=F.environmentIntensity),ve.dfgLUT!==void 0&&(ve.dfgLUT.value=l_()),on){if(ae.setValue(O,"toneMappingExposure",R.toneMappingExposure),xt.needsLights&&vf(ve,ts),mt&&V.fog===!0&&Et.refreshFogUniforms(ve,mt),Et.refreshMaterialUniforms(ve,V,et,J,S.state.transmissionRenderTarget[T.id]),xt.needsLights&&xt.lightProbeGrid){let fe=xt.lightProbeGrid;ve.probesSH.value=fe.texture,ve.probesMin.value.copy(fe.boundingBox.min),ve.probesMax.value.copy(fe.boundingBox.max),ve.probesResolution.value.copy(fe.resolution)}ks.upload(O,Th(xt),ve,Z)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ks.upload(O,Th(xt),ve,Z),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ae.setValue(O,"center",G.center),ae.setValue(O,"modelViewMatrix",G.modelViewMatrix),ae.setValue(O,"normalMatrix",G.normalMatrix),ae.setValue(O,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let fe=V.uniformsGroups;for(let cn=0,es=fe.length;cn<es;cn++){let Rh=fe[cn];it.update(Rh,ci),it.bind(Rh,ci)}}return ci}function vf(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Mf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(T,F,q){let V=X.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),X.get(T.texture).__webglTexture=F,X.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let q=X.get(T);q.__webglFramebuffer=F,q.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,q=0){Q=T,H=F,Y=q;let V=null,G=!1,mt=!1;if(T){let ft=X.get(T);if(ft.__useDefaultFramebuffer!==void 0){v.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),K.copy(T.viewport),ht.copy(T.scissor),pt=T.scissorTest,v.viewport(K),v.scissor(ht),v.setScissorTest(pt),B=-1;return}else if(ft.__webglFramebuffer===void 0)Z.setupRenderTarget(T);else if(ft.__hasExternalTextures)Z.rebindTextures(T,X.get(T.texture).__webglTexture,X.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Bt=T.depthTexture;if(ft.__boundDepthTexture!==Bt){if(Bt!==null&&X.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(T)}}let bt=T.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(mt=!0);let Tt=X.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Tt[F])?V=Tt[F][q]:V=Tt[F],G=!0):T.samples>0&&Z.useMultisampledRTT(T)===!1?V=X.get(T).__webglMultisampledFramebuffer:Array.isArray(Tt)?V=Tt[q]:V=Tt,K.copy(T.viewport),ht.copy(T.scissor),pt=T.scissorTest}else K.copy(_t).multiplyScalar(et).floor(),ht.copy(Gt).multiplyScalar(et).floor(),pt=Ie;if(q!==0&&(V=U),v.bindFramebuffer(O.FRAMEBUFFER,V)&&v.drawBuffers(T,V),v.viewport(K),v.scissor(ht),v.setScissorTest(pt),G){let ft=X.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,ft.__webglTexture,q)}else if(mt){let ft=F;for(let bt=0;bt<T.textures.length;bt++){let Tt=X.get(T.textures[bt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+bt,Tt.__webglTexture,q,ft)}}else if(T!==null&&q!==0){let ft=X.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,q)}B=-1};function Ah(T){let F=X.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=C.textureFormatReadable(T.format),F.__typeReadable=C.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,q,V,G,mt,yt,ft=0){if(!(T&&T.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt){v.bindFramebuffer(O.FRAMEBUFFER,bt);try{let Tt=T.textures[ft],Bt=Tt.format,qt=Tt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let St=Ah(Tt);if(St.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-V&&q>=0&&q<=T.height-G&&O.readPixels(F,q,V,G,ct.convert(Bt),ct.convert(qt),mt)}finally{let Tt=Q!==null?X.get(Q).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(T,F,q,V,G,mt,yt,ft=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=X.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt)if(F>=0&&F<=T.width-V&&q>=0&&q<=T.height-G){v.bindFramebuffer(O.FRAMEBUFFER,bt);let Tt=T.textures[ft],Bt=Tt.format,qt=Tt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let St=Ah(Tt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ne=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.bufferData(O.PIXEL_PACK_BUFFER,mt.byteLength,O.STREAM_READ),O.readPixels(F,q,V,G,ct.convert(Bt),ct.convert(qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Se=Q!==null?X.get(Q).__webglFramebuffer:null;v.bindFramebuffer(O.FRAMEBUFFER,Se);let pe=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Bu(O,pe,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ne),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,mt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ne),O.deleteSync(pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,q=0){let V=Math.pow(2,-q),G=Math.floor(T.image.width*V),mt=Math.floor(T.image.height*V),yt=F!==null?F.x:0,ft=F!==null?F.y:0;Z.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,q,0,0,yt,ft,G,mt),v.unbindTexture()},this.copyTextureToTexture=function(T,F,q=null,V=null,G=0,mt=0){let yt,ft,bt,Tt,Bt,qt,St,ne,Se,pe=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(q!==null)yt=q.max.x-q.min.x,ft=q.max.y-q.min.y,bt=q.isBox3?q.max.z-q.min.z:1,Tt=q.min.x,Bt=q.min.y,qt=q.isBox3?q.min.z:0;else{let ve=Math.pow(2,-G);yt=Math.floor(pe.width*ve),ft=Math.floor(pe.height*ve),T.isDataArrayTexture?bt=pe.depth:T.isData3DTexture?bt=Math.floor(pe.depth*ve):bt=1,Tt=0,Bt=0,qt=0}V!==null?(St=V.x,ne=V.y,Se=V.z):(St=0,ne=0,Se=0);let ce=ct.convert(F.format),ze=ct.convert(F.type),xt;F.isData3DTexture?(Z.setTexture3D(F,0),xt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Z.setTexture2DArray(F,0),xt=O.TEXTURE_2D_ARRAY):(Z.setTexture2D(F,0),xt=O.TEXTURE_2D),v.activeTexture(O.TEXTURE0),v.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),v.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),v.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Ye=v.getParameter(O.UNPACK_ROW_LENGTH),Qt=v.getParameter(O.UNPACK_IMAGE_HEIGHT),ci=v.getParameter(O.UNPACK_SKIP_PIXELS),Ri=v.getParameter(O.UNPACK_SKIP_ROWS),on=v.getParameter(O.UNPACK_SKIP_IMAGES);v.pixelStorei(O.UNPACK_ROW_LENGTH,pe.width),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,pe.height),v.pixelStorei(O.UNPACK_SKIP_PIXELS,Tt),v.pixelStorei(O.UNPACK_SKIP_ROWS,Bt),v.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let ts=T.isDataArrayTexture||T.isData3DTexture,ae=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let ve=X.get(T),ln=X.get(F),fe=X.get(ve.__renderTarget),cn=X.get(ln.__renderTarget);v.bindFramebuffer(O.READ_FRAMEBUFFER,fe.__webglFramebuffer),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let es=0;es<bt;es++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,X.get(T).__webglTexture,G,qt+es),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,X.get(F).__webglTexture,mt,Se+es)),O.blitFramebuffer(Tt,Bt,yt,ft,St,ne,yt,ft,O.DEPTH_BUFFER_BIT,O.NEAREST);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||X.has(T)){let ve=X.get(T),ln=X.get(F);v.bindFramebuffer(O.READ_FRAMEBUFFER,D),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,L);for(let fe=0;fe<bt;fe++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,G,qt+fe):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,G),ae?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,mt,Se+fe):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,mt),G!==0?O.blitFramebuffer(Tt,Bt,yt,ft,St,ne,yt,ft,O.COLOR_BUFFER_BIT,O.NEAREST):ae?O.copyTexSubImage3D(xt,mt,St,ne,Se+fe,Tt,Bt,yt,ft):O.copyTexSubImage2D(xt,mt,St,ne,Tt,Bt,yt,ft);v.bindFramebuffer(O.READ_FRAMEBUFFER,null),v.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else ae?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(xt,mt,St,ne,Se,yt,ft,bt,ce,ze,pe.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(xt,mt,St,ne,Se,yt,ft,bt,ce,pe.data):O.texSubImage3D(xt,mt,St,ne,Se,yt,ft,bt,ce,ze,pe):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,mt,St,ne,yt,ft,ce,ze,pe.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,mt,St,ne,pe.width,pe.height,ce,pe.data):O.texSubImage2D(O.TEXTURE_2D,mt,St,ne,yt,ft,ce,ze,pe);v.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),v.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Qt),v.pixelStorei(O.UNPACK_SKIP_PIXELS,ci),v.pixelStorei(O.UNPACK_SKIP_ROWS,Ri),v.pixelStorei(O.UNPACK_SKIP_IMAGES,on),mt===0&&F.generateMipmaps&&O.generateMipmap(xt),v.unbindTexture()},this.initRenderTarget=function(T){X.get(T).__webglFramebuffer===void 0&&Z.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Z.setTextureCube(T,0):T.isData3DTexture?Z.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Z.setTexture2DArray(T,0):Z.setTexture2D(T,0),v.unbindTexture()},this.resetState=function(){H=0,Y=0,Q=null,v.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var c_=2760984,Rn;function yd(){if(Rn)return Rn;let s=new Uint8Array([105,105,105,255,175,175,175,255,235,235,235,255,255,255,255,255]);return Rn=new Qi(s,4,1,We),Rn.minFilter=Rn.magFilter=Te,Rn.generateMipmaps=!1,Rn.needsUpdate=!0,Rn}function Ct(s,t={}){return new Cs({color:s,gradientMap:yd(),...t})}var Jc=new Map;function h_(s=.03,t=c_){let e=s+":"+t;if(Jc.has(e))return Jc.get(e);let i=new Ee({color:t,side:Le});return i.onBeforeCompile=n=>{n.uniforms.uThick={value:s},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uThick;
attribute vec3 oNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += oNormal * uThick;`)},i.customProgramCacheKey=()=>"outline"+e,Jc.set(e,i),i}function u_(s){let t=s.attributes.position,e=s.attributes.normal,i=new Map,n=a=>`${Math.round(t.getX(a)*1e3)},${Math.round(t.getY(a)*1e3)},${Math.round(t.getZ(a)*1e3)}`;for(let a=0;a<t.count;a++){let o=n(a),l=i.get(o);l||i.set(o,l=[0,0,0]),l[0]+=e.getX(a),l[1]+=e.getY(a),l[2]+=e.getZ(a)}let r=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){let o=i.get(n(a)),l=Math.hypot(o[0],o[1],o[2])||1;r[a*3]=o[0]/l,r[a*3+1]=o[1]/l,r[a*3+2]=o[2]/l}return s.setAttribute("oNormal",new he(r,3)),s}function jc(s){return s&&s.isMeshToonMaterial&&!s.map&&!s.vertexColors&&!s.transparent&&(!s.emissive||s.emissive.getHex()===0)&&!s.userData.live}var $c=new Map;function Cn(s=Ui){return $c.has(s)||$c.set(s,new Cs({color:16777215,vertexColors:!0,gradientMap:yd(),side:s})),$c.get(s)}function Nr(s){let t=s.map(([a,o])=>[a,Kc(o)]),e=Ur(t.map(a=>a[1])),i=e.attributes.position.count,n=new Float32Array(i*3),r=0;for(let[a,o]of t){let l=o.attributes.position.count;for(let c=0;c<l;c++)n[(r+c)*3]=a.color.r,n[(r+c)*3+1]=a.color.g,n[(r+c)*3+2]=a.color.b;r+=l,o.dispose()}return e.setAttribute("color",new he(n,3)),e}function Ur(s){let t=new oe,e=Object.keys(s[0].attributes).filter(i=>s.every(n=>n.attributes[i]));for(let i of e){let n=s[0].attributes[i].itemSize,r=0;for(let l of s)r+=l.attributes[i].count;let a=new Float32Array(r*n),o=0;for(let l of s)a.set(l.attributes[i].array,o),o+=l.attributes[i].array.length;t.setAttribute(i,new he(a,n))}return t.computeBoundingSphere(),t}function Kc(s){let t=0,e=s.map(({geo:l,matrix:c})=>{let h=l.index?l.toNonIndexed():l.clone();return h.attributes.normal||h.computeVertexNormals(),c&&h.applyMatrix4(c),t+=h.attributes.position.count,h}),i=new Float32Array(t*3),n=new Float32Array(t*3),r=new Float32Array(t*2),a=0;for(let l of e)i.set(l.attributes.position.array,a*3),n.set(l.attributes.normal.array,a*3),l.attributes.uv&&r.set(l.attributes.uv.array,a*2),a+=l.attributes.position.count,l.dispose();let o=new oe;return o.setAttribute("position",new he(i,3)),o.setAttribute("normal",new he(n,3)),o.setAttribute("uv",new he(r,2)),o.computeBoundingSphere(),o}var Zn=class{constructor(){this.byMat=new Map,this.all=[]}add(t,e,i=0,n=0,r=0,a=0,o=0,l=0,c=!0){let h=new Ot().compose(new N(i,n,r),new ui().setFromEuler(new Di(a,o,l,"YXZ")),new N(1,1,1));return this.addM(t,e,h,c)}addM(t,e,i,n=!0){return this.byMat.has(e)||this.byMat.set(e,[]),this.byMat.get(e).push({geo:t,matrix:i}),n&&this.all.push({geo:t,matrix:i}),this}build(t,{thickness:e=.022,shadows:i=!0}={}){let n=new Map,r=new Map;for(let[a,o]of this.byMat)if(jc(a)){let l=a.side;n.has(l)||n.set(l,[]),n.get(l).push([a,o])}else r.set(a,o);for(let[a,o]of n){let l=new $t(Nr(o),Cn(a));l.castShadow=i,l.receiveShadow=i,t.add(l)}for(let[a,o]of r){let l=new $t(Kc(o),a);l.castShadow=i,l.receiveShadow=i,t.add(l)}if(this.all.length&&e>0){let a=u_(Kc(this.all)),o=new $t(a,h_(e));o.renderOrder=-1,t.add(o)}return t}};var Yo=null;function Jo(){return Yo||(Yo={skin:Ct(15843738),cheek:Ct(16752266),hair:Ct(8014370),hat:Ct(16763904),hatBand:Ct(16740193),suit:Ct(16747069),suitDot:Ct(16774084),black:Ct(2760984),white:Ct(16513780),offwhite:Ct(15659250),orange:Ct(16747039),red:Ct(15289148),gullWing:Ct(12174284),gullBack:Ct(10990268),gullTip:Ct(3422268),beak:Ct(16761370),beakSpot:Ct(14832954),rockGrey:Ct(10725291),rockDark:Ct(8752017),rockTan:Ct(13218703),castle:Ct(14266995),castleDark:Ct(11831888),flag:Ct(15289148,{side:ye}),stick:Ct(15391668),wood:Ct(13209426),woodDark:Ct(9067056),rope:Ct(15258530),pole:Ct(16184302),umbA:Ct(16740193,{side:ye}),umbB:Ct(16774102,{side:ye}),umbC:Ct(6273264,{side:ye}),umbD:Ct(16761370,{side:ye}),bark:Ct(10119740),barkDark:Ct(8213040),leaf:Ct(7520332,{side:ye}),leafDark:Ct(5216821,{side:ye}),coco:Ct(7031338),fence:Ct(16183264),fenceDark:Ct(14208180),chair:Ct(15289148),chairWhite:Ct(16513780),shell:Ct(16767176),shellDark:Ct(15246990),star:Ct(16751178),weed:Ct(6199882),bucket:Ct(6273264),spade:Ct(16761370)},Yo)}var Me=(s,t=1,e=1,i=1,n=14,r=10)=>new pr(s,n,r).scale(t,e,i),le=(s,t,e)=>new yn(s,t,e),Oe=(s,t,e,i=12)=>new On(s,t,e,i),Zo=(s,t,e=12)=>new Bn(s,t,e),In=(s,t=1,e=1,i=1,n=22,r=16)=>{let a=s*Math.max(t,e,i);return Me(s,t,e,i,Math.max(n,Math.round(a*120+8)),Math.max(r,Math.round(a*90+6)))},d_=(s,t)=>Ae(s,t);function f_(s,t=.018){let e=new jt;return e.userData.part={fn:s,thick:t},e}function Ae(s,t=.018){let e=new Zn;return s(e,Jo()),e.build(new jt,{thickness:t})}var Qc=null,th=new Map;function Fr(s=.4,t=.28){if(!Qc){let i=document.createElement("canvas");i.width=i.height=64;let n=i.getContext("2d"),r=n.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,"rgba(60,40,20,1)"),r.addColorStop(.55,"rgba(60,40,20,0.6)"),r.addColorStop(1,"rgba(60,40,20,0)"),n.fillStyle=r,n.fillRect(0,0,64,64),Qc=new xn(i)}th.has(s)||th.set(s,new $e(s*2,s*2).rotateX(-Math.PI/2));let e=new $t(th.get(s),new Ee({map:Qc,transparent:!0,opacity:t,depthWrite:!1}));return e.renderOrder=1,e}function bd(){let s=new jt,t=new jt;s.add(t),t.add(Ae((o,l)=>{o.add(In(1,.2,.22,.17),l.suit,0,.42,0),o.add(Me(.035),l.suitDot,-.07,.48,.15,0,0,0,!1),o.add(Me(.03),l.suitDot,.08,.38,.155,0,0,0,!1),o.add(Me(.028),l.suitDot,.02,.56,.12,0,0,0,!1)}));let e=new jt;e.position.set(0,.74,0),t.add(e),e.add(Ae((o,l)=>{o.add(In(.2,1,.95,1),l.skin,0,0,0),o.add(Me(.05,1.1,.8,.8),l.skin,0,-.02,.19,0,0,0,!1);for(let c of[-1,1])o.add(Me(.032,.9,1.2,.7),l.black,c*.075,.03,.175,0,0,0,!1),o.add(Me(.01),l.white,c*.075+.01,.045,.2,0,0,0,!1),o.add(Me(.04,1,.6,.4),l.cheek,c*.12,-.04,.15,0,0,0,!1),o.add(Me(.045,.6,1,.8),l.skin,c*.2,0,0,0,0,0,!1);o.add(new Vn(.045,.012,6,12,Math.PI).rotateZ(Math.PI),l.black,0,-.07,.17,0,0,0,!1),o.add(In(.18,1.08,.6,1.05),l.hair,0,.05,-.05,0,0,0,!1)}));let i=Ae((o,l)=>{o.add(Oe(.34,.34,.03,20),l.hat,0,0,0),o.add(In(.2,1,.75,1,16,8),l.hat,0,.06,0),o.add(Oe(.205,.205,.05,20),l.hatBand,0,.04,0,0,0,0,!1)});i.position.set(0,.12,-.01),i.rotation.x=-.12,e.add(i);let n=[],r=[];for(let o of[-1,1]){let l=new jt;l.position.set(o*.19,.55,0),t.add(l),l.add(Ae((h,d)=>{h.add(Oe(.045,.04,.22,8),d.skin,0,-.1,0),h.add(Me(.055),d.skin,0,-.22,.01)},.014)),l.rotation.z=o*.35,n.push(l);let c=new jt;c.position.set(o*.085,.28,0),s.add(c),c.add(Ae((h,d)=>{h.add(Oe(.055,.05,.22,8),d.skin,0,-.11,0),h.add(In(1,.065,.04,.09),d.skin,0,-.24,.03)},.014)),r.push(c)}let a=Fr(.32,.3);return a.position.y=.012,s.add(a),{root:s,body:t,head:e,hat:i,arms:n,legs:r,shadow:a}}function $o(s=!1){let t=s?f_:d_,e=new jt,i=new jt;e.add(i),i.add(t((h,d)=>{h.add(In(1,.17,.16,.36),d.white,0,0,0),h.add(In(1,.15,.08,.3),d.gullBack,0,.07,-.04),h.add(le(.2,.03,.18),d.gullWing,0,.02,-.38,-.12,0,0),h.add(le(.14,.032,.08),d.gullTip,0,.02,-.46,-.12,0,0,!1)}));let n=new jt;n.position.set(0,.13,.28),i.add(n),n.add(t((h,d)=>{h.add(In(.12,1,.95,1.05),d.white,0,0,0);for(let u of[-1,1])h.add(Me(.026),d.black,u*.075,.035,.06,0,0,0,!1),h.add(Me(.008),d.white,u*.08,.045,.08,0,0,0,!1),h.add(le(.05,.012,.012),d.black,u*.07,.07,.06,0,0,u*-.35,!1)}));let r=t((h,d)=>{h.add(Zo(.035,.17,8).rotateX(Math.PI/2).scale(1,.7,1),d.beak,0,0,.08)},.012),a=t((h,d)=>{h.add(Zo(.03,.14,8).rotateX(Math.PI/2).scale(1,.5,1),d.beak,0,0,.07),h.add(Me(.016),d.beakSpot,0,-.008,.11,0,0,0,!1)},.012);r.position.set(0,.005,.09),a.position.set(0,-.022,.09),n.add(r,a);let o=[];for(let h of[-1,1]){let d=new jt;d.position.set(h*.13,.05,.04),i.add(d),d.add(t((f,g)=>{f.add(le(.36,.03,.24),g.gullWing,h*.18,0,0)}));let u=new jt;u.position.set(h*.36,0,0),d.add(u),u.add(t((f,g)=>{f.add(le(.3,.026,.19),g.gullWing,h*.15,0,-.02),f.add(le(.13,.028,.15),g.gullTip,h*.32,0,-.04)})),o.push({inner:d,outer:u,s:h})}let l=t((h,d)=>{for(let u of[-1,1])h.add(Oe(.016,.016,.2,5),d.orange,u*.06,-.2,0,0,0,0,!1),h.add(le(.08,.014,.09),d.orange,u*.06,-.3,.03,0,0,0,!1)});i.add(l);let c=Fr(.42,.22);return{root:e,body:i,head:n,beakTop:r,beakBot:a,wings:o,legs:l,shadow:c}}var ih=[()=>new Rs(.22,2),()=>new gr(.13,.05,96,12,2,3),()=>new fr(.24,0).scale(1,1.35,1),()=>new Hn(.22,0),()=>new Vn(.15,.07,14,32),()=>new ur(.1,.18,6,12).rotateZ(.6),()=>{let s=new Rs(.22,2),t=s.attributes.position;for(let e=0;e<t.count;e++){let i=t.getX(e),n=t.getY(e),r=t.getZ(e),a=1+.22*Math.sin(i*19+n*7)*Math.cos(r*15-n*5);t.setXYZ(e,i*a,n*a,r*a)}return s.computeVertexNormals(),s},()=>new mr(.26,0)],nh=ih.length,eh=new Map;function Sd(s=0){let t=s%ih.length;if(!eh.has(t)){let a=new Zn;a.add(ih[t](),Ct(16767322,{emissive:6965776}),0,0,0);let o=a.build(new jt,{thickness:.02,shadows:!1});eh.set(t,o.children.map(l=>[l.geometry,l.material.isMeshToonMaterial?null:l.material,l.renderOrder]))}let e=Ct(16767322,{emissive:6965776}),i=new jt,n=new jt;i.add(n);for(let[a,o,l]of eh.get(t)){let c=new $t(a,o||e);c.renderOrder=l,n.add(c)}let r=Fr(.3,.3);return{root:i,spin:n,mat:e,shadow:r,dispose(){e.dispose(),r.material.dispose()}}}function wd(s=.5,t=1){let e=t*9301+49297,i=()=>(e=(e*9301+49297)%233280)/233280;return Ae((n,r)=>{let a=new Hn(s,0).scale(1,.62,.9+i()*.2);n.add(a,i()<.5?r.rockGrey:r.rockTan,0,s*.32,0,0,i()*6,0),n.add(new Hn(s*.45,0).scale(1,.7,1),r.rockDark,s*.62,s*.18,s*.25,0,i()*6,0)},.022)}function Td(s=1){return Ae((t,e)=>{t.add(Oe(.42,.5,.38,14),e.castle,0,.19,0),t.add(Oe(.3,.34,.26,12),e.castle,0,.5,0);for(let i=0;i<6;i++){let n=i/6*Math.PI*2;t.add(le(.08,.08,.08),e.castle,Math.cos(n)*.27,.67,Math.sin(n)*.27,0,-n,0)}t.add(Oe(.01,.01,.42,4),e.stick,0,.82,0,0,0,0,!1),t.add(new $e(.17,.11).translate(.085,0,0),e.flag,.01,.97,0,0,0,0,!1),t.add(le(.12,.16,.05),e.castleDark,0,.1,.47,0,0,0,!1)},.02*s)}function Ed(s=0){let t=new jt;t.add(Ae((_,m)=>{_.add(Oe(.035,.035,2.5,8),m.pole,0,1.25,0),_.add(Me(.05),m.pole,0,2.52,0)},.016));let e=new jt;e.position.y=2.35,t.add(e);let i=Jo(),n=[[i.umbA,i.umbB],[i.umbC,i.umbB],[i.umbD,i.umbA],[i.umbC,i.umbD]][s%4],r=8,a=1.35,o=Math.PI/r,l=[],c=[];for(let _=0;_<r;_++){let m=new oe,p=[0,0,0,Math.sin(-o)*a,0,Math.cos(-o)*a,Math.sin(o)*a,0,Math.cos(o)*a];m.setAttribute("position",new Wt(p,3)),m.computeVertexNormals(),l.push(Nr([[n[_%2],[{geo:m,matrix:null}]]])),c.push(new On(.018,.018,2*Math.sin(o)*a,5).rotateZ(Math.PI/2).translate(0,0,Math.cos(o)*a).toNonIndexed())}let h=Md(l,Cn(ye));h.castShadow=!0,h.receiveShadow=!0;let d=Md(c,p_());e.add(h,d);let u=[],f=new Ot,g=new Ot;for(let _=0;_<r;_++)u.push(new Ot);return{root:t,canopy:e,set(_){let m=te.lerp(1.45,.38,_);f.makeRotationX(m);for(let p=0;p<r;p++)u[p].multiplyMatrices(g.makeRotationY(p/r*Math.PI*2),f);h.pose(u),d.pose(u),e.position.y=te.lerp(2,2.35,_)}}}var vd=null,p_=()=>vd||(vd=new Ee({color:2760984}));function Md(s,t){let e=Ur(s),i=s.map(r=>({p:r.attributes.position.array.slice(),n:r.attributes.normal.array.slice()}));for(let r of s)r.dispose();let n=new $t(e,t);return n.pose=r=>{let a=e.attributes.position.array,o=e.attributes.normal.array,l=0;for(let c=0;c<i.length;c++){let h=r[c].elements,d=i[c].p,u=i[c].n;for(let f=0;f<d.length;f+=3){let g=d[f],_=d[f+1],m=d[f+2];a[l+f]=h[0]*g+h[4]*_+h[8]*m+h[12],a[l+f+1]=h[1]*g+h[5]*_+h[9]*m+h[13],a[l+f+2]=h[2]*g+h[6]*_+h[10]*m+h[14];let p=u[f],M=u[f+1],b=u[f+2];o[l+f]=h[0]*p+h[4]*M+h[8]*b,o[l+f+1]=h[1]*p+h[5]*M+h[9]*b,o[l+f+2]=h[2]*p+h[6]*M+h[10]*b}l+=d.length}e.attributes.position.needsUpdate=!0,e.attributes.normal.needsUpdate=!0,e.computeBoundingSphere()},n}function Ad(s=0){let t=new jt,e=.18+s%3*.06;return t.add(Ae((i,n)=>{for(let o=0;o<9;o++){let l=o/9;i.add(Oe(.13-l*.04,.15-l*.04,.36,9),o%2?n.bark:n.barkDark,Math.sin(l*1.2)*e*2.4,.18+o*.33,0,0,0,-l*e)}let r=Math.sin(1.2)*e*2.4,a=3.1;for(let o=0;o<3;o++)i.add(Me(.09),n.coco,r+Math.cos(o*2.1)*.1,a-.08,Math.sin(o*2.1)*.1);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+s,c=new $e(.42,1.4,1,4),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getY(d)+.7;h.setX(d,h.getX(d)*(1-u/1.6)),h.setZ(d,-u*u*.28)}c.rotateX(-Math.PI/2+.25).translate(0,0,.7),i.add(c,o%2?n.leaf:n.leafDark,r,a,0,0,l,0,!1)}},.02)),t}function Rd(s=2.6,t=1){let e=new jt;e.add(Ae((n,r)=>{for(let a of[-1,1])n.add(Oe(.06,.07,.9,8),r.woodDark,a*(t/2+.08),.3,0),n.add(Oe(.06,.07,.6,8),r.woodDark,a*(t/2+.08),.15,s);n.add(Oe(.025,.025,t+.2,6).rotateZ(Math.PI/2),r.rope,0,.7,0)}));let i=new jt;return e.add(i),i.add(Ae((n,r)=>{for(let o=0;o<7;o++)n.add(le(t,.07,s/7-.04),o%2?r.wood:r.woodDark,0,.12,(o+.5)*s/7,0,0,(o%3-1)*.015);for(let o of[-1,1])n.add(le(.07,.09,s),r.woodDark,o*(t/2-.05),.07,s/2)})),{root:e,deck:i,set(n){i.rotation.x=te.lerp(-1.25,0,n)}}}function Cd(s){return Ae((t,e)=>{let i=Math.max(2,Math.round(s/.32));for(let n=0;n<=i;n++){let r=-s/2+n/i*s;t.add(le(.1,.62,.06),e.fence,r,.31,0),t.add(Zo(.072,.1,4).rotateY(Math.PI/4),e.fence,r,.66,0,0,0,0,!1)}t.add(le(s,.07,.05),e.fenceDark,0,.22,-.05),t.add(le(s,.07,.05),e.fenceDark,0,.48,-.05)},.016)}function Id(s){let t=new jt;t.add(Ae((i,n)=>{for(let r of[-1,1])i.add(le(.14,.8,.14),n.fenceDark,r*s/2,.4,0),i.add(Me(.09),n.red,r*s/2,.86,0)}));let e=new jt;return e.position.x=-s/2+.08,t.add(e),e.add(Ae((i,n)=>{let r=s-.16,a=4;for(let o=0;o<=a;o++)i.add(le(.09,.58,.05),n.fence,o/a*r,.33,0);i.add(le(r,.07,.05),n.fenceDark,r/2,.2,-.04),i.add(le(r,.07,.05),n.fenceDark,r/2,.5,-.04),i.add(le(Math.hypot(r,.3),.06,.04),n.fenceDark,r/2,.35,-.06,0,0,Math.atan2(.3,r)),i.add(Oe(.04,.04,.1,8).rotateX(Math.PI/2),n.red,r-.06,.4,.06,0,0,0,!1)})),{root:t,leaf:e,set(i){e.rotation.y=-i*1.7}}}function Pd(){return Ae((s,t)=>{for(let e of[-1,1])for(let i of[-1,1])s.add(le(.1,2,.1),t.chairWhite,e*.45,1,i*.45,i*.08,0,-e*.08);s.add(le(1,.1,.9),t.chair,0,1.95,0),s.add(le(1,.7,.1),t.chair,0,2.35,-.42);for(let e=0;e<4;e++)s.add(le(.8,.06,.08),t.chairWhite,0,.35+e*.4,.5);s.add(Oe(.025,.025,1.2,6),t.chairWhite,.45,2.9,-.4),s.add(new $e(.4,.26).translate(.2,0,0),t.flag,.47,3.35,-.4,0,0,0,!1)},.02)}function Ld(s,t=0){return Ae((e,i)=>{if(s==="shell"){e.add(Me(1,.12,.05,.1),i.shell,0,.02,0,0,t,0);for(let n=-2;n<=2;n++)e.add(le(.012,.055,.16),i.shellDark,n*.04,.03,0,0,t+n*.25,0,!1)}else if(s==="star"){for(let n=0;n<5;n++){let r=n/5*Math.PI*2+t;e.add(Zo(.05,.2,5).rotateZ(-Math.PI/2).translate(.1,0,0).scale(1,.5,1),i.star,0,.025,0,0,r,0)}e.add(Me(.06,1,.5,1),i.star,0,.025,0)}else if(s==="weed")for(let n=0;n<4;n++)e.add(le(.04,.02,.3),i.weed,0,.01,0,0,t+n*.9,0,!1);else s==="bucket"&&(e.add(Oe(.15,.11,.24,14),i.bucket,0,.12,0),e.add(new Vn(.15,.012,5,14,Math.PI),i.black,0,.24,0,0,t,0,!1),e.add(le(.06,.02,.45),i.spade,.25,.04,.05,0,.5,0),e.add(le(.14,.02,.16),i.spade,.35,.04,.24,0,.5,0))},.012)}function Dd(s,t=.8){return Ae((e,i)=>{s.forEach((n,r)=>{if(e.add(le(t,.06,.2),r%2?i.wood:i.woodDark,n.x,n.y,n.z,0,n.a,(r%3-1)*.012),r%6===0||r===s.length-1)for(let a of[-1,1]){let o=Math.cos(n.a)*a*(t/2+.04),l=-Math.sin(n.a)*a*(t/2+.04);e.add(Oe(.045,.05,.22,7),i.woodDark,n.x+o,n.y+.02,n.z+l)}})},.014)}var m_=0,Ko=.26,Jn={wood:1.6,sand:1,soft:.62,water:.45,mud:.36},sh=-.09,$n=11,rh=-.62,ai=(s,t,e)=>{let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)};function ah(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o,c=l?((s-e)*a+(t-i)*o)/l:0;c=Math.max(0,Math.min(1,c));let h=e+a*c,d=i+o*c;return{d:Math.hypot(s-h,t-d),t:c,x:h,z:d}}var Bs=class{constructor(t){this.scene=t,this.group=new jt,t.add(this.group),this.level=null,this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.sandMat=Ct(16777215,{vertexColors:!0}),this.water=this.makeWater(),t.add(this.water)}coast(t,e){if(this.flip){let r=t;t=e,e=r}let i=Math.pow(t**4+e**4,.25),n=Math.atan2(e,t);return 7.05+.32*Math.sin(3*n+1)+.18*Math.sin(5*n+2.3)-i}baseHeight(t,e){let i=this.coast(t,e);if(this.flip){let r=t;t=e,e=r}let n=.035*Math.sin(t*1.3+e*.4)*Math.cos(e*1.1-t*.3)+.02*Math.sin(t*3.1+1)*Math.sin(e*2.7);return-.9+1.06*ai(-1.6,.6,i)+n*ai(-.5,1,i)}heightAt(t,e){let i=this.baseHeight(t,e),n=this.level,r=i<=-.9+1e-9;if(n&&n.stream&&!r){let a=this.streamDist(t,e).d,o=n.stream.w;i=Math.min(i,-.38+(i+.38)*ai(o*.42,o*1.08,a))}if(n&&n.pools&&!r)for(let a of n.pools){let o=Math.hypot((t-a.x)/a.rx,(e-a.z)/a.rz);i=Math.min(i,-.3+(i+.3)*ai(.55,1.15,o))}if(n&&n.soft&&(i+=.16*(1-ai(.25,1.15,this.patch(n.soft,t,e)))),n&&n.mud&&(i-=.025*(1-ai(.7,1.05,this.patch(n.mud,t,e)))),n&&n.shallows){let a=ai(.8,1.2,this.patch(n.shallows,t,e));i=sh+(i-sh)*a}return i}patch(t,e,i){let n=9;for(let r of t){let a=r.a||0,o=Math.cos(a),l=Math.sin(a),c=e-r.x,h=i-r.z,d=(c*o+h*l)/r.rx,u=(-c*l+h*o)/r.rz,f=Math.min(n,1.3)/.89;if(d*d+u*u>=f*f)continue;let g=Math.hypot(d,u)*(1+.07*Math.sin(3*Math.atan2(u,d)+r.x*2.1)+.04*Math.sin(5*Math.atan2(u,d)+r.z));g<n&&(n=g)}return n}onWalk(t,e,i=0){let n=this.level;if(!n||!n.walks)return!1;for(let r of n.walks)for(let a=0;a<r.pts.length-1;a++)if(ah(t,e,r.pts[a][0],r.pts[a][1],r.pts[a+1][0],r.pts[a+1][1]).d<(r.w||.8)/2+i)return!0;return!1}wading(t,e){let i=this.level;return!!(i&&i.shallows)&&this.patch(i.shallows,t,e)<1.12&&this.heightAt(t,e)>sh-.07}groundKind(t,e){for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return"wood";let i=this.level;return i?this.onWalk(t,e)?"wood":i.shallows&&this.patch(i.shallows,t,e)<1&&this.heightAt(t,e)<.02?"water":i.mud&&this.patch(i.mud,t,e)<1?"mud":i.soft&&this.patch(i.soft,t,e)<.95?"soft":"sand":"sand"}speedAt(t,e){let i=this.level;if(!i)return 1;for(let r of this.toggles)if(r.kind==="bridge"&&r.v>.98&&this.onDeck(r,t,e,0))return 1;if(i.walks&&this.onWalk(t,e))return Jn.wood;let n=1;return i.shallows&&(n=Math.min(n,Jn.water+(1-Jn.water)*ai(.85,1.12,this.patch(i.shallows,t,e)))),i.mud&&(n=Math.min(n,Jn.mud+(1-Jn.mud)*ai(.9,1.08,this.patch(i.mud,t,e)))),i.soft&&(n=Math.min(n,Jn.soft+(1-Jn.soft)*ai(.8,1.05,this.patch(i.soft,t,e)))),n}groundAt(t,e){let i=this.heightAt(t,e);for(let n of this.toggles)if(n.kind==="bridge"&&n.v>.98&&this.onDeck(n,t,e,0))return Math.max(i,n.y+.16);return this.level&&this.level.walks&&this.onWalk(t,e,.05)?Math.max(i,.02)+.07:i}streamDist(t,e){let i=this.level.stream.pts,n={d:1e9};for(let r=0;r<i.length-1;r++){let a=ah(t,e,i[r][0],i[r][1],i[r+1][0],i[r+1][1]);a.d<n.d&&(n=a,n.i=r)}return n}onDeck(t,e,i,n){let r=e-t.x,a=i-t.z,o=r*t.dir[0]+a*t.dir[1],l=r*-t.dir[1]+a*t.dir[0];return o>-.2-n&&o<t.len+.2+n&&Math.abs(l)<t.width/2+n}inside(t,e,i=0){return this.coast(t,e)>i}walkable(t,e){for(let o of this.toggles)if(o.kind==="bridge"&&o.v>.98&&this.onDeck(o,t,e,-.12))return!0;if(this.coast(t,e)<.25)return!1;let i=Ko*.7,n=this.level,r=(o,l,c)=>this.heightAt(o,l)<c&&!(n.shallows&&this.wading(o,l));if(!(n.walks&&this.onWalk(t,e,-.1))&&(r(t,e,.045)||r(t+i,e,.03)||r(t-i,e,.03)||r(t,e+i,.03)||r(t,e-i,.03)))return!1;for(let o of this.kidBlocks)if((t-o.x)**2+(e-o.z)**2<(o.r+Ko)**2)return!1;let a=this.fence;if(a){let o=ah(t,e,a.a[0],a.a[1],a.b[0],a.b[1]);if(o.d<.1+Ko){let l=this.gate;if(!(Math.abs(o.t-a.gate)*a.len<a.gw/2-.12-Ko*.4&&l.v>.9))return!1}}return!0}load(t){this.level=t,this.flip=!!t.mirrored;for(let e of[...this.group.children])this.group.remove(e),e.traverse(i=>{i.geometry&&i.geometry.dispose()});this.toggles=[],this.kidBlocks=[],this.gullBlocks=[],this.fence=null,this.gate=null,this.group.add(this.makeSand()),this.updateHeightTexture();for(let e of t.things)this.addThing(e);if(t.fence&&this.addFence(t.fence),t.walks)for(let e of t.walks)this.addWalk(e);this.addTufts(),this.batchStatics()}batchStatics(){let t=new Set;for(let l of this.toggles)(l.obj.root||l.obj).traverse(c=>t.add(c));this.group.updateMatrixWorld(!0);let e=new Ot().copy(this.group.matrixWorld).invert(),i=new Map,n=[],r=new Ot,a=new Nt,o=new N;this.group.traverse(l=>{if(!l.isMesh||t.has(l)||l.isInstancedMesh)return;let c=l.material,h,d,u;if(c===Cn(c.side))u="color",d=c;else if(jc(c))u="plain",d=Cn(c.side);else if(c.side===Le&&l.geometry.attributes.oNormal)u="outline",d=c;else return;h=(u==="outline"?"o":"c")+d.uuid,i.has(h)||i.set(h,{target:d,outline:u==="outline",geos:[],cast:!1,recv:!1});let f=i.get(h);r.multiplyMatrices(e,l.matrixWorld);let g=l.geometry.index?l.geometry.toNonIndexed():l.geometry.clone();if(u==="plain"&&(g=Nr([[c,[{geo:g,matrix:null}]]])),g.applyMatrix4(r),u==="outline"){a.getNormalMatrix(r);let _=g.attributes.oNormal;for(let m=0;m<_.count;m++)o.fromBufferAttribute(_,m).applyMatrix3(a).normalize(),_.setXYZ(m,o.x,o.y,o.z)}for(let _ of Object.keys(g.attributes))["position","normal","color","oNormal"].includes(_)||g.deleteAttribute(_);f.geos.push(g),f.cast=f.cast||l.castShadow,f.recv=f.recv||l.receiveShadow||u!=="outline",n.push(l)});for(let l of n)l.parent.remove(l),l.geometry.dispose();for(let l of i.values()){let c=Ur(l.geos);for(let d of l.geos)d.dispose();let h=new $t(c,l.target);h.castShadow=l.cast,h.receiveShadow=!l.outline&&l.recv,l.outline&&(h.renderOrder=-1),h.name="statics",this.group.add(h)}}addThing(t){let e=this.heightAt(t.x,t.z),i=null;switch(t.t){case"rock":i=wd(t.r,Math.round(t.x*7+t.z*3)),this.kidBlocks.push({x:t.x,z:t.z,r:t.r*.95});break;case"castle":i=Td(),i.rotation.y=Math.atan2(1,1),this.kidBlocks.push({x:t.x,z:t.z,r:.48});break;case"palm":{i=Ad(t.seed||0);let n=(t.seed||0)*1.7+.8;i.rotation.y=n,this.kidBlocks.push({x:t.x,z:t.z,r:.2});let r=.18+(t.seed||0)%3*.06,a=Math.sin(1.2)*r*2.4,o=t.x+Math.cos(n)*a,l=t.z-Math.sin(n)*a;this.gullBlocks.push({x:o,z:l,r:1.15,h:3.4,on:()=>!0});break}case"lifeguard":i=Pd(),i.rotation.y=Math.PI/4,this.kidBlocks.push({x:t.x,z:t.z,r:.7}),this.gullBlocks.push({x:t.x,z:t.z,r:.9,h:3.5,on:()=>!0});break;case"deco":i=Ld(t.k,t.x*3+t.z),t.k==="bucket"&&this.kidBlocks.push({x:t.x,z:t.z,r:.18});break;case"umbrella":{let n=Ed(t.c||0);i=n.root,this.kidBlocks.push({x:t.x,z:t.z,r:.08});let r={kind:"umbrella",x:t.x,z:t.z,y:e,obj:n,on:!!t.open,v:t.open?1:0,tapR:1.1,tapY:1.6};n.set(r.v),this.toggles.push(r),this.gullBlocks.push({x:t.x,z:t.z,r:1.35,h:2.7,on:()=>r.v>.5,soft:()=>r.v});break}case"bridge":{let n=this.streamDist(t.x,t.z),r=this.level.stream.pts,a=n.i,o=r[a+1][0]-r[a][0],l=r[a+1][1]-r[a][1],c=Math.hypot(o,l);o/=c,l/=c;let h=-l,d=o;h+d>0&&(h=-h,d=-d);let u=t.len||2.6,f=1,g=n.x-h*u/2,_=n.z-d*u/2,m=Rd(u,f);i=m.root,i.position.set(g,0,_),i.rotation.y=Math.atan2(h,d);let p=Math.max(this.heightAt(g,_),this.heightAt(g+h*u,_+d*u),.06)-.02;i.position.y=p;let M={kind:"bridge",x:g,z:_,y:p,dir:[h,d],len:u,width:f,obj:m,on:!!t.down,v:t.down?1:0,tapR:1.4,tapY:.3,tapX:n.x,tapZ:n.z};m.set(M.v),this.toggles.push(M),this.group.add(i);return}}i&&(i.position.set(t.x,e,t.z),this.group.add(i))}addFence(t){let[e,i]=t.a,[n,r]=t.b,a=Math.hypot(n-e,r-i),o=(n-e)/a,l=(r-i)/a,c=Math.atan2(-l,o);this.fence={a:t.a,b:t.b,gate:t.gate,gw:t.gw,len:a};let h=t.gate*a-t.gw/2,d=t.gate*a+t.gw/2;for(let[m,p]of[[0,h],[d,a]]){if(p-m<.2)continue;let M=(m+p)/2,b=Cd(p-m),y=e+o*M,w=i+l*M;b.position.set(y,this.heightAt(y,w),w),b.rotation.y=c,this.group.add(b)}let u=Id(t.gw),f=e+o*t.gate*a,g=i+l*t.gate*a;u.root.position.set(f,this.heightAt(f,g),g),u.root.rotation.y=c,this.group.add(u.root);let _={kind:"gate",x:f,z:g,y:this.heightAt(f,g),obj:u,on:!1,v:0,tapR:1.1,tapY:.4};u.set(0),this.toggles.push(_),this.gate=_}addWalk(t){let e=[];for(let n=0;n<t.pts.length-1;n++){let[r,a]=t.pts[n],[o,l]=t.pts[n+1],c=Math.hypot(o-r,l-a),h=Math.max(1,Math.round(c/.24)),d=Math.atan2(o-r,l-a);for(let u=n?1:0;u<=h;u++){let f=r+(o-r)*u/h,g=a+(l-a)*u/h;e.push({x:f,z:g,a:d,y:Math.max(this.heightAt(f,g),.02)+.04})}}let i=Dd(e,t.w||.8);i.traverse(n=>{n.isMesh&&(n.castShadow=!1)}),this.group.add(i)}addTufts(){let t=Ct(9225829,{side:ye}),e=Ct(6199882,{side:ye}),i=new Bn(.05,.4,3).translate(0,.2,0),n=11,r=()=>(n=n*16807%2147483647)/2147483647,a=[],o=[];for(let l=0;l<60;l++){let c=r()*Math.PI*2,h=Math.cos(c)*6.3,d=Math.sin(c)*6.3;if(h+d>1)continue;let u=0;for(;this.coast(h*(1+u),d*(1+u))>.9&&u<.4;)u+=.02;let f=h*(1+u),g=d*(1+u);if(!(this.heightAt(f,g)<.1))for(let _=0;_<4;_++){let m=i.clone().rotateZ((r()-.5)*.7).rotateY(r()*6).translate(f+(r()-.5)*.25,this.heightAt(f,g)-.02,g+(r()-.5)*.25);(_%2?a:o).push(m)}}for(let[l,c]of[[a,t],[o,e]]){if(!l.length)continue;let h=g_(l),d=new $t(h,c);d.castShadow=!0,this.group.add(d)}}makeSand(){let e=new $e($n*2,$n*2,176,176).rotateX(-Math.PI/2),i=e.attributes.position,n=new Float32Array(i.count*3),r=new Mt(15323030),a=new Mt(13808762),o=new Mt(12162654),l=new Mt(13217914),c=new Mt,h=new Mt,d=new Mt(7228462),u=new Mt(9924680),f=new Mt(9139552),g=new Mt(16180148),_=new Mt(14862220);for(let b=0;b<i.count;b++){let y=i.getX(b),w=i.getZ(b),S=this.heightAt(y,w);i.setY(b,S),S>.16?c.copy(r):S>.05?c.copy(a).lerp(r,(S-.05)/.11):S>0?c.copy(o).lerp(a,S/.05):c.copy(l).lerp(o,Math.max(0,1+S/.25));let A=this.level;if(A.soft){let R=1-ai(.7,1.05,this.patch(A.soft,y,w));R>0&&(h.copy(g).lerp(_,Math.sin(y*7+w*5+Math.sin(w*3)*1.5)>.55?1:0),c.lerp(h,R))}if(A.mud){let R=this.patch(A.mud,y,w);if(R<1.06){h.copy(u).lerp(d,ai(.95,.55,R));let I=Math.sin(y*4.1+1.3)*Math.sin(w*3.7-.4);R<.8&&I>.72&&h.copy(f),c.lerp(h,1-ai(.97,1.06,R))}}let x=Math.sin(y*12.9898+w*78.233)*43758.5453,E=1-(x-Math.floor(x))*.05;n[b*3]=c.r*E,n[b*3+1]=c.g*E,n[b*3+2]=c.b*E}e.setAttribute("color",new he(n,3)),e.computeVertexNormals();let m=e.index.array,p=[];for(let b=0;b<m.length;b+=3){let y=m[b],w=m[b+1],S=m[b+2];(i.getY(y)>rh||i.getY(w)>rh||i.getY(S)>rh)&&p.push(y,w,S)}e.setIndex(p);let M=new $t(e,this.sandMat);return M.receiveShadow=!0,M}makeWater(){this.hData=new Uint8Array(256*256*4),this.hTex=new Qi(this.hData,256,256,We),this.hTex.magFilter=this.hTex.minFilter=Pe,this.hTex.needsUpdate=!0,this.waterUniforms={uTime:{value:0},uH:{value:this.hTex},uExt:{value:$n},uTint:{value:new Mt(1,1,1)},uDeep:{value:new Mt(4169680)},uShallow:{value:new Mt(8378086)},uFoam:{value:new Mt(16645366)}};let e=new Ke({uniforms:this.waterUniforms,transparent:!0,depthWrite:!1,vertexShader:"varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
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
        }`}),i=new $t(new $e(400,400).rotateX(-Math.PI/2),e);return i.position.y=m_,i.renderOrder=2,i}updateHeightTexture(){let e=this.hData;for(let i=0;i<256;i++)for(let n=0;n<256;n++){let r=-$n+(n+.5)/256*2*$n,a=-$n+(i+.5)/256*2*$n,o=this.heightAt(r,a),l=Math.max(0,Math.min(255,Math.round((o+1.1)/1.6*255))),c=(i*256+n)*4;e[c]=e[c+1]=e[c+2]=l,e[c+3]=255}this.hTex.needsUpdate=!0}update(t,e,i){this.waterUniforms.uTime.value=e,this.waterUniforms.uTint.value.copy(i);let n=!1;for(let r of this.toggles){let a=r.on?1:0;if(Math.abs(r.v-a)>.001){let o=r.kind==="umbrella"?r.on?3.2:2.2:r.kind==="bridge"?1.6:2.2;r.v+=Math.sign(a-r.v)*Math.min(Math.abs(a-r.v),t*o);let l=r.v;r.kind==="umbrella"&&r.on&&(l=Math.min(1.08,l*1.08-(l>.9?(l-.9)*.8:0))),r.obj.set(l),n=!0,Math.abs(r.v-a)<=.001&&(r.v=a,r.obj.set(a),r.settled=!0)}}return n}};function g_(s){let t=0;for(let a of s)t+=(a.index?a.toNonIndexed():a).attributes.position.count;let e=new Float32Array(t*3),i=new Float32Array(t*3),n=0;for(let a of s)a.index&&(a=a.toNonIndexed()),a.computeVertexNormals(),e.set(a.attributes.position.array,n*3),i.set(a.attributes.normal.array,n*3),n+=a.attributes.position.count;let r=new oe;return r.setAttribute("position",new he(e,3)),r.setAttribute("normal",new he(i,3)),r}var st=Math.round(75),jo=class{constructor(t){this.world=t,this.n=st,this.open=new Uint8Array(st*st),this.best=new Uint8Array(st*st),this.cost=new Float32Array(st*st).fill(1),this.minC=1,this.g=new Float32Array(st*st),this.from=new Int32Array(st*st),this.seen=new Uint32Array(st*st),this.done=new Uint32Array(st*st),this.gen=0,this.heap=new oh}fresh(){return++this.gen>=4294967280&&(this.seen.fill(0),this.done.fill(0),this.gen=1),this.heap.clear(),this.gen}cx(t){return Math.floor((t- -7.5)/.2)}wx(t){return-7.5+(t+.5)*.2}rebuild(){let t=this.world;for(let n=0;n<st;n++)for(let r=0;r<st;r++)this.cost[n*st+r]=1/t.speedAt(this.wx(r),this.wx(n));let e=1;for(let n=0;n<this.cost.length;n++)this.cost[n]<e&&(e=this.cost[n]);this.minC=e,this.fill(this.open);let i=[];for(let n of this.world.toggles)(n.kind==="bridge"||n.kind==="gate")&&(i.push([n,n.v]),n.v=1);this.fill(this.best);for(let[n,r]of i)n.v=r}fill(t){let e=this.world;for(let i=0;i<st;i++)for(let n=0;n<st;n++)t[i*st+n]=e.walkable(this.wx(n),this.wx(i))?1:0}free(t,e,i=this.open){let n=this.cx(t),r=this.cx(e);return n<0||r<0||n>=st||r>=st?!1:i[r*st+n]===1}nearestFree(t,e,i=this.open,n=18){let r=this.cx(t),a=this.cx(e),o=null,l=1e9;for(let c=0;c<=n;c++){for(let h=-c;h<=c;h++)for(let d=-c;d<=c;d++){if(Math.max(Math.abs(d),Math.abs(h))!==c)continue;let u=r+d,f=a+h;if(u<0||f<0||u>=st||f>=st||i[f*st+u]!==1)continue;let g=d*d+h*h;g<l&&(l=g,o=[this.wx(u),this.wx(f)])}if(o)return o}return null}clear(t,e,i,n,r=this.open){let a=this.cx(t),o=this.cx(e),l=this.cx(i),c=this.cx(n),h=(y,w)=>y>=0&&w>=0&&y<st&&w<st&&r[w*st+y]===1;if(!h(a,o))return!1;let d=i-t,u=n-e,f=d>0?1:-1,g=u>0?1:-1,_=d?Math.abs(.2/d):1/0,m=u?Math.abs(.2/u):1/0,p=d?(d>0?-7.5+(a+1)*.2-t:t-(-7.5+a*.2))/Math.abs(d):1/0,M=u?(u>0?-7.5+(o+1)*.2-e:e-(-7.5+o*.2))/Math.abs(u):1/0,b=Math.abs(l-a)+Math.abs(c-o)+2;for(;(a!==l||o!==c)&&b-- >0;){if(Math.abs(p-M)<1e-9){if(!h(a+f,o)||!h(a,o+g))return!1;a+=f,o+=g,p+=_,M+=m}else p<M?(a+=f,p+=_):(o+=g,M+=m);if(!h(a,o))return!1}return!0}path(t,e,i,n,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[i,n];if(!this.free(i,n,r)&&(o=this.nearestFree(i,n,r),!o))return null;if(this.clear(a[0],a[1],o[0],o[1],r))return[o];let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*st+l,f=d*st+h,g=this.g,_=this.from,m=this.seen,p=this.done,M=this.fresh(),b=this.heap,y=I=>{let P=I%st,U=I/st|0,D=Math.abs(P-h),L=Math.abs(U-d);return Math.max(D,L)+.4142*Math.min(D,L)};g[u]=0,_[u]=-1,m[u]=M,b.push(u,y(u));let w=!1;for(;b.size;){let I=b.pop();if(p[I]===M)continue;if(I===f){w=!0;break}p[I]=M;let P=I%st,U=I/st|0;for(let D=-1;D<=1;D++)for(let L=-1;L<=1;L++){if(!L&&!D)continue;let H=P+L,Y=U+D;if(H<0||Y<0||H>=st||Y>=st)continue;let Q=Y*st+H;if(r[Q]!==1||p[Q]===M||L&&D&&(r[U*st+H]!==1||r[Y*st+P]!==1))continue;let B=g[I]+(L&&D?1.4142:1);(m[Q]!==M||B<g[Q])&&(m[Q]=M,g[Q]=B,_[Q]=I,b.push(Q,B+y(Q)))}}if(!w)return null;let S=[];for(let I=f;I!==-1&&I!==u;I=_[I])S.push([this.wx(I%st),this.wx(I/st|0)]);S.reverse(),S[S.length-1]=o;let A=[],x=a[0],E=a[1],R=0;for(;R<S.length;){let I=R;for(let P=S.length-1;P>R;P--)if(this.clear(x,E,S[P][0],S[P][1],r)){I=P;break}A.push(S[I]),x=S[I][0],E=S[I][1],R=I+1}return A}costAt(t,e){let i=Math.min(st-1,Math.max(0,this.cx(t))),n=Math.min(st-1,Math.max(0,this.cx(e)));return this.cost[n*st+i]}segTime(t,e,i,n){let r=Math.hypot(i-t,n-e);if(r<1e-6)return 0;let a=Math.max(1,Math.ceil(r/(.2*.5))),o=0;for(let l=0;l<a;l++){let c=(l+.5)/a;o+=this.costAt(t+(i-t)*c,e+(n-e)*c)}return o*r/a}pathTime(t,e,i){if(!i)return 1/0;let n=0,r=t,a=e;for(let o of i)n+=this.segTime(r,a,o[0],o[1]),r=o[0],a=o[1];return n}fastPath(t,e,i,n,r=this.open){let a=[t,e];if(!this.free(t,e,r)&&(a=this.nearestFree(t,e,r,6),!a))return null;let o=[i,n];if(!this.free(i,n,r)&&(o=this.nearestFree(i,n,r),!o))return null;let l=this.cx(a[0]),c=this.cx(a[1]),h=this.cx(o[0]),d=this.cx(o[1]),u=c*st+l,f=d*st+h,g=this.cost,_=this.minC,m=this.g,p=this.from,M=this.seen,b=this.done,y=this.fresh(),w=this.heap,S=U=>{let D=U%st,L=U/st|0,H=Math.abs(D-h),Y=Math.abs(L-d);return(Math.max(H,Y)+.4142*Math.min(H,Y))*_};m[u]=0,p[u]=-1,M[u]=y,w.push(u,S(u));let A=!1;for(;w.size;){let U=w.pop();if(b[U]===y)continue;if(U===f){A=!0;break}b[U]=y;let D=U%st,L=U/st|0;for(let H=-1;H<=1;H++)for(let Y=-1;Y<=1;Y++){if(!Y&&!H)continue;let Q=D+Y,B=L+H;if(Q<0||B<0||Q>=st||B>=st)continue;let W=B*st+Q;if(r[W]!==1||b[W]===y||Y&&H&&(r[L*st+Q]!==1||r[B*st+D]!==1))continue;let K=m[U]+(Y&&H?1.4142:1)*(g[U]+g[W])*.5;(M[W]!==y||K<m[W])&&(M[W]=y,m[W]=K,p[W]=U,w.push(W,K+S(W)))}}if(!A)return null;let x=[a],E=[];for(let U=f;U!==-1&&U!==u;U=p[U])E.push([this.wx(U%st),this.wx(U/st|0)]);E.reverse(),E.length?E[E.length-1]=o:E.push(o),x.push(...E);let R=[0];for(let U=1;U<x.length;U++)R.push(R[U-1]+this.segTime(x[U-1][0],x[U-1][1],x[U][0],x[U][1]));let I=[],P=0;for(;P<x.length-1;){let U=x.length-1;for(;U>P+1&&!(this.clear(x[P][0],x[P][1],x[U][0],x[U][1],r)&&this.segTime(x[P][0],x[P][1],x[U][0],x[U][1])<=R[U]-R[P]+.02);U--);I.push(x[U]),P=U}return I}flood(t,e,i=this.open,n=!1){let r=[t,e];if(!this.free(t,e,i)&&(r=this.nearestFree(t,e,i,6),!r))return null;let a=this.cx(r[1])*st+this.cx(r[0]),o=this.cost,l=new Float32Array(st*st).fill(1e9),c=new Int32Array(st*st).fill(-1),h=new Uint8Array(st*st),d=this.heap;for(d.clear(),l[a]=0,d.push(a,0);d.size;){let u=d.pop();if(h[u])continue;h[u]=1;let f=u%st,g=u/st|0;for(let _=-1;_<=1;_++)for(let m=-1;m<=1;m++){if(!m&&!_)continue;let p=f+m,M=g+_;if(p<0||M<0||p>=st||M>=st)continue;let b=M*st+p;if(i[b]!==1||h[b]||m&&_&&(i[g*st+p]!==1||i[M*st+f]!==1))continue;let y=m&&_?1.4142:1;n&&(y*=(o[u]+o[b])*.5);let w=l[u]+y;w<l[b]&&(l[b]=w,c[b]=u,d.push(b,w))}}return{start:r,S:a,g:l,from:c,arr:i,weighted:n}}routeFrom(t,e,i){if(!t)return null;let n=t.arr,r=[e,i];if(!this.free(e,i,n)&&(r=this.nearestFree(e,i,n),!r))return null;let a=this.cx(r[1])*st+this.cx(r[0]);if(t.g[a]>=1e9)return null;if(!t.weighted&&this.clear(t.start[0],t.start[1],r[0],r[1],n))return[r];let o=[];for(let l=a;l!==-1&&l!==t.S;l=t.from[l])o.push([this.wx(l%st),this.wx(l/st|0)]);return o.reverse(),o.length?o[o.length-1]=r:o.push(r),t.weighted?this.pullFast([t.start,...o],n):this.pull(t.start,o,n)}routeTo(t,e,i){if(!t)return null;let n=t.arr,r=[e,i];if(!this.free(e,i,n)&&(r=this.nearestFree(e,i,n,6),!r))return null;let a=this.cx(r[1])*st+this.cx(r[0]);if(t.g[a]>=1e9)return null;let o=t.start;if(!t.weighted&&this.clear(r[0],r[1],o[0],o[1],n))return[o];let l=[];for(let c=t.from[a];c!==-1&&c!==t.S;c=t.from[c])l.push([this.wx(c%st),this.wx(c/st|0)]);return l.push(o),t.weighted?this.pullFast([r,...l],n):this.pull(r,l,n)}pull(t,e,i){let n=[],r=t[0],a=t[1],o=0;for(;o<e.length;){let l=o;for(let c=e.length-1;c>o;c--)if(this.clear(r,a,e[c][0],e[c][1],i)){l=c;break}n.push(e[l]),r=e[l][0],a=e[l][1],o=l+1}return n}pullFast(t,e){let i=[0];for(let a=1;a<t.length;a++)i.push(i[a-1]+this.segTime(t[a-1][0],t[a-1][1],t[a][0],t[a][1]));let n=[],r=0;for(;r<t.length-1;){let a=t.length-1;for(;a>r+1&&!(this.clear(t[r][0],t[r][1],t[a][0],t[a][1],e)&&this.segTime(t[r][0],t[r][1],t[a][0],t[a][1])<=i[a]-i[r]+.02);a--);n.push(t[a]),r=a}return n}length(t,e,i){if(!i)return 1/0;let n=0,r=t,a=e;for(let o of i)n+=Math.hypot(o[0]-r,o[1]-a),r=o[0],a=o[1];return n}},oh=class{constructor(){this.k=[],this.p=[]}clear(){this.k.length=0,this.p.length=0}get size(){return this.k.length}push(t,e){let i=this.k,n=this.p,r=i.length;for(i.push(t),n.push(e);r>0;){let a=r-1>>1;if(n[a]<=e)break;i[r]=i[a],n[r]=n[a],r=a}i[r]=t,n[r]=e}pop(){let t=this.k,e=this.p,i=t[0],n=t.pop(),r=e.pop();if(t.length){let a=0;for(;;){let o=2*a+1,l=o+1,c=a,h=r;if(o<t.length&&e[o]<h&&(c=o,h=e[o]),l<t.length&&e[l]<h&&(c=l,h=e[l]),c===a)break;t[a]=t[c],e[a]=e[c],a=c}t[a]=n,e[a]=r}return i}};var nn=2.4,x_=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},Qo=class{constructor(t,e,i,n){this.world=e,this.grid=i,this.audio=n,this.m=bd(),this.root=this.m.root,this.root.traverse(r=>{r.isMesh&&(r.castShadow=!1)}),t.add(this.root),this.pos=new N,this.heading=Math.PI*1.25,this.speed=0,this.path=[],this.goal=null,this.phase=0,this.lastStep=0,this.mood=null,this.moodT=0,this.holding=null,this.slipT=0,this.avoid=[],this.ground="sand"}get busy(){return this.slipT>0||this.mood==="wipe"}slip(){if(this.slipT>0)return;this.slipT=.85;let t=Math.max(this.speed,1.2)*1.25;this.slideX=Math.sin(this.heading)*t,this.slideZ=Math.cos(this.heading)*t,this.mood=null}place(t,e){let i=this.grid.nearestFree(t,e)||[t,e];this.pos.set(i[0],this.world.groundAt(i[0],i[1]),i[1]),this.path=[],this.goal=null,this.speed=0,this.heading=Math.atan2(-1,-1),this.mood=null,this.sync()}walkTo(t,e){let i=this.grid.path(this.pos.x,this.pos.z,t,e);return!i||!i.length?!1:(this.path=i,this.goal=i[i.length-1],!0)}stop(){this.path=[],this.goal=null}get moving(){return this.path.length>0}remaining(){return this.path.length?this.grid.length(this.pos.x,this.pos.z,this.path):0}replan(){if(this.goal){let t=this.goal;this.walkTo(t[0],t[1])||this.stop()}}setMood(t,e=1.6){this.mood=t,this.moodT=e}update(t,e){if(this.slipT>0)return this.slipping(t,e);let i=0,n=0,r=0;if(this.path.length&&!this.mood){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);for(let m of this.avoid){let p=m.x-this.pos.x,M=m.z-this.pos.z,b=Math.hypot(p,M);if(b>.85||b<.001||(p*f+M*g)/Math.max(_,.001)<-.15)continue;let w=Math.sign(p*g-M*f)||1,S=(.85-b)/.85*1.6;n+=g/Math.max(_,.001)*w*S-p/b*S*.6,r+=-f/Math.max(_,.001)*w*S-M/b*S*.6}if(_<(n||r?.22:.06))this.path.shift(),this.path.length||(this.goal=null);else{i=nn*this.world.speedAt(this.pos.x,this.pos.z)*Math.min(1,.35+_*1.2+(this.path.length>1?1:0));let p=Math.atan2(f,g)-this.heading;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;this.heading+=p*Math.min(1,t*12),i*=1-Math.min(.7,Math.abs(p)/Math.PI)}}if(this.speed+=(i-this.speed)*Math.min(1,t*10),this.speed>.01&&this.path.length){let u=this.path[0],f=u[0]-this.pos.x,g=u[1]-this.pos.z,_=Math.hypot(f,g);if(n||r){f=f/_+n,g=g/_+r;let y=Math.hypot(f,g)||1;f/=y,g/=y,_=Math.max(_,.3)}else f/=_,g/=_;let m=Math.min(_,this.speed*t),p=this.pos.x+f*m,M=this.pos.z+g*m;(n||r)&&(this.heading+=x_(Math.atan2(f,g)-this.heading)*Math.min(1,t*8));let b=this.grid;b.free(p,M)||!b.free(this.pos.x,this.pos.z)?(this.pos.x=p,this.pos.z=M,this.blocked=0):b.free(p,this.pos.z)?this.pos.x=p:b.free(this.pos.x,M)?this.pos.z=M:++this.blocked>3?(this.blocked=0,this.stop()):this.replan()}else this.path.length||(this.speed*=.8);let a=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(a-this.pos.y)*Math.min(1,t*14);let o=Math.min(1,this.speed/nn),l=this.ground==="mud"||this.ground==="water";this.phase+=t*(4+7*o)*(o>.05?1:0);let c=Math.sin(this.phase*1.5)*.65*(l&&o>.05?Math.min(1,o*2.2):o),h=this.m;h.legs[0].rotation.x=c,h.legs[1].rotation.x=-c,h.arms[0].rotation.x=-c*.8,h.arms[1].rotation.x=c*.8,h.arms[0].rotation.z=-.35,h.arms[1].rotation.z=.35,h.body.position.y=Math.abs(Math.cos(this.phase*1.5))*.05*o,h.body.rotation.z=Math.sin(this.phase*1.5)*.05*o,h.head.rotation.y=0,h.head.rotation.x=0;let d=Math.floor(this.phase*1.5/Math.PI);if(o>.25&&d!==this.lastStep&&(this.lastStep=d,this.ground=this.world.groundKind(this.pos.x,this.pos.z),this.audio.step(this.ground)),o<.05&&!this.mood&&(h.body.position.y=Math.sin(e*2.2)*.008,h.head.rotation.y=Math.sin(e*.7)*.25),this.mood){this.moodT-=t;let u=e*9;if(this.mood==="cheer")h.body.position.y=Math.abs(Math.sin(u*.7))*.16,h.arms[0].rotation.z=-2.7,h.arms[1].rotation.z=2.7,h.arms[0].rotation.x=h.arms[1].rotation.x=0,h.legs[0].rotation.x=h.legs[1].rotation.x=0,this.holding&&this.holding.position.set(this.pos.x,this.pos.y+1.25+h.body.position.y,this.pos.z);else if(this.mood==="wave")h.arms[1].rotation.z=2.4+Math.sin(u)*.45,h.head.rotation.x=-.25;else if(this.mood==="shrug"){let f=Math.sin(Math.min(1,(1.6-this.moodT)*2)*Math.PI);h.arms[0].rotation.z=-.35-f*.9,h.arms[1].rotation.z=.35+f*.9,h.body.position.y=-f*.03,h.head.rotation.z=f*.15}else this.mood==="wipe"?(h.arms[0].rotation.x=h.arms[1].rotation.x=-2.2+Math.sin(u*1.3)*.25,h.arms[0].rotation.z=-.5,h.arms[1].rotation.z=.5,h.head.rotation.y=Math.sin(u*.9)*.35,h.legs[0].rotation.x=h.legs[1].rotation.x=0):this.mood==="dance"&&(h.body.rotation.z=Math.sin(u*.6)*.22,h.body.position.y=Math.abs(Math.sin(u*.6))*.12,h.arms[0].rotation.z=-1.6-Math.sin(u*.6)*.8,h.arms[1].rotation.z=1.6-Math.sin(u*.6)*.8,this.heading+=t*3);this.moodT<=0&&(this.mood=null,h.head.rotation.z=0,h.body.rotation.z=0)}return this.sync(),!0}slipping(t,e){this.slipT-=t;let i=Math.max(0,this.slipT/.85),n=this.pos.x+this.slideX*i*t,r=this.pos.z+this.slideZ*i*t;this.grid.free(n,r)&&(this.pos.x=n,this.pos.z=r),this.heading+=t*13*i+t*2,this.speed=0;let o=this.world.groundAt(this.pos.x,this.pos.z);this.pos.y+=(o-this.pos.y)*Math.min(1,t*14);let l=this.m;return l.arms[0].rotation.z=-1.5,l.arms[1].rotation.z=1.5,l.arms[0].rotation.x=l.arms[1].rotation.x=0,l.legs[0].rotation.x=.4,l.legs[1].rotation.x=-.4,l.body.rotation.z=Math.sin(e*20)*.18*i,l.body.position.y=0,this.slipT<=0&&(this.slipT=0,l.body.rotation.z=0,this.replan()),this.sync(),!0}sync(){this.root.position.copy(this.pos),this.root.rotation.y=this.heading}};var tl=(s=0)=>(t,e)=>t+e<s,fi=[{name:"First Beach",kid:{x:4.2,z:4.2},gulls:[{x:-9.5,z:-5},{x:-8.2,z:-8.2},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-1.4,z:-2.2,open:!1,c:0},{t:"rock",x:.2,z:1.6,r:.55},{t:"rock",x:-2.6,z:-.6,r:.45},{t:"rock",x:2.2,z:-3.1,r:.5},{t:"deco",k:"bucket",x:3.2,z:1.2},{t:"deco",k:"star",x:-1.2,z:3.6},{t:"deco",k:"shell",x:-4.2,z:1.8},{t:"deco",k:"shell",x:1.4,z:-1},{t:"deco",k:"weed",x:-3.6,z:-4}],spawn:{near:3.5,far:8}},{name:"Castles",kid:{x:4.4,z:4},gulls:[{x:-9.6,z:-5.6},{x:-8.5,z:-9},{x:-5.4,z:-9.8}],things:[{t:"castle",x:-5,z:3.6},{t:"castle",x:-4,z:2.7},{t:"castle",x:-3,z:1.8},{t:"castle",x:-.6,z:-.4},{t:"castle",x:.4,z:-1.3},{t:"castle",x:1.4,z:-2.2},{t:"castle",x:3.8,z:-4.4},{t:"castle",x:4.8,z:-5.3},{t:"palm",x:-2.2,z:-2.8},{t:"palm",x:2.6,z:2.4,seed:2},{t:"rock",x:-4.6,z:-1.4,r:.5},{t:"rock",x:.8,z:-5,r:.45},{t:"deco",k:"star",x:1.8,z:4.4},{t:"deco",k:"shell",x:-3.4,z:-4.6},{t:"deco",k:"bucket",x:-1,z:2}],mud:[{x:-1.75,z:.75,rx:1.5,rz:1,a:.83},{x:2,z:.5,rx:1.4,rz:.95,a:.4},{x:-3.6,z:-2.6,rx:1.2,rz:.85,a:-.5}],mudAlt:[{from:0,to:{x:2.6,z:-3.3}}],spawn:{near:4,far:9,prefer:tl(-.5),preferChance:.75}},{name:"The Stream",kid:{x:4,z:4.4},gulls:[{x:-9.5,z:-6.5},{x:-7.6,z:-9.2},{x:-4.6,z:-9.8}],stream:{pts:[[-9,8.5],[-4.5,4.6],[-1.6,1.4],[1.4,-1],[4.4,-4.6],[9,-8.5]],w:.95},things:[{t:"bridge",x:.1,z:.25,len:2.7},{t:"rock",x:2.6,z:1.6,r:.5},{t:"rock",x:-3.6,z:-2.4,r:.55},{t:"rock",x:-.8,z:-4.6,r:.45},{t:"palm",x:4.6,z:.6,seed:1},{t:"deco",k:"weed",x:-2,z:3},{t:"deco",k:"star",x:-4.6,z:-.6},{t:"deco",k:"shell",x:2,z:-4.4}],shallows:[{x:2.95,z:-2.8,rx:1.45,rz:.62,a:.69}],shallowsAlt:[{from:0,to:{x:-3.05,z:3}}],mud:[{x:-2.6,z:-1.2,rx:1.4,rz:.95,a:.7},{x:1.6,z:2.4,rx:1,rz:.75,a:-.8}],spawn:{near:4,far:9.5,prefer:tl(-1.6),preferChance:.8}},{name:"Umbrellas",kid:{x:4.4,z:4.4},gulls:[{x:-9.5,z:-5},{x:-7.6,z:-7.6},{x:-5,z:-9.5}],things:[{t:"umbrella",x:-2,z:.4,open:!1,c:0},{t:"umbrella",x:.6,z:-2.4,open:!1,c:1},{t:"umbrella",x:-3.4,z:-3.6,open:!1,c:2},{t:"rock",x:1.6,z:1.8,r:.5},{t:"castle",x:-.6,z:3.2},{t:"castle",x:3,z:-.8},{t:"deco",k:"bucket",x:-.7,z:-2.9},{t:"deco",k:"star",x:2.6,z:-3.6},{t:"deco",k:"shell",x:-4.4,z:1.2}],walks:[{pts:[[3.7,2.3],[.6,-.2],[-3.2,-1.6]],w:.8}],soft:[{x:-2.8,z:2.2,rx:1.6,rz:1,a:-.6},{x:1.8,z:-3.9,rx:1.5,rz:.95,a:-.7}],spawn:{near:4,far:9}},{name:"Garden Gate",kid:{x:4.6,z:4.6},gulls:[{x:-9.5,z:-4.5},{x:-7.4,z:-7.4},{x:-4.5,z:-9.5}],stream:{pts:[[-9,12.2],[-3.4,6.4],[.6,2.6],[3.8,-.4],[6.4,-3],[12,-8.5]],w:.85},fence:{a:[-7.2,3.4],b:[3.4,-7.2],gate:.5,gw:1.5},things:[{t:"bridge",x:1.95,z:1.3,len:2.5},{t:"lifeguard",x:-4.2,z:-4.4},{t:"palm",x:-.4,z:4.6,seed:2},{t:"rock",x:.4,z:-.6,r:.45},{t:"rock",x:-1.6,z:-3.8,r:.5},{t:"deco",k:"shell",x:4.8,z:1.4},{t:"deco",k:"star",x:-2.6,z:-1.6},{t:"deco",k:"weed",x:1.6,z:-4.4}],walks:[{pts:[[.7,.2],[-1.4,-1.4]],w:.8}],mud:[{x:-1.9,z:1,rx:1.3,rz:.95,a:.8},{x:1,z:-1.9,rx:1.3,rz:.95,a:.8}],soft:[{x:-1.2,z:-5.6,rx:1.7,rz:1,a:.3},{x:-5.6,z:-1.4,rx:1,rz:1.6,a:.2}],spawn:{near:4,far:10,prefer:tl(-4.4),preferChance:.7}},{name:"Windy Day",kid:{x:4.2,z:4.4},gulls:[{x:-9.5,z:-7.5},{x:-7.5,z:-9.5},{x:-10,z:-2.5}],wind:{x:.9,z:-.9,strength:1.5,gust:.8},stream:{pts:[[-9,8.2],[-4.2,4],[-1.2,1.4],[1.6,-1.6],[4.6,-4.2],[9,-8.6]],w:.9},pools:[{x:-3.8,z:-1.8,rx:.9,rz:.7}],things:[{t:"bridge",x:.35,z:-.05,len:2.7},{t:"umbrella",x:-1.8,z:-2.6,open:!1,c:3},{t:"umbrella",x:-4.2,z:.6,open:!1,c:0},{t:"umbrella",x:.8,z:-4.6,open:!1,c:1},{t:"palm",x:3.6,z:.6},{t:"rock",x:1.6,z:3.2,r:.5},{t:"castle",x:-2.6,z:-5},{t:"deco",k:"star",x:3,z:-2},{t:"deco",k:"shell",x:-5,z:-3.8},{t:"deco",k:"bucket",x:2.6,z:2}],shallows:[{x:-2.7,z:2.7,rx:1.4,rz:.6,a:.86}],mud:[{x:-.3,z:-2.7,rx:1.3,rz:.9,a:.5},{x:2.6,z:-4.4,rx:1.2,rz:.8,a:-.6},{x:-5,z:.9,rx:1,rz:.75,a:.9}],soft:[{x:-4.8,z:-3.4,rx:1.3,rz:.9,a:.5}],spawn:{near:4,far:10,prefer:tl(-1.8),preferChance:.75}}],__=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:3,speed:1.03,poop:4,aim:0,block:0,shoo:!1,dive:.25},{gulls:4,speed:1.06,poop:4,aim:0,block:0,shoo:!0,dive:.3},{gulls:4,speed:1.09,poop:5,aim:.45,block:0,shoo:!0,dive:.35},{gulls:5,speed:1.12,poop:5,aim:.5,block:.5,shoo:!0,dive:.4},{gulls:5,speed:1.15,poop:6,aim:.6,block:.6,shoo:!0,dive:.45}],y_=[{gulls:3,speed:1,poop:0,aim:0,block:0,shoo:!1,dive:0},{gulls:4,speed:1.07,poop:5,aim:0,block:0,shoo:!1,dive:.35},{gulls:4,speed:1.14,poop:6,aim:.3,block:0,shoo:!0,dive:.45},{gulls:5,speed:1.21,poop:7,aim:.55,block:.35,shoo:!0,dive:.5},{gulls:5,speed:1.28,poop:7,aim:.65,block:.6,shoo:!0,dive:.55},{gulls:6,speed:1.35,poop:8,aim:.75,block:.7,shoo:!0,dive:.6}];function lh(s,t,e=!1){return e?t?{gulls:6,speed:Math.min(1.6,1.35+.08*t),poop:Math.min(11,8+t),aim:Math.min(.9,.75+.08*t),block:Math.min(.85,.7+.08*t),shoo:!0,dive:Math.min(.75,.6+.06*t),n:s+6*t}:{...y_[s],n:s}:t?{gulls:Math.min(6,5+t),speed:Math.min(1.3,1.15+.05*t),poop:Math.min(9,6+t),aim:Math.min(.8,.6+.1*t),block:Math.min(.8,.6+.1*t),shoo:!0,dive:Math.min(.6,.45+.05*t),n:s+6*t}:{...__[s],n:s}}var ch=[{x:-7,z:-3},{x:-3,z:-7},{x:-6.6,z:-6.6}];var pi=(s,t)=>s+Math.random()*(t-s),Nd=(s,t)=>t&&Math.random()<.5?s.map((e,i)=>({...e,...(t.find(n=>n.from===i)||{}).to})):s,v_=[1,2,2,3,3,4],M_=[0,1,1,1,1,1];function Fd(s,t,e,i){let n=i[0]-e[0],r=i[1]-e[1],a=n*n+r*r||1,o=Math.max(0,Math.min(1,((s-e[0])*n+(t-e[1])*r)/a));return Math.hypot(s-e[0]-n*o,t-e[1]-r*o)}function Ud(s,t,e){let i=1e9;for(let n=0;n<e.length-1;n++)i=Math.min(i,Fd(s,t,e[n],e[n+1]));return i}function kd(s,{beach:t,lap:e=0,little:i=!1,teaching:n=!1,coast:r}){if(n)return{...s,mirrored:!1};let a=Math.random()<.5,o=a?b=>({...b,x:b.z,z:b.x}):b=>({...b}),l=a?b=>[b[1],b[0]]:b=>[b[0],b[1]],c=b=>({...o(b),a:a?Math.PI/2-(b.a||0):b.a||0}),h={...s,mirrored:a,kid:o(s.kid),gulls:s.gulls.map(o),things:s.things.map(o),stream:s.stream&&{...s.stream,pts:s.stream.pts.map(l)},pools:s.pools&&s.pools.map(o),fence:s.fence&&{...s.fence,a:l(s.fence.a),b:l(s.fence.b)},walks:s.walks&&s.walks.map(b=>({...b,pts:b.pts.map(l)})),shallows:s.shallows&&Nd(s.shallows,s.shallowsAlt).map(c),mud:s.mud&&Nd(s.mud,s.mudAlt).map(c),soft:s.soft&&s.soft.map(c),wind:s.wind&&(a?{...s.wind,x:s.wind.z,z:s.wind.x}:{...s.wind})},d=h.kid,u=(b,y,w)=>h.stream&&Ud(b,y,h.stream.pts)<h.stream.w+w||(h.pools||[]).some(S=>Math.hypot((b-S.x)/(S.rx+w),(y-S.z)/(S.rz+w))<1),f=(b,y,w)=>(h.walks||[]).some(S=>Ud(b,y,S.pts)<S.w/2+w),g=(b,y,w)=>h.fence&&Fd(b,y,h.fence.a,h.fence.b)<w,_=(b,y,w,S)=>h.things.some(A=>A!==S&&A.t!=="deco"&&Math.hypot(b-A.x,y-A.z)<w);for(let b of h.things){let y={rock:.4,deco:.5,palm:.35,umbrella:.35}[b.t];if(y)for(let w=0;w<6;w++){let S=b.x+pi(-y,y),A=b.z+pi(-y,y);if(!(r(S,A)<1.2||Math.hypot(S-d.x,A-d.z)<1.4||u(S,A,.5)||g(S,A,.6)||f(S,A,.4)||_(S,A,b.t==="deco"?.3:1,b))){b.x=S,b.z=A;break}}}let m=i?[.85,1.1]:[.9,1.25];for(let b of[...h.mud||[],...h.soft||[]]){let y=b.x+pi(-.45,.45),w=b.z+pi(-.45,.45);Math.hypot(y-d.x,w-d.z)>1.6&&(b.x=y,b.z=w),b.rx*=pi(m[0],m[1]),b.rz*=pi(m[0],m[1]),b.a+=pi(-.35,.35)}let p=(i?M_:v_)[t]+(i?0:Math.min(2,e));t===0&&!e&&(p=i?0:1);let M=[...h.mud||[],...h.soft||[]];for(let b=0,y=0;b<p&&y<200;y++){let w=pi(-5,5),S=pi(-3.2,2.6),A=(w+S)/Math.SQRT2*.95,x=(S-w)/Math.SQRT2*.95;if(r(A,x)<1.4||Math.hypot(A-d.x,x-d.z)<2.2||u(A,x,.9)||f(A,x,.8)||g(A,x,.9)||_(A,x,1)||M.some(I=>Math.hypot(A-I.x,x-I.z)<Math.max(I.rx,I.rz)+.9))continue;let E=Math.random()<(i?.6:.35),R={x:A,z:x,rx:pi(.8,1.35),rz:pi(.6,.95),a:pi(0,Math.PI)};E?(h.soft=h.soft||[]).push(R):(h.mud=h.mud||[]).push(R),M.push(R),b++}return h}var Od=9,b_=16,S_=9,w_=14,T_=`
#eyes{position:fixed;inset:0;z-index:5;pointer-events:none;opacity:0}
#eyes.on{opacity:1;transition:opacity .08s}
#eyes.wipe{opacity:0;transition:opacity .7s ease-in;}
#eyes svg{position:absolute;filter:drop-shadow(0 3px 0 rgba(42,33,24,.35))}
#eyes.on svg{animation:eyes-in .18s ease-out}
#eyes.wipe svg{transform:translateY(14vmin) scaleY(1.25);transition:transform .7s ease-in}
@keyframes eyes-in{0%{transform:scale(.3)}70%{transform:scale(1.12)}100%{transform:scale(1)}}
`;function E_(){let s=document.createElement("canvas");s.width=s.height=128;let t=s.getContext("2d");if(!t||!t.beginPath)return null;t.translate(64,64);let e=(i,n,r,a)=>{t.beginPath();for(let o=0;o<=n;o++){let l=o/n*Math.PI*2,c=i*(1+r*Math.sin(l*5+a)*Math.cos(l*3-a));o?t.lineTo(Math.cos(l)*c,Math.sin(l)*c):t.moveTo(Math.cos(l)*c,Math.sin(l)*c)}t.closePath()};t.lineWidth=5,t.strokeStyle="#2a2118",t.fillStyle="#fbfaf4",e(40,60,.18,1.3),t.fill(),t.stroke();for(let[i,n,r]of[[44,-10,9],[-38,26,7],[12,46,8],[-30,-38,6]])t.beginPath(),t.arc(i,n,r,0,Math.PI*2),t.fill(),t.stroke();return t.fillStyle="#d8dccf",e(20,40,.25,4.1),t.fill(),t.fillStyle="#8a8f7a",t.beginPath(),t.arc(4,-2,6,0,Math.PI*2),t.fill(),new xn(s)}var A_=s=>{let t=[];for(let e=0;e<24;e++){let i=e/24*Math.PI*2,n=40*(1+.2*Math.sin(i*5+s)*Math.cos(i*3-s));t.push(`${(50+Math.cos(i)*n).toFixed(1)},${(50+Math.sin(i)*n).toFixed(1)}`)}return`<svg viewBox="0 0 100 100"><polygon points="${t.join(" ")}" fill="#fbfaf4" fill-opacity=".94" stroke="#2a2118" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="${(44+s*3)%60+20}" cy="56" r="9" fill="#d8dccf"/><circle cx="58" cy="40" r="4" fill="#8a8f7a"/></svg>`},kr=class s{constructor(t,e,i,n){this.scene=t,this.world=e,this.audio=i,this.fx=n,this.drops=[],this.splats=[],this.tex=E_(),this.splatGeo=new $e(.62,.62).rotateX(-Math.PI/2);let r=document.createElement("style");r.textContent=T_,document.head.appendChild(r),this.eyes=document.createElement("div"),this.eyes.id="eyes",document.body.appendChild(this.eyes),this.eyesT=0,this.onSplat=null}clear(){for(let t of this.drops)this.scene.remove(t.m),this.scene.remove(t.sh),t.sh.material.dispose();for(let t of this.splats)this.scene.remove(t.m),t.m.material.dispose();this.drops=[],this.splats=[]}static fallTime(t){return Math.sqrt(2*Math.max(.2,t)/Od)}drop(t,e,i,n,r,a=0){let o=Math.max(this.world.heightAt(t,i),0),l=s.fallTime(e-o),c=t+n*l,h=i+r*l;this.dropProto||(this.dropProto=Ae((f,g)=>{f.add(Me(.09,1,1.25,1),g.white,0,0,0),f.add(Me(.035),g.rockDark,.03,.04,.06,0,0,0,!1)},.012));let d=this.dropProto.clone();d.position.set(t,e,i),this.scene.add(d);let u=Fr(.26,0);u.position.set(c,Math.max(this.world.heightAt(c,h),0)+.02,h),this.scene.add(u),this.drops.push({m:d,sh:u,x:t,y:e,z:i,vx:n,vz:r,vy:0,t:0,T:l,lx:c,lz:h}),this.audio.poopWhistle(l,a)}splatAt(t,e,i){for(let n of this.splats)if(n.t>.15&&Math.hypot(n.x-t,n.z-e)<i)return n;return null}smear(t){t.gone=!0,t.life=Math.min(t.life,t.t+.35),this.fx.burst(t.x,t.y+.05,t.z,6,16513780)}eyesHit(){this.eyes.innerHTML="";let t=3+Math.floor(Math.random()*2);for(let e=0;e<t;e++){let i=22+Math.random()*14,n=12+Math.random()*64,r=10+Math.random()*56,a=document.createElement("div");a.innerHTML=A_(e*2.3+Math.random()*3);let o=a.firstElementChild;o&&(o.style.cssText=`left:${n}vw;top:${r}vh;width:${i}vmin;height:${i}vmin;transform:rotate(${(Math.random()*60-30).toFixed(0)}deg)`,this.eyes.appendChild(o))}this.eyes.classList.remove("wipe"),this.eyes.classList.add("on"),this.eyesT=1.9}update(t,e){this.eyeCool=Math.max(0,(this.eyeCool||0)-t);let i=[],n=this.world;for(let r=this.drops.length-1;r>=0;r--){let a=this.drops[r];a.t+=t,a.vy-=Od*t,a.x+=a.vx*t,a.z+=a.vz*t,a.y+=a.vy*t,a.m.position.set(a.x,a.y,a.z),a.m.rotation.x+=t*4;let o=Math.min(1,a.t/a.T);a.sh.material.opacity=.12+.3*o,a.sh.scale.setScalar(.5+.7*o);let l=null;for(let h of n.gullBlocks)if(h.on()&&Math.hypot(a.x-h.x,a.z-h.z)<h.r&&a.y<(h.h||2.2)+.1&&a.y>(h.h||2.2)-.5){l="shield";break}!l&&e&&a.y<e.pos.y+1.05&&a.y>e.pos.y+.4&&Math.hypot(a.x-e.pos.x,a.z-e.pos.z)<.42&&(l=this.eyeCool>0?"shield":"kid",l==="kid"&&(this.eyeCool=w_));let c=n.heightAt(a.x,a.z);if(!l&&a.y<=Math.max(c,0)+.03&&(l=c>.02?"splat":"sea"),!!l){if(this.scene.remove(a.m),this.scene.remove(a.sh),a.sh.material.dispose(),this.drops.splice(r,1),l==="splat"){let h=c+.012+this.splats.length*5e-4,d=new $t(this.splatGeo,new Ee({map:this.tex,transparent:!0,depthWrite:!1,opacity:1}));d.position.set(a.x,h,a.z),d.rotation.y=Math.random()*Math.PI*2,d.scale.setScalar(.2),d.renderOrder=2,this.scene.add(d),this.splats.push({m:d,x:a.x,y:h,z:a.z,t:0,life:b_}),this.splats.length>S_&&(this.splats[0].life=Math.min(this.splats[0].life,this.splats[0].t+.5)),this.audio.splat(0)}else l==="shield"?(this.fx.burst(a.x,a.y,a.z,5,16513780),this.audio.plip()):l==="sea"?this.fx.ring(a.x,.02,a.z):l==="kid"&&(this.eyesHit(),this.audio.splat(0,1.4));i.push({kind:l,x:a.x,z:a.z})}}for(let r=this.splats.length-1;r>=0;r--){let a=this.splats[r];a.t+=t;let o=Math.min(1,a.t/.12);a.m.scale.set(o*(a.gone?1.35:1),1,o*(a.gone?.8:1)),a.m.material.opacity=Math.max(0,Math.min(1,(a.life-a.t)/1.5)),a.t>=a.life&&(this.scene.remove(a.m),a.m.material.dispose(),this.splats.splice(r,1))}return this.eyesT>0&&(this.eyesT-=t,this.eyesT<.8&&!this.eyes.classList.contains("wipe")&&this.eyes.classList.add("wipe"),this.eyesT<=0&&(this.eyes.classList.remove("on","wipe"),this.eyes.innerHTML="")),i}};var R_=new Ot().makeScale(0,0,0),hh=new WeakMap;function el(s){return hh.has(s)||hh.set(s,new uh(s)),hh.get(s)}var uh=class{constructor(t,e=8){this.scene=t,this.cap=e,this.members=[],this.kinds=[],$o(!0).root.traverse(n=>{if(!n.userData.part)return;let{fn:r,thick:a}=n.userData.part,o=new Zn;r(o,Jo());let l=o.build(new jt,{thickness:a,shadows:!1}),c=[];for(let h of l.children){let d=new gn(h.geometry,h.material,e);d.instanceMatrix.setUsage(Bo),d.frustumCulled=!1,d.renderOrder=h.renderOrder,d.receiveShadow=h.material===Cn(h.material.side),d.count=0,t.add(d),c.push(d)}this.kinds.push(c)})}add(t){let e=[];t.root.traverse(i=>{i.userData.part&&e.push(i)}),this.members.push({m:t,parts:e})}remove(t){this.members=this.members.filter(e=>e.m!==t)}sync(){let t=[];for(let e of this.members)C_(e.m.root,this.scene)&&t.push(e);t.length>this.cap&&this.grow(t.length);for(let e of t)e.m.root.updateMatrixWorld(!0);for(let e=0;e<this.kinds.length;e++){let i=this.kinds[e];for(let n=0;n<t.length;n++){let r=t[n].parts[e],a=I_(r,t[n].m.root)?r.matrixWorld:R_;for(let o of i)o.setMatrixAt(n,a)}for(let n of i)n.count=t.length,n.instanceMatrix.needsUpdate=!0}}grow(t){this.cap=Math.max(t,this.cap*2);for(let e of this.kinds)for(let i=0;i<e.length;i++){let n=e[i],r=new gn(n.geometry,n.material,this.cap);r.instanceMatrix.setUsage(Bo),r.frustumCulled=!1,r.renderOrder=n.renderOrder,r.receiveShadow=n.receiveShadow,this.scene.remove(n),n.dispose(),this.scene.add(r),e[i]=r}}};function C_(s,t){for(;s;){if(!s.visible)return!1;if(s===t)return!0;s=s.parent}return!1}function I_(s,t){for(let e=s;e&&e!==t;e=e.parent)if(!e.visible)return!1;return!0}var Bd=2.2,Kn=3.1,P_=.85,zd=3.6,L_=[0,-.36,-.72],Hd=[3.1,2.7,3.5,2.35,3.9,4.3],dh=2.6,fh=6.2,Vd=.5,D_=`
.bubble{position:fixed;left:0;top:0;z-index:4;pointer-events:none;transform-origin:50% 100%;
  font:900 clamp(18px,3.4vmin,34px)/1 "Arial Rounded MT Bold",ui-rounded,"Nunito","Trebuchet MS",system-ui,sans-serif;
  color:#2a2118;background:#fff;border:3px solid #2a2118;border-radius:16px;padding:.28em .5em .22em;white-space:nowrap;
  box-shadow:0 4px 0 #2a2118;opacity:0;transition:opacity .15s}
.bubble.on{opacity:1}
.bubble::after{content:"";position:absolute;left:50%;bottom:-13px;margin-left:-8px;border:9px solid transparent;border-top:11px solid #2a2118;border-bottom:0}
.bubble::before{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-6px;border:7px solid transparent;border-top:8px solid #fff;border-bottom:0;z-index:1}
`,Gd=!1,sn=s=>{for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return s},il=class{constructor(t,e,i,n,r){if(this.i=e,this.audio=n,this.grid=r,this.m=$o(!0),this.root=this.m.root,this.flock=el(t),this.flock.add(this.m),this.root.scale.setScalar(1.15),t.add(this.root),this.shadow=this.m.shadow,t.add(this.shadow),this.perch=i,this.voice=[1,1.12,.9][e%3],this.pos=new N(i.x,Kn,i.z),this.heading=Math.atan2(-i.x,-i.z),this.speed=1.6,this.vy=0,this.turn=0,this.state="roam",this.spinT=0,this.windT=0,this.vx=0,this.vz=0,this.bomb=!1,this.wp=null,this.roamWalkT=0,this.idleT=0,this.t=0,this.flapPhase=Math.random()*6,this.flapAmp=.3,this.squawkT=0,this.circleA=e*2.1,this.carrying=null,this.hoverT=0,this.plan=null,this.walking=!1,this.flyScale=1,this.walkScale=1,this.fold=0,this.waddle=0,this.landedNow=!1,this.landSeen=!1,!Gd){Gd=!0;let a=document.createElement("style");a.textContent=D_,document.head.appendChild(a)}this.bubble=document.createElement("div"),this.bubble.className="bubble",this.bubble.textContent="MINE!",document.body.appendChild(this.bubble),this.bubbleT=0}dispose(t){t.remove(this.root),t.remove(this.shadow),this.shadow.material.dispose(),this.flock.remove(this.m),this.bubble.remove()}spot(t){this.state="chase",this.t=0,this.stoop=null;let e=this.plan,i=!1;if(e&&e.walk&&e.fromGround&&this.walking&&t){let n=this.grid.path(this.pos.x,this.pos.z,t.pos.x,t.pos.z),r=n&&n[n.length-1];r&&Math.hypot(r[0]-t.pos.x,r[1]-t.pos.z)<.3&&(this.path=n,i=!0)}i||(e&&(e.fromGround=!1),this.takeOff(),e&&e.walk&&!e.land&&(e.walk=!1)),this.say("MINE!")}say(t){this.bubble.textContent=t,this.bubbleT=1.15,this.squawkT=.55,this.audio.mine(this.voice,this.pan||0,this.i)}goHome(){this.stoop=null,this.state="roam",this.t=0,this.wp=null,this.bomb=!1,this.circleT=0,this.paced=!1,this.takeOff()}pace(t,e,i){this.circleT=0,this.paced=!1,this.diving=!1;let n=this.plan;if(!n||t<=0)return;if(n.walk&&n.fromGround&&this.walking){let c=this.timeLeftNoSpin(e,i);if(t>c*2)n.fromGround=!1;else{this.walkScale=Math.max(.5,c/t);return}}let r=n.walk&&n.land?n.land[0]:e.pos.x,a=n.walk&&n.land?n.land[1]:e.pos.z,o=Math.hypot(r-this.pos.x,a-this.pos.z)/i+.5,l=t-this.timeLeftNoSpin(e,i);l<=0||(this.flyScale=Math.max(.62,o/(o+l)),this.circleT=Math.max(0,l-(o/this.flyScale-o)),this.circleDir=Math.random()<.5?-1:1,this.paced=!0)}spinOut(t,e,i="bump"){if(this.spinT>0||this.state==="away"||this.state==="cheer"||this.carrying)return!1;let n=Math.hypot(t,e)||1;return this.stoop=null,this.spinT=.8,this.spinDir=Math.random()<.5?-1:1,this.pvx=t/n*2.4,this.pvz=e/n*2.4,this.speed*=.3,this.turn=0,this.windT=0,this.spun=i,this.audio.gullCall(this.voice*1.25,this.pan||0,.55,this.i),!0}blockAt(t,e,i){this.state="block",this.t=0,this.blockT=0,this.blockSaid=!1,this.bomb=!1,this.home=[t,e],this.wp={x:t,z:e,y:i.groundAt(t,e)+.05,land:!0},this.takeOff()}takeOff(){this.stoop=null,this.landSeen=!1,this.walking&&(this.walking=!1,this.vy=1.6,this.speed=1.2,this.path=[])}pickRoam(t){let{world:e,kid:i,item:n}=t,r=this.grid,a=n&&(n.state==="ready"||n.state==="pop");if(this.bomb){let c=i.speed||0;return{x:i.pos.x+Math.sin(i.heading)*c*1.2,z:i.pos.z+Math.cos(i.heading)*c*1.2,y:Kn-.7,land:!1}}let o=(c,h)=>Math.hypot(c-i.pos.x,h-i.pos.z)>2.2&&(!a||Math.hypot(c-n.pos.x,h-n.pos.z)>Math.max(2.5,this.keepOff||0)),l=Math.random()<.6;for(let c=0;c<40;c++){let h=Math.random()*Math.PI*2,d=l?1+Math.random()*5.5:2+Math.random()*7.5,u=Math.cos(h)*d,f=Math.sin(h)*d;if(o(u,f)){if(l){if(!r||!r.free(u,f)||e.coast(u,f)<.7||e.gullBlocks.some(g=>g.on()&&Math.hypot(u-g.x,f-g.z)<g.r+.3))continue;return{x:u,z:f,y:e.groundAt(u,f)+.05,land:!0}}if(!(e.coast(u,f)<-1&&!(u+f<-6&&d<9.5)))return{x:u,z:f,y:Kn+(Math.random()-.5)*.6,land:!1}}}return{x:this.perch.x,z:this.perch.z,y:Kn,land:!1}}timeLeft(t,e){return this.timeLeftNoSpin(t,e)+this.spinT+(this.state==="chase"&&this.circleT||0)}timeLeftNoSpin(t,e){let i=this.plan;if(this.state==="chase"&&this.walking)return(this.grid.length(this.pos.x,this.pos.z,this.path)+.2)/i.walkSpeed;let n=this.walking?.5:0;if(i&&i.walk&&i.fromGround&&this.walking)return(Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z)*(i.walkLen/Math.max(.5,i.straight))+.2)/i.walkSpeed;if(i&&i.walk&&i.land)return n+Math.hypot(i.land[0]-this.pos.x,i.land[1]-this.pos.z)/e+.5+i.walkLen/i.walkSpeed;let r=Math.hypot(t.pos.x-this.pos.x,t.pos.z-this.pos.z);if(i&&i.dive&&!this.walking){let a=this.stoop;return a?Math.max(0,a.pause-a.t)+Math.hypot(r,this.pos.y-t.pos.y)/fh:n+Math.max(0,r-dh)/e+Vd+Math.hypot(dh,zd-t.pos.y)/fh}return n+r/e}update(t,e,i){let{world:n,item:r,kid:a,gulls:o,wind:l,speedScale:c}=i;if(this.spinT>0)return this.spinning(t,i);this.t+=t;let h,d,u,f,g=2.6;if((this.state==="roam"||this.state==="block")&&this.walking){this.walk(t,i);return}else if(this.state==="roam"||this.state==="block"){this.state==="block"&&(this.blockT+=t,this.blockT>6?this.goHome():this.wp||(this.wp={x:this.home[0],z:this.home[1],y:n.groundAt(this.home[0],this.home[1])+.05,land:!0})),(!this.wp||this.t>9)&&(this.wp=this.pickRoam(i),this.t=0);let B=this.wp,W=Math.hypot(B.x-this.pos.x,B.z-this.pos.z);if(h=B.x,d=B.z,f=this.state==="block"?i.cruise*.9:this.bomb?2.8:1.9,g=this.bomb?3:2,B.land){if(u=W>2.4?Kn:B.y+.25+Math.max(0,W-.4)*.8,W<2.2?(g=9,this.landing=!0,f=Math.min(f,.5+W*1.2)):this.landing=!1,W<.3&&this.pos.y-B.y<.5){this.land(n),this.roamWalkT=this.state==="block"?99:7+Math.random()*10,this.idleT=.6;return}}else u=B.y+Math.sin(e*.7+this.i)*.15,this.landing=!1,W<1&&(this.wp=null);Math.random()<t*.04&&this.audio.gullCall(this.voice,this.pan||0,.35,this.i)}else if(this.state==="away"){if(!this.awayTo){let B=Math.atan2(this.pos.z,this.pos.x)+(Math.random()-.5);this.awayTo=[Math.cos(B)*8.5,Math.sin(B)*8.5]}h=this.awayTo[0],d=this.awayTo[1],u=Kn+.3,f=3.4,(this.t>2.2||Math.hypot(h-this.pos.x,d-this.pos.z)<1.2)&&(this.carrying&&(this.carrying.visible=!1,this.carrying=null),this.awayTo=null,this.goHome())}else if(this.state==="chase"&&this.walking){this.walk(t,i);return}else if(this.state==="chase"&&this.stoop){this.stooping(t,i);return}else if(this.state==="chase"){f=i.cruise*c*this.flyScale;let B=this.plan&&this.plan.walk,W=B?this.plan.land[0]:r.pos.x,K=B?this.plan.land[1]:r.pos.z,ht=B?n.groundAt(W,K)+.05:r.pos.y,pt=Math.hypot(W-this.pos.x,K-this.pos.z);if(this.circleT>0){let Ht=1.8+.55*(Math.floor(this.i/3)%2);if(Math.hypot(this.pos.x-W,this.pos.z-K)<Ht+1){this.circleT-=t;let Kt=Math.atan2(this.pos.z-K,this.pos.x-W)+this.circleDir*.8;h=W+Math.cos(Kt)*Ht,d=K+Math.sin(Kt)*Ht,u=Hd[this.i%6],g=3.2,this.landing=!1}else h=W,d=K,u=Hd[this.i%6],this.landing=!1}else{let Ht=this.detour(n,W,K);h=Ht[0],d=Ht[1],u=pt>2.4||Ht.detour?Bd+L_[this.i%3]:ht+.25+Math.max(0,pt-.4)*.8;let Vt=Math.hypot(a.pos.x-W,a.pos.z-K);if(!B&&this.plan&&this.plan.dive){if(!Ht.detour&&!this.underCover(n,W,K)&&pt<dh+.3&&Vt>.8&&this.pos.y>ht+1.6)return this.stoop={t:0,pause:Vd,go:!1},this.speed*=.5,this.diveSeen=!0,this.bubble.textContent="!!",this.bubbleT=.9,this.audio.diveWarn(this.pan||0),this.stooping(t,i);Vt>.8&&(u=Math.max(u,zd))}if(!B&&Vt<.6&&pt<1.6&&this.hoverT<1.5&&(u=Math.max(u,ht+1.1),f*=.5,this.hoverT+=t),pt<2.2&&!Ht.detour?(g=9,this.landing=!0,f=Math.min(f,.6+pt*1.4)):(this.landing=!1,this.landTry=0),B){if(this.landing&&!this.landSeen&&(this.landSeen=!0,this.landedNow=!0),this.landing&&(this.landTry=(this.landTry||0)+t),this.landTry>2.2){this.plan.walk=!1,this.landTry=0;return}if(pt<.3&&this.pos.y-ht<.5){this.land(n);return}}else pt<.4&&this.pos.y-ht<.55&&i.grab(this)}}else this.state==="cheer"&&(this.circleA+=t*1.4,h=i.center.x+Math.cos(this.circleA+this.i*2)*3,d=i.center.z+Math.sin(this.circleA+this.i*2)*3,u=Bd+.6,f=3.2);{let B=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z),W=n.groundAt(a.pos.x,a.pos.z);B<.85&&this.pos.y-W<1.4&&(u=Math.max(u,W+1.4),f*=.6)}let _=h-this.pos.x,m=d-this.pos.z,p=0,M=0;{let B=Math.hypot(_,m)||1;_/=B,m/=B}for(let B of o){if(B===this||B.carrying)continue;let W=this.pos.x-B.pos.x,K=this.pos.z-B.pos.z,ht=Math.hypot(W,K),pt=this.pos.y-B.pos.y;if(ht<1&&ht>.001&&Math.abs(pt)<.8&&!this.landing&&(_+=W/ht*(1-ht)*1.6,m+=K/ht*(1-ht)*1.6),ht<.75&&Math.abs(pt)<.6){let Ht=ht>.001?(.75-ht)/ht:0;p+=W*Ht,M+=K*Ht,(pt>.02||Math.abs(pt)<=.02&&this.i>B.i)&&(u=Math.max(u,B.pos.y+.75))}}let b=Math.atan2(_,m),y=sn(b-this.heading),w=this.landing?7:3.2,S=te.clamp(y*g,-w,w);this.turn+=(S-this.turn)*Math.min(1,t*(this.landing?14:6)),this.heading=sn(this.heading+this.turn*t);let A=f*(1-Math.min(.45,Math.abs(y)*.25));this.speed+=(A-this.speed)*Math.min(1,t*(this.landing?4:1.8));let x=Math.sin(this.heading)*this.speed,E=Math.cos(this.heading)*this.speed;if(l){let B=.6+l.gust*.4*Math.sin(e*.9+this.i*1.3)+.2*Math.sin(e*2.3),W=this.state==="chase"?l.strength*(this.landing?.35:1):l.strength*.4;x+=l.x*W*B,E+=l.z*W*B}if(this.pos.x+=(x+p*2.5)*t,this.pos.z+=(E+M*2.5)*t,this.vx=x,this.vz=E,this.landing){let B=this.state==="chase"&&this.plan&&this.plan.walk?this.plan.land:[r.pos.x,r.pos.z],W=B[0]-this.pos.x,K=B[1]-this.pos.z,ht=Math.hypot(W,K);if(ht>.001){let pt=Math.min(ht,t*.9);this.pos.x+=W/ht*pt,this.pos.z+=K/ht*pt}}let R=te.clamp((u-this.pos.y)*2.4,-2.6,1.8);this.vy+=(R-this.vy)*Math.min(1,t*4),this.pos.y+=this.vy*t;let I=n.heightAt(this.pos.x,this.pos.z);this.pos.y<Math.max(I,0)+.32&&(this.pos.y=Math.max(I,0)+.32,this.vy=Math.max(0,this.vy));let P=this.m;P.body.rotation.z=te.clamp(-this.turn*.3,-.75,.75),P.body.rotation.x=te.clamp(-this.vy*.18,-.5,.45);let U=te.clamp(.25+Math.max(0,this.vy)*.5+Math.abs(this.speed-A)*.4+(this.state==="chase"&&this.t<1?.6:0)+(this.carrying?.5:0),.15,1);this.flapAmp+=(U-this.flapAmp)*Math.min(1,t*3);let D=Math.sin(this.flapPhase);this.flapPhase+=t*(7+6*this.flapAmp);let L=Math.sin(this.flapPhase);D>0&&L<=0&&this.flapAmp>.45&&this.audio.flap(this.flapAmp*.6,this.pan||0);let H=.12;if(this.fold=Math.max(0,this.fold-t*4),this.wingPose(L,H),this.windT>0&&(this.windT-=t,P.body.rotation.x+=Math.sin(this.t*40)*.25,P.body.rotation.z+=Math.sin(this.t*31)*.2),P.legs.visible=this.pos.y-I<1,this.squawkT>0){this.squawkT-=t;let B=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);P.beakBot.rotation.x=.55*B,P.beakTop.rotation.x=-.18*B,P.head.rotation.x=-.3*B}else P.beakBot.rotation.x=0,P.beakTop.rotation.x=0,P.head.rotation.x=0;this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let Y=Math.max(I,0)+.015,Q=this.pos.y-Y;this.shadow.position.set(this.pos.x,Y,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-Q*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-Q*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}stooping(t,e){let{world:i,item:n,kid:r,speedScale:a}=e,o=this.m,l=this.stoop;l.t+=t;let c=n.pos.x,h=n.pos.z,d=n.pos.y+.25,u=this.detour(i,c,h).detour||this.underCover(i,c,h),f=i.groundAt(r.pos.x,r.pos.z),g=Math.hypot(r.pos.x-c,r.pos.z-h)<.7||Math.hypot(r.pos.x-this.pos.x,r.pos.z-this.pos.z)<.6&&this.pos.y-f<1.4,_=Math.atan2(c-this.pos.x,h-this.pos.z);if(this.heading=sn(this.heading+te.clamp(sn(_-this.heading),-6*t,6*t)),this.turn=0,l.t<l.pause){if(u||g){this.stoop=null,this.plan.dive=!1;return}this.speed*=Math.max(0,1-t*6),this.pos.x+=Math.sin(this.heading)*this.speed*t,this.pos.z+=Math.cos(this.heading)*this.speed*t,this.pos.y+=Math.sin(l.t*18)*.25*t+.35*t,this.vx=this.vz=0,this.vy=0,this.flapAmp=1,this.flapPhase+=t*20,this.fold=0,this.wingPose(Math.sin(this.flapPhase),.35),o.body.rotation.x=-.35,o.body.rotation.z=0,o.beakBot.rotation.x=.4,o.head.rotation.x=.35}else{if(l.go||(l.go=!0,this.audio.diveDrop(this.pan||0)),u){let E=this.pos.x-c,R=this.pos.z-h;this.plan.dive=!1,this.spinOut(E,R,"umbrella"),this.audio.bonk(this.pan||0);return}if(g){this.stoop=null,this.plan.dive=!1,this.vy=1.2;return}let b=c-this.pos.x,y=d-this.pos.y,w=h-this.pos.z,S=Math.hypot(b,y,w),A=fh*Math.min(1,.35+(l.t-l.pause)*3)*(a||1),x=Math.min(S,A*t);this.pos.x+=b/S*x,this.pos.y+=y/S*x,this.pos.z+=w/S*x,this.vx=b/S*A,this.vz=w/S*A,this.vy=y/S*A,this.speed=Math.hypot(this.vx,this.vz),this.fold=Math.min(.8,this.fold+t*6),this.flapAmp=.1,this.wingPose(0,.05),o.body.rotation.x=.85,o.body.rotation.z=0,o.beakBot.rotation.x=0,o.head.rotation.x=-.2,S-x<.3&&(this.stoop=null,this.vy=0,this.speed=1,this.fold=0,o.body.rotation.x=0,this.pos.y=Math.max(this.pos.y,n.pos.y+.3),e.grab(this))}let m=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.pos.y<m+.32&&(this.pos.y=m+.32),o.legs.visible=this.pos.y-m<1,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let p=m+.015,M=this.pos.y-p;this.shadow.position.set(this.pos.x,p,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-M*.12,.6,1.1)),this.shadow.material.opacity=te.clamp(.32-M*.05,.08,.3),this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t),this.squawkT>0&&(this.squawkT-=t)}underCover(t,e,i){for(let n of t.gullBlocks)if(n.on()&&Math.hypot(e-n.x,i-n.z)<n.r+.1)return!0;return!1}detour(t,e,i){let n=this.pos.x,r=this.pos.z,a=e-n,o=i-r,l=Math.hypot(a,o);if(l<.5)return[e,i];let c=a/l,h=o/l,d=null,u=1e9;for(let w of t.gullBlocks){if(!w.on()||Math.hypot(e-w.x,i-w.z)<w.r+.1)continue;let S=w.r+.45,A=w.x-n,x=w.z-r,E=A*c+x*h;if(E<-S*.5||E>l+S*.3)continue;let R=A*-h+x*c;Math.abs(R)>S||E<u&&(u=E,d={b:w,side:R,r:S,cx:A,cz:x})}if(!d)return[e,i];let{b:f,side:g,r:_}=d,m=Math.abs(g)<.05?this.i%2?1:-1:-Math.sign(g),p=-h*m,M=c*m,b=[f.x+p*(_+.25),f.z+M*(_+.25)];return Math.hypot(n-f.x,r-f.z)<_+.6&&(b[0]+=c*_,b[1]+=h*_),b.detour=!0,b}wingPose(t,e=.12){let i=this.fold;for(let n of this.m.wings){let r=n.s;n.inner.rotation.set(0,r*1.75*i,r*((e+t*.75*this.flapAmp)*(1-i)+.1*i)),n.outer.rotation.set(0,r*2.4*i,r*(Math.sin(this.flapPhase-.7)*.6*this.flapAmp-.05)*(1-i))}}land(t){let e=this.plan;this.walking=!0,this.path=this.state==="chase"&&e&&e.path?e.path.slice():[],this.pos.y=t.groundAt(this.pos.x,this.pos.z)+.34,this.vy=0,this.speed=0,this.turn=0,this.audio.flap(.4,this.pan||0)}walk(t,e){let{world:i,item:n,speedScale:r,kid:a}=e,o=this.plan,l=this.m,c=this.state==="chase",h=this.state==="block",d=c?o.walkSpeed*r*this.walkScale:h?1.5:P_,u=!1;if(this.vx=0,this.vz=0,h){this.blockT+=t;let m=n.pos.x-a.pos.x,p=n.pos.z-a.pos.z,M=Math.hypot(m,p)||1,b=((a.pos.x-this.home[0])*m+(a.pos.z-this.home[1])*p)/M>.3,y=!(n.state==="ready"||n.state==="pop");if(b||y||this.blockT>12)this.state="roam",this.roamWalkT=1+Math.random()*2,this.path=[];else{let w=Math.hypot(a.pos.x-this.pos.x,a.pos.z-this.pos.z);w<1.7&&!this.blockSaid&&(this.blockSaid=!0,this.say("MINE!"));let S=a.pos.x+m/M*1,A=a.pos.z+p/M*1,x=S-this.home[0],E=A-this.home[1],R=Math.hypot(x,E);R>.7&&(S=this.home[0]+x/R*.7,A=this.home[1]+E/R*.7),w>3&&(S=this.home[0],A=this.home[1]),this.path=Math.hypot(S-this.pos.x,A-this.pos.z)>.12&&this.grid.free(S,A)?[[S,A]]:[],this.path.length||(this.heading=sn(this.heading+sn(Math.atan2(a.pos.x-this.pos.x,a.pos.z-this.pos.z)-this.heading)*Math.min(1,t*6)))}}if(!c&&!h){this.roamWalkT-=t;let m=this.pos.x-a.pos.x,p=this.pos.z-a.pos.z,M=Math.hypot(m,p);if(this.roamWalkT<=0||M<1.3){if(this.roamWalkT>0&&Math.random()<.6&&this.audio.gullCall(this.voice*1.1,this.pan||0,.45,this.i),this.takeOff(),this.wp=null,this.t=0,M<1.3){let b=M>.001?m/M:1,y=M>.001?p/M:0;this.heading=Math.atan2(b,y),this.wp={x:this.pos.x+b*3.5,z:this.pos.z+y*3.5,y:Kn}}return}if(!this.path.length&&(this.idleT-=t,this.idleT<=0)){this.idleT=.8+Math.random()*2.2;for(let b=0;b<12;b++){let y=Math.random()*Math.PI*2,w=.6+Math.random()*1.8,S=this.pos.x+Math.cos(y)*w,A=this.pos.z+Math.sin(y)*w;if(!this.grid.free(S,A)||i.coast(S,A)<.5||Math.hypot(S-a.pos.x,A-a.pos.z)<1.8||(n.state==="ready"||n.state==="pop")&&Math.hypot(S-n.pos.x,A-n.pos.z)<Math.max(2.5,this.keepOff||0))continue;let E=this.grid.path(this.pos.x,this.pos.z,S,A);if(E&&E.length){this.path=E;break}}}}if(this.path.length){let m=this.path[0],p=m[0]-this.pos.x,M=m[1]-this.pos.z,b=Math.hypot(p,M),y=0,w=0,S=h?[]:[{x:a.pos.x,z:a.pos.z,r:.8}];for(let A of e.gulls)A!==this&&A.walking&&S.push({x:A.pos.x,z:A.pos.z,r:.55});for(let A of S){let x=A.x-this.pos.x,E=A.z-this.pos.z,R=Math.hypot(x,E);if(R>A.r||R<.001||(x*p+E*M)/Math.max(b,.001)<-.1)continue;let I=Math.sign(x*M-E*p)||1,P=(A.r-R)/A.r*1.5;y+=M/Math.max(b,.001)*I*P-x/R*P*.5,w+=-p/Math.max(b,.001)*I*P-E/R*P*.5}if(b<(y||w?.2:.06))this.path.shift();else{if(y||w){let U=p/b+y,D=M/b+w,L=Math.hypot(U,D)||1;p=U/L,M=D/L,b=Math.max(b,.3)}else p/=b,M/=b;let A=Math.atan2(p,M),x=sn(A-this.heading);this.heading=sn(this.heading+x*Math.min(1,t*10));let E=d*(1-Math.min(.6,Math.abs(x)/Math.PI));this.speed+=(E-this.speed)*Math.min(1,t*8);let R=Math.min(b,this.speed*t),I=this.pos.x+p*R,P=this.pos.z+M*R;this.grid.free(I,P)||!this.grid.free(this.pos.x,this.pos.z)?(this.pos.x=I,this.pos.z=P):this.grid.free(I,this.pos.z)?this.pos.x=I:this.grid.free(this.pos.x,P)&&(this.pos.z=P),this.vx=p*this.speed,this.vz=M*this.speed,u=!0}}if(c&&!this.path.length){let m=n.pos.x-this.pos.x,p=n.pos.z-this.pos.z,M=Math.hypot(m,p);if(M>.05){let b=Math.min(M,d*t);this.pos.x+=m/M*b,this.pos.z+=p/M*b,this.heading=Math.atan2(m,p),u=!0}}c&&Math.hypot(n.pos.x-this.pos.x,n.pos.z-this.pos.z)<.4&&e.grab(this);let f=i.groundAt(this.pos.x,this.pos.z),g=Math.sin(this.waddle);u&&(this.waddle+=t*(9+this.speed*3));let _=Math.sin(this.waddle);if(u&&g>0!=_>0&&this.audio.patter(this.pan||0),this.pos.y=f+.34+(u?Math.abs(_)*.05:0),l.body.rotation.z=u?_*.16:0,l.body.rotation.x=u?.12:0,l.legs.visible=!0,h?(this.fold=Math.max(.15,this.fold-t*5),this.flapAmp+=(.7-this.flapAmp)*Math.min(1,t*4),this.flapPhase+=t*11,this.wingPose(Math.sin(this.flapPhase)),l.body.rotation.x=-.15):(this.fold=Math.min(1,this.fold+t*5),this.flapAmp+=(.15-this.flapAmp)*Math.min(1,t*3),this.wingPose(0)),this.squawkT>0){this.squawkT-=t;let m=Math.sin(Math.min(1,(.55-this.squawkT)/.55)*Math.PI);l.beakBot.rotation.x=.55*m,l.beakTop.rotation.x=-.18*m,l.head.rotation.x=-.3*m}else{l.beakBot.rotation.x=0,l.beakTop.rotation.x=0;let m=!u&&!c?Math.max(0,Math.sin(this.t*5+this.i))**6*.9:0;l.head.rotation.x=u?Math.sin(this.waddle*2)*.12:m}this.root.position.copy(this.pos),this.root.rotation.y=this.heading,this.shadow.position.set(this.pos.x,f+.015,this.pos.z),this.shadow.scale.setScalar(1.05),this.shadow.material.opacity=.3,this.carrying&&this.carrying.position.set(this.pos.x,this.pos.y-.28,this.pos.z),this.bubbleT>0&&(this.bubbleT-=t)}spinning(t,e){let{world:i,item:n}=e,r=this.m;this.t+=t,this.spinT-=t;let a=Math.max(0,this.spinT/.8),o=this.pos.x+this.pvx*a*t,l=this.pos.z+this.pvz*a*t;(!this.walking||this.grid.free(o,l))&&(this.pos.x=o,this.pos.z=l),this.heading=sn(this.heading+t*16*this.spinDir*(.3+a));let c=Math.max(i.heightAt(this.pos.x,this.pos.z),0);this.walking?this.pos.y=i.groundAt(this.pos.x,this.pos.z)+.34:(this.vy=0,this.pos.y=Math.max(c+.32,this.pos.y-t*.4)),this.vx=this.pvx*a,this.vz=this.pvz*a,r.body.rotation.z=Math.sin(this.t*30)*.5*a,r.body.rotation.x=.3*a,this.flapAmp=1,this.flapPhase+=t*22,this.fold=this.walking?Math.max(.3,this.fold-t*4):0,this.wingPose(Math.sin(this.flapPhase),.12),r.beakBot.rotation.x=.45*a,r.head.rotation.x=-.2*a,r.legs.visible=!0,this.root.position.copy(this.pos),this.root.rotation.y=this.heading;let h=c+.015,d=this.pos.y-h;this.shadow.position.set(this.pos.x,h,this.pos.z),this.shadow.scale.setScalar(te.clamp(1.1-d*.12,.6,1.1)),this.bubbleT>0&&(this.bubbleT-=t),this.spinT<=0&&(this.spinT=0,r.body.rotation.z=0,r.beakBot.rotation.x=0,this.walking&&this.state==="chase"?this.path=this.grid.path(this.pos.x,this.pos.z,n.pos.x,n.pos.z)||[]:this.walking&&(this.path=[]))}placeBubble(t,e,i){let n=this.bubbleT>0;this.bubble.classList.toggle("on",n);let r=new N(this.pos.x,this.pos.y+.55,this.pos.z).project(t);if(this.pan=te.clamp(r.x*.7,-.8,.8),!n)return;let a=(r.x*.5+.5)*e,o=(-r.y*.5+.5)*i,l=1.15-this.bubbleT,c=l<.18?.4+l/.18*.75:l<.3?1.15-(l-.18)/.12*.15:1,h=this.bubble.offsetWidth,d=this.bubble.offsetHeight,u=te.clamp(a,h/2+6,e-h/2-6),f=Math.max(d+8,o-14);this.bubble.style.transform=`translate(${(u-h/2).toFixed(1)}px, ${(f-d-12).toFixed(1)}px) scale(${c.toFixed(3)}) rotate(${this.i%2?4:-4}deg)`}};var N_=`<svg viewBox="0 0 64 72" aria-hidden="true"><g stroke="#2a2118" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">
  <path d="M22 40 V10 a6 6 0 0 1 12 0 V30 l2 -1 a6 6 0 0 1 9 3 l1 1 a6 6 0 0 1 9 4 v1 a6 6 0 0 1 8 5 V52 c0 10 -8 17 -18 17 H34 c-8 0 -12 -4 -16 -10 L8 44 a6 6 0 0 1 9 -7 Z" fill="#fff"/>
  <path d="M36 31 v9 M46 34 v8 M55 40 v5" fill="none"/></g></svg>`,U_=`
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
`,F_={walk:"Tap the sand to walk there",item:"Get the mystery thing before the gulls do!",mine:'The gulls shout "MINE!" when they want it. Hurry!',umbrella:"Tap the umbrella. Flying gulls have to go round it.",walker:"Watch this gull: it lands and walks. Walkers have to go round rocks.",poop:"Eww, gull poop! It is slippery, so walk round it.",shoo:"Tap a gull to shoo it away!",shield:"Gulls can poop on you! Open an umbrella and stand under it.",blocker:"A cheeky gull is in your way! Walk round it, or tap it to shoo it.",castle:"Sandcastles are in the way. Find a gap to get through!",palm:"Flying gulls have to go round palm trees.",bridge:"You cannot walk in the water. Tap the bridge to put it down!",gate:"The fence is in the way. Tap the gate to open it!",lifeguard:"Flying gulls have to go round the lifeguard chair.",pool:"Tide pools are too deep to walk through. Go round!",wind:"It is windy! The wind blows the gulls about.",mud:"Mud is sticky and slow! Tap the sand to go round it.",wade:"You can splash through shallow water, but it is slow.",boardwalk:"Wooden paths are fast! Walk along them.",dune:"Soft sand is a bit slow. Hard sand is quicker.",dive:"Look out, a gull is diving! When one stops in the air, hurry!",diveShield:"An open umbrella over the prize bounces a diving gull off!"},nl=class{constructor(){let t=document.createElement("style");t.textContent=U_,document.head.appendChild(t),this.el=document.createElement("div"),this.el.className="coach",this.el.innerHTML=`<div class="dim"></div><div class="ping"></div><div class="hand">${N_}</div><div class="say"></div>`,document.body.appendChild(this.el),this.dim=this.el.querySelector(".dim"),this.hand=this.el.querySelector(".hand"),this.ping=this.el.querySelector(".ping"),this.sayEl=this.el.querySelector(".say"),this.v=new N,this.target=null}show(t,e){this.sayEl.textContent=F_[t]||"",this.target=e,this.el.classList.add("on")}hide(){this.el.classList.remove("on"),this.target=null}place(t,e,i){if(!this.target)return;let n=this.target();if(!n)return;this.v.copy(n).project(t);let r=(this.v.x*.5+.5)*e,a=(-this.v.y*.5+.5)*i,o=Math.max(60,Math.min(e,i)*.13);this.dim.style.background=`radial-gradient(circle at ${r.toFixed(0)}px ${a.toFixed(0)}px, rgba(30,20,10,0) ${o.toFixed(0)}px, rgba(30,20,10,.42) ${(o+40).toFixed(0)}px)`,this.ping.style.transform=`translate(${r.toFixed(1)}px, ${a.toFixed(1)}px)`;let l=this.hand.offsetWidth||64;this.hand.style.left=`${(r-l*.44).toFixed(1)}px`,this.hand.style.top=`${(a-l*.07-10).toFixed(1)}px`}};var k_=1.5,O_=[1,.8,.65,.5,.4,.3],B_=.2,z_=.8,H_=[1,.55,.35,.2,.1,.05],V_=0,G_=.1,Wd={little:{reaction:1.6,margin:[1.9,1.05],minD:.8,cruise:[3.2,4],walk:[1.3,1.7],walkChance:.35,toggle:1.8,rubber:.85,win:.08,loss:.18,mercy:1.5,spot:[.6,.35]},big:{reaction:.7,margin:[1.6,.62],minD:.3,cruise:[4,5.6],walk:[1.7,2.2],walkChance:.5,toggle:1.1,rubber:0,win:.14,loss:.12,mercy:.35,spot:[.28,.18]}},sl=class{constructor({scene:t,world:e,grid:i,kid:n,audio:r,hud:a,fx:o}){this.scene=t,this.world=e,this.grid=i,this.kid=n,this.audio=r,this.hud=a,this.fx=o,this.mode="little",this.d=.3,this.beach=0,this.gulls=[],this.item={m:null,pos:new N,state:"none",t:0,shape:0},this.kidScore=0,this.streak=0,this.phase="idle",this.wait=0,this.lastSpot=null,this.hints=[],this.tapped=!1,this.running=!1,this.coach=new nl,this.tut={active:!1,done:new Set,step:null,round:0},this.poop=new kr(t,e,r,o),this.lap=0,this.tier=lh(0,0),this.assist=0}get paused(){return!!this.tut.step}get waitsForToggle(){return!!this.wantToggle}get wantToggle(){let t=this.tut.step&&this.tut.step.id;return t==="umbrella"||t==="shield"||t==="diveShield"?"umbrella":t==="bridge"||t==="gate"?t:null}nextIntro(){let t=this.level,e=this.tut.done,i=this.world,n=(l,c,h=.8)=>{let d=new N(l,Math.max(i.heightAt(l,c),0)+h,c);return()=>d},r=l=>t.things.find(c=>c.t===l),a=l=>i.toggles.find(c=>c.kind===l&&!c.on),o=[];if(r("castle")){let l=r("castle");o.push(["castle",n(l.x,l.z)])}if(t.stream&&a("bridge")){let l=a("bridge");o.push(["bridge",n(l.tapX??l.x,l.tapZ??l.z,l.tapY||.3)])}if(t.fence&&a("gate")){let l=a("gate");o.push(["gate",n(l.x,l.z,l.tapY||.4)])}if(r("palm")){let l=r("palm");o.push(["palm",n(l.x,l.z,1.6)])}if(r("lifeguard")){let l=r("lifeguard");o.push(["lifeguard",n(l.x,l.z,1.4)])}if(t.pools){let l=t.pools[0];o.push(["pool",n(l.x,l.z,.1)])}if(t.mud){let l=t.mud[0];o.push(["mud",n(l.x,l.z,.1)])}if(t.shallows){let l=t.shallows[0];o.push(["wade",n(l.x,l.z,.05)])}if(t.walks){let l=t.walks[0].pts,c=l[0],h=l[1];o.push(["boardwalk",n((c[0]+h[0])/2,(c[1]+h[1])/2,.15)])}if(t.soft){let l=t.soft[0];o.push(["dune",n(l.x,l.z,.2)])}return t.wind&&o.push(["wind",()=>this.gulls[0]?this.gulls[0].pos:null]),o.find(([l])=>!e.has(l))}get waitsForGull(){return!!this.tut.step&&this.tut.step.id==="shoo"}get tipFresh(){return!!this.tut.step&&this.tut.step.id!=="walk"&&(this.tut.shown||0)<k_}teach(t,e,i=!1){return!(this.tut.active||i)||this.tut.done.has(t)||this.tut.step||i&&!this.running?!1:(this.tut.step={id:t,target:e},this.tut.shown=0,this.coach.show(t,e),this.audio.tap(),!0)}learned(...t){let e=this.tut.step;!e||!t.includes(e.id)||(this.tut.done.add(e.id),this.tut.step=null,this.coach.hide())}onWalk(){this.learned("walk","item","mine","walker","poop","blocker","castle","palm","lifeguard","pool","wind","mud","wade","boardwalk","dune","dive","diveShield")}replayTips(){this.tut.done.clear(),this.tut.step=null,this.coach.hide()}resetHowTo(){this.tut.done.clear(),this.tut.step=null,this.coach.hide(),this.lap=0}get M(){return Wd[this.mode]}get level(){return this.L||fi[this.beach]}setMode(t){Wd[t]&&(this.mode=t)}loadBeach(t){t>=fi.length&&(this.lap+=Math.floor(t/fi.length)),this.beach=(t%fi.length+fi.length)%fi.length;let e=this.beach===0&&!this.lap&&["walk","item","mine","umbrella","walker"].some(a=>!this.tut.done.has(a)),i=this.L=kd(fi[this.beach],{beach:this.beach,lap:this.lap,little:this.mode==="little",teaching:e,coast:(a,o,l)=>Bs.prototype.coast.call({flip:l},a,o)});this.tier=lh(this.beach,this.lap,this.mode==="big"),this.poop.clear(),this.world.load(i),this.grid.rebuild(),this.kid.place(i.kid.x,i.kid.z);for(let a of this.gulls)a.dispose(this.scene);let n=i.mirrored?ch.map(a=>({x:a.z,z:a.x})):ch,r=i.gulls.concat(n).slice(0,Math.max(3,this.tier.gulls));this.gulls=r.map((a,o)=>new il(this.scene,o,{x:a.x*.82,z:a.z*.82},this.audio,this.grid)),this.gulls.forEach(a=>this.nextPoop(a,!0)),this.tut.step=null,this.coach.hide(),this.tut.active=e,this.tut.round=0,this.clearItem(),this.kidScore=0,this.streak=0,this.hud.score(0,0),this.hud.beach(this.beach,fi.length),this.audio.setWind(!!i.wind),this.makeHints(),this.phase="after",this.wait=1.2}clearItem(){let t=this.item;t.m&&(this.scene.remove(t.m.root),this.scene.remove(t.m.shadow),t.m.dispose()),t.m=null,t.state="none"}pickSpot(){let t=this.level,e=t.spawn,i=this.kid.pos,n=this.grid,r=this.world,a=this.mode==="big"&&this.tier.n>=1,o=this.terrain&&!this.tut.active&&Math.random()<(a?.92:.8)?a?9:6:1,l=[],c=n.flood(i.x,i.z,n.best),h=null;for(let u=0;u<160&&l.length<o;u++){let f=(Math.random()*2-1)*6.4,g=(Math.random()*2-1)*6.4;if(!n.free(f,g,n.best)||r.coast(f,g)<.9||e.prefer&&Math.random()<(e.preferChance||0)&&!e.prefer(f,g)&&u<120)continue;let _=Math.hypot(f-i.x,g-i.z);if(_<e.near||_>e.far||this.lastSpot&&Math.hypot(f-this.lastSpot[0],g-this.lastSpot[1])<2||u<130&&this.gulls.some(b=>Math.hypot(f-b.pos.x,g-b.pos.z)<2.6)||r.toggles.some(b=>b.kind==="umbrella"&&Math.hypot(f-b.x,g-b.z)<1.6)||r.speedAt(f,g)<.95&&u<140)continue;let m=n.routeFrom(c,f,g);if(!m)continue;let p=m[m.length-1];if(Math.hypot(p[0]-f,p[1]-g)>.2)continue;let M=0;o>1&&(h=h||n.flood(i.x,i.z,n.best,!0),M=n.pathTime(i.x,i.z,m)-n.pathTime(i.x,i.z,n.routeFrom(h,f,g))),l.push({x:f,z:g,gap:M})}if(l.length){let u=l.reduce((f,g)=>g.gap>f.gap?g:f);return u.gap>(a?.4:.6)?[u.x,u.z]:[l[0].x,l[0].z]}return n.nearestFree(0,0,n.best)||[0,0]}luckSpot(){let t=this.mode,e=this.level.spawn,i=this.kid.pos,n=this.grid,r=this.world;if(t!=="big"||this.tut.active||this.tier.n<2||this.streak>=2||this.lastLuck||Math.random()>G_)return null;let a=this.gulls.filter(l=>l.state==="roam"&&l.walking&&l.spinT<=0&&r.coast(l.pos.x,l.pos.z)>.8);if(!a.length)return null;let o=a[Math.floor(Math.random()*a.length)];for(let l=0;l<40;l++){let c=Math.random()*Math.PI*2,h=.8+Math.random()*.7,d=o.pos.x+Math.cos(c)*h,u=o.pos.z+Math.sin(c)*h;if(!(!n.free(d,u,n.best)||r.coast(d,u)<.9||r.speedAt(d,u)<.95)&&!(Math.hypot(d-i.x,u-i.z)<e.near)&&!r.toggles.some(f=>f.kind==="umbrella"&&Math.hypot(d-f.x,u-f.z)<1.6))return{x:d,z:u,g:o}}return null}get slack(){if(this.tut.active)return 1;let t=this.mode==="big",e=this.lap?t?V_:B_:(t?H_:O_)[this.beach];return t||(e=Math.max(e,z_)),this.streak===2&&(e=Math.min(1,e+(t?.15:.3))),e}get terrain(){let t=this.level;return!!(t.mud||t.shallows||t.soft||t.walks)}spawn(){this.clearItem();let t=this.item,e=this.luckSpot();this.luck=e?e.g:null,this.lastLuck=!!e;let[i,n]=e?[e.x,e.z]:this.pickSpot();this.lastSpot=[i,n],t.shape=(t.shape+1+Math.floor(Math.random()*(nh-1)))%nh,t.m=Sd(t.shape),t.m.mat.color.setHSL(Math.random(),.85,.62),t.m.mat.emissive.copy(t.m.mat.color).multiplyScalar(.35),this.scene.add(t.m.root),this.scene.add(t.m.shadow),t.ground=this.world.groundAt(i,n),t.pos.set(i,t.ground+.35,n),t.state="pop",t.t=0,t.m.root.scale.setScalar(.01),t.m.root.position.copy(t.pos),t.m.shadow.position.set(i,t.ground+.014,n),this.audio.pop(),this.fx.ring(i,t.ground+.03,n);let r=this.M,a=this.d,o=this.grid,l=this.kid.pos,c=L=>L&&Math.hypot(L[L.length-1][0]-i,L[L.length-1][1]-n)<.3,h=this.world.toggles.filter(L=>(L.kind==="bridge"||L.kind==="gate")&&!L.on).length||1,d,u=0,f,g=o.path(l.x,l.z,i,n);if(c(g))d=o.length(l.x,l.z,g),f=o.pathTime(l.x,l.z,g)/nn;else{let L=o.path(l.x,l.z,i,n,o.best);d=o.length(l.x,l.z,L),u=h,f=o.pathTime(l.x,l.z,L)/nn+r.toggle*u}let _=f;if(this.terrain){let L=o.fastPath(l.x,l.z,i,n);if(c(L)&&(_=Math.min(_,o.pathTime(l.x,l.z,L)/nn)),this.world.toggles.some(H=>(H.kind==="bridge"||H.kind==="gate")&&!H.on)){let H=o.fastPath(l.x,l.z,i,n,o.best);c(H)&&(_=Math.min(_,o.pathTime(l.x,l.z,H)/nn+r.toggle*h))}}let m=this.slack,p=r.reaction+_+(f-_)*m,M=1+(this.tier.speed-1)*(this.mode==="little"?.5:1);this.cruise=te.lerp(r.cruise[0],r.cruise[1],a)*M;let b=te.lerp(r.walk[0],r.walk[1],a)*M,y=this.tut.active?++this.tut.round:0,w=y>=3&&!this.tut.done.has("walker");this.planGulls(i,n,b,y,w);let S=te.lerp(r.margin[0],r.margin[1],a)*(this.mode==="big"?1-Math.min(.18,.03*this.tier.n):1),A=p*S,x=y?null:this.pickBlocker(i,n,g||o.path(l.x,l.z,i,n,o.best));x&&(A+=.4),this.streak===2&&(A+=r.mercy),A+=this.assist,y===1?A+=6:y===2?A+=1.5:w&&(A+=2.5);let E=this.gulls.map(L=>L===x?99:L.timeLeft(t,this.cruise)+.6);this.spotAt=E.map((L,H)=>this.gulls[H]===this.luck?0:te.clamp(A-L,r.minD,9));for(let L of this.gulls)L.flyScale=1,L.walkScale=1,L.fixedSpot=!1;y>=2&&this.teachingGull(A,E,w,b);let R=this.spotAt.map((L,H)=>H).sort((L,H)=>this.spotAt[L]-this.spotAt[H]),I=this.mode==="big"?Math.max(.35,1-.12*this.tier.n):1;R.forEach((L,H)=>{H&&this.gulls[L]!==this.luck&&(this.spotAt[L]+=H*(.3+Math.random()*.5)*I)}),this.arriveAt=this.spotAt.map((L,H)=>L+E[H]);let P=this.gulls.map((L,H)=>H).sort((L,H)=>this.arriveAt[L]-this.arriveAt[H]);this.reactAt=[],P.forEach((L,H)=>{this.reactAt[L]=r.spot[0]+Math.random()*.15+H*(r.spot[1]+Math.random()*.2)}),this.luck&&(this.reactAt[this.gulls.indexOf(this.luck)]=.25),this.gulls.forEach(L=>{L.keepOff=Math.hypot(L.pos.x-i,L.pos.z-n),L.wp&&Math.hypot(L.wp.x-i,L.wp.z-n)<Math.max(2.5,L.keepOff)&&(L.wp=null)});let U=Math.min(...this.spotAt),D=Math.min(...E);this.roundT=0,this.phase="round";for(let L of this.gulls)L.hoverT=0;this.debug={kidETA:+p.toFixed(2),gullETA:+D.toFixed(2),D:+U.toFixed(2),d:+a.toFixed(2),toggles:u,naive:+f.toFixed(2),quick:+_.toFixed(2),slack:m,luck:!!this.luck,walkers:this.gulls.filter(L=>L.plan.walk).length,gulls:this.gulls.length,tier:this.tier.n,blocker:!!x}}pickBlocker(t,e,i){let n=this.tier.block*(this.mode==="little"?.6:1);if(!n||Math.random()>n||!i||i.length<3||this.gulls.length<4)return null;let r=this.kid.pos,a=this.grid.length(r.x,r.z,i);if(a<3.5)return null;let o=0,l=r.x,c=r.z,h=null,d=a*(.4+Math.random()*.15);for(let _ of i)if(o+=Math.hypot(_[0]-l,_[1]-c),l=_[0],c=_[1],o>=d){h=_;break}if(!h||!this.grid.free(h[0],h[1]))return null;let u=o/nn+this.M.reaction*.5,f=null,g=1e9;for(let _ of this.gulls){if(_.spinT>0||_.state!=="roam"||_===this.luck)continue;let m=Math.hypot(h[0]-_.pos.x,h[1]-_.pos.z)/(this.cruise*.9)+.8;m<u-.4&&m<g&&(g=m,f=_)}return f&&(f.plan={walk:!1},f.blockAt(h[0],h[1],this.world)),f}nextPoop(t,e=!1){let i=this.tier.poop*(this.mode==="little"?.55:1);t.poopT=i?60/i*(e?.3+Math.random():.6+Math.random()*.8):1e9,t.aimNext=Math.random()<this.tier.aim*(this.mode==="little"?.5:1),t.aimWait=0,t.bomb=!1,t.poopArmed=!1}poopTick(t,e){if(!this.tier.poop||this.tut.active)return;let i=!t.walking&&(t.state==="roam"||t.state==="chase")&&!t.carrying;if(t.spinT>0||!i){t.poopArmed&&this.nextPoop(t);return}if(t.poopArmed){if(t.windT>0)return;this.poop.drop(t.pos.x,t.pos.y-.15,t.pos.z,t.vx*.6,t.vz*.6,t.pan||0),this.nextPoop(t);return}if(t.poopT-=e,t.poopT>0)return;let n=t.pos.y-Math.max(this.world.heightAt(t.pos.x,t.pos.z),0);if(n<1)return;let r=kr.fallTime(n),a=.45,o=r+a,l=t.pos.x+t.vx*a+t.vx*.6*r,c=t.pos.z+t.vz*a+t.vz*.6*r,h=this.kid,d=h.moving?h.speed:0,u=h.pos.x+Math.sin(h.heading)*d*o,f=h.pos.z+Math.cos(h.heading)*d*o,g=this.item,_=!1;t.aimNext?Math.hypot(l-u,c-f)<.45?_=!0:(t.aimWait+=e,t.state==="roam"&&!t.bomb&&this.tier.n>=3&&t.aimWait>.5&&(t.bomb=!0,t.wp=null),t.aimWait>6&&this.nextPoop(t)):this.world.heightAt(l,c)>.05&&Math.hypot(l-u,c-f)>1&&Math.hypot(l-h.pos.x,c-h.pos.z)>1&&!(g.m&&Math.hypot(l-g.pos.x,c-g.pos.z)<.8)?_=!0:t.poopT=.3,_&&(t.poopArmed=!0,t.windT=a,this.audio.hmm(t.pan||0))}setback(t){if(this.phase!=="round"||!this.arriveAt)return;let e=this.mode==="little"?1:.5;this.gulls.forEach((i,n)=>{(i.state==="roam"||i.state==="chase"&&i.paced&&!i.diving)&&(this.arriveAt[n]+=t*e)})}get canShoo(){return this.tier.shoo||this.waitsForGull}gullAt(t,e,i,n,r,a){let o=null,l=a,c=new N;for(let h of this.gulls){if(h.state==="away"||h.state==="cheer")continue;c.set(h.pos.x,h.pos.y+.1,h.pos.z).project(i);let d=Math.hypot((c.x*.5+.5)*n-t,(-c.y*.5+.5)*r-e);d<l&&(l=d,o=h)}return o}shoo(t){if(!this.canShoo||t.shooAt&&this.clock-t.shooAt<2.5||this.paused&&!this.waitsForGull)return!1;t.shooAt=this.clock;let e=t.pos.x-this.kid.pos.x,i=t.pos.z-this.kid.pos.z;return Math.hypot(e,i)<.1&&(e=Math.random()-.5,i=Math.random()-.5),t.state==="block"&&(t.state="roam",t.roamWalkT=.5),t.spinOut(e,i,"shoo")?(this.audio.tap(),this.learned("shoo","blocker"),!0):!1}contacts(){let t=this.kid;for(let e of this.gulls){if(e.spinT>0||e.carrying||e.state==="away"||e.state==="cheer"||e.pos.y-this.world.groundAt(e.pos.x,e.pos.z)>1)continue;let i=e.pos.x-t.pos.x,n=e.pos.z-t.pos.z,r=Math.hypot(i,n);if(r<.4){let a=r>.001?i/r:1,o=r>.001?n/r:0,l=t.pos.x+a*.45,c=t.pos.z+o*.45;(!e.walking||this.grid.free(l,c))&&(e.pos.x=l,e.pos.z=c),e.state==="block"&&(e.state="roam",e.roamWalkT=.8),e.spinOut(a,o,"bump"),this.audio.bonk(e.pan||0)}}for(let e=0;e<this.gulls.length;e++)for(let i=e+1;i<this.gulls.length;i++){let n=this.gulls[e],r=this.gulls[i];if(n.carrying||r.carrying||Math.abs(n.pos.y-r.pos.y)>.35)continue;let a=r.pos.x-n.pos.x,o=r.pos.z-n.pos.z,l=Math.hypot(a,o);if(l>=.38)continue;let c=l>.001?a/l:1,h=l>.001?o/l:0,d=(.4-l)/2,u=(g,_)=>{let m=g.pos.x+c*d*_,p=g.pos.z+h*d*_;(!g.walking||this.grid.free(m,p))&&(g.pos.x=m,g.pos.z=p)};u(n,-1),u(r,1),(Math.hypot(n.vx-r.vx,n.vz-r.vz)>1||n.state==="chase"||r.state==="chase")&&n.spinOut(-c,-h,"bump")|r.spinOut(c,h,"bump")&&this.audio.bonk(((n.pan||0)+(r.pan||0))/2)}}teachingGull(t,e,i,n){let r=i?this.gulls.findIndex(c=>c.plan.walk):-1;if(r<0&&!this.tut.done.has("mine")&&(r=e.indexOf(Math.min(...e))),r<0)return;let a=this.gulls[r],o=a.plan,l=.3;if(this.spotAt[r]=l,a.fixedSpot=!0,o.walk&&o.fromGround)a.walkScale=te.clamp(o.walkLen/Math.max(.5,t-l)/n,.35,1);else if(o.walk){a.flyScale=1.5;let c=Math.hypot(o.land[0]-a.pos.x,o.land[1]-a.pos.z)/(this.cruise*1.5)+.6,h=Math.max(.5,t-l-c);a.walkScale=te.clamp(o.walkLen/h/n,.35,1)}else{let c=Math.hypot(this.item.pos.x-a.pos.x,this.item.pos.z-a.pos.z)/this.cruise;a.flyScale=te.clamp(c/Math.max(.5,t-l),.35,1)}}planGulls(t,e,i,n,r){let a=this.M;this.toItem=this.grid.flood(t,e);let o=this.gulls.map(h=>h.walking&&this.groundPlan(h,t,e,i)||this.walkPlan(h,t,e,i));this.toItem=null;for(let h of this.gulls)h.plan={walk:!1};if(n===1||n===2)return;let l=this.gulls.map((h,d)=>d).sort(()=>Math.random()-.5);if(r){let h=l.find(d=>o[d]);h!==void 0&&(this.gulls[h].plan=o[h]);return}for(let h of l)o[h]&&Math.random()<(o[h].fromGround?.75:a.walkChance)&&(this.gulls[h].plan=o[h]);let c=(this.tier.dive||0)*(this.mode==="little"?.6:1);for(let h of this.gulls)!h.plan.walk&&!h.walking&&Math.random()<c&&(h.plan.dive=!0)}groundPlan(t,e,i,n){let r=this.toItem?this.grid.routeTo(this.toItem,t.pos.x,t.pos.z):this.grid.path(t.pos.x,t.pos.z,e,i);if(!r||!r.length)return null;let a=r[r.length-1];if(Math.hypot(a[0]-e,a[1]-i)>.3)return null;let o=this.grid.length(t.pos.x,t.pos.z,r);return o>7?null:{walk:!0,fromGround:!0,path:r,walkLen:o,straight:Math.hypot(e-t.pos.x,i-t.pos.z),walkSpeed:n}}walkPlan(t,e,i,n){let r=this.grid,a=this.world,o=Math.hypot(t.pos.x-e,t.pos.z-i),l=(t.pos.x-e)/o,c=(t.pos.z-i)/o;for(let h of[4,3.5,4.5,3,5,2.5,5.5])for(let d of[0,.35,-.35]){let u=Math.cos(d),f=Math.sin(d),g=e+(l*u-c*f)*h,_=i+(c*u+l*f)*h;if(!r.free(g,_)||a.coast(g,_)<.5||a.gullBlocks.some(b=>b.on()&&Math.hypot(g-b.x,_-b.z)<b.r+.3))continue;let m=this.toItem?r.routeTo(this.toItem,g,_):r.path(g,_,e,i);if(!m||!m.length)continue;let p=m[m.length-1];if(Math.hypot(p[0]-e,p[1]-i)>.3)continue;let M=r.length(g,_,m);if(!(M>8))return{walk:!0,land:[g,_],path:m,walkLen:M,walkSpeed:n}}return null}grab(t){if(this.item.state!=="ready")return;let e=this.item;e.state="taken",t.carrying=e.m.root,e.m.shadow.visible=!1,t.takeOff(),t.state="away",t.say("MINE!"),setTimeout(()=>this.audio.laugh(t.voice,t.pan||0,t.i),450);for(let n of this.gulls)n!==t&&(n.state==="chase"||n.state==="roam"||n.state==="block")&&n.goHome();this.kid.stop();let i=!!this.luck;this.kid.setMood(i?"shrug":"wave",1.6),this.streak++,i||(this.d=Math.max(0,this.d-this.M.loss)),this.hud.score(this.kidScore,this.streak),this.phase="after",this.streak>=3?(this.wait=3.2,this.endKind="lost",setTimeout(()=>this.audio.beachLost(),900)):this.wait=2.4}caught(){let t=this.item;t.state="held",t.m.shadow.visible=!1,this.kid.stop(),this.kid.holding=t.m.root,this.kid.setMood("cheer",1.3),this.audio.catchIt(),this.fx.burst(t.pos.x,t.pos.y+.6,t.pos.z,26);for(let e of this.gulls)(e.state==="chase"||e.state==="roam"||e.state==="block")&&e.state==="chase"&&(e.goHome(),Math.random()<.5&&setTimeout(()=>this.audio.gullCall(e.voice*.9,e.pan||0,.5,e.i),300));if(this.kidScore++,this.streak=0,this.d=Math.min(1,this.d+this.M.win),this.hud.score(this.kidScore,0),this.phase="after",this.kidScore>=3){this.wait=3.6,this.endKind="won",setTimeout(()=>{this.audio.beachWon(),this.kid.setMood("dance",2.4),this.fx.burst(this.kid.pos.x,this.kid.pos.y+1,this.kid.pos.z,60)},1200);for(let e of this.gulls)setTimeout(()=>{e.takeOff(),e.state="cheer"},1400)}else this.wait=2}toggleAt(t){let e=null,i=1e9,n=new N;for(let r of this.world.toggles){let a=r.tapR;if((r.kind==="bridge"||r.kind==="gate")&&r.on)continue;r.kind==="umbrella"&&!r.on&&(a=.75),n.set(r.tapX??r.x,r.y+(r.kind==="umbrella"?r.on?2.3:1.4:r.tapY),r.tapZ??r.z);let o=t.distanceToPoint(n);o<a&&o<i&&(i=o,e=r)}return e}flip(t){this.tipFresh||t.kind==="gate"&&this.kid&&Math.hypot(this.kid.pos.x-t.x,this.kid.pos.z-t.z)<.6||this.waitsForGull||this.waitsForToggle&&t.kind!==this.wantToggle||(this.paused&&!this.waitsForToggle&&this.onWalk(),t.on=!t.on,t.settled=!1,this.audio.toggle(t.kind,t.on),this.tapped=!0,t.kind==="umbrella"&&this.learned("umbrella","shield","dive","diveShield"),(t.kind==="bridge"||t.kind==="gate")&&this.learned(t.kind),t.hint&&(t.hint.visible=!1),t.kind==="umbrella"&&this.fx.burst(t.x,t.y+2.2,t.z,8))}makeHints(){for(let e of this.hints)this.scene.remove(e),e.material.dispose();this.hints=[];let t=this.hintGeo||(this.hintGeo=new tn(.55,.68,40).rotateX(-Math.PI/2));for(let e of this.world.toggles){let i=new $t(t,new Ee({color:16774864,transparent:!0,opacity:0,depthWrite:!1})),n=e.tapX??e.x,r=e.tapZ??e.z;i.position.set(n,Math.max(this.world.heightAt(n,r),0)+.04,r),e.kind==="umbrella"&&i.scale.setScalar(1.2),i.renderOrder=3,e.hint=i,this.scene.add(i),this.hints.push(i)}}update(t,e,{playing:i,ending:n}){let r=this.item;if(this.tut.active&&this.phase!=="beachEnd"&&!this.tut.round&&!this.kid.moving&&this.teach("walk",()=>new N(this.kid.pos.x-1.3,this.kid.pos.y,this.kid.pos.z-1.3)),this.tut.step&&(this.tut.shown=(this.tut.shown||0)+t),this.paused)return;this.clock=(this.clock||0)+t,this.kid.avoid=this.gulls.filter(o=>o.spinT<=0&&!o.carrying&&(o.walking||o.pos.y-this.world.groundAt(o.pos.x,o.pos.z)<1)).map(o=>o.pos);let a={world:this.world,item:r,kid:this.kid,gulls:this.gulls,wind:this.level.wind,cruise:this.cruise||3.5,speedScale:1,center:this.kid.pos,grab:o=>this.grab(o)};for(let o of this.gulls){if(a.speedScale=1,o.state==="chase"&&this.M.rubber&&this.kid.moving&&r.state==="ready"){let l=this.kid.remaining()/nn+.2,c=o.timeLeft(r,a.cruise);c<l*this.M.rubber&&(a.speedScale=te.clamp(c/(l*this.M.rubber),.55,1))}if(o.update(t,e,a),this.running&&this.poopTick(o,t),o.spun&&(this.fx.burst(o.pos.x,o.pos.y+.1,o.pos.z,o.spun==="shoo"?8:12,16513780),o.spun=null),o.walking&&o.spinT<=0&&(o.vx||o.vz)){let l=this.poop.splatAt(o.pos.x,o.pos.z,.22);l&&(this.poop.smear(l),o.spinOut(o.vx,o.vz,"slip"),this.audio.slip())}o.state==="block"&&o.walking&&this.phase==="round"&&this.teach("blocker",()=>o.pos,!0)}this.contacts();for(let o of this.poop.update(t,this.kid))if(o.kind==="kid")(!this.kid.mood||this.kid.mood==="wipe")&&this.kid.setMood("wipe",1),setTimeout(()=>this.audio.yuck(),150),this.setback(1.2);else if(o.kind==="splat"){let l=this.poop.splats[this.poop.splats.length-1];l&&this.teach("poop",()=>new N(l.x,l.y,l.z),!0)}if(!this.kid.busy&&this.kid.moving&&this.kid.speed>.5){let o=this.poop.splatAt(this.kid.pos.x,this.kid.pos.z,.3);o&&(this.poop.smear(o),this.kid.slip(),this.audio.slip(),this.setback(1))}if(r.m){if(r.t+=t,r.state==="pop"){let o=Math.min(1,r.t/.45);r.m.root.scale.setScalar(o<.7?o/.7*1.25:1.25-(o-.7)/.3*.25),o>=1&&(r.state="ready")}if((r.state==="pop"||r.state==="ready")&&(r.pos.y=r.ground+.38+Math.sin(e*3)*.06,r.m.root.position.copy(r.pos),r.m.spin.rotation.y+=t*1.8,r.m.spin.rotation.x=Math.sin(e*1.3)*.3,r.m.mat.emissiveIntensity=.8+.4*Math.sin(e*5)),r.state==="held"&&(r.m.spin.rotation.y+=t*6,!this.kid.mood)){let o=r.m.root.scale.x-t*3;o<=.02?this.clearItem():r.m.root.scale.setScalar(o)}r.state==="taken"&&(r.m.spin.rotation.y+=t*3)}for(let o of this.world.toggles)if(o.hint&&o.hint.visible){let l=(Math.sin(e*3)+1)/2;o.hint.material.opacity=this.tapped?0:.15+.4*l,o.hint.scale.setScalar((o.kind==="umbrella"?1.2:1)*(.9+.15*l))}if(this.running){if(this.phase==="round")this.roundT+=t,r.state==="ready"&&this.tut.round===1&&this.teach("item",()=>r.pos),this.gulls.forEach((o,l)=>{let c=o.fixedSpot?this.spotAt[l]:Math.min(this.reactAt[l],Math.max(this.M.minD,this.arriveAt[l]-(o.timeLeft(r,this.cruise)+.6)));if(o.state==="roam"&&this.roundT>=c&&r.state==="ready"&&(o.fixedSpot||o.pace(this.arriveAt[l]-this.roundT-.6,r,this.cruise),o.spot(r),this.tut.round>=2&&this.teach("mine",()=>o.pos),this.tier.shoo&&this.teach("shoo",()=>o.pos,!0),o.plan.walk&&this.teach("walker",()=>o.pos)),o.state==="chase"&&o.paced&&!o.diving&&!o.walking&&r.state==="ready"){let h=this.arriveAt[l]-this.roundT-(o.timeLeftNoSpin(r,this.cruise*o.flyScale)+.55);h<=0?(o.circleT=0,o.diving=!0):o.circleT=h}if(o.landedNow&&(o.landedNow=!1,this.teach("walker",()=>o.pos)),o.diveSeen){o.diveSeen=!1;let h=this.world.toggles.find(d=>d.kind==="umbrella");this.tut.done.has("dive")?h&&this.teach("diveShield",()=>new N(h.x,h.y+1.4,h.z),!0):this.teach("dive",()=>o.pos,!0)}}),r.state==="ready"&&Math.hypot(this.kid.pos.x-r.pos.x,this.kid.pos.z-r.pos.z)<.55&&this.caught();else if(this.phase==="after"&&(this.wait-=t,this.wait<=0)){if(this.endKind){let o=this.endKind;this.endKind=null,this.assist=o==="lost"?Math.min(3,this.assist+.7):Math.max(0,this.assist-.7),this.phase="beachEnd",this.hud.fade(()=>this.loadBeach(o==="won"?this.beach+1:this.beach))}else if(!i||n)this.phase="over";else{for(let o of this.gulls)o.state==="block"&&o.goHome();if(this.afterT=(this.afterT||0)+t,this.afterT>5)for(let o of this.gulls)o.state!=="roam"&&!o.carrying&&o.spinT<=0&&o.goHome()}if(this.phase==="after"&&!this.endKind&&i&&!n&&this.wait<=0&&this.gulls.every(o=>o.state==="roam")){let o=this.tut.active&&this.tut.round===2&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on),l=null,c=this.tier.aim&&!this.tut.done.has("shield")&&this.world.toggles.find(h=>h.kind==="umbrella"&&!h.on);o&&this.teach("umbrella",()=>new N(o.x,o.y+1.4,o.z))||c&&this.teach("shield",()=>new N(c.x,c.y+1.4,c.z),!0)||!this.tut.active&&(l=this.nextIntro())&&this.teach(l[0],l[1],!0)||(this.afterT=0,this.spawn())}}if(n&&this.phase==="round"&&r.state==="ready"){this.clearItem();for(let o of this.gulls)o.goHome();this.phase="over"}}}placeBubbles(t,e,i){for(let n of this.gulls)n.placeBubble(t,e,i);this.coach.place(t,e,i)}};var rl=64,Xd=.3,ph={sand:16774864,wood:16769899,soft:15980442,water:3114696,mud:5913118},al=class{constructor(t,e){this.world=e;let i=new dr(.06,10).rotateX(-Math.PI/2);this.mat=new Ee({transparent:!0,opacity:0,depthWrite:!1}),this.mesh=new gn(i,this.mat,rl),this.mesh.count=0,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1;for(let n=0;n<rl;n++)this.mesh.setColorAt(n,new Mt(ph.sand));t.add(this.mesh),this.dist=new Float32Array(rl),this.total=0,this.t=9,this.m4=new Ot,this.c=new Mt}show(t,e,i){let n=this.world,r=0,a=0,o=t,l=e,c=Xd*.8;for(let h of i){let d=h[0]-o,u=h[1]-l,f=Math.hypot(d,u);for(;c<=a+f&&r<rl;){let g=(c-a)/f,_=o+d*g,m=l+u*g,p=n.speedAt(_,m)<.9?1.35:1;this.m4.makeScale(p,1,p).setPosition(_,Math.max(n.groundAt(_,m),0)+.035,m),this.mesh.setMatrixAt(r,this.m4),this.mesh.setColorAt(r,this.c.setHex(ph[n.groundKind(_,m)]||ph.sand)),this.dist[r++]=c,c+=Xd}a+=f,o=h[0],l=h[1]}this.mesh.count=r,this.total=a,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),this.t=0}hide(){this.mesh.count=0,this.t=9}update(t,e,i){if(!this.mesh.count)return;this.t+=t;let n=this.total-e,r=0;for(;r<this.mesh.count&&this.dist[r]<n+.15;)r++;if(r&&i){let o=this.mesh.count-r;for(let l=0;l<o;l++)this.mesh.getMatrixAt(l+r,this.m4),this.mesh.setMatrixAt(l,this.m4),this.mesh.getColorAt(l+r,this.c),this.mesh.setColorAt(l,this.c),this.dist[l]=this.dist[l+r];this.mesh.count=o,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}let a=this.t<.25?this.t/.25*.9:Math.max(.55,.9-(this.t-.25)*.3);this.mat.opacity=i?a:Math.max(0,this.mat.opacity-t*2.5),!i&&this.mat.opacity<=0&&this.hide()}};var W_={squawk:7,"step-sand":5,"step-wood":5,waves:0,catch:0,"beach-won":0,"beach-lost":0,"item-pop":0,tap:0,"umbrella-open":0,"umbrella-fold":0,gate:0,"bridge-thump":0},Or=[[0,1],[2,5],[3,4,6]],X_={"item-pop":.25,tap:.09,catch:.5,"beach-won":2,"beach-lost":2,"umbrella-open":.15,"umbrella-fold":.15,gate:.2,"bridge-thump":.3,squawk:.25,"step-sand":.07,"step-wood":.07},q_={squawk:3,"step-sand":3,"step-wood":2},ol=class{constructor(){this.ctx=null,this.volume=.55,this.buf={},this.turn=0,this.turns=[0,0,0],this.lastFlap=0,this.lastStep=-1,this.bags={},this.lastTake={},this.lastAt={},this.playing={},this.toneAt=new Map}gate(t,e,i=2,n=.3){let r=this.ctx.currentTime;if(r-(this.lastAt[t]??-9)<e)return!1;let a=(this.live||(this.live={}))[t]=(this.live[t]||[]).filter(o=>o>r);return a.length>=i?!1:(a.push(r+n),this.lastAt[t]=r,!0)}take(t,e){let i=this.bags[t];return(!i||!i.length)&&(i=this.bags[t]=[...Array(e).keys()].sort(()=>Math.random()-.5),e>1&&i[i.length-1]===this.lastTake[t]&&i.unshift(i.pop())),this.lastTake[t]=i.pop()}unlock(){try{if(!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;this.ctx=new t,this.build(),this.load()}this.ctx.state!=="running"&&this.ctx.resume()}catch{}}get ready(){return!!this.ctx}suspend(){try{this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}catch{}}resume(){try{this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}catch{}}setVolume(t){this.volume=t,this.master&&this.master.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.2)}build(){let t=this.ctx;this.limiter=t.createDynamicsCompressor(),this.limiter.threshold.value=-16,this.limiter.knee.value=10,this.limiter.ratio.value=8,this.limiter.attack.value=.005,this.limiter.release.value=.25,this.master=t.createGain(),this.master.gain.value=0,this.master.connect(this.limiter).connect(t.destination),this.master.gain.setTargetAtTime(this.volume*.8,t.currentTime,.3);let e=t.sampleRate*2,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let a=0;a<e;a++)n[a]=Math.random()*2-1;this.noise=i,this.seaG=t.createGain(),this.seaG.gain.value=0,this.seaG.connect(this.master);let r=t.createBufferSource();r.buffer=i,r.loop=!0,this.windF=t.createBiquadFilter(),this.windF.type="bandpass",this.windF.frequency.value=500,this.windF.Q.value=.7,this.windG=t.createGain(),this.windG.gain.value=0,r.connect(this.windF).connect(this.windG).connect(this.master),r.start()}load(){let t=new URL("sfx/",document.baseURI);for(let[e,i]of Object.entries(W_)){let n=i?Array.from({length:i},(r,a)=>`${e}-${a+1}`):[e];for(let r of n)fetch(new URL(r+".mp3",t)).then(a=>a.ok?a.arrayBuffer():Promise.reject(a.status)).then(a=>new Promise((o,l)=>this.ctx.decodeAudioData(a,o,l))).then(a=>{(this.buf[e]=this.buf[e]||[]).push(a),e==="waves"&&this.startSea()}).catch(()=>{})}}startSea(){let t=this.ctx,e=t.createBufferSource();e.buffer=this.buf.waves[0],e.loop=!0,e.connect(this.seaG),e.start(),this.seaG.gain.setTargetAtTime(.5,t.currentTime,2)}setWind(t){this.ctx&&this.windG.gain.setTargetAtTime(t?.05:0,this.ctx.currentTime,1.2)}windTick(t){this.ctx&&this.windG.gain.value>.001&&this.windF.frequency.setTargetAtTime(380+260*Math.sin(t*.37)+120*Math.sin(t*1.3),this.ctx.currentTime,.3)}play(t,{vol:e=1,rate:i=1,pan:n=0,pick:r=-1,lp:a=0,key:o=t}={}){if(!this.ctx||this.ctx.state!=="running")return!0;let l=this.buf[t];if(!l||!l.length)return!1;let c=this.ctx,h=c.currentTime;if(h-(this.lastAt[o]??-9)<(X_[t]??.05))return!0;let d=this.playing[t]=(this.playing[t]||[]).filter(m=>m>h);if(d.length>=(q_[t]??2))return!0;this.lastAt[o]=h;let u=r>=0?r%l.length:this.take(t,l.length);r>=0&&(this.lastTake[t]=u);let f=c.createBufferSource();f.buffer=l[u],f.playbackRate.value=i*(.97+Math.random()*.06);let g=c.createGain();g.gain.value=e*(.88+Math.random()*.12),d.push(h+(l[u].duration||1)/f.playbackRate.value);let _=f;if(a){let m=c.createBiquadFilter();m.type="lowpass",m.frequency.value=a,_.connect(m),_=m}if(c.createStereoPanner){let m=c.createStereoPanner();m.pan.value=n,_.connect(m),_=m}return _.connect(g).connect(this.master),f.start(),!0}voiceOf(t){return Or[(t%Or.length+Or.length)%Or.length]}nextSquawk(t){let e=this.voiceOf(t),i=t%Or.length;return e[this.turns[i]++%e.length]}mine(t=1,e=0,i=0){if(!this.ctx)return;let n=this.nextSquawk(i);this.play("squawk",{vol:.9,rate:t*(.97+Math.random()*.06),pan:e,pick:n,key:"squawk"+i})||this.synthMine(t,e)}gullCall(t=1,e=0,i=.35,n=0){if(!this.ctx)return;let r=this.voiceOf(n);this.play("squawk",{vol:i*.6,rate:t*(.92+Math.random()*.1),pan:e,lp:2600,pick:this.nextSquawk(n),key:"squawk"+n})}laugh(t=1,e=0,i=0){this.ctx&&(this.play("squawk",{vol:.75,rate:t*1.12,pan:e,pick:this.nextSquawk(i),key:"squawk"+i})||this.synthMine(t*1.2,e))}flap(t=.3,e=0){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx,n=i.currentTime;if(n-this.lastFlap<.07)return;this.lastFlap=n;let r=i.createBufferSource();r.buffer=this.noise;let a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=420+Math.random()*180,a.Q.value=.9;let o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.12*t+1e-4,n+.03),o.gain.exponentialRampToValueAtTime(1e-4,n+.14);let l=r.connect(a);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=e,l=l.connect(c)}l.connect(o).connect(this.master),r.start(n,Math.random()*1.5,.16)}synthMine(t=1,e=0){let i=this.ctx,n=i.currentTime+.01,r=.55,a=i.createOscillator();a.type="sawtooth";let o=[[0,620],[.15,820],[.35,760],[r,560]];a.frequency.setValueAtTime(o[0][1]*t,n);for(let[u,f]of o.slice(1))a.frequency.linearRampToValueAtTime(f*t,n+u);let l=i.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.25,n+.05),l.gain.linearRampToValueAtTime(1,n+.12),l.gain.setValueAtTime(1,n+.34),l.gain.linearRampToValueAtTime(.4,n+.42),l.gain.linearRampToValueAtTime(1e-4,n+r);let c=i.createGain();c.gain.value=.22;let h=[{q:8,g:1,pts:[[0,280],[.07,280],[.16,850],[.28,850],[.38,380],[.5,300]]},{q:10,g:.6,pts:[[0,1100],[.16,1300],[.36,2300],[.5,1800]]},{q:12,g:.3,pts:[[0,2500],[.2,2700],[.45,3e3]]}];a.connect(l);for(let u of h){let f=i.createBiquadFilter();f.type="bandpass",f.Q.value=u.q,f.frequency.setValueAtTime(u.pts[0][1],n);for(let[_,m]of u.pts.slice(1))f.frequency.linearRampToValueAtTime(m,n+_);let g=i.createGain();g.gain.value=u.g,l.connect(f).connect(g).connect(c)}let d=c;if(i.createStereoPanner){let u=i.createStereoPanner();u.pan.value=e,d.connect(u),d=u}d.connect(this.master),a.start(n),a.stop(n+r+.05)}step(t="sand"){if(!this.ctx)return;t===!0&&(t="wood");let e=t==="wood",i=Math.random();if(t==="mud"){this.play("step-sand",{vol:.3,rate:.62+i*.08}),this.wet(380,.16,.22);return}if(t==="water"){this.wet(1600,.2,.16,"highpass"),this.tone(500+i*200,.08,.025,"sine",900);return}let n=e?.45:t==="soft"?.3:.4,r=(t==="soft"?.8:.95)+i*.12;this.play(e?"step-wood":"step-sand",{vol:n,rate:r})||this.tone(e?180:120,.05,.04,"triangle")}wet(t,e,i,n="lowpass"){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("wet"+n,.08,2,e))return;t*=.85+Math.random()*.3;let r=this.ctx,a=r.currentTime,o=r.createBufferSource();o.buffer=this.noise;let l=r.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(t,a),n==="lowpass"&&l.frequency.exponentialRampToValueAtTime(t*.4,a+e);let c=r.createGain();c.gain.setValueAtTime(1e-4,a),c.gain.exponentialRampToValueAtTime(i,a+.015),c.gain.exponentialRampToValueAtTime(1e-4,a+e),o.connect(l).connect(c).connect(this.master),o.start(a,Math.random()),o.stop(a+e+.02)}patter(t=0){this.ctx&&!this.play("step-sand",{vol:.16,rate:1.7+Math.random()*.2,pan:t})&&this.tone(240,.03,.02,"triangle")}pop(){this.ctx&&!this.play("item-pop",{vol:.7,rate:1.1})&&this.tone(660,.12,.12,"sine",990)}tap(){this.ctx&&!this.play("tap",{vol:.35})&&this.tone(520,.06,.06)}catchIt(){this.ctx&&!this.play("catch",{vol:.8})&&this.arp([523,659,784],.1)}beachWon(){this.ctx&&!this.play("beach-won",{vol:.85})&&this.arp([523,659,784,1046],.13)}beachLost(){this.ctx&&!this.play("beach-lost",{vol:.6})&&this.arp([523,440,392],.16)}toggle(t,e){if(!this.ctx)return;if(t==="bridge"){this.play("tap",{vol:.5,rate:.75})||this.tone(300,.1,.08);return}let i=t==="umbrella"?e?"umbrella-open":"umbrella-fold":t==="gate"?"gate":"bridge-thump";this.play(i,{vol:.6})||this.tone(e?440:330,.12,.1)}poopWhistle(t,e=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("whistle",.2,2,t))return;let i=this.ctx,n=i.currentTime,r=i.createOscillator(),a=i.createGain();r.type="sine",r.frequency.setValueAtTime(1500,n),r.frequency.exponentialRampToValueAtTime(420,n+t),a.gain.setValueAtTime(1e-4,n),a.gain.exponentialRampToValueAtTime(.07,n+.05),a.gain.setValueAtTime(.07,n+t*.8),a.gain.exponentialRampToValueAtTime(1e-4,n+t);let o=r.connect(a);if(i.createStereoPanner){let l=i.createStereoPanner();l.pan.value=e,o=o.connect(l)}o.connect(this.master),r.start(n),r.stop(n+t+.05)}splat(t=0,e=1){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("splat",.1,2,.2))return;let i=this.ctx,n=i.currentTime,r=i.createBufferSource();r.buffer=this.noise;let a=i.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(1800,n),a.frequency.exponentialRampToValueAtTime(300,n+.14);let o=i.createGain();o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(.35*e,n+.01),o.gain.exponentialRampToValueAtTime(1e-4,n+.18);let l=r.connect(a).connect(o);if(i.createStereoPanner){let c=i.createStereoPanner();c.pan.value=t,l=l.connect(c)}l.connect(this.master),r.start(n,Math.random()),r.stop(n+.2),this.tone(240,.12,.12*e,"sine",90)}diveWarn(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.gate("divewarn",.3,2,.5))return;let e=this.ctx,i=e.currentTime,n=e.createOscillator(),r=e.createGain();n.type="sine",n.frequency.setValueAtTime(700,i),n.frequency.exponentialRampToValueAtTime(1700,i+.45),r.gain.setValueAtTime(1e-4,i),r.gain.exponentialRampToValueAtTime(.06,i+.05),r.gain.exponentialRampToValueAtTime(1e-4,i+.5);let a=n.connect(r);if(e.createStereoPanner){let o=e.createStereoPanner();o.pan.value=t,a=a.connect(o)}a.connect(this.master),n.start(i),n.stop(i+.55)}diveDrop(t=0){if(!this.ctx||this.ctx.state!=="running"||!this.noise||!this.gate("divedrop",.3,2,.6))return;let e=this.ctx,i=e.currentTime,n=e.createBufferSource();n.buffer=this.noise;let r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.2,r.frequency.setValueAtTime(2400,i),r.frequency.exponentialRampToValueAtTime(500,i+.55);let a=e.createGain();a.gain.setValueAtTime(1e-4,i),a.gain.exponentialRampToValueAtTime(.16,i+.12),a.gain.exponentialRampToValueAtTime(1e-4,i+.6);let o=n.connect(r).connect(a);if(e.createStereoPanner){let l=e.createStereoPanner();l.pan.value=t,o=o.connect(l)}o.connect(this.master),n.start(i,Math.random()),n.stop(i+.65)}plip(){this.tone(900,.08,.06,"sine",1400)}slip(){this.splat(0,.7),this.tone(330,.5,.08,"triangle",990)}yuck(){!this.ctx||!this.gate("yuck",1.2,1,.5)||(this.tone(520,.18,.07,"triangle",300),setTimeout(()=>this.tone(440,.28,.06,"triangle",220),180))}bonk(t=0){this.tone(300,.12,.1,"sine",160),this.flap(.5,t)}hmm(t=0){!this.ctx||!this.gate("hmm",.35,1,.2)||(this.tone(1200,.07,.035,"triangle",1500),setTimeout(()=>this.tone(1500,.07,.035,"triangle",1700),90))}tone(t,e,i=.1,n="sine",r=0){if(!this.ctx||this.ctx.state!=="running")return;let a=this.ctx,o=a.currentTime,l=Math.round(t/20)+n+Math.round(r/40);if(o-(this.toneAt.get(l)??-9)<.06)return;this.toneAt.set(l,o),this.toneAt.size>200&&this.toneAt.clear(),t*=.98+Math.random()*.04,r&&(r*=.98+Math.random()*.04);let c=a.createOscillator(),h=a.createGain();c.type=n,c.frequency.setValueAtTime(t,o),r&&c.frequency.exponentialRampToValueAtTime(r,o+e),h.gain.setValueAtTime(1e-4,o),h.gain.exponentialRampToValueAtTime(i,o+.01),h.gain.exponentialRampToValueAtTime(1e-4,o+e),c.connect(h).connect(this.master),c.start(o),c.stop(o+e+.02)}arp(t,e){t.forEach((i,n)=>setTimeout(()=>this.tone(i,.25,.12,"triangle"),n*e*1e3))}};var Y_='<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1 6.1 20.3l1.3-6.5L2.5 9.3l6.6-.8z" fill="#ffd23f" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/></svg>',Z_='<svg viewBox="0 0 40 40"><ellipse cx="20" cy="14" rx="17" ry="5" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><path d="M10 14 q10 -14 20 0" fill="#ffcc00" stroke="#2a2118" stroke-width="2.5"/><circle cx="20" cy="24" r="11" fill="#f1c19a" stroke="#2a2118" stroke-width="2.5"/><circle cx="16" cy="23" r="1.8" fill="#2a2118"/><circle cx="24" cy="23" r="1.8" fill="#2a2118"/><path d="M16 28 q4 3 8 0" fill="none" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',qd='<svg viewBox="0 0 40 40"><circle cx="19" cy="21" r="12" fill="#fbfaf4" stroke="#2a2118" stroke-width="2.5"/><path d="M28 20 l10 2 -10 5z" fill="#ffc21a" stroke="#2a2118" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="17" r="2" fill="#2a2118"/><path d="M19 13 l6 2" stroke="#2a2118" stroke-width="2" stroke-linecap="round"/></svg>',J_=`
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
`,ll=class{constructor(){let t=document.createElement("style");t.textContent=J_,document.head.appendChild(t);let e=document.createElement("div");e.id="hud",e.innerHTML=`<div class="side"><div class="face">${Z_}</div>${('<div class="slot kid">'+Y_+"</div>").repeat(3)}</div>
      <div class="mid"></div>
      <div class="side">${('<div class="slot gull">'+qd+"</div>").repeat(3)}<div class="face">${qd}</div></div>`,document.body.appendChild(e),this.kidSlots=[...e.querySelectorAll(".slot.kid")],this.gullSlots=[...e.querySelectorAll(".slot.gull")],this.dots=document.createElement("div"),this.dots.id="dots",document.body.appendChild(this.dots),this.fadeEl=document.createElement("div"),this.fadeEl.id="fade",document.body.appendChild(this.fadeEl)}score(t,e){this.kidSlots.forEach((i,n)=>i.classList.toggle("on",n<t)),this.gullSlots.forEach((i,n)=>i.classList.toggle("on",n<e))}beach(t,e){this.dots.innerHTML="";for(let i=0;i<e;i++){let n=document.createElement("i");i===t?n.className="on":i<t&&(n.className="done"),this.dots.appendChild(n)}}fade(t){this.fadeEl.classList.add("on"),setTimeout(()=>{t(),setTimeout(()=>this.fadeEl.classList.remove("on"),120)},600)}},cl=class{constructor(t){this.scene=t,this.rings=[],this.parts=[];let e=300;this.N=e,this.geo=new oe,this.p=new Float32Array(e*3),this.c=new Float32Array(e*3),this.v=new Float32Array(e*3),this.life=new Float32Array(e),this.geo.setAttribute("position",new he(this.p,3)),this.geo.setAttribute("color",new he(this.c,3)),this.points=new lr(this.geo,new As({size:9,sizeAttenuation:!1,vertexColors:!0,transparent:!0,depthWrite:!1})),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.next=0;for(let i=0;i<e;i++)this.p[i*3+1]=-99;this.colors=[16765503,16740193,6273264,8376719,11967728,16747069].map(i=>new Mt(i))}setSize(t){this.points.material.size=t}ring(t,e,i){this.ringGeo||(this.ringGeo=new tn(.3,.42,40).rotateX(-Math.PI/2));let n=new $t(this.ringGeo,new Ee({color:16776168,transparent:!0,opacity:.9,depthWrite:!1}));n.position.set(t,e,i),n.renderOrder=3,this.scene.add(n),this.rings.push({m:n,t:0})}burst(t,e,i,n,r=null){for(let a=0;a<n;a++){let o=this.next++%this.N,l=Math.random()*Math.PI*2,c=1.2+Math.random()*2.2;this.p[o*3]=t,this.p[o*3+1]=e,this.p[o*3+2]=i,this.v[o*3]=Math.cos(l)*c*.6,this.v[o*3+1]=2.5+Math.random()*2.5,this.v[o*3+2]=Math.sin(l)*c*.6;let h=r!==null?(this._c||(this._c=new Mt)).set(r):this.colors[a%this.colors.length];this.c[o*3]=h.r,this.c[o*3+1]=h.g,this.c[o*3+2]=h.b,this.life[o]=1.1+Math.random()*.6}}update(t){for(let i=this.rings.length-1;i>=0;i--){let n=this.rings[i];n.t+=t;let r=1+n.t*5;n.m.scale.set(r,1,r),n.m.material.opacity=Math.max(0,.9-n.t*1.3),n.t>.7&&(this.scene.remove(n.m),n.m.material.dispose(),this.rings.splice(i,1))}let e=!1;for(let i=0;i<this.N;i++)this.life[i]<=0||(e=!0,this.life[i]-=t,this.v[i*3+1]-=7*t,this.p[i*3]+=this.v[i*3]*t,this.p[i*3+1]+=this.v[i*3+1]*t,this.p[i*3+2]+=this.v[i*3+2]*t,this.life[i]<=0&&(this.p[i*3+1]=-99));(e||this.wasAny)&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0),this.wasAny=e}};var Bi={day:{sun:"#fff3df",sunI:2.2,elev:55,sky:"#dfeeff",ground:"#c9b48a",hemiI:1.4,bg:"#bfe3f5",tint:"#ffffff"},golden:{sun:"#ffc46b",sunI:2,elev:25,sky:"#ffd9a8",ground:"#b08060",hemiI:1.1,bg:"#f6c98f",tint:"#fff0d8"},dusk:{sun:"#ff7a4a",sunI:.6,elev:6,sky:"#5a5f9a",ground:"#3a2f3a",hemiI:.9,bg:"#4a4f7e",tint:"#b9b2d8"}};for(let s of Object.values(Bi))for(let t of["sun","sky","ground","bg","tint"])s[t]=new Mt(s[t]);var mh=120,Br=25,hl=class{constructor(t,e){this.scene=t,this.size=e,this.hemi=new yr(14675711,13218954,1.4),t.add(this.hemi),this.sun=new Mr(16774111,2.2),this.sun.castShadow=!0;let i=this.sun.shadow;i.mapSize.set(2048,2048),i.bias=-6e-4,i.normalBias=.02;let n=i.camera;n.left=-10,n.right=10,n.top=10,n.bottom=-10,n.near=.5,n.far=60,t.add(this.sun),t.add(this.sun.target),this.bg=new Mt,this.tint=new Mt(1,1,1),this.focus=new N,this.sessionLength=600,this.reset()}reset(){this.elapsed=0,this.running=!1,this.over=!1,this.sunrise=1,this.mix=0}start(){this.running=!0}setFocus(t,e){this.focus.set(t,0,e)}update(t){this.running&&!this.over&&!this.paused&&(this.elapsed+=t),this.sunrise<1&&(this.sunrise=Math.min(1,this.sunrise+t/4));let e=this.sessionLength-this.elapsed,i,n,r;e>mh?(i=Bi.day,n=Bi.day,r=0):e>Br?(i=Bi.day,n=Bi.golden,r=1-(e-Br)/(mh-Br),r=r*r*(3-2*r)):(i=Bi.golden,n=Bi.dusk,r=1-Math.max(0,e)/Br,r=r*r*(3-2*r)),e<=0&&!this.over&&(this.over=!0,this.justEnded=!0),this.mix=e>mh?0:e>Br?.5*r:.5+.5*r;let a=_=>i[_].clone().lerp(n[_],r),o=_=>i[_]+(n[_]-i[_])*r,l=this.sunrise,c=(_,m)=>l<1?Bi.dusk[m].clone().lerp(_,l):_,h=(_,m)=>l<1?Bi.dusk[m]+(_-Bi.dusk[m])*l:_;this.sun.color.copy(c(a("sun"),"sun")),this.sun.intensity=h(o("sunI"),"sunI"),this.hemi.color.copy(c(a("sky"),"sky")),this.hemi.groundColor.copy(c(a("ground"),"ground")),this.hemi.intensity=h(o("hemiI"),"hemiI"),this.bg.copy(c(a("bg"),"bg")),this.tint.copy(c(a("tint"),"tint"));let d=te.degToRad(h(o("elev"),"elev")),u=te.degToRad(-35+40*this.mix),f=25,g=this.focus;return this.sun.position.set(g.x+Math.cos(d)*Math.sin(u)*f,Math.sin(d)*f,g.z+Math.cos(d)*Math.cos(u)*f),this.sun.target.position.copy(g),this.sun.target.updateMatrixWorld(),this.mix>0&&!this.over||l<1}};var $_=`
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
`,K_=`<svg viewBox="0 0 300 300" aria-hidden="true">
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
</svg>`,ul=class{constructor(){let t=document.createElement("style");t.textContent=$_,document.head.appendChild(t);let e=this.el=document.createElement("div");e.className="goodnight",e.hidden=!0,e.setAttribute("role","img"),e.setAttribute("aria-label","All done for today. Time to stop."),e.innerHTML='<div class="glow"></div>'+K_,document.body.appendChild(e),this.timer=null}show(t=1500){clearTimeout(this.timer),this.el.hidden=!1,this.timer=setTimeout(()=>this.el.classList.add("on"),t)}hide(){clearTimeout(this.timer),this.el.classList.remove("on"),this.timer=setTimeout(()=>{this.el.hidden=!0},2500)}};var Yd="mine.v1",dl=class{constructor(){this.data={minutes:10,volume:.55,mode:"little"};try{let t=localStorage.getItem(Yd);t&&Object.assign(this.data,JSON.parse(t))}catch{}}save(){try{localStorage.setItem(Yd,JSON.stringify(this.data))}catch{}}},j_=`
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
`,fl=class{constructor(t,e){this.store=t,this.actions=e;let i=document.createElement("style");i.textContent=j_,document.head.appendChild(i);let n=this.el=document.createElement("div");n.id="parent",n.innerHTML=`<div class="card" role="dialog" aria-label="Grown-up settings">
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
    </div>`,document.body.appendChild(n);for(let r of["pointerdown","touchstart","wheel"])n.addEventListener(r,a=>a.stopPropagation(),{passive:!0});n.addEventListener("pointerdown",r=>{r.target===n&&this.close()}),n.querySelectorAll(".seg").forEach(r=>r.addEventListener("click",a=>{let o=a.target.closest("button");if(!o)return;let l=r.dataset.k,c=o.dataset.v;l!=="mode"&&(c=Number(c)),this.store.data[l]=c,this.store.save(),this.actions.setting(l,c),this.refresh()})),n.querySelectorAll("[data-a]").forEach(r=>r.addEventListener("click",()=>{let a=r.dataset.a;a!=="close"&&this.actions[a](),this.close()}))}refresh(){this.el.querySelectorAll(".seg").forEach(e=>{let i=String(this.store.data[e.dataset.k]);e.querySelectorAll("button").forEach(n=>n.classList.toggle("on",n.dataset.v===i))});let t=this.actions.info?this.actions.info():"";this.el.querySelector(".dbg").textContent=t}get isOpen(){return this.el.classList.contains("open")}open(){this.refresh(),this.el.classList.add("open")}close(){this.el.classList.remove("open")}};var Q_=`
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
`,ty=`<svg viewBox="0 0 320 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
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
</svg>`,pl=class s{constructor(t){let e=document.createElement("style");e.textContent=Q_,document.head.appendChild(e);let i=document.querySelector?document.querySelector(".turnme"):null;i||(i=document.createElement("div"),i.className="turnme",i.innerHTML=ty+"<p>Turn sideways to play</p>",document.body.appendChild(i)),i.classList.remove("early"),this.el=i;for(let r of["pointerdown","touchstart","wheel"])i.addEventListener(r,a=>a.stopPropagation(),{passive:!0});this.on=!1;let n=()=>this.check();window.addEventListener("resize",n),window.addEventListener("orientationchange",()=>setTimeout(n,250)),this.check(),this.onChange=t}static wants(t,e){return(typeof matchMedia!="function"||matchMedia("(pointer: coarse)").matches)&&e>t*1.1&&Math.min(t,e)<600}check(){let t=s.wants(window.innerWidth,window.innerHeight);t!==this.on&&(this.on=t,this.el.classList.toggle("on",t),this.onChange&&this.onChange(t))}};var ey=`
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
`,iy=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M5 12V5h7M27 12V5h-7M5 20v7h7M27 20v7h-7"/></svg>`,ny=`<svg viewBox="0 0 32 32" fill="none" stroke="#2a2118" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
  <path d="M12 5v7H5M20 5v7h7M12 27v-7H5M20 27v-7h7"/></svg>`,Re=document,sy=()=>Re.fullscreenElement||Re.webkitFullscreenElement||null,Jd=()=>{let s=Re.documentElement;return!!(s&&(s.requestFullscreen||s.webkitRequestFullscreen))},Zd=()=>Jd()&&Re.fullscreenEnabled!==!1&&Re.webkitFullscreenEnabled!==!1,ry=()=>{try{return window.top!==window.self}catch{return!0}},ml=class{constructor(){let t=Re.createElement("style");t.textContent=ey,Re.head.appendChild(t);let e=this.btn=Re.createElement("button");e.id="fsBtn",e.setAttribute("aria-label","Full screen");let i=this.pop=Re.createElement("div");i.id="fsPop",i.setAttribute("role","status"),Re.body.appendChild(e),Re.body.appendChild(i),this.count=0,this.timer=null,this.popTimer=null,this.away=!Zd()&&Jd()&&ry(),!Zd()&&!this.away&&e.classList.add("hide");for(let n of["pointerdown","touchstart","wheel"])e.addEventListener(n,r=>r.stopPropagation(),{passive:!0});e.addEventListener("click",n=>{n.preventDefault(),this.tap()});for(let n of["fullscreenchange","webkitfullscreenchange"])Re.addEventListener(n,()=>this.refresh());this.refresh()}get isFull(){return!!sy()}refresh(){let t=this.isFull;t&&!this.wasFull&&this.say("Full screen. Grown-ups: tap this button 5 times to leave.",0,!1),this.wasFull=t,this.btn.innerHTML=t?ny:iy,this.btn.classList.toggle("in",t),this.btn.setAttribute("aria-label",t?"Leave full screen (tap 5 times)":"Full screen"),t||(this.count=0,clearTimeout(this.timer))}tap(){if(!this.isFull){this.enter();return}if(this.count++,clearTimeout(this.timer),this.count>=5){this.count=0,this.say("Leaving full screen",0,!1),this.exit();return}let t=5-this.count;this.say(`Grown-ups: tap ${t} more ${t===1?"time":"times"} to leave full screen`,this.count,!0),this.timer=setTimeout(()=>{this.count=0},2500)}enter(){let t=Re.documentElement;if(this.away){let e=null;try{e=window.open(location.href,"_blank")}catch{e=null}this.say(e?"Opened the game on its own page. Tap this button there for full screen.":"Full screen works when the game is on its own page. Open its own link, then tap here.",0,!1);return}try{let e=t.requestFullscreen?t.requestFullscreen({navigationUI:"hide"}):t.webkitRequestFullscreen();e&&e.then&&e.then(()=>{try{let i=screen.orientation;i&&i.lock&&i.lock("landscape").catch(()=>{})}catch{}}),e&&e.catch&&e.catch(()=>this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1))}catch{this.say("Full screen isn't allowed here. On an iPad, Add to Home Screen opens it full screen.",0,!1)}}exit(){try{let t=Re.exitFullscreen?Re.exitFullscreen():Re.webkitExitFullscreen&&Re.webkitExitFullscreen();t&&t.catch&&t.catch(()=>{})}catch{}}say(t,e,i){this.pop.innerHTML="";let n=Re.createElement("div");if(n.textContent=t,this.pop.appendChild(n),i){let r=Re.createElement("div");r.className="dots";for(let a=0;a<5;a++){let o=Re.createElement("i");a<e&&(o.className="on"),r.appendChild(o)}this.pop.appendChild(r)}this.pop.classList.add("on"),clearTimeout(this.popTimer),this.popTimer=setTimeout(()=>this.pop.classList.remove("on"),i?2500:3500)}};var Ml=s=>{window.__loadStep&&window.__loadStep(s)};Ml(.78);var Vi=Math.PI/4,zs=te.degToRad(40),Vs=new dl,Gi=document.getElementById("game"),mi=new Wo({canvas:Gi,antialias:!0,powerPreference:"high-performance"});mi.shadowMap.enabled=!0;mi.shadowMap.type=Gn;mi.shadowMap.autoUpdate=!1;mi.shadowMap.needsUpdate=!0;mi.outputColorSpace=Ge;var ay=42e5,rf=()=>Math.min(window.devicePixelRatio||1,2,Math.max(1,Math.sqrt(ay/(window.innerWidth*window.innerHeight)))),af="mine-quality-v1",an=0;try{an=Math.min(1,Math.max(0,+localStorage.getItem(af)||0))}catch{}var Wr=Math.max(1,rf()-an);mi.setPixelRatio(Wr);var Wi=new sr,oi=new Sn(-1,1,1,-1,.1,260),Ce=new hl(Wi,16);Ce.sessionLength=Vs.data.minutes*60;var li=new ol;li.setVolume(Vs.data.volume);var gi=new Bs(Wi),bl=new jo(gi),qe=new Qo(Wi,gi,bl,li),Hr=new ll,_h=new cl(Wi),Dt=new sl({scene:Wi,world:gi,grid:bl,kid:qe,audio:li,hud:Hr,fx:_h}),of=new al(Wi,gi);Dt.setMode(Vs.data.mode);Ml(.85);Dt.loadBeach(0);Ml(.95);var oy=new N(Math.cos(Vi),0,-Math.sin(Vi)),ly=new N(-Math.sin(zs)*Math.sin(Vi),Math.cos(zs),-Math.sin(zs)*Math.cos(Vi)),rn={x0:0,x1:0,y0:0,y1:0};(function(){let t=[];for(let a=0;a<Math.PI*2;a+=.05){let o=4;for(;gi.coast(Math.cos(a)*o,Math.sin(a)*o)>-.2&&o<12;)o+=.05;t.push(new N(Math.cos(a)*o,0,Math.sin(a)*o))}for(let a of fi)for(let o of a.gulls)t.push(new N(o.x*.82,3.2,o.z*.82));t.push(new N(5.5,1.1,5.5));let e=1e9,i=-1e9,n=1e9,r=-1e9;for(let a of t){let o=a.dot(oy),l=a.dot(ly);e=Math.min(e,o),i=Math.max(i,o),n=Math.min(n,l),r=Math.max(r,l)}Object.assign(rn,{x0:e-.4,x1:i+.4,y0:n-.3,y1:r+.9})})();var zi=1,Hi=1,Vr=40;function Pn(){zi=window.innerWidth,Hi=window.innerHeight;let s=Math.max(1,rf()-an);Math.abs(s-Wr)>.001&&(Wr=s,mi.setPixelRatio(Wr)),mi.setSize(zi,Hi,!1),Gi.style.width=zi+"px",Gi.style.height=Hi+"px";let t=rn.x1-rn.x0,e=rn.y1-rn.y0;Vr=Math.min(zi/t,Hi/(e*(zi/Hi>1.9?.86:1)));let i=(rn.x0+rn.x1)/2,n=(rn.y0+rn.y1)/2-(zi/Hi>1.9?e*.05:0),r=zi/2/Vr,a=Hi/2/Vr;oi.left=i-r,oi.right=i+r,oi.top=n+a,oi.bottom=n-a,oi.updateProjectionMatrix();let o=60;oi.position.set(Math.sin(Vi)*Math.cos(zs)*o,Math.sin(zs)*o,Math.cos(Vi)*Math.cos(zs)*o),oi.lookAt(0,0,0),oi.updateMatrixWorld();let l=Ce.sun.shadow.camera;l.left=-13,l.right=13,l.top=13,l.bottom=-13,l.far=80,l.updateProjectionMatrix(),Ce.setFocus(0,0),mi.shadowMap.needsUpdate=!0,_h.setSize(Math.max(6,Math.min(12,Vr*.2)))}Pn();window.addEventListener("resize",Pn);window.addEventListener("orientationchange",()=>setTimeout(Pn,200));for(let s of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(s,()=>{Pn(),setTimeout(Pn,250)});window.visualViewport&&window.visualViewport.addEventListener("resize",Pn);var lf=new ul,yl=new pl(s=>{Ce.paused=s});Ce.paused=yl.on;new ml;var Xr=!1;function cf(){li.unlock(),Xr||(Xr=!0,Ce.start(),Dt.running=!0)}var Hs=new fl(Vs,{setting(s,t){s==="minutes"&&(Ce.sessionLength=t*60),s==="volume"&&li.setVolume(t),s==="mode"&&(Dt.setMode(t),Dt.d=.3)},nextBeach(){Hr.fade(()=>Dt.loadBeach(Dt.beach+1))},replayBeach(){Hr.fade(()=>Dt.loadBeach(Dt.beach))},replayTips(){Dt.replayTips(),Hr.fade(()=>Dt.loadBeach(Dt.beach))},newSession(){Ce.reset(),Ce.sunrise=0,Ce.sessionLength=Vs.data.minutes*60,lf.hide(),Xr=!1,Dt.running=!1,Dt.d=.3,Dt.resetHowTo(),Hr.fade(()=>Dt.loadBeach(0))},info(){let s=Dt.debug;return`Beach ${Dt.beach+1} of ${fi.length}${Dt.lap?` (round ${Dt.lap+1})`:""}: ${Dt.level.name}. ${Dt.gulls.length} gulls. Difficulty ${Dt.d.toFixed(2)}.`+(s?`
Last item: kid about ${s.kidETA}s, gulls about ${s.gullETA}s, gull head start ${s.D}s.`:"")}}),$d=new br,Kd=new Ft;function hf(s){return Kd.set(s.clientX/zi*2-1,-(s.clientY/Hi)*2+1),$d.setFromCamera(Kd,oi),$d}function uf(s){let t=s.ray.origin,e=s.ray.direction,i=(.1-t.y)/e.y;for(let n=0;n<6;n++){let r=t.x+e.x*i,a=t.z+e.z*i;i=(Math.max(gi.heightAt(r,a),-.1)-t.y)/e.y}return[t.x+e.x*i,t.z+e.z*i]}var Qn=new Map,Gs=null,gh=0,xh=null,qr=new $t(new tn(.16,.26,28).rotateX(-Math.PI/2),new Ee({color:2760984,transparent:!0,opacity:0,depthWrite:!1}));qr.renderOrder=3;Wi.add(qr);var Gr=9;function df(s,t){if(!(qe.mood==="cheer"||qe.mood==="dance"||Dt.waitsForToggle||Dt.waitsForGull)){if(!qe.walkTo(s,t)){Dt.paused&&Dt.onWalk();return}{Dt.onWalk(),of.show(qe.pos.x,qe.pos.z,qe.path);let e=qe.goal;qr.position.set(e[0],gi.groundAt(e[0],e[1])+.03,e[1]),Gr=0}}}Gi.addEventListener("pointerdown",s=>{if(s.preventDefault(),cf(),Qn.set(s.pointerId,{x:s.clientX,y:s.clientY}),[...Qn.values()].filter(a=>a.x<120&&a.y<120).length>=2){clearTimeout(xh),xh=setTimeout(()=>Hs.open(),2e3);return}if(Qn.size>1||Hs.isOpen||yl.on)return;if(Dt.tipFresh){Gs=null;return}let e=hf(s);if(Dt.canShoo){let a=Dt.gullAt(s.clientX,s.clientY,oi,zi,Hi,Math.max(36,Vr*.6));if(a&&Dt.shoo(a))return}if(Dt.waitsForGull)return;let i=Dt.toggleAt(e.ray);if(i){Dt.flip(i);return}if(Dt.waitsForToggle)return;let[n,r]=uf(e);li.tap(),df(n,r),Gs=s.pointerId,gh=0,Gi.setPointerCapture&&Gi.setPointerCapture(s.pointerId)});Gi.addEventListener("pointermove",s=>{if(Qn.has(s.pointerId)&&Qn.set(s.pointerId,{x:s.clientX,y:s.clientY}),s.pointerId!==Gs)return;if(Dt.paused){Gs=null;return}let t=performance.now();if(t-gh<120)return;gh=t;let[e,i]=uf(hf(s));df(e,i)});var ff=s=>{Qn.delete(s.pointerId),s.pointerId===Gs&&(Gs=null),Qn.size<2&&clearTimeout(xh)};Gi.addEventListener("pointerup",ff);Gi.addEventListener("pointercancel",ff);Gi.addEventListener("contextmenu",s=>s.preventDefault());window.addEventListener("pointerup",()=>{Xr&&li.unlock()});window.addEventListener("click",()=>{Xr&&li.unlock()});var Ei=new Set;window.addEventListener("keydown",s=>{let t=s.key.toLowerCase();if(t==="p"){Hs.isOpen?Hs.close():Hs.open();return}["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d"].includes(t)&&(Ei.add(t),cf(),s.preventDefault())});window.addEventListener("keyup",s=>Ei.delete(s.key.toLowerCase()));function cy(){if(!Ei.size)return;let s=0,t=0;if((Ei.has("arrowup")||Ei.has("w"))&&(t+=1),(Ei.has("arrowdown")||Ei.has("s"))&&(t-=1),(Ei.has("arrowleft")||Ei.has("a"))&&(s-=1),(Ei.has("arrowright")||Ei.has("d"))&&(s+=1),!s&&!t||Dt.tipFresh)return;let e=s*Math.cos(Vi)-t*Math.sin(Vi),i=-s*Math.sin(Vi)-t*Math.cos(Vi),n=Math.hypot(e,i);!Dt.waitsForToggle&&!Dt.waitsForGull&&qe.walkTo(qe.pos.x+e/n*.8,qe.pos.z+i/n*.8)&&Dt.onWalk()}var vl=performance.now(),jn=0,zr=16,gl=0,xl=!1;document.addEventListener("visibilitychange",()=>{document.hidden?li.suspend():(li.resume(),vl=performance.now())});function pf(s){requestAnimationFrame(pf);let t=Math.min(.05,(s-vl)/1e3);if(vl=s,Hs.isOpen||yl.on){tf();return}jn+=t,cy(),Ce.paused=yl.on||Dt.paused,Ce.update(t);let e=Ce.over;Ce.justEnded&&(Ce.justEnded=!1),e&&!xl&&Dt.phase!=="round"?(xl=!0,lf.show()):!e&&xl&&(xl=!1);let i=!1;gi.update(t,jn,Ce.tint)&&(mi.shadowMap.needsUpdate=!0);for(let n of gi.toggles)n.settled&&(n.settled=!1,(n.kind==="bridge"||n.kind==="gate")&&(i=!0,n.kind==="bridge"&&li.toggle("bridge-land",!0)));i&&(bl.rebuild(),qe.replan()),Dt.paused||qe.update(t,jn),Dt.update(t,jn,{playing:Dt.running,ending:e}),_h.update(t),of.update(t,qe.remaining(),qe.moving),li.windTick(jn),Gr+=t,qr.material.opacity=Gr<.6?.5*(1-Gr/.6):0,qr.scale.setScalar(1+Gr*.8),Wi.background=Ce.bg,tf(),Dt.placeBubbles(oi,zi,Hi),hy(t)}var jd=new N,Qd={v:null};function tf(){(jd.distanceToSquared(Ce.sun.position)>.01||Qd.v!==gi.level)&&(jd.copy(Ce.sun.position),Qd.v=gi.level,mi.shadowMap.needsUpdate=!0),el(Wi).sync(),mi.render(Wi,oi)}var _l=0,ef=!1,nf=-1e9;function hy(s){document.hidden||!Dt.running||(zr+=(s*1e3-zr)*.05,zr>22&&Wr>1?(_l=0,++gl>120&&(jn-nf<20&&(ef=!0),an=Math.min(1,an+.25),Pn(),gl=0,zr=16,sf())):zr<17.5&&an>0&&!ef?(gl=0,++_l>480&&(an=Math.max(0,an-.25),nf=jn,Pn(),_l=0,sf())):(gl=0,_l=0))}function sf(){try{localStorage.setItem(af,String(an))}catch{}}requestAnimationFrame(s=>{vl=s,pf(s)});Ml(1);document.body.classList.add("ready");try{"serviceWorker"in navigator&&location.protocol==="https:"&&window.top===window&&!/claude/.test(location.hostname)&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}catch{}window.mine={game:Dt,world:gi,grid:bl,kid:qe,audio:li,daylight:Ce,camera:oi,store:Vs};
/*! For license information please see mine.js.LEGAL.txt */
