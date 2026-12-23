(()=>{var hl=Object.defineProperty;var ul=(e,t)=>{for(var i in t)hl(e,i,{get:t[i],enumerable:!0})};var Vn={};ul(Vn,{createScene:()=>$p,createSceneAsync:()=>ef});var dl={sculpture:"Skulptur bewegen",prev:"Vorherige Figur",next:"N\xE4chste Figur",stats:(e,t,i,r,a,n)=>[`\xD8 ${e} fps   ${t} ms langsamstes 1 %`,`${i} Voxel   ${r?"einfache":"volle"} Schattierung`,`DPR ${a}   Renderfaktor ${n}`],figures:{cube:"Catchlight",knot:"Torusknoten",die:"Spielw\xFCrfel",mobius:"M\xF6biusband",menger:"Menger-Schwamm",hopf:"Hopf-Ringe",iris:"Iris",gyroid:"Gyroid",rings:"Orbit",cuff:"Faltung",exchange:"Wechselspiel",gates:"Drei Tore",layers:"Schichten",opening:"\xD6ffnung",palm:"Handfl\xE4che",joystick:"Arcade-Stick",knight:"Springer",hourglass:"Sanduhr",key:"Schl\xFCssel",top:"Kreisel"}},pl={sculpture:"Move the sculpture",prev:"Previous figure",next:"Next figure",stats:(e,t,i,r,a,n)=>[`${e} fps avg   ${t} ms slowest 1%`,`${i} voxels   ${r?"simple":"full"} shading`,`DPR ${a}   render ${n}`],figures:{cube:"Catchlight",knot:"Torus knot",die:"Die",mobius:"M\xF6bius strip",menger:"Menger sponge",hopf:"Hopf link",iris:"Iris",gyroid:"Gyroid",rings:"Orbit",cuff:"Folded cuff",exchange:"Exchange",gates:"Three gates",layers:"Layers",opening:"Opening",palm:"Palm",joystick:"Arcade stick",knight:"Knight",hourglass:"Hourglass",key:"Key",top:"Spinning top"}};function fl(e){return e==="de"?dl:pl}var ml="cubic-bezier(.22,.7,.25,1)";function gl(e,t,i){if(typeof e.animate!="function")return null;try{return e.animate(t,{duration:i,easing:ml})}catch{return null}}function vl(e,t){let i=s=>s==null?-1:e.indexOf(s),r=i(t.review);if(t.chapter===0&&r>=0)return r;let a=i(t.chapterFigure);if(a>=0)return a;let n=i(t.pageFigure);return n>=0?n:0}var xl="(max-width: 44.9375em)",_l="(max-width: 37.4375em)",Fa=e=>typeof e=="string"?e:"";function Ml(e){let t=e.querySelector("[data-catchlight-pause]"),i="",r="",a="",n=e.querySelector("[data-catchlight-copy]")?.textContent??"";if(n)try{let s=JSON.parse(n);i=Fa(s.hint),r=Fa(s.toss),a=Fa(s.release)}catch{}return{pause:t?.dataset.pauseLabel??"",play:t?.dataset.playLabel??"",hint:i,toss:r,release:a}}var xn=1e3,Mi=1001,_n=1002,Ut=1003,Sl=1004,yl=1005,Kt=1006,bl=1007,Fr=1008,Gi=1009,Tl=1010,El=1011,ho=1012,wl=1013,Wi=1014,Ur=1015,di=1016,uo=1017,po=1018,Cn=1020,Rl=35902,Pl=35899,Al=1021,Cl=1022,dr=1023,Nr=1026,_a=1027,fo=1028,mo=1029,Ma=1030,go=1031,vo=1033,Ll=33776,Nl=33777,Dl=33778,Fl=33779,Ul=35840,Ol=35841,Il=35842,zl=35843,Bl=36196,Hl=37492,Vl=37496,Gl=37488,Wl=37489,Xl=37490,kl=37491,jl=37808,ql=37809,Yl=37810,Zl=37811,Kl=37812,Jl=37813,Ql=37814,$l=37815,ec=37816,tc=37817,ic=37818,rc=37819,ac=37820,nc=37821,sc=36492,oc=36494,lc=36495,cc=36283,hc=36284,uc=36285,dc=36286,Sa=2300,Mn=2301,Ua=2302,$n=2303,es=2400,ts=2401,is=2402,pc=3200,Zt="srgb",Sn="srgb-linear",ya="linear",ba="srgb",Oa=7680,fc=35044,Ta=35048,Xi=2e3;function mc(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gc(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ea(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function vc(){let e=Ea("canvas");return e.style.display="block",e}var rs={};function as(...e){let t="THREE."+e.shift();console.log(t,...e)}function xo(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function we(...e){e=xo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function Ce(...e){e=xo(e);let t="THREE."+e.shift();{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ma(...e){let t=e.join(" ");t in rs||(rs[t]=!0,we(...e))}function xc(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var _c={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i!==void 0&&i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},wt="00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff".split("."),Ia=Math.PI/180,yn=180/Math.PI;function Or(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(wt[e&255]+wt[e>>8&255]+wt[e>>16&255]+wt[e>>24&255]+"-"+wt[t&255]+wt[t>>8&255]+"-"+wt[t>>16&15|64]+wt[t>>24&255]+"-"+wt[i&63|128]+wt[i>>8&255]+"-"+wt[i>>16&255]+wt[i>>24&255]+wt[r&255]+wt[r>>8&255]+wt[r>>16&255]+wt[r>>24&255]).toLowerCase()}function ze(e,t,i){return Math.max(t,Math.min(i,e))}function Mc(e,t){return(e%t+t)%t}function za(e,t,i){return(1-i)*e+i*t}function Sc(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Ln(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yc(e,t){if(t.constructor===Float32Array)return e;let i=Ln(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function bc(e,t){if(t.constructor===Float32Array)return e;let i=Ln(t);if(i===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}var Qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],p=a[n+0],u=a[n+1],d=a[n+2],g=a[n+3];if(h!==g||o!==p||l!==u||c!==d){let _=o*p+l*u+c*d+h*g;_<0&&(p=-p,u=-u,d=-d,g=-g,_=-_);let m=1-s;if(_<.9995){let f=Math.acos(_),b=Math.sin(f);m=Math.sin(m*f)/b,s=Math.sin(s*f)/b,o=o*m+p*s,l=l*m+u*s,c=c*m+d*s,h=h*m+g*s}else{o=o*m+p*s,l=l*m+u*s,c=c*m+d*s,h=h*m+g*s;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],p=a[n+1],u=a[n+2],d=a[n+3];return e[t]=s*d+c*h+o*u-l*p,e[t+1]=o*d+c*p+l*h-s*u,e[t+2]=l*d+c*u+s*p-o*h,e[t+3]=c*d-s*h-o*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),p=o(i/2),u=o(r/2),d=o(a/2);switch(n){case"XYZ":this._x=p*c*h+l*u*d,this._y=l*u*h-p*c*d,this._z=l*c*d+p*u*h,this._w=l*c*h-p*u*d;break;case"YXZ":this._x=p*c*h+l*u*d,this._y=l*u*h-p*c*d,this._z=l*c*d-p*u*h,this._w=l*c*h+p*u*d;break;case"ZXY":this._x=p*c*h-l*u*d,this._y=l*u*h+p*c*d,this._z=l*c*d+p*u*h,this._w=l*c*h-p*u*d;break;case"ZYX":this._x=p*c*h-l*u*d,this._y=l*u*h+p*c*d,this._z=l*c*d-p*u*h,this._w=l*c*h+p*u*d;break;case"YZX":this._x=p*c*h+l*u*d,this._y=l*u*h+p*c*d,this._z=l*c*d-p*u*h,this._w=l*c*h-p*u*d;break;case"XZY":this._x=p*c*h-l*u*d,this._y=l*u*h-p*c*d,this._z=l*c*d+p*u*h,this._w=l*c*h+p*u*d;break;default:we("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],p=i+s+h;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(c-o)*u,this._y=(a-l)*u,this._z=(n-r)*u}else if(i>s&&i>h){let u=2*Math.sqrt(1+i-s-h);this._w=(c-o)/u,this._x=.25*u,this._y=(r+n)/u,this._z=(a+l)/u}else if(s>h){let u=2*Math.sqrt(1+s-i-h);this._w=(a-l)/u,this._x=(r+n)/u,this._y=.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-i-s);this._w=(n-r)/u,this._x=(a+l)/u,this._y=(o+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ns.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ns.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),c=2*(s*t-a*r),h=2*(a*i-n*t);return this.x=t+o*l+n*h-s*c,this.y=i+o*c+s*l-a*h,this.z=r+o*h+a*c-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ba.copy(this).projectOnVector(e),this.sub(Ba)}reflect(e){return this.sub(Ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ba=new H,ns=new zt,De=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let c=this.elements;return c[0]=e,c[1]=r,c[2]=s,c[3]=t,c[4]=a,c[5]=o,c[6]=i,c[7]=n,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],c=i[4],h=i[7],p=i[2],u=i[5],d=i[8],g=r[0],_=r[3],m=r[6],f=r[1],b=r[4],w=r[7],T=r[2],R=r[5],P=r[8];return a[0]=n*g+s*f+o*T,a[3]=n*_+s*b+o*R,a[6]=n*m+s*w+o*P,a[1]=l*g+c*f+h*T,a[4]=l*_+c*b+h*R,a[7]=l*m+c*w+h*P,a[2]=p*g+u*f+d*T,a[5]=p*_+u*b+d*R,a[8]=p*m+u*w+d*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8];return t*n*c-t*s*l-i*a*c+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=c*n-s*l,p=s*o-c*a,u=l*a-n*o,d=t*h+i*p+r*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/d;return e[0]=h*g,e[1]=(r*l-c*i)*g,e[2]=(s*i-r*n)*g,e[3]=p*g,e[4]=(c*t-r*o)*g,e[5]=(r*a-s*t)*g,e[6]=u*g,e[7]=(i*o-l*t)*g,e[8]=(n*t-i*a)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ha.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ha.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new De,ss=new De().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),os=new De().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tc(){let e={enabled:!0,workingColorSpace:Sn,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer==="srgb"&&(a.r=Si(a.r),a.g=Si(a.g),a.b=Si(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer==="srgb"&&(a.r=ur(a.r),a.g=ur(a.g),a.b=ur(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===""?ya:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Sn]:{primaries:t,whitePoint:r,transfer:ya,toXYZ:ss,fromXYZ:os,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:t,whitePoint:r,transfer:ba,toXYZ:ss,fromXYZ:os,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),e}var Ge=Tc();function Si(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ur(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var qi,Ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qi===void 0&&(qi=Ea("canvas")),qi.width=e.width,qi.height=e.height;let r=qi.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ea("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Si(a[n]/255)*255;return i.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Si(t[i]/255)*255):t[i]=Si(t[i]);return{data:t,width:e.width,height:e.height}}return we("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wc=0,Nn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Va(r[n].image)):a.push(Va(r[n]))}else a=Va(r);i.url=a}return t||(e.images[this.uuid]=i),i}};function Va(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Ec.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(we("Texture: Unable to serialize Texture."),{})}var Rc=0,Ga=new H,ti=class ga extends ki{constructor(t=ga.DEFAULT_IMAGE,i=ga.DEFAULT_MAPPING,r=Mi,a=Mi,n=Kt,s=Fr,o=dr,l=Gi,c=ga.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rc++}),this.uuid=Or(),this.name="",this.source=new Nn(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new De,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ga).x}get height(){return this.source.getSize(Ga).y}get depth(){return this.source.getSize(Ga).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){we(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];a===void 0?we(`Texture.setValues(): property '${i}' does not exist.`):a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xn:t.x-=Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case _n:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x-=Math.floor(t.x)}if(t.y<0||t.y>1)switch(this.wrapT){case xn:t.y-=Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case _n:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y-=Math.floor(t.y)}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null,ti.DEFAULT_MAPPING=300,ti.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=.01,s=.1,o=e.elements,l=o[0],c=o[4],h=o[8],p=o[1],u=o[5],d=o[9],g=o[2],_=o[6],m=o[10];if(Math.abs(c-p)<n&&Math.abs(h-g)<n&&Math.abs(d-_)<n){if(Math.abs(c+p)<s&&Math.abs(h+g)<s&&Math.abs(d+_)<s&&Math.abs(l+u+m-3)<s)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,w=(u+1)/2,T=(m+1)/2,R=(c+p)/4,P=(h+g)/4,v=(d+_)/4;return b>w&&b>T?b<n?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(b),r=R/i,a=P/i):w>T?w<n?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(w),i=R/r,a=v/r):T<n?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(T),i=P/a,r=v/a),this.set(i,r,a,t),this}let f=Math.sqrt((_-d)*(_-d)+(h-g)*(h-g)+(p-c)*(p-c));return Math.abs(f)<.001&&(f=1),this.x=(_-d)/f,this.y=(h-g)/f,this.z=(p-c)/f,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Pc=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new ti({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Nn(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Pc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Ac=class extends ti{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},tt=class Mo{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,c,h,p,u,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,c,h,p,u,d,g,_,m)}set(t,i,r,a,n,s,o,l,c,h,p,u,d,g,_,m){let f=this.elements;return f[0]=t,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=u,f[3]=d,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Yi.setFromMatrixColumn(t,0).length(),n=1/Yi.setFromMatrixColumn(t,1).length(),s=1/Yi.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),p=Math.sin(n);if(t.order==="XYZ"){let u=s*h,d=s*p,g=o*h,_=o*p;i[0]=l*h,i[4]=-l*p,i[8]=c,i[1]=d+g*c,i[5]=u-_*c,i[9]=-o*l,i[2]=_-u*c,i[6]=g+d*c,i[10]=s*l}else if(t.order==="YXZ"){let u=l*h,d=l*p,g=c*h,_=c*p;i[0]=u+_*o,i[4]=g*o-d,i[8]=s*c,i[1]=s*p,i[5]=s*h,i[9]=-o,i[2]=d*o-g,i[6]=_+u*o,i[10]=s*l}else if(t.order==="ZXY"){let u=l*h,d=l*p,g=c*h,_=c*p;i[0]=u-_*o,i[4]=-s*p,i[8]=g+d*o,i[1]=d+g*o,i[5]=s*h,i[9]=_-u*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let u=s*h,d=s*p,g=o*h,_=o*p;i[0]=l*h,i[4]=g*c-d,i[8]=u*c+_,i[1]=l*p,i[5]=_*c+u,i[9]=d*c-g,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let u=s*l,d=s*c,g=o*l,_=o*c;i[0]=l*h,i[4]=_-u*p,i[8]=g*p+d,i[1]=p,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=d*p+g,i[10]=u-_*p}else if(t.order==="XZY"){let u=s*l,d=s*c,g=o*l,_=o*c;i[0]=l*h,i[4]=-p,i[8]=c*h,i[1]=u*p+_,i[5]=s*h,i[9]=d*p-g,i[2]=g*p-d,i[6]=o*h,i[10]=_*p+u}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cc,t,Lc)}lookAt(t,i,r){let a=this.elements;return Ht.subVectors(t,i),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Ri.crossVectors(r,Ht),Ri.lengthSq()===0&&(Math.abs(r.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Ri.crossVectors(r,Ht)),Ri.normalize(),Xr.crossVectors(Ht,Ri),a[0]=Ri.x,a[4]=Xr.x,a[8]=Ht.x,a[1]=Ri.y,a[5]=Xr.y,a[9]=Ht.y,a[2]=Ri.z,a[6]=Xr.z,a[10]=Ht.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],p=r[5],u=r[9],d=r[13],g=r[2],_=r[6],m=r[10],f=r[14],b=r[3],w=r[7],T=r[11],R=r[15],P=a[0],v=a[4],y=a[8],C=a[12],U=a[1],N=a[5],V=a[9],Z=a[13],D=a[2],B=a[6],K=a[10],z=a[14],oe=a[3],W=a[7],q=a[11],ie=a[15];return n[0]=s*P+o*U+l*D+c*oe,n[4]=s*v+o*N+l*B+c*W,n[8]=s*y+o*V+l*K+c*q,n[12]=s*C+o*Z+l*z+c*ie,n[1]=h*P+p*U+u*D+d*oe,n[5]=h*v+p*N+u*B+d*W,n[9]=h*y+p*V+u*K+d*q,n[13]=h*C+p*Z+u*z+d*ie,n[2]=g*P+_*U+m*D+f*oe,n[6]=g*v+_*N+m*B+f*W,n[10]=g*y+_*V+m*K+f*q,n[14]=g*C+_*Z+m*z+f*ie,n[3]=b*P+w*U+T*D+R*oe,n[7]=b*v+w*N+T*B+R*W,n[11]=b*y+w*V+T*K+R*q,n[15]=b*C+w*Z+T*z+R*ie,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],u=t[10],d=t[14],g=t[3],_=t[7],m=t[11],f=t[15],b=l*d-c*u,w=o*d-c*p,T=o*u-l*p,R=s*d-c*h,P=s*u-l*h,v=s*p-o*h;return i*(_*b-m*w+f*T)-r*(g*b-m*R+f*P)+a*(g*w-_*R+f*v)-n*(g*T-_*P+m*v)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return i*(s*h-o*c)-r*(n*h-o*l)+a*(n*c-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],u=t[10],d=t[11],g=t[12],_=t[13],m=t[14],f=t[15],b=i*o-r*s,w=i*l-a*s,T=i*c-n*s,R=r*l-a*o,P=r*c-n*o,v=a*c-n*l,y=h*_-p*g,C=h*m-u*g,U=h*f-d*g,N=p*m-u*_,V=p*f-d*_,Z=u*f-d*m,D=b*Z-w*V+T*N+R*U-P*C+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=(o*Z-l*V+c*N)*B,t[1]=(a*V-r*Z-n*N)*B,t[2]=(_*v-m*P+f*R)*B,t[3]=(u*P-p*v-d*R)*B,t[4]=(l*U-s*Z-c*C)*B,t[5]=(i*Z-a*U+n*C)*B,t[6]=(m*T-g*v-f*w)*B,t[7]=(h*v-u*T+d*w)*B,t[8]=(s*V-o*U+c*y)*B,t[9]=(r*U-i*V-n*y)*B,t[10]=(g*P-_*T+f*b)*B,t[11]=(p*T-h*P-d*b)*B,t[12]=(o*C-s*N-l*y)*B,t[13]=(i*N-r*C+a*y)*B,t[14]=(_*w-g*R-m*b)*B,t[15]=(h*R-p*w+u*b)*B,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,p=o+o,u=n*c,d=n*h,g=n*p,_=s*h,m=s*p,f=o*p,b=l*c,w=l*h,T=l*p,R=r.x,P=r.y,v=r.z;return a[0]=(1-(_+f))*R,a[1]=(d+T)*R,a[2]=(g-w)*R,a[3]=0,a[4]=(d-T)*P,a[5]=(1-(u+f))*P,a[6]=(m+b)*P,a[7]=0,a[8]=(g+w)*v,a[9]=(m-b)*v,a[10]=(1-(u+_))*v,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Yi.set(a[0],a[1],a[2]).length(),o=Yi.set(a[4],a[5],a[6]).length(),l=Yi.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Qt.copy(this);let c=1/s,h=1/o,p=1/l;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=h,Qt.elements[5]*=h,Qt.elements[6]*=h,Qt.elements[8]*=p,Qt.elements[9]*=p,Qt.elements[10]*=p,i.setFromRotationMatrix(Qt),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Xi,l=!1){let c=this.elements,h=2*n/(i-t),p=2*n/(r-a),u=(i+t)/(i-t),d=(r+a)/(r-a),g,_;if(l)g=n/(s-n),_=s*n/(s-n);else if(o===2e3)g=-(s+n)/(s-n),_=-2*s*n/(s-n);else if(o===2001)g=-s/(s-n),_=-s*n/(s-n);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Xi,l=!1){let c=this.elements,h=2/(i-t),p=2/(r-a),u=-(i+t)/(i-t),d=-(r+a)/(r-a),g,_;if(l)g=1/(s-n),_=s/(s-n);else if(o===2e3)g=-2/(s-n),_=-(s+n)/(s-n);else if(o===2001)g=-1/(s-n),_=-n/(s-n);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Yi=new H,Qt=new tt,Cc=new H(0,0,0),Lc=new H(1,1,1),Ri=new H,Xr=new H,Ht=new H,ls=new tt,cs=new zt,pr=class So{constructor(t=0,i=0,r=0,a=So.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],p=a[2],u=a[6],d=a[10];switch(i){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,n),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,n)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,d),this._y=0);break;default:we("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ls.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ls,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return cs.setFromEuler(this),this.setFromQuaternion(cs,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pr.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Nc=0,hs=new H,Zi=new zt,mi=new tt,kr=new H,xr=new H,Dc=new H,Fc=new zt,us=new H(1,0,0),ds=new H(0,1,0),ps=new H(0,0,1),fs={type:"added"},Uc={type:"removed"},Ki={type:"childadded",child:null},Wa={type:"childremoved",child:null},yi=class va extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nc++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=va.DEFAULT_UP.clone();let t=new H,i=new pr,r=new zt,a=new H(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tt},normalMatrix:{value:new De}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=va.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=va.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Zi.setFromAxisAngle(t,i),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,i){return Zi.setFromAxisAngle(t,i),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(us,t)}rotateY(t){return this.rotateOnAxis(ds,t)}rotateZ(t){return this.rotateOnAxis(ps,t)}translateOnAxis(t,i){return hs.copy(t).applyQuaternion(this.quaternion),this.position.add(hs.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(us,t)}translateY(t){return this.translateOnAxis(ds,t)}translateZ(t){return this.translateOnAxis(ps,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?kr.copy(t):kr.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(xr,kr,this.up):mi.lookAt(kr,xr,this.up),this.quaternion.setFromRotationMatrix(mi),a&&(mi.extractRotation(a.matrixWorld),Zi.setFromRotationMatrix(mi),this.quaternion.premultiply(Zi.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(Ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fs),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null):Ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Uc),Wa.child=t,this.dispatchEvent(Wa),Wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fs),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,Dc),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Fc,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];n(t.shapes,p)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),p=s(t.shapes),u=s(t.skeletons),d=s(t.animations),g=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),p.length>0&&(r.shapes=p),u.length>0&&(r.skeletons=u),d.length>0&&(r.animations=d),g.length>0&&(r.nodes=g)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot===null?null:t.pivot.clone(),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yi.DEFAULT_UP=new H(0,1,0),yi.DEFAULT_MATRIX_AUTO_UPDATE=!0,yi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jr=class extends yi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Oc={type:"move"},Xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let u of e.hand.values()){let d=t.getJointPose(u,i),g=this._getHandJoint(l,u);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=c.position.distanceTo(h.position);l.inputState.pinching&&p>.025?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=.015&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Oc)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new jr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bo={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function ka(e,t,i){return i<0&&(i+=1),i>1&&--i,i<1/6?e+(t-e)*6*i:i<.5?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ge.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ge.workingColorSpace){if(e=Mc(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ka(n,a,e+1/3),this.g=ka(n,a,e),this.b=ka(n,a,e-1/3)}return Ge.colorSpaceToWorking(this,r),this}setStyle(e,t=Zt){function i(a){a!==void 0&&parseFloat(a)<1&&we("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:we("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);we("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){let i=bo[e.toLowerCase()];return i===void 0?we("Color: Unknown color "+e):this.setHex(i,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ge.workingToColorSpace(Rt.copy(this),e),Math.round(ze(Rt.r*255,0,255))*65536+Math.round(ze(Rt.g*255,0,255))*256+Math.round(ze(Rt.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Rt.copy(this),t);let i=Rt.r,r=Rt.g,a=Rt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Zt){Ge.workingToColorSpace(Rt.copy(this),e);let t=Rt.r,i=Rt.g,r=Rt.b;return e==="srgb"?`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,i){return this.getHSL(Pi),this.setHSL(Pi.h+e,Pi.s+t,Pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Pi),e.getHSL(qr);let i=za(Pi.h,qr.h,t),r=za(Pi.s,qr.s,t),a=za(Pi.l,qr.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new Ye;Ye.NAMES=bo;var Ic=class extends yi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$t=new H,gi=new H,ja=new H,vi=new H,Ji=new H,Qi=new H,ms=new H,qa=new H,Ya=new H,Za=new H,Ka=new lt,Ja=new lt,Qa=new lt,_r=class lr{constructor(t=new H,i=new H,r=new H){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),$t.subVectors(t,i),a.cross($t);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){$t.subVectors(a,i),gi.subVectors(r,i),ja.subVectors(t,i);let s=$t.dot($t),o=$t.dot(gi),l=$t.dot(ja),c=gi.dot(gi),h=gi.dot(ja),p=s*c-o*o;if(p===0)return n.set(0,0,0),null;let u=1/p,d=(c*l-o*h)*u,g=(s*h-o*l)*u;return n.set(1-d-g,g,d)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,vi.x),l.addScaledVector(s,vi.y),l.addScaledVector(o,vi.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return Ka.setScalar(0),Ja.setScalar(0),Qa.setScalar(0),Ka.fromBufferAttribute(t,i),Ja.fromBufferAttribute(t,r),Qa.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(Ka,n.x),s.addScaledVector(Ja,n.y),s.addScaledVector(Qa,n.z),s}static isFrontFacing(t,i,r,a){return $t.subVectors(r,i),gi.subVectors(t,i),$t.cross(gi).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $t.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),$t.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return lr.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return lr.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return lr.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return lr.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return lr.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;Ji.subVectors(a,r),Qi.subVectors(n,r),qa.subVectors(t,r);let l=Ji.dot(qa),c=Qi.dot(qa);if(l<=0&&c<=0)return i.copy(r);Ya.subVectors(t,a);let h=Ji.dot(Ya),p=Qi.dot(Ya);if(h>=0&&p<=h)return i.copy(a);let u=l*p-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return s=l/(l-h),i.copy(r).addScaledVector(Ji,s);Za.subVectors(t,n);let d=Ji.dot(Za),g=Qi.dot(Za);if(g>=0&&d<=g)return i.copy(n);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),i.copy(r).addScaledVector(Qi,o);let m=h*g-d*p;if(m<=0&&p-h>=0&&d-g>=0)return ms.subVectors(n,a),o=(p-h)/(p-h+(d-g)),i.copy(a).addScaledVector(ms,o);let f=1/(m+_+u);return s=_*f,o=u*f,i.copy(r).addScaledVector(Ji,s).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Fi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,ei):ei.fromBufferAttribute(a,n),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox===void 0?(i.boundingBox===null&&i.computeBoundingBox(),Yr.copy(i.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Yr.copy(e.boundingBox)),Yr.applyMatrix4(e.matrixWorld),this.union(Yr)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Zr.subVectors(this.max,Mr),$i.subVectors(e.a,Mr),er.subVectors(e.b,Mr),tr.subVectors(e.c,Mr),Ai.subVectors(er,$i),Ci.subVectors(tr,er),zi.subVectors($i,tr);let t=[0,-Ai.z,Ai.y,0,-Ci.z,Ci.y,0,-zi.z,zi.y,Ai.z,0,-Ai.x,Ci.z,0,-Ci.x,zi.z,0,-zi.x,-Ai.y,Ai.x,0,-Ci.y,Ci.x,0,-zi.y,zi.x,0];return!$a(t,$i,er,tr,Zr)||(t=[1,0,0,0,1,0,0,0,1],!$a(t,$i,er,tr,Zr))?!1:(Kr.crossVectors(Ai,Ci),t=[Kr.x,Kr.y,Kr.z],$a(t,$i,er,tr,Zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new H,new H,new H,new H,new H,new H,new H,new H],ei=new H,Yr=new Fi,$i=new H,er=new H,tr=new H,Ai=new H,Ci=new H,zi=new H,Mr=new H,Zr=new H,Kr=new H,Bi=new H;function $a(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Bi.fromArray(e,n);let o=a.x*Math.abs(Bi.x)+a.y*Math.abs(Bi.y)+a.z*Math.abs(Bi.z),l=t.dot(Bi),c=i.dot(Bi),h=r.dot(Bi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ot=new H,Jr=new Qe,zc=0,jt=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zc++}),this.name="",this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=Ur,this.version=0,this._normalizationScale=e===void 0?void 0:Ln(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix3(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyMatrix4(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.applyNormalMatrix(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ot.fromBufferAttribute(this,t),ot.transformDirection(e),this.setXYZ(t,ot.x,ot.y,ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t===void 0?yc(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?bc(e,this.array):Math.round(e*t)}},To=class extends jt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Eo=class extends jt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},bi=class extends jt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Bc=new Fi,Sr=new H,en=new H,Ir=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t===void 0?Bc.setFromPoints(e).getCenter(i):i.copy(t);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sr.subVectors(e,this.center);let t=Sr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Sr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(en.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sr.copy(e.center).add(en)),this.expandByPoint(Sr.copy(e.center).sub(en))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hc=0,Yt=new tt,tn=new yi,ir=new H,Vt=new Fi,yr=new Fi,gt=new H,ji=class wo extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return this.index=Array.isArray(t)?new(mc(t)?Eo:To)(t,1):t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new De().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yt.makeRotationFromQuaternion(t),this.applyMatrix4(Yt),this}rotateX(t){return Yt.makeRotationX(t),this.applyMatrix4(Yt),this}rotateY(t){return Yt.makeRotationY(t),this.applyMatrix4(Yt),this}rotateZ(t){return Yt.makeRotationZ(t),this.applyMatrix4(Yt),this}translate(t,i,r){return Yt.makeTranslation(t,i,r),this.applyMatrix4(Yt),this}scale(t,i,r){return Yt.makeScale(t,i,r),this.applyMatrix4(Yt),this}lookAt(t){return tn.lookAt(t),tn.updateMatrix(),this.applyMatrix4(tn.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new bi(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&we("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fi);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Vt.setFromBufferAttribute(n),this.morphTargetsRelative?(gt.addVectors(this.boundingBox.min,Vt.min),this.boundingBox.expandByPoint(gt),gt.addVectors(this.boundingBox.max,Vt.max),this.boundingBox.expandByPoint(gt)):(this.boundingBox.expandByPoint(Vt.min),this.boundingBox.expandByPoint(Vt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ir);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute)Ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);else if(t){let r=this.boundingSphere.center;if(Vt.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(gt.addVectors(Vt.min,yr.min),Vt.expandByPoint(gt),gt.addVectors(Vt.max,yr.max),Vt.expandByPoint(gt)):(Vt.expandByPoint(yr.min),Vt.expandByPoint(yr.max))}Vt.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)gt.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(gt));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gt.fromBufferAttribute(o,c),l&&(ir.fromBufferAttribute(t,c),gt.add(ir)),a=Math.max(a,r.distanceToSquared(gt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&Ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){Ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new jt(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],c=new Uint8Array(r.count);for(let C=0;C<r.count;C++)o[C]=new H,l[C]=new H;let h=new H,p=new H,u=new H,d=new Qe,g=new Qe,_=new Qe,m=new H,f=new H;function b(C,U,N){c[C]=c[U]=c[N]=1,h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,U),u.fromBufferAttribute(r,N),d.fromBufferAttribute(n,C),g.fromBufferAttribute(n,U),_.fromBufferAttribute(n,N),p.sub(h),u.sub(h),g.sub(d),_.sub(d);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(m.copy(p).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(V),f.copy(u).multiplyScalar(g.x).addScaledVector(p,-_.x).multiplyScalar(V),o[C].add(m),o[U].add(m),o[N].add(m),l[C].add(f),l[U].add(f),l[N].add(f))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let C=0,U=w.length;C<U;++C){let N=w[C],V=N.start,Z=N.count;for(let D=V,B=V+Z;D<B;D+=3)b(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let T=new H,R=new H,P=new H,v=new H;function y(C){P.fromBufferAttribute(a,C),v.copy(P);let U=o[C];T.copy(U),T.sub(P.multiplyScalar(P.dot(U))).normalize(),R.crossVectors(v,U);let N=R.dot(l[C])<0?-1:1;s.setXYZW(C,T.x,T.y,T.z,N)}for(let C=0,U=r.count;C<U;++C)c[C]&&y(C);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new jt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let u=0,d=r.count;u<d;u++)r.setXYZ(u,0,0,0);let a=new H,n=new H,s=new H,o=new H,l=new H,c=new H,h=new H,p=new H;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);a.fromBufferAttribute(i,g),n.fromBufferAttribute(i,_),s.fromBufferAttribute(i,m),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),o.fromBufferAttribute(r,g),l.fromBufferAttribute(r,_),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(g,o.x,o.y,o.z),r.setXYZ(_,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=i.count;u<d;u+=3)a.fromBufferAttribute(i,u+0),n.fromBufferAttribute(i,u+1),s.fromBufferAttribute(i,u+2),h.subVectors(s,n),p.subVectors(a,n),h.cross(p),r.setXYZ(u+0,h.x,h.y,h.z),r.setXYZ(u+1,h.x,h.y,h.z),r.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)gt.fromBufferAttribute(t,i),gt.normalize(),t.setXYZ(i,gt.x,gt.y,gt.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){d=o.isInterleavedBufferAttribute?l[_]*o.data.stride+o.offset:l[_]*h;for(let f=0;f<h;f++)u[g++]=c[d++]}return new jt(u,h,p)}if(this.index===null)return we("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new wo,r=this.index.array,a=this.attributes;for(let o in a){let l=t(a[o],r);i.setAttribute(o,l)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,p=c.length;h<p;h++){let u=t(c[h],r);l.push(u)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,u=c.length;p<u;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(a[l]=h,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=t.morphAttributes;for(let c in n){let h=[],p=n[c];for(let u=0,d=p.length;u<d;u++)h.push(p[u].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rn=new H,Vc=new H,Gc=new De,Ni=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rn.subVectors(i,t).cross(Vc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(rn),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Gc.getNormalMatrix(e),r=this.coplanarPoint(rn).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wc=0,Pa=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wc++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){we(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?we(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ni().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors=="number"?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_i=new H,an=new H,Qr=new H,$r=new H,bn=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){an.copy(e).add(t).multiplyScalar(.5),Qr.copy(t).sub(e).normalize(),$r.copy(this.origin).sub(an);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Qr),s=$r.dot(this.direction),o=-$r.dot(Qr),l=$r.lengthSq(),c=Math.abs(1-n*n),h,p,u,d;if(c>0)if(h=n*o-s,p=n*s-o,d=a*c,h>=0)if(p>=-d)if(p<=d){let g=1/c;h*=g,p*=g,u=h*(h+n*p+2*s)+p*(n*h+p+2*o)+l}else p=a,h=Math.max(0,-(n*p+s)),u=-h*h+p*(p+2*o)+l;else p=-a,h=Math.max(0,-(n*p+s)),u=-h*h+p*(p+2*o)+l;else p<=-d?(h=Math.max(0,-(-n*a+s)),p=h>0?-a:Math.min(Math.max(-a,-o),a),u=-h*h+p*(p+2*o)+l):p<=d?(h=0,p=Math.min(Math.max(-a,-o),a),u=p*(p+2*o)+l):(h=Math.max(0,-(n*a+s)),p=h>0?a:Math.min(Math.max(-a,-o),a),u=-h*h+p*(p+2*o)+l);else p=n>0?-a:a,h=Math.max(0,-(n*p+s)),u=-h*h+p*(p+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(an).addScaledVector(Qr,p),u}intersectSphere(e,t){if(e.radius<0)return null;_i.subVectors(e.center,this.origin);let i=_i.dot(this.direction),r=_i.dot(_i)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),c>=0?(a=(e.min.y-p.y)*c,n=(e.max.y-p.y)*c):(a=(e.max.y-p.y)*c,n=(e.min.y-p.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,c=s.z,h=e.x-n.x,p=e.y-n.y,u=e.z-n.z,d=t.x-n.x,g=t.y-n.y,_=t.z-n.z,m=i.x-n.x,f=i.y-n.y,b=i.z-n.z,w=Math.abs(o),T=Math.abs(l),R=Math.abs(c),P,v,y,C,U,N,V,Z,D,B,K,z;if(w>=T&&w>=R?(y=o,N=h,D=d,z=m,o>=0?(P=l,v=c,C=p,U=u,V=g,Z=_,B=f,K=b):(P=c,v=l,C=u,U=p,V=_,Z=g,B=b,K=f)):T>=R?(y=l,N=p,D=g,z=f,l>=0?(P=c,v=o,C=u,U=h,V=_,Z=d,B=b,K=m):(P=o,v=c,C=h,U=u,V=d,Z=_,B=m,K=b)):(y=c,N=u,D=_,z=b,c>=0?(P=o,v=l,C=h,U=p,V=d,Z=g,B=m,K=f):(P=l,v=o,C=p,U=h,V=g,Z=d,B=f,K=m)),y===0)return null;let oe=P/y,W=v/y,q=1/y,ie=C-oe*N,Se=U-W*N,Y=V-oe*D,ee=Z-W*D,pe=B-oe*z,_e=K-W*z,$=pe*ee-_e*Y,J=ie*_e-Se*pe,Ee=Y*Se-ee*ie;if(r){if($<0||J<0||Ee<0)return null}else if(($<0||J<0||Ee<0)&&($>0||J>0||Ee>0))return null;let Ue=$+J+Ee;if(Ue===0)return null;let ve=q*($*N+J*D+Ee*z);return(Ue>0?ve<0:ve>0)?null:this.at(ve/Ue,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xc=class extends Pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gs=new tt,Hi=new bn,ea=new Ir,vs=new H,ta=new H,ia=new H,ra=new H,nn=new H,aa=new H,xs=new H,na=new H,ri=class extends yi{constructor(e=new ji,t=new Xc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(a&&s){aa.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(nn.fromBufferAttribute(h,e),n?aa.addScaledVector(nn,c):aa.addScaledVector(nn.sub(t),c))}t.add(aa)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ea.copy(i.boundingSphere),ea.applyMatrix4(a),Hi.copy(e.ray).recast(e.near),ea.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(ea,vs)===null||Hi.origin.distanceToSquared(vs)>(e.far-e.near)**2)||(gs.copy(a).invert(),Hi.copy(e.ray).applyMatrix4(gs),(i.boundingBox===null||Hi.intersectsBox(i.boundingBox)!==!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,p=a.groups,u=a.drawRange;if(s!==null)if(Array.isArray(n))for(let d=0,g=p.length;d<g;d++){let _=p[d],m=n[_.materialIndex],f=Math.max(_.start,u.start),b=Math.min(s.count,Math.min(_.start+_.count,u.start+u.count));for(let w=f,T=b;w<T;w+=3){let R=s.getX(w),P=s.getX(w+1),v=s.getX(w+2);r=sa(this,m,e,i,l,c,h,R,P,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let d=Math.max(0,u.start),g=Math.min(s.count,u.start+u.count);for(let _=d,m=g;_<m;_+=3){let f=s.getX(_),b=s.getX(_+1),w=s.getX(_+2);r=sa(this,n,e,i,l,c,h,f,b,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let d=0,g=p.length;d<g;d++){let _=p[d],m=n[_.materialIndex],f=Math.max(_.start,u.start),b=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let w=f,T=b;w<T;w+=3){let R=w,P=w+1,v=w+2;r=sa(this,m,e,i,l,c,h,R,P,v),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{let d=Math.max(0,u.start),g=Math.min(o.count,u.start+u.count);for(let _=d,m=g;_<m;_+=3){let f=_,b=_+1,w=_+2;r=sa(this,n,e,i,l,c,h,f,b,w),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}};function kc(e,t,i,r,a,n,s,o){let l;if(l=t.side===1?r.intersectTriangle(s,n,a,!0,o):r.intersectTriangle(a,n,s,t.side===0,o),l===null)return null;na.copy(o),na.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(na);return c<i.near||c>i.far?null:{distance:c,point:na.clone(),object:e}}function sa(e,t,i,r,a,n,s,o,l,c){e.getVertexPosition(o,ta),e.getVertexPosition(l,ia),e.getVertexPosition(c,ra);let h=kc(e,t,i,r,ta,ia,ra,xs);if(h){let p=new H;_r.getBarycoord(xs,ta,ia,ra,p),a&&(h.uv=_r.getInterpolatedAttribute(a,o,l,c,p,new Qe)),n&&(h.uv1=_r.getInterpolatedAttribute(n,o,l,c,p,new Qe)),s&&(h.normal=_r.getInterpolatedAttribute(s,o,l,c,p,new H),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new H,materialIndex:0};_r.getNormal(ta,ia,ra,u.normal),h.face=u,h.barycoord=p}return h}var Dn=class extends ti{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ut,c=Ut,h,p){super(null,n,s,o,l,c,r,a,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tn=class extends jt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rr=new tt,_s=new tt,oa=[],Ms=new Fi,jc=new tt,br=new ri,Tr=new Ir,qc=class extends ri{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jc)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),Ms.copy(e.boundingBox).applyMatrix4(rr),this.boundingBox.union(Ms)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ir),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,rr),Tr.copy(e.boundingSphere).applyMatrix4(rr),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=e*(i.length+1)+1;for(let n=0;n<i.length;n++)i[n]=r[a+n]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(br.geometry=this.geometry,br.material=this.material,br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(i),e.ray.intersectsSphere(Tr)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,rr),_s.multiplyMatrices(i,rr),br.matrixWorld=_s,br.raycast(e,oa);for(let n=0,s=oa.length;n<s;n++){let o=oa[n];o.instanceId=a,o.object=this,t.push(o)}oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(r*this.count),r,this.count,fo,Ur));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vi=new Ir,Yc=new Qe(.5,.5),la=new H,wa=class{constructor(e=new Ni,t=new Ni,i=new Ni,r=new Ni,a=new Ni,n=new Ni){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],p=a[6],u=a[7],d=a[8],g=a[9],_=a[10],m=a[11],f=a[12],b=a[13],w=a[14],T=a[15];if(r[0].setComponents(l-n,u-c,m-d,T-f).normalize(),r[1].setComponents(l+n,u+c,m+d,T+f).normalize(),r[2].setComponents(l+s,u+h,m+g,T+b).normalize(),r[3].setComponents(l-s,u-h,m-g,T-b).normalize(),i)r[4].setComponents(o,p,_,w).normalize(),r[5].setComponents(l-o,u-p,m-_,T-w).normalize();else if(r[4].setComponents(l-o,u-p,m-_,T-w).normalize(),t===2e3)r[5].setComponents(l+o,u+p,m+_,T+w).normalize();else if(t===2001)r[5].setComponents(o,p,_,w).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){return Vi.center.set(0,0,0),Vi.radius=.7071067811865476+Yc.distanceTo(e.center),Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(la.x=r.normal.x>0?e.max.x:e.min.x,la.y=r.normal.y>0?e.max.y:e.min.y,la.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(la)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ss=new tt,Zc=class Ro{constructor(){this.coordinateSystem=Xi,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];Ss.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new wa),r[a].setFromProjectionMatrix(Ss,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new wa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Ro().copy(this)}},Fn=class extends ti{constructor(e=[],t=301,i,r,a,n,s,o,l,c){super(e,t,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fr=class extends ti{constructor(e,t,i=Wi,r,a,n,s=Ut,o=Ut,l,c=Nr,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:h},r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Po=class extends fr{constructor(e,t=Wi,i=301,r,a,n=Ut,s=Ut,o,l=Nr){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,i,r,a,n,s,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ao=class extends ti{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Un=class Co extends ji{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],u=0,d=0;g("z","y","x",-1,-1,r,i,t,s,n,0),g("z","y","x",1,-1,r,i,-t,s,n,1),g("x","z","y",1,1,t,r,i,a,s,2),g("x","z","y",1,-1,t,r,-i,a,s,3),g("x","y","z",1,-1,t,i,r,a,n,4),g("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new bi(c,3)),this.setAttribute("normal",new bi(h,3)),this.setAttribute("uv",new bi(p,2));function g(_,m,f,b,w,T,R,P,v,y,C){let U=T/v,N=R/y,V=T/2,Z=R/2,D=P/2,B=v+1,K=y+1,z=0,oe=0,W=new H;for(let q=0;q<K;q++){let ie=q*N-Z;for(let Se=0;Se<B;Se++)W[_]=(Se*U-V)*b,W[m]=ie*w,W[f]=D,c.push(W.x,W.y,W.z),W[_]=0,W[m]=0,W[f]=P>0?1:-1,h.push(W.x,W.y,W.z),p.push(Se/v),p.push(1-q/y),z+=1}for(let q=0;q<y;q++)for(let ie=0;ie<v;ie++){let Se=u+ie+B*q,Y=u+ie+B*(q+1),ee=u+(ie+1)+B*(q+1),pe=u+(ie+1)+B*q;l.push(Se,Y,pe),l.push(Y,ee,pe),oe+=6}o.addGroup(d,oe,C),d+=oe,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Kc=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){we("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;n=t||e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let c=i[r],h=i[r+1]-c,p=(n-c)/h;return(r+p)/(a-1)}getTangent(e,t){let i=1e-4,r=e-i,a=e+i;r<0&&(r=0),a>1&&(a=1);let n=this.getPoint(r),s=this.getPoint(a),o=t||(n.isVector2?new Qe:new H);return o.copy(s).sub(n).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],a=[],n=[],s=new H,o=new tt;for(let u=0;u<=e;u++){let d=u/e;r[u]=this.getTangentAt(d,new H)}a[0]=new H,n[0]=new H;let l=Number.MAX_VALUE,c=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);c<=l&&(l=c,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),p<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let u=1;u<=e;u++){if(a[u]=a[u-1].clone(),n[u]=n[u-1].clone(),s.crossVectors(r[u-1],r[u]),s.length()>2**-52){s.normalize();let d=Math.acos(ze(r[u-1].dot(r[u]),-1,1));a[u].applyMatrix4(o.makeRotationAxis(s,d))}n[u].crossVectors(r[u],a[u])}if(t===!0){let u=Math.acos(ze(a[0].dot(a[e]),-1,1));u/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(u=-u);for(let d=1;d<=e;d++)a[d].applyMatrix4(o.makeRotationAxis(r[d],u*d)),n[d].crossVectors(r[d],a[d])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function On(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,c){a(s,o,c*(o-n),c*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,c,h,p){let u=(s-n)/c-(o-n)/(c+h)+(o-s)/h,d=(o-s)/h-(l-s)/(h+p)+(l-o)/p;u*=h,d*=h,a(s,o,u,d)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}var ys=new H,bs=new H,sn=new On,on=new On,ln=new On,Jc=class extends Kc{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,a=r.length,n=(a-+!this.closed)*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,c;this.closed||s>0?l=r[(s-1)%a]:(bs.subVectors(r[0],r[1]).add(r[0]),l=bs);let h=r[s%a],p=r[(s+1)%a];if(this.closed||s+2<a?c=r[(s+2)%a]:(ys.subVectors(r[a-1],r[a-2]).add(r[a-1]),c=ys),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=l.distanceToSquared(h)**+u,g=h.distanceToSquared(p)**+u,_=p.distanceToSquared(c)**+u;g<1e-4&&(g=1),d<1e-4&&(d=g),_<1e-4&&(_=g),sn.initNonuniformCatmullRom(l.x,h.x,p.x,c.x,d,g,_),on.initNonuniformCatmullRom(l.y,h.y,p.y,c.y,d,g,_),ln.initNonuniformCatmullRom(l.z,h.z,p.z,c.z,d,g,_)}else this.curveType==="catmullrom"&&(sn.initCatmullRom(l.x,h.x,p.x,c.x,this.tension),on.initCatmullRom(l.y,h.y,p.y,c.y,this.tension),ln.initCatmullRom(l.z,h.z,p.z,c.z,this.tension));return i.set(sn.calc(o),on.calc(o),ln.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},In=class Lo extends ji{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,p=t/o,u=i/l,d=[],g=[],_=[],m=[];for(let f=0;f<h;f++){let b=f*u-s;for(let w=0;w<c;w++){let T=w*p-n;g.push(T,-b,0),_.push(0,0,1),m.push(w/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let w=b+c*f,T=b+c*(f+1),R=b+1+c*(f+1),P=b+1+c*f;d.push(w,T,P),d.push(T,R,P)}this.setIndex(d),this.setAttribute("position",new bi(g,3)),this.setAttribute("normal",new bi(_,3)),this.setAttribute("uv",new bi(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lo(t.width,t.height,t.widthSegments,t.heightSegments)}};function mr(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Ts(a))a.isRenderTargetTexture?(we("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Ts(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function Dt(e){let t={};for(let i=0;i<e.length;i++){let r=mr(e[i]);for(let a in r)t[a]=r[a]}return t}function Ts(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Qc(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function No(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var $c={clone:mr,merge:Dt},eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends Pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=mr(e.uniforms),this.uniformsGroups=Qc(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new Qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new De().fromArray(r.value);break;case"m4":this.uniforms[i].value=new tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ih=class extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rh=class extends Pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ah=class extends Pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ar(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ca(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var zr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(i):r,this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nh=class extends zr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:es,endingEnd:es}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ts:a=e,s=2*t-i;break;case is:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ts:n=e,o=2*i-t;break;case is:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-t)/(r-t),g=d*d,_=g*d,m=-p*_+2*p*g-p*d,f=(1+p)*_+(-1.5-2*p)*g+(-.5+p)*d+1,b=(-1-u)*_+(1.5+u)*g+.5*d,w=u*_-u*g;for(let T=0;T!==s;++T)a[T]=m*n[c+T]+f*n[l+T]+b*n[o+T]+w*n[h+T];return a}},sh=class extends zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let p=0;p!==s;++p)a[p]=n[l+p]*h+n[o+p]*c;return a}},oh=class extends zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lh=class extends zr{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this.inTangents,h=this.outTangents;if(!c||!h){let d=(i-t)/(r-t),g=1-d;for(let _=0;_!==s;++_)a[_]=n[l+_]*g+n[o+_]*d;return a}let p=s*2,u=e-1;for(let d=0;d!==s;++d){let g=n[l+d],_=n[o+d],m=u*p+d*2,f=h[m],b=h[m+1],w=e*p+d*2,T=c[w],R=c[w+1],P=hh(i,t,f,T,r);a[d]=Do(P,g,b,R,_)}return a}};function Do(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function ch(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function hh(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Do(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=ch(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}var hi=class{constructor(e,t,i,r){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ar(t,this.TimeBufferType),this.values=ar(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ar(e.times,Array),values:ar(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ca(e.settings)&&(i.settings={inTangents:ar(e.settings.inTangents,Array),outTangents:ar(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Sa:t=this.InterpolantFactoryMethodDiscrete;break;case Mn:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break;case $n:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(i);return we("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sa;case this.InterpolantFactoryMethodLinear:return Mn;case this.InterpolantFactoryMethodSmooth:return Ua;case this.InterpolantFactoryMethodBezier:return $n}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ca(this.settings)&&(Es(this.settings.inTangents,e),Es(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ca(this.settings)&&(ws(this.settings.inTangents,e),ws(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ce("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(Ce("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){Ce("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){Ce("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&gc(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){Ce("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ua,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s];if(l!==e[s+1]&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,h=c-i,p=c+i;for(let u=0;u!==i;++u){let d=t[c+u];if(d!==t[h+u]||d!==t[p+u]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,h=n*i;for(let p=0;p!==i;++p)t[h+p]=t[c+p]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,n),this.values=t.slice(0,n*i)),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);return i.createInterpolant=this.createInterpolant,ca(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Es(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function ws(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}hi.prototype.ValueTypeName="",hi.prototype.TimeBufferType=Float32Array,hi.prototype.ValueBufferType=Float32Array,hi.prototype.DefaultInterpolation=Mn;var Er=class extends hi{constructor(e,t,i){super(e,t,i)}};Er.prototype.ValueTypeName="bool",Er.prototype.ValueBufferType=Array,Er.prototype.DefaultInterpolation=Sa,Er.prototype.InterpolantFactoryMethodLinear=void 0,Er.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};uh.prototype.ValueTypeName="color";var dh=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};dh.prototype.ValueTypeName="number";var ph=class extends zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)zt.slerpFlat(a,0,n,l-s,n,l,o);return a}},Rs=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion",Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends hi{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="string",wr.prototype.ValueBufferType=Array,wr.prototype.DefaultInterpolation=Sa,wr.prototype.InterpolantFactoryMethodLinear=void 0,wr.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends hi{constructor(e,t,i,r){super(e,t,i,r)}};fh.prototype.ValueTypeName="vector";var ha=new H,ua=new zt,si=new H,Fo=class extends yi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ha,ua,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ha,ua,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,si.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Li=new H,Ps=new Qe,As=new Qe,li=class extends Fo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yn*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Ps,As),t.subVectors(As,Ps)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ia*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Uo=class extends Fo{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=-90,sr=1,En=class extends yi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new li(nr,sr,e,t);r.layers=this.layers,this.add(r);let a=new li(nr,sr,e,t);a.layers=this.layers,this.add(a);let n=new li(nr,sr,e,t);n.layers=this.layers,this.add(n);let s=new li(nr,sr,e,t);s.layers=this.layers,this.add(s);let o=new li(nr,sr,e,t);o.layers=this.layers,this.add(o);let l=new li(nr,sr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;_=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=g,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(h,p,u),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},mh=class extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},gh="\\[\\]\\.:\\/",vh=RegExp("[\\[\\]\\.:\\/]","g"),zn="[^\\[\\]\\.:\\/]",xh="[^"+gh.replace("\\.","")+"]",_h="((?:WC+[\\/:])*)".replace("WC",zn),Mh="(WCOD+)?".replace("WCOD",xh),Sh="(?:\\.(WC+)(?:\\[(.+)\\])?)?".replace("WC",zn),yh="\\.(WC+)(?:\\[(.+)\\])?".replace("WC",zn),bh=RegExp("^"+_h+Mh+Sh+yh+"$"),Th=["material","materials","bones","map"],Eh=class{constructor(e,t,i){let r=i||at.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},at=class cr{constructor(t,i,r){this.path=i,this.parsedPath=r||cr.parseTrackName(i),this.node=cr.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new cr.Composite(t,i,r):new cr(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vh,"")}static parseTrackName(t){let i=bh.exec(t);if(i===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Th.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=cr.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){we("PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){Ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){Ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[a];if(s===void 0){Ce("PropertyBinding: Trying to update property for track: "+i.nodeName+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};at.Composite=Eh,at.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},at.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},at.prototype.GetterByBindingType=[at.prototype._getValue_direct,at.prototype._getValue_array,at.prototype._getValue_arrayElement,at.prototype._getValue_toArray],at.prototype.SetterByBindingTypeAndVersioning=[[at.prototype._setValue_direct,at.prototype._setValue_direct_setNeedsUpdate,at.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[at.prototype._setValue_array,at.prototype._setValue_array_setNeedsUpdate,at.prototype._setValue_array_setMatrixWorldNeedsUpdate],[at.prototype._setValue_arrayElement,at.prototype._setValue_arrayElement_setNeedsUpdate,at.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[at.prototype._setValue_fromArray,at.prototype._setValue_fromArray_setNeedsUpdate,at.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};function Cs(e,t,i,r){let a=wh(r);switch(i){case Al:return e*t;case fo:case mo:return e*t/a.components*a.byteLength;case Ma:case go:return e*t*2/a.components*a.byteLength;case Cl:return e*t*3/a.components*a.byteLength;case dr:case vo:return e*t*4/a.components*a.byteLength;case Ll:case Nl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Dl:case Fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ol:case zl:return Math.max(e,16)*Math.max(t,8)/4;case Ul:case Il:return Math.max(e,8)*Math.max(t,8)/2;case Bl:case Hl:case Gl:case Wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Vl:case Xl:case kl:case jl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ec:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ic:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ac:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case sc:case oc:case lc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case cc:case hc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case uc:case dc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${i} format.`)}function wh(e){switch(e){case Gi:case Tl:return{byteLength:1,components:1};case ho:case El:case di:return{byteLength:2,components:1};case uo:case po:return{byteLength:2,components:4};case Wi:case wl:case Ur:return{byteLength:4,components:1};case Rl:case Pl:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?we("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Oo(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Rh(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,p=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=e.HALF_FLOAT;else if(c instanceof Uint16Array)d=o.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=e.SHORT;else if(c instanceof Uint32Array)d=e.UNSIGNED_INT;else if(c instanceof Int32Array)d=e.INT;else if(c instanceof Int8Array)d=e.BYTE;else if(c instanceof Uint8Array)d=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function r(o,l,c){let h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<p.length;d++){let g=p[u],_=p[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,p[u]=_)}p.length=u+1;for(let d=0,g=p.length;d<g;d++){let _=p[d];e.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var Oe={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:"gl_FragColor = linearToOutputTexel( gl_FragColor );",colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,lights_fragment_begin:`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},de={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new De}},envmap:{envMap:{value:null},envMapRotation:{value:new De},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new De}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new De}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new De},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new De},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new De},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new De}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new De}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new De}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0},uvTransform:{value:new De}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new De},alphaMap:{value:null},alphaMapTransform:{value:new De},alphaTest:{value:0}}},ci={basic:{uniforms:Dt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Dt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Dt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Dt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Dt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Dt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Dt([de.points,de.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Dt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Dt([de.common,de.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Dt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Dt([de.sprite,de.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new De},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new De}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distance:{uniforms:Dt([de.common,de.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distance_vert,fragmentShader:Oe.distance_frag},shadow:{uniforms:Dt([de.lights,de.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ci.physical={uniforms:Dt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new De},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new De},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new De},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new De},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new De},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new De},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new De},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new De},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new De},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new De},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new De},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new De},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new De}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var da={r:0,b:0,g:0},Ph=new tt,Io=new De;Io.set(-1,0,0,0,1,0,0,0,1);function Ah(e,t,i,r,a,n){let s=new Ye(0),o=a===!0?0:1,l,c,h=null,p=0,u=null;function d(b){let w=b.isScene===!0?b.background:null;if(w&&w.isTexture){let T=b.backgroundBlurriness>0;w=t.get(w,T)}return w}function g(b){let w=!1,T=d(b);T===null?m(s,o):T&&T.isColor&&(m(T,1),w=!0);let R=e.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,n):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function _(b,w){let T=d(w);T&&T.isCubeTexture?(c===void 0&&(c=new ri(new Un(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:mr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,P,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ph.makeRotationFromEuler(w.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Io),c.material.toneMapped=Ge.getTransfer(T.colorSpace)!==ba,(h!==T||p!==T.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=T,p=T.version,u=e.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ri(new In(2,2),new pi({name:"BackgroundMaterial",uniforms:mr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(T.colorSpace)!==ba,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||p!==T.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=T,p=T.version,u=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function m(b,w){b.getRGB(da,No(e)),i.buffers.color.setClear(da.r,da.g,da.b,w,n)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(b,w=1){s.set(b),o=w,m(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,m(s,o)},render:g,addToRenderList:_,dispose:f}}function Ch(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=u(null),n=a,s=!1;function o(N,V,Z,D,B){let K=!1,z=p(N,D,Z,V);n!==z&&(n=z,c(n.object)),K=d(N,D,Z,B),K&&g(N,D,Z,B),B!==null&&t.update(B,e.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,T(N,V,Z,D),B!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return e.createVertexArray()}function c(N){return e.bindVertexArray(N)}function h(N){return e.deleteVertexArray(N)}function p(N,V,Z,D){let B=D.wireframe===!0,K=r[V.id];K===void 0&&(K={},r[V.id]=K);let z=N.isInstancedMesh===!0?N.id:0,oe=K[z];oe===void 0&&(oe={},K[z]=oe);let W=oe[Z.id];W===void 0&&(W={},oe[Z.id]=W);let q=W[B];return q===void 0&&(q=u(l()),W[B]=q),q}function u(N){let V=[],Z=[],D=[];for(let B=0;B<i;B++)V[B]=0,Z[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Z,attributeDivisors:D,object:N,attributes:{},index:null}}function d(N,V,Z,D){let B=n.attributes,K=V.attributes,z=0,oe=Z.getAttributes();for(let W in oe)if(oe[W].location>=0){let q=B[W],ie=K[W];if(ie===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(ie=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(ie=N.instanceColor)),q===void 0||q.attribute!==ie||ie&&q.data!==ie.data)return!0;z++}return n.attributesNum!==z||n.index!==D}function g(N,V,Z,D){let B={},K=V.attributes,z=0,oe=Z.getAttributes();for(let W in oe)if(oe[W].location>=0){let q=K[W];q===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(q=N.instanceColor));let ie={};ie.attribute=q,q&&q.data&&(ie.data=q.data),B[W]=ie,z++}n.attributes=B,n.attributesNum=z,n.index=D}function _(){let N=n.newAttributes;for(let V=0,Z=N.length;V<Z;V++)N[V]=0}function m(N){f(N,0)}function f(N,V){let Z=n.newAttributes,D=n.enabledAttributes,B=n.attributeDivisors;Z[N]=1,D[N]===0&&(e.enableVertexAttribArray(N),D[N]=1),B[N]!==V&&(e.vertexAttribDivisor(N,V),B[N]=V)}function b(){let N=n.newAttributes,V=n.enabledAttributes;for(let Z=0,D=V.length;Z<D;Z++)V[Z]!==N[Z]&&(e.disableVertexAttribArray(Z),V[Z]=0)}function w(N,V,Z,D,B,K,z){z===!0?e.vertexAttribIPointer(N,V,Z,B,K):e.vertexAttribPointer(N,V,Z,D,B,K)}function T(N,V,Z,D){_();let B=D.attributes,K=Z.getAttributes(),z=V.defaultAttributeValues;for(let oe in K){let W=K[oe];if(W.location>=0){let q=B[oe];if(q===void 0&&(oe==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),oe==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),q!==void 0){let ie=q.normalized,Se=q.itemSize,Y=t.get(q);if(Y===void 0)continue;let ee=Y.buffer,pe=Y.type,_e=Y.bytesPerElement,$=pe===e.INT||pe===e.UNSIGNED_INT||q.gpuType===1013;if(q.isInterleavedBufferAttribute){let J=q.data,Ee=J.isInterleavedBuffer===!0?J.stride:J.itemSize,Ue=q.offset;if(J.isInstancedInterleavedBuffer||J.isInstancedBufferAttribute){for(let ve=0;ve<W.locationSize;ve++)f(W.location+ve,J.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let ve=0;ve<W.locationSize;ve++)m(W.location+ve);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let ve=0;ve<W.locationSize;ve++)w(W.location+ve,Se/W.locationSize,pe,ie,Ee*_e,(Ue+Se/W.locationSize*ve)*_e,$)}else{if(q.isInstancedBufferAttribute){for(let J=0;J<W.locationSize;J++)f(W.location+J,q.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let J=0;J<W.locationSize;J++)m(W.location+J);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let J=0;J<W.locationSize;J++)w(W.location+J,Se/W.locationSize,pe,ie,Se*_e,Se/W.locationSize*J*_e,$)}}else if(z!==void 0){let ie=z[oe];if(ie!==void 0)switch(ie.length){case 2:e.vertexAttrib2fv(W.location,ie);break;case 3:e.vertexAttrib3fv(W.location,ie);break;case 4:e.vertexAttrib4fv(W.location,ie);break;default:e.vertexAttrib1fv(W.location,ie)}}}}b()}function R(){C();for(let N in r){let V=r[N];for(let Z in V){let D=V[Z];for(let B in D){let K=D[B];for(let z in K)h(K[z].object),delete K[z];delete D[B]}}delete r[N]}}function P(N){if(r[N.id]===void 0)return;let V=r[N.id];for(let Z in V){let D=V[Z];for(let B in D){let K=D[B];for(let z in K)h(K[z].object),delete K[z];delete D[B]}}delete r[N.id]}function v(N){for(let V in r){let Z=r[V];for(let D in Z){let B=Z[D];if(B[N.id]===void 0)continue;let K=B[N.id];for(let z in K)h(K[z].object),delete K[z];delete B[N.id]}}}function y(N){for(let V in r){let Z=r[V],D=N.isInstancedMesh===!0?N.id:0,B=Z[D];if(B!==void 0){for(let K in B){let z=B[K];for(let oe in z)h(z[oe].object),delete z[oe];delete B[K]}delete Z[D],Object.keys(Z).length===0&&delete r[V]}}}function C(){U(),s=!0,n!==a&&(n=a,c(n.object))}function U(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:U,dispose:R,releaseStatesOfGeometry:P,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Lh(e,t,i){let r;this.setMode=function(a){r=a},this.render=function(a,n){e.drawArrays(r,a,n),i.update(n,r,1)},this.renderInstances=function(a,n,s){s!==0&&(e.drawArraysInstanced(r,a,n,s),i.update(n,r,s))},this.renderMultiDraw=function(a,n,s){if(s===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,a,0,n,0,s);let o=0;for(let l=0;l<s;l++)o+=n[l];i.update(o,r,1)}}function Nh(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(v){return v===1023||r.convert(v)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function o(v){let y=v===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==1009&&v!==1015&&!y&&r.convert(v)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision===void 0?"highp":i.precision,h=l(c);h!==c&&(we("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.logarithmicDepthBuffer===!0&&p===!1;i.reversedDepthBuffer===!0&&p===!1&&we("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&p===!0&&we("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),R=e.getParameter(e.MAX_SAMPLES),P=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:T,maxSamples:R,samples:P}}function Dh(e){let t=this,i=null,r=0,a=!1,n=!1,s=new Ni,o=new De,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||r!==0||a;return a=u,r=p.length,d},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(p,u){i=h(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,_=p.clipIntersection,m=p.clipShadows,f=e.get(p);if(!a||g===null||g.length===0||n&&!m)n?h(null):c();else{let b=n?0:r,w=b*4,T=f.clippingState||null;l.value=T,T=h(g,u,w,d);for(let R=0;R!==w;++R)T[R]=i[R];f.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(p,u,d,g){let _=p===null?0:p.length,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let f=d+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let w=0,T=d;w!==_;++w,T+=4)s.copy(p[w]).applyMatrix4(b,o),s.normal.toArray(m,T),m[T+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Bn=class extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fn(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Un(5,5,5),a=new pi({name:"CubemapFromEquirect",uniforms:mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let n=new ri(r,a),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=Kt),new En(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Ls=256,Fh=3,Uh=20,zo=256,Bo=16,Oh=3,Ih=new H,zh=new Ye,Ns=class Ho{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new En(1,10,null),this._boxMesh=new ri(new Un(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=Ih}=n,l=this._renderer;this._setSize(s);let c=this._allocateTarget(),h=this._getSourceTarget(!0);i>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(zh));let m=new En(r,a,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,i>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,i)),this._applyPMREM(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Us(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Ls,Sc(t))}_fromTexture(t,i){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?Ls:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Ds(t,!1,!1),r=Math.log2(t)-Fh;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Ds(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,r){let a=this._boxMesh,n=this._cubeCamera;a.material=r,n.renderTarget=t,n.activeMipmapLevel=i;let s=t.width>>i;t.viewport.set(0,0,s,s),n.update(this._renderer,a),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===301||t.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Us()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fs()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bh(),this._integrationMaterial=Hh());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Bo);for(let s=0;s<=r;s++){let o=Ho.lodToRoughness(s,r);if(s>r-Oh)n.roughness.value=o,this._renderCube(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(zo*o**4))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._renderCube(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Vh());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._renderCube(t,0,r),a.envMap.value=t.texture,this._renderCube(n,0,r)}};function Ds(e,t,i){return new Bn(e,{minFilter:Fr,generateMipmaps:t,type:di,colorSpace:Sn,depthBuffer:i})}function Br(e,t,i){return new pi({name:e,uniforms:t,vertexShader:Oe.cube_vert,fragmentShader:i,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Bh(){return Br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zo}u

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
	`)}function Hh(){return Br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bo}},`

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
	`)}function Vh(){return Br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uh}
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
	`)}function Fs(){return Br("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Us(){return Br("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gh(e){let t=new WeakMap,i=new WeakMap,r=null;function a(u,d=!1){return u==null?null:d?s(u):n(u)}function n(u){if(u&&u.isTexture){let d=u.mapping;if(d===303||d===304){if(t.has(u))return o(t.get(u).texture,u.mapping);{let g=u.image;if(g&&g.height>0){let _=new Bn(g.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}return null}}}return u}function s(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===303||d===304,_=d===301||d===302;if(g||_){let m=i.get(u),f=m===void 0?0:m.texture.pmremVersion;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return r===null&&(r=new Ns(e)),m=g?r.fromEquirectangular(u,m):r.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),m.texture;if(m!==void 0)return m.texture;{let b=u.image;return g&&b&&b.height>0||_&&b&&l(b)?(r===null&&(r=new Ns(e)),m=g?r.fromEquirectangular(u):r.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,i.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,d){return d===303?u.mapping=301:d===304&&(u.mapping=302),u}function l(u){let d=0;for(let g=0;g<6;g++)u[g]!==void 0&&d++;return d===6}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=i.get(d);g!==void 0&&(i.delete(d),g.dispose())}function p(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:p}}function Wh(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ma("WebGLRenderer: "+r+" extension not supported."),a}}}function Xh(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(g=>delete a[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete a[g.id],s.unregister(g);let _=n.get(g);_&&(t.remove(_),n.delete(g)),r.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,i.memory.geometries--}function c(g,_){return a[_.id]===void 0&&(_.addEventListener("dispose",o),a[_.id]=new WeakRef(_),s.register(_,_.id,_),i.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function p(g){let _=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let b=_===null?m.array.length/3-1:_.array.length,w=new(m.count>=65535?Eo:To)(Math.ceil(b/3)*6,1),T=w.array;if(_!==null){let P=_.array;f=_.version;for(let v=0,y=0;v<b;v+=3){let C=P[v+0],U=P[v+1],N=P[v+2];T[y++]=C,T[y++]=U,T[y++]=U,T[y++]=N,T[y++]=N,T[y++]=C}}else{f=m.version;for(let P=0,v=0;P<b;P+=3){let y=P+0,C=P+1,U=P+2;T[v++]=y,T[v++]=C,T[v++]=C,T[v++]=U,T[v++]=U,T[v++]=y}}w.version=f;let R=n.get(g);R&&t.remove(R),n.set(g,w)}function u(g){let _=n.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&p(g)}else p(g);return n.get(g)}function d(){for(let g in a){let _=a[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function kh(e,t,i){let r,a,n;this.setMode=function(s){r=s},this.setIndex=function(s){a=s.type,n=s.bytesPerElement},this.render=function(s,o){e.drawElements(r,o,a,s*n),i.update(o,r,1)},this.renderInstances=function(s,o,l){l!==0&&(e.drawElementsInstanced(r,o,a,s*n,l),i.update(o,r,l))},this.renderMultiDraw=function(s,o,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,o,0,a,s,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];i.update(c,r,1)}}function jh(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=n/3*o;break;case e.LINES:i.lines+=n/2*o;break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:Ce("WebGLInfo: Unknown draw mode:",s)}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function qh(e,t,i){let r=new WeakMap,a=new lt;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h===void 0?0:h.length,u=r.get(o);if(u===void 0||u.count!==p){let C=function(){v.dispose(),r.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],w=0;d===!0&&(w=1),g===!0&&(w=2),_===!0&&(w=3);let T=o.attributes.position.count*w,R=1;T>t.maxTextureSize&&(R=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let P=new Float32Array(T*R*4*p),v=new _o(P,T,R,p);v.type=Ur,v.needsUpdate=!0;let y=w*4;for(let U=0;U<p;U++){let N=m[U],V=f[U],Z=b[U],D=T*R*4*U;for(let B=0;B<N.count;B++){let K=B*y;d===!0&&(a.fromBufferAttribute(N,B),P[D+K+0]=a.x,P[D+K+1]=a.y,P[D+K+2]=a.z,P[D+K+3]=0),g===!0&&(a.fromBufferAttribute(V,B),P[D+K+4]=a.x,P[D+K+5]=a.y,P[D+K+6]=a.z,P[D+K+7]=0),_===!0&&(a.fromBufferAttribute(Z,B),P[D+K+8]=a.x,P[D+K+9]=a.y,P[D+K+10]=a.z,P[D+K+11]=Z.itemSize===4?a.w:1)}}u={count:p,texture:v,size:new Qe(T,R)},r.set(o,u),o.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",g),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:n}}function Yh(e,t,i,r,a){let n=new WeakMap;function s(c){let h=a.render.frame,p=c.geometry,u=t.get(c,p);if(n.get(u)!==h&&(t.update(u),n.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),n.get(c)!==h&&(i.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&i.update(c.instanceColor,e.ARRAY_BUFFER),n.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;n.get(d)!==h&&(d.update(),n.set(d,h))}return u}function o(){n=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),r.releaseStatesOfObject(h),i.remove(h.instanceMatrix),h.instanceColor!==null&&i.remove(h.instanceColor)}return{update:s,dispose:o}}var Zh={1:"LINEAR_TONE_MAPPING",2:"REINHARD_TONE_MAPPING",3:"CINEON_TONE_MAPPING",4:"ACES_FILMIC_TONE_MAPPING",6:"AGX_TONE_MAPPING",7:"NEUTRAL_TONE_MAPPING",5:"CUSTOM_TONE_MAPPING"};function Kh(e,t,i,r,a,n){let s=new ui(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ji;h.setAttribute("position",new bi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bi([0,2,0,0,2,0],2));let p=new ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ri(h,p),d=new Uo(-1,1,1,-1,0,1),g=null,_=null,m=!1,f,b=null,w=[],T=!1;this.setSize=function(R,P){s.setSize(R,P),o!==null&&o.setSize(R,P),l!==null&&l.setSize(R,P);for(let v=0;v<w.length;v++){let y=w[v];y.setSize&&y.setSize(R,P)}},this.setEffects=function(R){w=R,T=w.length>0&&w[0].isRenderPass===!0;let P=s.width,v=s.height;w.length>0&&o===null&&(o=new ui(P,v,{type:di,depthBuffer:!1,stencilBuffer:!1}),l=new ui(P,v,{type:di,depthBuffer:!1,stencilBuffer:!1}));let y=a===!0&&w.some(C=>C.needsDepthTexture===!0);y!==(s.depthTexture!==null)&&(y===!0&&c===null&&(c=new fr(P,v),n===!0&&(c.format=_a,c.type=Cn)),s.dispose(),s.depthTexture=y?c:null,s.resolveDepthBuffer=y,s.storeMultisampledDepthBuffer=y);for(let C=0;C<w.length;C++){let U=w[C];U.setSize&&U.setSize(P,v),y&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(R,P){if(m||R.toneMapping===0&&w.length===0)return!1;if(b=P,P!==null){let v=P.width,y=P.height;(s.width!==v||s.height!==y)&&this.setSize(v,y)}return T===!1&&R.setRenderTarget(s),f=R.toneMapping,R.toneMapping=0,!0},this.hasRenderPass=function(){return T},this.end=function(R,P){R.toneMapping=f,m=!0;let v=s,y=o;for(let C=0;C<w.length;C++){let U=w[C];U.enabled!==!1&&(U.render(R,y,v,P),U.needsSwap!==!1&&(v=y,y=y===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,p.defines={},Ge.getTransfer(g)==="srgb"&&(p.defines.SRGB_TRANSFER="");let C=Zh[_];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(b),R.render(u,d),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Vo=new ti,Go=new fr(1,1),Wo=new Po(1),Xo=new _o,ko=new Ac,jo=new Fn,Os=[],Is=[],zs=new Float32Array(16),Bs=new Float32Array(9),Hs=new Float32Array(4);function gr(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Os[a];if(n===void 0&&(n=new Float32Array(a),Os[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function ut(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function dt(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Aa(e,t){let i=Is[t];i===void 0&&(i=new Int32Array(t),Is[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Jh(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Qh(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ut(i,t))return;e.uniform2fv(this.addr,t),dt(i,t)}}function $h(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(ut(i,t))return;e.uniform3fv(this.addr,t),dt(i,t)}}function eu(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ut(i,t))return;e.uniform4fv(this.addr,t),dt(i,t)}}function tu(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ut(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),dt(i,t)}else{if(ut(i,r))return;Hs.set(r),e.uniformMatrix2fv(this.addr,!1,Hs),dt(i,r)}}function iu(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ut(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),dt(i,t)}else{if(ut(i,r))return;Bs.set(r),e.uniformMatrix3fv(this.addr,!1,Bs),dt(i,r)}}function ru(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(ut(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),dt(i,t)}else{if(ut(i,r))return;zs.set(r),e.uniformMatrix4fv(this.addr,!1,zs),dt(i,r)}}function au(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function nu(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ut(i,t))return;e.uniform2iv(this.addr,t),dt(i,t)}}function su(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ut(i,t))return;e.uniform3iv(this.addr,t),dt(i,t)}}function ou(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ut(i,t))return;e.uniform4iv(this.addr,t),dt(i,t)}}function lu(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function cu(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(ut(i,t))return;e.uniform2uiv(this.addr,t),dt(i,t)}}function hu(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(ut(i,t))return;e.uniform3uiv(this.addr,t),dt(i,t)}}function uu(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(ut(i,t))return;e.uniform4uiv(this.addr,t),dt(i,t)}}function Ca(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function du(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;n=this.type===e.SAMPLER_2D_SHADOW?Ca(Go):Vo,i.setTexture2D(t||n,a)}function pu(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||ko,a)}function fu(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;n=this.type===e.SAMPLER_CUBE_SHADOW?Ca(Wo):jo,i.setTextureCube(t||n,a)}function mu(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Xo,a)}function gu(e){switch(e){case 5126:return Jh;case 35664:return Qh;case 35665:return $h;case 35666:return eu;case 35674:return tu;case 35675:return iu;case 35676:return ru;case 5124:case 35670:return au;case 35667:case 35671:return nu;case 35668:case 35672:return su;case 35669:case 35673:return ou;case 5125:return lu;case 36294:return cu;case 36295:return hu;case 36296:return uu;case 35678:case 36198:case 36298:case 36306:case 35682:return du;case 35679:case 36299:case 36307:return pu;case 35680:case 36300:case 36308:case 36293:return fu;case 36289:case 36303:case 36311:case 36292:return mu}}function vu(e,t){e.uniform1fv(this.addr,t)}function xu(e,t){let i=gr(t,this.size,2);e.uniform2fv(this.addr,i)}function _u(e,t){let i=gr(t,this.size,3);e.uniform3fv(this.addr,i)}function Mu(e,t){let i=gr(t,this.size,4);e.uniform4fv(this.addr,i)}function Su(e,t){let i=gr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function yu(e,t){let i=gr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function bu(e,t){let i=gr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Tu(e,t){e.uniform1iv(this.addr,t)}function Eu(e,t){e.uniform2iv(this.addr,t)}function wu(e,t){e.uniform3iv(this.addr,t)}function Ru(e,t){e.uniform4iv(this.addr,t)}function Pu(e,t){e.uniform1uiv(this.addr,t)}function Au(e,t){e.uniform2uiv(this.addr,t)}function Cu(e,t){e.uniform3uiv(this.addr,t)}function Lu(e,t){e.uniform4uiv(this.addr,t)}function Nu(e,t,i){let r=this.cache,a=t.length,n=Aa(i,a);ut(r,n)||(e.uniform1iv(this.addr,n),dt(r,n));let s;s=this.type===e.SAMPLER_2D_SHADOW?Ca(Go):Vo;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function Du(e,t,i){let r=this.cache,a=t.length,n=Aa(i,a);ut(r,n)||(e.uniform1iv(this.addr,n),dt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||ko,n[s])}function Fu(e,t,i){let r=this.cache,a=t.length,n=Aa(i,a);ut(r,n)||(e.uniform1iv(this.addr,n),dt(r,n));let s;s=this.type===e.SAMPLER_CUBE_SHADOW?Ca(Wo):jo;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function Uu(e,t,i){let r=this.cache,a=t.length,n=Aa(i,a);ut(r,n)||(e.uniform1iv(this.addr,n),dt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Xo,n[s])}function Ou(e){switch(e){case 5126:return vu;case 35664:return xu;case 35665:return _u;case 35666:return Mu;case 35674:return Su;case 35675:return yu;case 35676:return bu;case 5124:case 35670:return Tu;case 35667:case 35671:return Eu;case 35668:case 35672:return wu;case 35669:case 35673:return Ru;case 5125:return Pu;case 36294:return Au;case 36295:return Cu;case 36296:return Lu;case 35678:case 36198:case 36298:case 36306:case 35682:return Nu;case 35679:case 36299:case 36307:return Du;case 35680:case 36300:case 36308:case 36293:return Fu;case 36289:case 36303:case 36311:case 36292:return Uu}}var Iu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gu(t.type)}},zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ou(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},cn=/(\w+)(\])?(\[|\.)?/g;function Vs(e,t){e.seq.push(t),e.map[t.id]=t}function Hu(e,t,i){let r=e.name,a=r.length;for(cn.lastIndex=0;;){let n=cn.exec(r),s=cn.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o|=0),c===void 0||c==="["&&s+2===a){Vs(i,c===void 0?new Iu(o,e,t):new zu(o,e,t));break}{let h=i.map[o];h===void 0&&(h=new Bu(o),Vs(i,h)),i=h}}}var xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n);Hu(s,e.getUniformLocation(t,s.name),this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}};function Gs(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Vu=37297,Gu=0;function Wu(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Ws=new De;function Xu(e){Ge._getMatrix(Ws,Ge.workingColorSpace,e);let t=`mat3( ${Ws.elements.map(i=>i.toFixed(4))} )`;switch(Ge.getTransfer(e)){case ya:return[t,"LinearTransferOETF"];case ba:return[t,"sRGBTransferOETF"];default:return we("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Xs(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+Wu(e.getShaderSource(t),s)}return a}function ku(e,t){let i=Xu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ju={1:"Linear",2:"Reinhard",3:"Cineon",4:"ACESFilmic",6:"AgX",7:"Neutral",5:"Custom"};function qu(e,t){let i=ju[t];return i===void 0?(we("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var pa=new H;function Yu(){return Ge.getLuminanceCoefficients(pa),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${pa.x.toFixed(4)}, ${pa.y.toFixed(4)}, ${pa.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zu(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Ku(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Ju(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Ar(e){return e!==""}function ks(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function js(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Qu=/^[ \t]*#include +<([\w\d./]+)>/gm;function wn(e){return e.replace(Qu,$u)}function $u(e,t){let i=Oe[t];if(i===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wn(i)}var ed=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qs(e){return e.replace(ed,td)}function td(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Ys(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var id={1:"SHADOWMAP_TYPE_PCF",3:"SHADOWMAP_TYPE_VSM"};function rd(e){return id[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ad={302:"ENVMAP_MODE_REFRACTION"};function nd(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":ad[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sd={0:"ENVMAP_BLENDING_MULTIPLY",1:"ENVMAP_BLENDING_MIX",2:"ENVMAP_BLENDING_ADD"};function od(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":sd[e.combine]||"ENVMAP_BLENDING_NONE"}function ld(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=rd(i),c=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nd(i),p=od(i),u=Zu(i),d=Ku(n),g=a.createProgram(),_,m,f=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(_=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,d].filter(Ar).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,d].filter(Ar).join(`
`),m.length>0&&(m+=`
`)):(_=[Ys(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,d,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),m=[Ys(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,d,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+p:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping===0?"":"#define TONE_MAPPING",i.toneMapping===0?"":Oe.tonemapping_pars_fragment,i.toneMapping===0?"":qu("toneMapping",i.toneMapping),i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,ku("linearToOutputTexel",i.outputColorSpace),Yu(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Ar).join(`
`)),s=wn(s),s=ks(s,i),s=js(s,i),o=wn(o),o=ks(o,i),o=js(o,i),s=qs(s),o=qs(o),i.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",i.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=f+_+s,w=f+m+o,T=Gs(a,a.VERTEX_SHADER,b),R=Gs(a,a.FRAGMENT_SHADER,w);a.attachShader(g,T),a.attachShader(g,R),i.index0AttributeName===void 0?i.hasPositionAttribute===!0&&a.bindAttribLocation(g,0,"position"):a.bindAttribLocation(g,0,i.index0AttributeName),a.linkProgram(g);function P(U){if(e.debug.checkShaderErrors){let N=a.getProgramInfoLog(g)||"",V=a.getShaderInfoLog(T)||"",Z=a.getShaderInfoLog(R)||"",D=N.trim(),B=V.trim(),K=Z.trim(),z=!0,oe=!0;if(a.getProgramParameter(g,a.LINK_STATUS)===!1)if(z=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,g,T,R);else{let W=Xs(a,T,"vertex"),q=Xs(a,R,"fragment");Ce("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(g,a.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+D+`
`+W+`
`+q)}else D===""?(B===""||K==="")&&(oe=!1):we("WebGLProgram: Program Info Log:",D);oe&&(U.diagnostics={runnable:z,programLog:D,vertexShader:{log:B,prefix:_},fragmentShader:{log:K,prefix:m}})}a.deleteShader(T),a.deleteShader(R),v=new xa(a,g),y=Ju(a,g)}let v;this.getUniforms=function(){return v===void 0&&P(this),v};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=a.getProgramParameter(g,Vu)),C},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Gu++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=R,this}var cd=0,hd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ud(e),t.set(e,i)),i}},ud=class{constructor(e){this.id=cd++,this.code=e,this.usedTimes=0}};function dd(e){return e===1030||e===37490||e===36285}function pd(e,t,i,r,a,n){let s=new yo,o=new hd,l=new Set,c=[],h=new Map,p=r.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,y,C,U,N,V){let Z=U.fog,D=N.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=t.get(v.envMap||B,K),oe=u[v.type],W=r.precision;v.precision!==null&&(W=r.getMaxPrecision(v.precision),W!==v.precision&&we("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let q=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=q===void 0?0:q.length,Se=0;D.morphAttributes.position!==void 0&&(Se=1),D.morphAttributes.normal!==void 0&&(Se=2),D.morphAttributes.color!==void 0&&(Se=3);let Y,ee,pe,_e;if(oe){let mt=ci[oe];Y=mt.vertexShader,ee=mt.fragmentShader}else{Y=v.vertexShader,ee=v.fragmentShader;let mt=o.getVertexShaderStage(v),Vr=o.getFragmentShaderStage(v);o.update(v,mt,Vr),pe=mt.id,_e=Vr.id}let $=e.getRenderTarget(),J=e.state.buffers.depth.getReversed(),Ee=N.isInstancedMesh===!0,Ue=N.isBatchedMesh===!0,ve=!!v.map,At=!!v.matcap,St=!!z,xt=St&&z.isPMREMTexture===!0,rt=!!v.aoMap,ft=!!v.lightMap,st=!!v.bumpMap&&v.wireframe===!1,It=!!v.normalMap,Ct=!!v.displacementMap,Lt=!!v.emissiveMap,E=!!v.metalnessMap,x=!!v.roughnessMap,S=v.anisotropy>0,re=v.clearcoat>0,X=v.diffuseRoughness>0,le=v.dispersion>0,k=v.retroreflectivity>0,F=v.iridescence>0,j=v.sheen>0,te=v.transmission>0,xe=S&&!!v.anisotropyMap,ae=re&&!!v.clearcoatMap,Le=re&&!!v.clearcoatNormalMap,Re=re&&!!v.clearcoatRoughnessMap,Ne=X&&!!v.diffuseRoughnessMap,We=F&&!!v.iridescenceMap,je=F&&!!v.iridescenceThicknessMap,me=j&&!!v.sheenColorMap,Pe=j&&!!v.sheenRoughnessMap,Be=!!v.specularMap,He=!!v.specularColorMap,A=!!v.specularIntensityMap,ce=te&&!!v.transmissionMap,ne=te&&!!v.thicknessMap,ye=!!v.gradientMap,Ae=!!v.alphaMap,Te=v.alphaTest>0,Ze=!!v.alphaHash,Fe=!!v.extensions,yt=0;v.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(yt=e.toneMapping);let Ke=xt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,bt={shaderID:oe,shaderType:v.type,shaderName:v.name,vertexShader:Y,fragmentShader:ee,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:_e,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Ue,batchingColor:Ue&&N._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,outputColorSpace:$===null?e.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ve,matcap:At,envMap:St,envMapMode:St&&z.mapping,envMapPMREM:xt,envMapMaxLod:xt?Ke.length-1:null,envMapSize:xt?Ke[0].width:null,aoMap:rt,lightMap:ft,bumpMap:st,normalMap:It,displacementMap:Ct,emissiveMap:Lt,normalMapObjectSpace:It&&v.normalMapType===1,normalMapTangentSpace:It&&v.normalMapType===0,packedNormalMap:It&&v.normalMapType===0&&dd(v.normalMap.format),metalnessMap:E,roughnessMap:x,anisotropy:S,anisotropyMap:xe,clearcoat:re,clearcoatMap:ae,clearcoatNormalMap:Le,clearcoatRoughnessMap:Re,diffuseRoughness:X,diffuseRoughnessMap:Ne,dispersion:le,retroreflection:k,iridescence:F,iridescenceMap:We,iridescenceThicknessMap:je,sheen:j,sheenColorMap:me,sheenRoughnessMap:Pe,specularMap:Be,specularColorMap:He,specularIntensityMap:A,transmission:te,transmissionMap:ce,thicknessMap:ne,gradientMap:ye,opaque:v.transparent===!1&&v.blending===1&&v.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Te,alphaHash:Ze,combine:v.combine,mapUv:ve&&d(v.map.channel),aoMapUv:rt&&d(v.aoMap.channel),lightMapUv:ft&&d(v.lightMap.channel),bumpMapUv:st&&d(v.bumpMap.channel),normalMapUv:It&&d(v.normalMap.channel),displacementMapUv:Ct&&d(v.displacementMap.channel),emissiveMapUv:Lt&&d(v.emissiveMap.channel),metalnessMapUv:E&&d(v.metalnessMap.channel),roughnessMapUv:x&&d(v.roughnessMap.channel),anisotropyMapUv:xe&&d(v.anisotropyMap.channel),clearcoatMapUv:ae&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:Le&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Re&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ne&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:We&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:je&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&d(v.sheenRoughnessMap.channel),specularMapUv:Be&&d(v.specularMap.channel),specularColorMapUv:He&&d(v.specularColorMap.channel),specularIntensityMapUv:A&&d(v.specularIntensityMap.channel),transmissionMapUv:ce&&d(v.transmissionMap.channel),thicknessMapUv:ne&&d(v.thicknessMap.channel),alphaMapUv:Ae&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(It||S),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(ve||Ae),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&It===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:J,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:Se,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numLightProbeGrids:V.filter(mt=>mt.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:v.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:yt,decodeVideoTexture:ve&&v.map.isVideoTexture===!0&&Ge.getTransfer(v.map.colorSpace)==="srgb",decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(v.emissiveMap.colorSpace)==="srgb",premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===2,flipSided:v.side===1,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Fe&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&v.extensions.multiDraw===!0||Ue)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return bt.vertexUv1s=l.has(1),bt.vertexUv2s=l.has(2),bt.vertexUv3s=l.has(3),l.clear(),bt}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)y.push(C),y.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(y,v),f(y,v),y.push(e.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function m(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function f(v,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),v.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),v.push(s.mask)}function b(v){let y=u[v.type],C;if(y){let U=ci[y];C=$c.clone(U.uniforms)}else C=v.uniforms;return C}function w(v,y){let C=h.get(y);return C===void 0?(C=new ld(e,y,v,a),c.push(C),h.set(y,C)):++C.usedTimes,C}function T(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:P}}function fd(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function md(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ks(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,m,f){let b=e[t];return b===void 0?(b={id:u.id,object:u,geometry:d,material:g,materialVariant:s(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:f},e[t]=b):(b.id=u.id,b.object=u,b.geometry=d,b.material=g,b.materialVariant=s(u),b.groupOrder=_,b.renderOrder=u.renderOrder,b.z=m,b.group=f),t++,b}function l(u,d,g,_,m,f,b){b.reversedDepth===!0&&(m=-m);let w=o(u,d,g,_,m,f);g.transmission>0?r.push(w):g.transparent===!0?a.push(w):i.push(w)}function c(u,d,g,_,m,f){let b=o(u,d,g,_,m,f);g.transmission>0?r.unshift(b):g.transparent===!0?a.unshift(b):i.unshift(b)}function h(u,d){i.length>1&&i.sort(u||md),r.length>1&&r.sort(d||Zs),a.length>1&&a.sort(d||Zs)}function p(){for(let u=t,d=e.length;u<d;u++){let g=e[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:c,finish:p,sort:h}}function gd(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Ks,e.set(r,[s])):a>=n.length?(s=new Ks,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function vd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new H,color:new Ye};break;case"SpotLight":i={position:new H,direction:new H,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new H,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new H,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":i={color:new Ye,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=i,i}}}function xd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=i,i}}}var _d=0;function Md(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sd(e){let t=new vd,i=xd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new H);let a=new H,n=new tt,s=new tt;function o(c){let h=0,p=0,u=0;for(let V=0;V<9;V++)r.probe[V].set(0,0,0);let d=0,g=0,_=0,m=0,f=0,b=0,w=0,T=0,R=0,P=0,v=0,y=0,C=0,U=0;c.sort(Md);for(let V=0,Z=c.length;V<Z;V++){let D=c[V],B=D.color,K=D.intensity,z=D.distance,oe=null;if(D.shadow&&D.shadow.map&&(oe=D.shadow.map.texture.format===1030?D.shadow.map.texture:D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*K,p+=B.g*K,u+=B.b*K;else if(D.isLightProbe){for(let W=0;W<9;W++)r.probe[W].addScaledVector(D.sh.coefficients[W],K);U++}else if(D.isSunLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ie=i.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),r.sunShadow[g]=ie,r.sunShadowMap[g]=oe;let Se=q.getViewportCount();for(let Y=0;Y<Se;Y++)r.sunShadowMatrix[_+Y]=q.getMatrix(Y),r.sunShadowCascade[_+Y]=q._cascadeData[Y];_+=Se,g++}r.sun[d]=W,d++}else if(D.isDirectionalLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ie=i.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,r.directionalShadow[m]=ie,r.directionalShadowMap[m]=oe,r.directionalShadowMatrix[m]=D.shadow.matrix,R++}r.directional[m]=W,m++}else if(D.isSpotLight){let W=t.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(B).multiplyScalar(K),W.distance=z,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,r.spot[b]=W;let q=D.shadow;if(D.map&&(r.spotLightMap[y]=D.map,y++,q.updateMatrices(D),D.castShadow&&C++),r.spotLightMatrix[b]=q.matrix,D.castShadow){let ie=i.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,r.spotShadow[b]=ie,r.spotShadowMap[b]=oe,v++}b++}else if(D.isRectAreaLight){let W=t.get(D);W.color.copy(B).multiplyScalar(K),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),r.rectArea[w]=W,w++}else if(D.isPointLight){let W=t.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity),W.distance=D.distance,W.decay=D.decay,D.castShadow){let q=D.shadow,ie=i.get(D);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,r.pointShadow[f]=ie,r.pointShadowMap[f]=oe,r.pointShadowMatrix[f]=D.shadow.matrix,P++}r.point[f]=W,f++}else if(D.isHemisphereLight){let W=t.get(D);W.skyColor.copy(D.color).multiplyScalar(K),W.groundColor.copy(D.groundColor).multiplyScalar(K),r.hemi[T]=W,T++}}w>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=de.LTC_FLOAT_1,r.rectAreaLTC2=de.LTC_FLOAT_2):(r.rectAreaLTC1=de.LTC_HALF_1,r.rectAreaLTC2=de.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=p,r.ambient[2]=u;let N=r.hash;(N.sunLength!==d||N.directionalLength!==m||N.pointLength!==f||N.spotLength!==b||N.rectAreaLength!==w||N.hemiLength!==T||N.numSunShadows!==g||N.numDirectionalShadows!==R||N.numPointShadows!==P||N.numSpotShadows!==v||N.numSpotMaps!==y||N.numLightProbes!==U)&&(r.sun.length=d,r.directional.length=m,r.spot.length=b,r.rectArea.length=w,r.point.length=f,r.hemi.length=T,r.sunShadow.length=g,r.sunShadowMap.length=g,r.sunShadowMatrix.length=_,r.sunShadowCascade.length=_,r.directionalShadow.length=R,r.directionalShadowMap.length=R,r.directionalShadowMatrix.length=R,r.pointShadow.length=P,r.pointShadowMap.length=P,r.pointShadowMatrix.length=P,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-C,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=C,r.numLightProbes=U,N.sunLength=d,N.directionalLength=m,N.pointLength=f,N.spotLength=b,N.rectAreaLength=w,N.hemiLength=T,N.numSunShadows=g,N.numDirectionalShadows=R,N.numPointShadows=P,N.numSpotShadows=v,N.numSpotMaps=y,N.numLightProbes=U,r.version=_d++)}function l(c,h){let p=0,u=0,d=0,g=0,_=0,m=0,f=h.matrixWorldInverse;for(let b=0,w=c.length;b<w;b++){let T=c[b];if(T.isSunLight){let R=r.sun[p];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(f),p++}else if(T.isDirectionalLight){let R=r.directional[u];R.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),u++}else if(T.isSpotLight){let R=r.spot[g];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(f),g++}else if(T.isRectAreaLight){let R=r.rectArea[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),s.identity(),n.copy(T.matrixWorld),n.premultiply(f),s.extractRotation(n),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(s),R.halfHeight.applyMatrix4(s),_++}else if(T.isPointLight){let R=r.point[d];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(f),d++}else if(T.isHemisphereLight){let R=r.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:r}}function Js(e){let t=new Sd(e),i=[],r=[],a=[];function n(p){h.camera=p,i.length=0,r.length=0,a.length=0}function s(p){p.isLightProbeGrid?a.push(p):i.push(p)}function o(p){r.push(p)}function l(){t.setup(i),a.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(i,p)}let h={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:h,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function yd(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Js(e),t.set(a,[o])):n>=s.length?(o=new Js(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var bd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Td=`uniform sampler2D shadow_pass;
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
}`,Ed=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],wd=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Qs=new tt,Rr=new H,hn=new H;function Rd(e,t,i){let r=new wa,a=new Qe,n=new Qe,s=new lt,o=new rh,l=new ah,c={},h=i.maxTextureSize,p={0:1,1:0,2:2},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:bd,fragmentShader:Td}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ji;g.setAttribute("position",new jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ri(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let f=this.type;this.render=function(P,v,y){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===2&&(we("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=1);let C=e.getRenderTarget(),U=e.getActiveCubeFace(),N=e.getActiveMipmapLevel(),V=e.state;V.setBlending(0),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let Z=f!==this.type;Z&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=P.length;D<B;D++){let K=P[D],z=K.shadow;if(z===void 0){we("WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;a.copy(z.mapSize);let oe=z.getFrameExtents();a.multiply(oe),n.copy(z.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/oe.x),a.x=n.x*oe.x,z.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/oe.y),a.y=n.y*oe.y,z.mapSize.y=n.y));let W=e.state.buffers.depth.getReversed();if(z.camera._reversedDepth=W,z.map===null||Z===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===3){if(K.isPointLight){we("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new ui(a.x,a.y,{format:Ma,type:di,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),z.map.texture.name=K.name+".shadowMap",z.map.depthTexture=new fr(a.x,a.y,Ur),z.map.depthTexture.name=K.name+".shadowMapDepth",z.map.depthTexture.format=Nr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut}else K.isPointLight?(z.map=new Bn(a.x),z.map.depthTexture=new Po(a.x,Wi)):(z.map=new ui(a.x,a.y),z.map.depthTexture=new fr(a.x,a.y,Wi)),z.map.depthTexture.name=K.name+".shadowMap",z.map.depthTexture.format=Nr,this.type===1?(z.map.depthTexture.compareFunction=W?518:515,z.map.depthTexture.minFilter=Kt,z.map.depthTexture.magFilter=Kt):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Ut,z.map.depthTexture.magFilter=Ut);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==a.x||z.map.height!==a.y)&&z.map.setSize(a.x,a.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();K.isPointLight!==!0&&z.updateMatrices(K,y);let ie=z.camera.layers.mask&4294967294?z.camera.layers:y.layers;for(let Se=0;Se<q;Se++){let Y=z.getCamera(Se);if(K.isPointLight){let ee=z.camera,pe=z.matrix,_e=K.distance||ee.far;_e!==ee.far&&(ee.far=_e,ee.updateProjectionMatrix()),Rr.setFromMatrixPosition(K.matrixWorld),ee.position.copy(Rr),hn.copy(ee.position),hn.add(Ed[Se]),ee.up.copy(wd[Se]),ee.lookAt(hn),ee.updateMatrixWorld(),pe.makeTranslation(-Rr.x,-Rr.y,-Rr.z),Qs.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Qs,ee.coordinateSystem,ee.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)e.setRenderTarget(z.map,Se),e.clear();else{Se===0&&(e.setRenderTarget(z.map),e.clear());let ee=z.getViewport(Se);s.set(n.x*ee.x,n.y*ee.y,n.x*ee.z,n.y*ee.w),V.viewport(s)}r=z.getFrustum(Se),T(v,y,Y,K,ie,this.type)}z.isPointLightShadow!==!0&&this.type===3&&b(z,y),z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,e.setRenderTarget(C,U,N)};function b(P,v){let y=t.update(_);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new ui(a.x,a.y,{format:Ma,type:di}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),u.uniforms.shadow_pass.value=P.map.depthTexture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,e.setRenderTarget(P.mapPass),e.clear(),e.renderBufferDirect(v,null,y,u,_,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,e.setRenderTarget(P.map),e.clear(),e.renderBufferDirect(v,null,y,d,_,null)}function w(P,v,y,C){let U=null,N=y.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)U=N;else if(U=y.isPointLight===!0?l:o,e.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let V=U.uuid,Z=v.uuid,D=c[V];D===void 0&&(D={},c[V]=D);let B=D[Z];B===void 0&&(B=U.clone(),D[Z]=B,v.addEventListener("dispose",R)),U=B}if(U.visible=v.visible,U.wireframe=v.wireframe,C===3?U.side=v.shadowSide===null?v.side:v.shadowSide:U.side=v.shadowSide===null?p[v.side]:v.shadowSide,U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,y.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let V=e.properties.get(U);V.light=y}return U}function T(P,v,y,C,U,N){if(P.visible===!1)return;if(P.layers.test(U)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&N===3)&&(!P.frustumCulled||P.intersectsFrustum(r))){P.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,P.matrixWorld);let Z=t.update(P),D=P.material;if(Array.isArray(D)){let B=Z.groups;for(let K=0,z=B.length;K<z;K++){let oe=B[K],W=D[oe.materialIndex];if(W&&W.visible){let q=w(P,W,C,N);P.onBeforeShadow(e,P,v,y,Z,q,oe),e.renderBufferDirect(y,null,Z,q,P,oe),P.onAfterShadow(e,P,v,y,Z,q,oe)}}}else if(D.visible){let B=w(P,D,C,N);P.onBeforeShadow(e,P,v,y,Z,B,null),e.renderBufferDirect(y,null,Z,B,P,null),P.onAfterShadow(e,P,v,y,Z,B,null)}}let V=P.children;for(let Z=0,D=V.length;Z<D;Z++)T(V[Z],v,y,C,U,N)}function R(P){P.target.removeEventListener("dispose",R);for(let v in c){let y=c[v],C=P.target.uuid;C in y&&(y[C].dispose(),delete y[C])}}}function Pd(e,t){function i(){let A=!1,ce=new lt,ne=null,ye=new lt(0,0,0,0);return{setMask:function(Ae){ne!==Ae&&!A&&(e.colorMask(Ae,Ae,Ae,Ae),ne=Ae)},setLocked:function(Ae){A=Ae},setClear:function(Ae,Te,Ze,Fe,yt){yt===!0&&(Ae*=Fe,Te*=Fe,Ze*=Fe),ce.set(Ae,Te,Ze,Fe),ye.equals(ce)===!1&&(e.clearColor(Ae,Te,Ze,Fe),ye.copy(ce))},reset:function(){A=!1,ne=null,ye.set(-1,0,0,0)}}}function r(){let A=!1,ce=!1,ne=null,ye=null,Ae=null;return{setReversed:function(Te){if(ce!==Te){let Ze=t.get("EXT_clip_control");Te?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ce=Te;let Fe=Ae;Ae=null,this.setClear(Fe)}},getReversed:function(){return ce},setTest:function(Te){Te?J(e.DEPTH_TEST):Ee(e.DEPTH_TEST)},setMask:function(Te){ne!==Te&&!A&&(e.depthMask(Te),ne=Te)},setFunc:function(Te){if(ce&&(Te=_c[Te]),ye!==Te){switch(Te){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ye=Te}},setLocked:function(Te){A=Te},setClear:function(Te){Ae!==Te&&(Ae=Te,ce&&(Te=1-Te),e.clearDepth(Te))},reset:function(){A=!1,ne=null,ye=null,Ae=null,ce=!1}}}function a(){let A=!1,ce=null,ne=null,ye=null,Ae=null,Te=null,Ze=null,Fe=null,yt=null;return{setTest:function(Ke){A||(Ke?J(e.STENCIL_TEST):Ee(e.STENCIL_TEST))},setMask:function(Ke){ce!==Ke&&!A&&(e.stencilMask(Ke),ce=Ke)},setFunc:function(Ke,bt,mt){(ne!==Ke||ye!==bt||Ae!==mt)&&(e.stencilFunc(Ke,bt,mt),ne=Ke,ye=bt,Ae=mt)},setOp:function(Ke,bt,mt){(Te!==Ke||Ze!==bt||Fe!==mt)&&(e.stencilOp(Ke,bt,mt),Te=Ke,Ze=bt,Fe=mt)},setLocked:function(Ke){A=Ke},setClear:function(Ke){yt!==Ke&&(e.clearStencil(Ke),yt=Ke)},reset:function(){A=!1,ce=null,ne=null,ye=null,Ae=null,Te=null,Ze=null,Fe=null,yt=null}}}let n=new i,s=new r,o=new a,l={},c=new WeakMap,h={},p={},u={},d=new WeakMap,g=[],_=null,m=!1,f=null,b=null,w=null,T=null,R=null,P=null,v=null,y=new Ye(0,0,0),C=0,U=!1,N=null,V=null,Z=null,D=null,B=null,K=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,oe=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")===-1?W.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=oe>=2):(oe=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=oe>=1);let q=null,ie={},Se=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),ee=new lt().fromArray(Se),pe=new lt().fromArray(Y);function _e(A,ce,ne,ye){let Ae=new Uint8Array(4),Te=e.createTexture();e.bindTexture(A,Te),e.texParameteri(A,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(A,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ze=0;Ze<ne;Ze++)A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY?e.texImage3D(ce,0,e.RGBA,1,1,ye,0,e.RGBA,e.UNSIGNED_BYTE,Ae):e.texImage2D(ce+Ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ae);return Te}let $={};$[e.TEXTURE_2D]=_e(e.TEXTURE_2D,e.TEXTURE_2D,1),$[e.TEXTURE_CUBE_MAP]=_e(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[e.TEXTURE_2D_ARRAY]=_e(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$[e.TEXTURE_3D]=_e(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),J(e.DEPTH_TEST),s.setFunc(3),st(!1),It(1),J(e.CULL_FACE),rt(0);function J(A){h[A]!==!0&&(e.enable(A),h[A]=!0)}function Ee(A){h[A]!==!1&&(e.disable(A),h[A]=!1)}function Ue(A,ce){return u[A]!==ce&&(e.bindFramebuffer(A,ce),u[A]=ce,A===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ce),A===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ce),!0)}function ve(A,ce){let ne=g,ye=!1;if(A){ne=d.get(ce),ne===void 0&&(ne=[],d.set(ce,ne));let Ae=A.textures;if(ne.length!==Ae.length||ne[0]!==e.COLOR_ATTACHMENT0){for(let Te=0,Ze=Ae.length;Te<Ze;Te++)ne[Te]=e.COLOR_ATTACHMENT0+Te;ne.length=Ae.length,ye=!0}}else ne[0]!==e.BACK&&(ne[0]=e.BACK,ye=!0);ye&&e.drawBuffers(ne)}function At(A){return _!==A&&(e.useProgram(A),_=A,!0)}let St={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};St[103]=e.MIN,St[104]=e.MAX;let xt={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function rt(A,ce,ne,ye,Ae,Te,Ze,Fe,yt,Ke){if(A===0)m===!0&&(Ee(e.BLEND),m=!1);else if(m===!1&&(J(e.BLEND),m=!0),A!==5){if(A!==f||Ke!==U){if((b!==100||R!==100)&&(e.blendEquation(e.FUNC_ADD),b=100,R=100),Ke)switch(A){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ce("WebGLState: Invalid blending: ",A)}else switch(A){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case 4:Ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ce("WebGLState: Invalid blending: ",A)}w=null,T=null,P=null,v=null,y.set(0,0,0),C=0,f=A,U=Ke}}else Ae||=ce,Te||=ne,Ze||=ye,(ce!==b||Ae!==R)&&(e.blendEquationSeparate(St[ce],St[Ae]),b=ce,R=Ae),(ne!==w||ye!==T||Te!==P||Ze!==v)&&(e.blendFuncSeparate(xt[ne],xt[ye],xt[Te],xt[Ze]),w=ne,T=ye,P=Te,v=Ze),(Fe.equals(y)===!1||yt!==C)&&(e.blendColor(Fe.r,Fe.g,Fe.b,yt),y.copy(Fe),C=yt),f=A,U=!1}function ft(A,ce){A.side===2?Ee(e.CULL_FACE):J(e.CULL_FACE);let ne=A.side===1;ce&&(ne=!ne),st(ne),A.blending===1&&A.transparent===!1?rt(0):rt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),s.setFunc(A.depthFunc),s.setTest(A.depthTest),s.setMask(A.depthWrite),n.setMask(A.colorWrite);let ye=A.stencilWrite;o.setTest(ye),ye&&(o.setMask(A.stencilWriteMask),o.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),o.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),Lt(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?J(e.SAMPLE_ALPHA_TO_COVERAGE):Ee(e.SAMPLE_ALPHA_TO_COVERAGE)}function st(A){N!==A&&(A?e.frontFace(e.CW):e.frontFace(e.CCW),N=A)}function It(A){A===0?Ee(e.CULL_FACE):(J(e.CULL_FACE),A!==V&&(A===1?e.cullFace(e.BACK):A===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),V=A}function Ct(A){A!==Z&&(z&&e.lineWidth(A),Z=A)}function Lt(A,ce,ne){A?(J(e.POLYGON_OFFSET_FILL),(D!==ce||B!==ne)&&(D=ce,B=ne,s.getReversed()&&(ce=-ce,ne=-ne),e.polygonOffset(ce,ne))):Ee(e.POLYGON_OFFSET_FILL)}function E(A){A?J(e.SCISSOR_TEST):Ee(e.SCISSOR_TEST)}function x(A){A===void 0&&(A=e.TEXTURE0+K-1),q!==A&&(e.activeTexture(A),q=A)}function S(A,ce,ne){ne===void 0&&(ne=q===null?e.TEXTURE0+K-1:q);let ye=ie[ne];ye===void 0&&(ye={type:void 0,texture:void 0},ie[ne]=ye),(ye.type!==A||ye.texture!==ce)&&(q!==ne&&(e.activeTexture(ne),q=ne),e.bindTexture(A,ce||$[A]),ye.type=A,ye.texture=ce)}function re(){let A=ie[q];A!==void 0&&A.type!==void 0&&(e.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function X(){try{e.compressedTexImage2D(...arguments)}catch(A){Ce("WebGLState:",A)}}function le(){try{e.compressedTexImage3D(...arguments)}catch(A){Ce("WebGLState:",A)}}function k(){try{e.texSubImage2D(...arguments)}catch(A){Ce("WebGLState:",A)}}function F(){try{e.texSubImage3D(...arguments)}catch(A){Ce("WebGLState:",A)}}function j(){try{e.compressedTexSubImage2D(...arguments)}catch(A){Ce("WebGLState:",A)}}function te(){try{e.compressedTexSubImage3D(...arguments)}catch(A){Ce("WebGLState:",A)}}function xe(){try{e.texStorage2D(...arguments)}catch(A){Ce("WebGLState:",A)}}function ae(){try{e.texStorage3D(...arguments)}catch(A){Ce("WebGLState:",A)}}function Le(){try{e.texImage2D(...arguments)}catch(A){Ce("WebGLState:",A)}}function Re(){try{e.texImage3D(...arguments)}catch(A){Ce("WebGLState:",A)}}function Ne(A){return p[A]===void 0?e.getParameter(A):p[A]}function We(A,ce){p[A]!==ce&&(e.pixelStorei(A,ce),p[A]=ce)}function je(A){ee.equals(A)===!1&&(e.scissor(A.x,A.y,A.z,A.w),ee.copy(A))}function me(A){pe.equals(A)===!1&&(e.viewport(A.x,A.y,A.z,A.w),pe.copy(A))}function Pe(A,ce){let ne=c.get(ce);ne===void 0&&(ne=new WeakMap,c.set(ce,ne));let ye=ne.get(A);ye===void 0&&(ye=e.getUniformBlockIndex(ce,A.name),e.uniformBlockBinding(ce,ye,ye),ne.set(A,ye))}function Be(A,ce,ne){let ye=c.get(ce).get(A);l[ye]!==ne&&(e.bindBufferBase(e.UNIFORM_BUFFER,ye,ne),l[ye]=ne)}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,ie={},u={},l={},d=new WeakMap,g=[],_=null,m=!1,f=null,b=null,w=null,T=null,R=null,P=null,v=null,y=new Ye(0,0,0),C=0,U=!1,N=null,V=null,Z=null,D=null,B=null,ee.set(0,0,e.canvas.width,e.canvas.height),pe.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:J,disable:Ee,bindFramebuffer:Ue,drawBuffers:ve,useProgram:At,setBlending:rt,setMaterial:ft,setFlipSided:st,setCullFace:It,setLineWidth:Ct,setPolygonOffset:Lt,setScissorTest:E,activeTexture:x,bindTexture:S,unbindTexture:re,compressedTexImage2D:X,compressedTexImage3D:le,texImage2D:Le,texImage3D:Re,pixelStorei:We,getParameter:Ne,updateUBOMapping:Pe,uniformBlockBinding:Be,texStorage2D:xe,texStorage3D:ae,texSubImage2D:k,texSubImage3D:F,compressedTexSubImage2D:j,compressedTexSubImage3D:te,scissor:je,viewport:me,reset:He}}function Ad(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qe,h=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(E,x){return m?new OffscreenCanvas(E,x):Ea("canvas")}function b(E,x,S){let re=1,X=Lt(E);if((X.width>S||X.height>S)&&(re=S/Math.max(X.width,X.height)),re<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let le=Math.floor(re*X.width),k=Math.floor(re*X.height);u===void 0&&(u=f(le,k));let F=x?f(le,k):u;return F.width=le,F.height=k,F.getContext("2d").drawImage(E,0,0,le,k),we("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+le+"x"+k+")."),F}return"data"in E&&we("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E}return E}function w(E){return E.generateMipmaps}function T(E){e.generateMipmap(E)}function R(E){return E.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?e.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function P(E,x,S,re,X,le=!1){if(E!==null){if(e[E]!==void 0)return e[E];we("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let k;re&&(k=t.get("EXT_texture_norm16"),k||we("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=x;if(x===e.RED&&(S===e.FLOAT&&(F=e.R32F),S===e.HALF_FLOAT&&(F=e.R16F),S===e.UNSIGNED_BYTE&&(F=e.R8),S===e.UNSIGNED_SHORT&&k&&(F=k.R16_EXT),S===e.SHORT&&k&&(F=k.R16_SNORM_EXT)),x===e.RED_INTEGER&&(S===e.UNSIGNED_BYTE&&(F=e.R8UI),S===e.UNSIGNED_SHORT&&(F=e.R16UI),S===e.UNSIGNED_INT&&(F=e.R32UI),S===e.BYTE&&(F=e.R8I),S===e.SHORT&&(F=e.R16I),S===e.INT&&(F=e.R32I)),x===e.RG&&(S===e.FLOAT&&(F=e.RG32F),S===e.HALF_FLOAT&&(F=e.RG16F),S===e.UNSIGNED_BYTE&&(F=e.RG8),S===e.UNSIGNED_SHORT&&k&&(F=k.RG16_EXT),S===e.SHORT&&k&&(F=k.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(S===e.UNSIGNED_BYTE&&(F=e.RG8UI),S===e.UNSIGNED_SHORT&&(F=e.RG16UI),S===e.UNSIGNED_INT&&(F=e.RG32UI),S===e.BYTE&&(F=e.RG8I),S===e.SHORT&&(F=e.RG16I),S===e.INT&&(F=e.RG32I)),x===e.RGB_INTEGER&&(S===e.UNSIGNED_BYTE&&(F=e.RGB8UI),S===e.UNSIGNED_SHORT&&(F=e.RGB16UI),S===e.UNSIGNED_INT&&(F=e.RGB32UI),S===e.BYTE&&(F=e.RGB8I),S===e.SHORT&&(F=e.RGB16I),S===e.INT&&(F=e.RGB32I)),x===e.RGBA_INTEGER&&(S===e.UNSIGNED_BYTE&&(F=e.RGBA8UI),S===e.UNSIGNED_SHORT&&(F=e.RGBA16UI),S===e.UNSIGNED_INT&&(F=e.RGBA32UI),S===e.BYTE&&(F=e.RGBA8I),S===e.SHORT&&(F=e.RGBA16I),S===e.INT&&(F=e.RGBA32I)),x===e.RGB&&(S===e.UNSIGNED_SHORT&&k&&(F=k.RGB16_EXT),S===e.SHORT&&k&&(F=k.RGB16_SNORM_EXT),S===e.UNSIGNED_INT_5_9_9_9_REV&&(F=e.RGB9_E5),S===e.UNSIGNED_INT_10F_11F_11F_REV&&(F=e.R11F_G11F_B10F)),x===e.RGBA){let j=le?ya:Ge.getTransfer(X);S===e.FLOAT&&(F=e.RGBA32F),S===e.HALF_FLOAT&&(F=e.RGBA16F),S===e.UNSIGNED_BYTE&&(F=j==="srgb"?e.SRGB8_ALPHA8:e.RGBA8),S===e.UNSIGNED_SHORT&&k&&(F=k.RGBA16_EXT),S===e.SHORT&&k&&(F=k.RGBA16_SNORM_EXT),S===e.UNSIGNED_SHORT_4_4_4_4&&(F=e.RGBA4),S===e.UNSIGNED_SHORT_5_5_5_1&&(F=e.RGB5_A1)}return(F===e.R16F||F===e.R32F||F===e.RG16F||F===e.RG32F||F===e.RGBA16F||F===e.RGBA32F)&&t.get("EXT_color_buffer_float"),F}function v(E,x){let S;return E?x===null||x===1014||x===1020?S=e.DEPTH24_STENCIL8:x===1015?S=e.DEPTH32F_STENCIL8:x===1012&&(S=e.DEPTH24_STENCIL8,we("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===1014||x===1020?S=e.DEPTH_COMPONENT24:x===1015?S=e.DEPTH_COMPONENT32F:x===1012&&(S=e.DEPTH_COMPONENT16),S}function y(E,x){return w(E)===!0||E.isFramebufferTexture&&E.minFilter!==1003&&E.minFilter!==1006?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function C(E){let x=new WeakRef(E);r.get(E).__ref=x,g.add(x),_.register(E,x,x)}function U(E){let x=r.get(E).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function N(E){Z(E.target)}function V(E){D(E.target)}function Z(E){E.removeEventListener("dispose",N),U(E),B(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&p.delete(E)}function D(E){E.removeEventListener("dispose",V),U(E),z(E)}function B(E){let x=r.get(E);if(x.__webglInit===void 0)return;let S=E.source,re=d.get(S);if(re){let X=re[x.__cacheKey];X.usedTimes--,X.usedTimes===0&&K(E),Object.keys(re).length===0&&d.delete(S)}r.remove(E)}function K(E){let x=r.get(E);e.deleteTexture(x.__webglTexture);let S=E.source,re=d.get(S);delete re[x.__cacheKey],s.memory.textures--}function z(E){let x=r.get(E);x.__depthDisposeCallback&&x.__depthDisposeCallback();let S=E.depthTexture;if(S&&S.renderTarget===E&&Z(S),E.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(x.__webglFramebuffer[X]))for(let le=0;le<x.__webglFramebuffer[X].length;le++)e.deleteFramebuffer(x.__webglFramebuffer[X][le]);else e.deleteFramebuffer(x.__webglFramebuffer[X]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[X])}else{if(Array.isArray(x.__webglFramebuffer))for(let X=0;X<x.__webglFramebuffer.length;X++)e.deleteFramebuffer(x.__webglFramebuffer[X]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let X=0;X<x.__webglColorRenderbuffer.length;X++)x.__webglColorRenderbuffer[X]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[X]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let re=E.textures;for(let X=0,le=re.length;X<le;X++){let k=r.get(re[X]);k.__webglTexture&&(e.deleteTexture(k.__webglTexture),s.memory.textures--),r.remove(re[X])}r.remove(E)}let oe=0;function W(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.mipmapsAutoUpdate),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function q(E,x){let S=r.get(E);if(E.isVideoTexture&&It(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&S.__version!==E.version){let re=E.image;if(re===null)we("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)we("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(S,E,x);return}}else E.isExternalTexture&&(S.__webglTexture=E.sourceTexture?E.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,S.__webglTexture,e.TEXTURE0+x)}function ie(E,x){let S=r.get(E);E.version>0&&S.__version!==E.version?Ue(S,E,x):i.bindTexture(e.TEXTURE_CUBE_MAP,S.__webglTexture,e.TEXTURE0+x)}let Se={[xn]:e.REPEAT,[Mi]:e.CLAMP_TO_EDGE,[_n]:e.MIRRORED_REPEAT},Y={[Ut]:e.NEAREST,[Sl]:e.NEAREST_MIPMAP_NEAREST,[yl]:e.NEAREST_MIPMAP_LINEAR,[Kt]:e.LINEAR,[bl]:e.LINEAR_MIPMAP_NEAREST,[Fr]:e.LINEAR_MIPMAP_LINEAR},ee={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(E,x){if(x.type===1015&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===1006||x.magFilter===1007||x.magFilter===1005||x.magFilter===1008||x.minFilter===1006||x.minFilter===1007||x.minFilter===1005||x.minFilter===1008)&&we("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(E,e.TEXTURE_WRAP_S,Se[x.wrapS]),e.texParameteri(E,e.TEXTURE_WRAP_T,Se[x.wrapT]),(E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY)&&e.texParameteri(E,e.TEXTURE_WRAP_R,Se[x.wrapR]),e.texParameteri(E,e.TEXTURE_MAG_FILTER,Y[x.magFilter]),e.texParameteri(E,e.TEXTURE_MIN_FILTER,Y[x.minFilter]),x.compareFunction&&(e.texParameteri(E,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(E,e.TEXTURE_COMPARE_FUNC,ee[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===1003||x.minFilter!==1005&&x.minFilter!==1008||x.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||r.get(x).__currentAnisotropy){let S=t.get("EXT_texture_filter_anisotropic");e.texParameterf(E,S.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),r.get(x).__currentAnisotropy=x.anisotropy}}}function _e(E,x){let S=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",N),C(x));let re=x.source,X=d.get(re);X===void 0&&(X={},d.set(re,X));let le=W(x);if(le!==E.__cacheKey){X[le]===void 0&&(X[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,S=!0),X[le].usedTimes++;let k=X[E.__cacheKey];k!==void 0&&(X[E.__cacheKey].usedTimes--,k.usedTimes===0&&K(x)),E.__cacheKey=le,E.__webglTexture=X[le].texture}return S}function $(E,x,S){return Math.floor(Math.floor(E/S)/x)}function J(E,x,S,re){let X=E.updateRanges;if(X.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,S,re,x.data);else{X.sort((te,xe)=>te.start-xe.start);let le=0;for(let te=1;te<X.length;te++){let xe=X[le],ae=X[te],Le=xe.start+xe.count,Re=$(ae.start,x.width,4),Ne=$(xe.start,x.width,4);ae.start<=Le+1&&Re===Ne&&$(ae.start+ae.count-1,x.width,4)===Re?xe.count=Math.max(xe.count,ae.start+ae.count-xe.start):(++le,X[le]=ae)}X.length=le+1;let k=i.getParameter(e.UNPACK_ROW_LENGTH),F=i.getParameter(e.UNPACK_SKIP_PIXELS),j=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let te=0,xe=X.length;te<xe;te++){let ae=X[te],Le=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Ne=Le%x.width,We=Math.floor(Le/x.width),je=Re;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(e.UNPACK_SKIP_ROWS,We),i.texSubImage2D(e.TEXTURE_2D,0,Ne,We,je,1,S,re,x.data)}E.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,k),i.pixelStorei(e.UNPACK_SKIP_PIXELS,F),i.pixelStorei(e.UNPACK_SKIP_ROWS,j)}}function Ee(E,x,S){let re=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(re=e.TEXTURE_3D);let X=_e(E,x),le=x.source;i.bindTexture(re,E.__webglTexture,e.TEXTURE0+S);let k=r.get(le);if(le.version!==k.__version||X===!0){if(i.activeTexture(e.TEXTURE0+S),!(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)){let me=Ge.getPrimaries(Ge.workingColorSpace),Pe=x.colorSpace===""?null:Ge.getPrimaries(x.colorSpace),Be=x.colorSpace===""||me===Pe?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let F=b(x.image,!1,a.maxTextureSize);F=Ct(x,F);let j=n.convert(x.format,x.colorSpace),te=n.convert(x.type),xe=P(x.internalFormat,j,te,x.normalized,x.colorSpace,x.isVideoTexture);pe(re,x);let ae,Le=x.mipmaps,Re=x.isVideoTexture!==!0,Ne=k.__version===void 0||X===!0,We=le.dataReady,je=y(x,F);if(x.isDepthTexture)xe=v(x.format===_a,x.type),Ne&&(Re?i.texStorage2D(e.TEXTURE_2D,1,xe,F.width,F.height):i.texImage2D(e.TEXTURE_2D,0,xe,F.width,F.height,0,j,te,null));else if(x.isDataTexture)if(Le.length>0){Re&&Ne&&i.texStorage2D(e.TEXTURE_2D,je,xe,Le[0].width,Le[0].height);for(let me=0,Pe=Le.length;me<Pe;me++)ae=Le[me],Re?We&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,ae.width,ae.height,j,te,ae.data):i.texImage2D(e.TEXTURE_2D,me,xe,ae.width,ae.height,0,j,te,ae.data);x.generateMipmaps=!1}else Re?(Ne&&i.texStorage2D(e.TEXTURE_2D,je,xe,F.width,F.height),We&&J(x,F,j,te)):i.texImage2D(e.TEXTURE_2D,0,xe,F.width,F.height,0,j,te,F.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Re&&Ne&&i.texStorage3D(e.TEXTURE_2D_ARRAY,je,xe,Le[0].width,Le[0].height,F.depth);for(let me=0,Pe=Le.length;me<Pe;me++)if(ae=Le[me],x.format!==1023)if(j!==null)if(Re){if(We)if(x.layerUpdates.size>0){let Be=Cs(ae.width,ae.height,x.format,x.type);for(let He of x.layerUpdates){let A=ae.data.subarray(He*Be/ae.data.BYTES_PER_ELEMENT,(He+1)*Be/ae.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,He,ae.width,ae.height,1,j,A)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,F.depth,j,ae.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,xe,ae.width,ae.height,F.depth,0,ae.data,0,0);else we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?We&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,F.depth,j,te,ae.data):i.texImage3D(e.TEXTURE_2D_ARRAY,me,xe,ae.width,ae.height,F.depth,0,j,te,ae.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Re&&Ne&&i.texStorage2D(e.TEXTURE_2D,je,xe,Le[0].width,Le[0].height);for(let me=0,Pe=Le.length;me<Pe;me++)ae=Le[me],x.format===1023?Re?We&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,ae.width,ae.height,j,te,ae.data):i.texImage2D(e.TEXTURE_2D,me,xe,ae.width,ae.height,0,j,te,ae.data):j===null?we("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?We&&i.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,ae.width,ae.height,j,ae.data):i.compressedTexImage2D(e.TEXTURE_2D,me,xe,ae.width,ae.height,0,ae.data)}else if(x.isDataArrayTexture)if(Re){if(Ne&&i.texStorage3D(e.TEXTURE_2D_ARRAY,je,xe,F.width,F.height,F.depth),We)if(x.layerUpdates.size>0){let me=Cs(F.width,F.height,x.format,x.type);for(let Pe of x.layerUpdates){let Be=F.data.subarray(Pe*me/F.data.BYTES_PER_ELEMENT,(Pe+1)*me/F.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Pe,F.width,F.height,1,j,te,Be)}x.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,j,te,F.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,xe,F.width,F.height,F.depth,0,j,te,F.data);else if(x.isData3DTexture)Re?(Ne&&i.texStorage3D(e.TEXTURE_3D,je,xe,F.width,F.height,F.depth),We&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,j,te,F.data)):i.texImage3D(e.TEXTURE_3D,0,xe,F.width,F.height,F.depth,0,j,te,F.data);else if(x.isFramebufferTexture){if(Ne)if(Re)i.texStorage2D(e.TEXTURE_2D,je,xe,F.width,F.height);else{let me=F.width,Pe=F.height;for(let Be=0;Be<je;Be++)i.texImage2D(e.TEXTURE_2D,Be,xe,me,Pe,0,j,te,null),me>>=1,Pe>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){let me=e.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),F.parentNode!==me){me.appendChild(F),p.add(x),me.onpaint=Pe=>{let Be=Pe.changedElements;for(let He of p)Be.includes(He.image)&&(He.needsUpdate=!0)},me.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,F);else{let Pe=e.RGBA,Be=e.RGBA,He=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,Pe,Be,He,F)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Re&&Ne){let me=Lt(Le[0]);i.texStorage2D(e.TEXTURE_2D,je,xe,me.width,me.height)}for(let me=0,Pe=Le.length;me<Pe;me++)ae=Le[me],Re?We&&i.texSubImage2D(e.TEXTURE_2D,me,0,0,j,te,ae):i.texImage2D(e.TEXTURE_2D,me,xe,j,te,ae);x.generateMipmaps=!1}else if(Re){if(Ne){let me=Lt(F);i.texStorage2D(e.TEXTURE_2D,je,xe,me.width,me.height)}We&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,j,te,F)}else i.texImage2D(e.TEXTURE_2D,0,xe,j,te,F);w(x)&&x.mipmapsAutoUpdate===!0&&T(re),k.__version=le.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Ue(E,x,S){if(x.image.length!==6)return;let re=_e(E,x),X=x.source;i.bindTexture(e.TEXTURE_CUBE_MAP,E.__webglTexture,e.TEXTURE0+S);let le=r.get(X);if(X.version!==le.__version||re===!0){i.activeTexture(e.TEXTURE0+S);let k=Ge.getPrimaries(Ge.workingColorSpace),F=x.colorSpace===""?null:Ge.getPrimaries(x.colorSpace),j=x.colorSpace===""||k===F?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let te=x.isCompressedTexture||x.image[0].isCompressedTexture,xe=x.image[0]&&x.image[0].isDataTexture,ae=[];for(let A=0;A<6;A++)!te&&!xe?ae[A]=b(x.image[A],!0,a.maxCubemapSize):ae[A]=xe?x.image[A].image:x.image[A],ae[A]=Ct(x,ae[A]);let Le=ae[0],Re=n.convert(x.format,x.colorSpace),Ne=n.convert(x.type),We=P(x.internalFormat,Re,Ne,x.normalized,x.colorSpace),je=x.isVideoTexture!==!0,me=le.__version===void 0||re===!0,Pe=X.dataReady,Be=y(x,Le);pe(e.TEXTURE_CUBE_MAP,x);let He;if(x.isDepthTexture){if(We=v(x.format===_a,x.type),me)if(je)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,We,Le.width,Le.height);else for(let A=0;A<6;A++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,We,Le.width,Le.height,0,Re,Ne,null)}else if(te){je&&me&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Be,We,Le.width,Le.height);for(let A=0;A<6;A++){He=ae[A].mipmaps;for(let ce=0;ce<He.length;ce++){let ne=He[ce];x.format===1023?je?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce,0,0,ne.width,ne.height,Re,Ne,ne.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce,We,ne.width,ne.height,0,Re,Ne,ne.data):Re===null?we("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Pe&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce,0,0,ne.width,ne.height,Re,ne.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce,We,ne.width,ne.height,0,ne.data)}}}else{if(He=x.mipmaps,je&&me){He.length>0&&Be++;let A=Lt(ae[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Be,We,A.width,A.height)}for(let A=0;A<6;A++)if(xe){je?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,ae[A].width,ae[A].height,Re,Ne,ae[A].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,We,ae[A].width,ae[A].height,0,Re,Ne,ae[A].data);for(let ce=0;ce<He.length;ce++){let ne=He[ce].image[A].image;je?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce+1,0,0,ne.width,ne.height,Re,Ne,ne.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce+1,We,ne.width,ne.height,0,Re,Ne,ne.data)}}else{je?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,0,0,Re,Ne,ae[A]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,0,We,Re,Ne,ae[A]);for(let ce=0;ce<He.length;ce++){let ne=He[ce];je?Pe&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce+1,0,0,Re,Ne,ne.image[A]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+A,ce+1,We,Re,Ne,ne.image[A])}}}w(x)&&x.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),le.__version=X.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,S,re,X,le){let k=n.convert(S.format,S.colorSpace),F=n.convert(S.type),j=P(S.internalFormat,k,F,S.normalized,S.colorSpace),te=r.get(x),xe=r.get(S);if(xe.__renderTarget=x,!te.__hasExternalTextures){let ae=Math.max(1,x.width>>le),Le=Math.max(1,x.height>>le);X===e.TEXTURE_3D||X===e.TEXTURE_2D_ARRAY?i.texImage3D(X,le,j,ae,Le,x.depth,0,k,F,null):i.texImage2D(X,le,j,ae,Le,0,k,F,null)}i.bindFramebuffer(e.FRAMEBUFFER,E),st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,X,xe.__webglTexture,0,ft(x)):(X===e.TEXTURE_2D||X>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,X,xe.__webglTexture,le),i.bindFramebuffer(e.FRAMEBUFFER,null)}function At(E,x,S){if(e.bindRenderbuffer(e.RENDERBUFFER,E),x.depthBuffer){let re=x.depthTexture,X=re&&re.isDepthTexture?re.type:null,le=v(x.stencilBuffer,X),k=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;st(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ft(x),le,x.width,x.height):S?e.renderbufferStorageMultisample(e.RENDERBUFFER,ft(x),le,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,le,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,k,e.RENDERBUFFER,E)}else{let re=x.textures;for(let X=0;X<re.length;X++){let le=re[X],k=n.convert(le.format,le.colorSpace),F=n.convert(le.type),j=P(le.internalFormat,k,F,le.normalized,le.colorSpace);st(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ft(x),j,x.width,x.height):S?e.renderbufferStorageMultisample(e.RENDERBUFFER,ft(x),j,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,j,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function St(E,x,S){let re=x.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=r.get(x.depthTexture);X.__renderTarget=x;let le=re?x.depthTexture.image[0]:x.depthTexture.image;X.__webglTexture&&le.width===x.width&&le.height===x.height||(le.width=x.width,le.height=x.height,x.depthTexture.needsUpdate=!0),re?ie(x.depthTexture,0):q(x.depthTexture,0);let k=X.__webglTexture,F=ft(x),j=re?e.TEXTURE_CUBE_MAP_POSITIVE_X+S:e.TEXTURE_2D,te=x.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===1026)st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,j,k,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,te,j,k,0);else if(x.depthTexture.format===1027)st(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,j,k,0,F):e.framebufferTexture2D(e.FRAMEBUFFER,te,j,k,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(E){let x=r.get(E),S=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let re=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),re){let X=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,re.removeEventListener("dispose",X)};re.addEventListener("dispose",X),x.__depthDisposeCallback=X}x.__boundDepthTexture=re}if(E.depthTexture&&!x.__autoAllocateDepthBuffer)if(S)for(let re=0;re<6;re++)St(x.__webglFramebuffer[re],E,re);else E.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],E,0):St(x.__webglFramebuffer,E,0);else if(S){x.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[re]),x.__webglDepthbuffer[re]===void 0)x.__webglDepthbuffer[re]=e.createRenderbuffer(),At(x.__webglDepthbuffer[re],E,!1);else{let X=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=x.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,X,e.RENDERBUFFER,le)}}else if(E.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),At(x.__webglDepthbuffer,E,!1);else{let re=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,X=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,X),e.framebufferRenderbuffer(e.FRAMEBUFFER,re,e.RENDERBUFFER,X)}i.bindFramebuffer(e.FRAMEBUFFER,null)}let rt=[];function ft(E){return Math.min(a.maxSamples,E.samples)}function st(E){let x=r.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function It(E){let x=s.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function Ct(E,x){let S=E.colorSpace,re=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||S!=="srgb-linear"&&S!==""&&(Ge.getTransfer(S)==="srgb"?(re!==1023||X!==1009)&&we("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ce("WebGLTextures: Unsupported texture color space:",S)),x}function Lt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=oe;return E>=a.maxTextures&&we("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+a.maxTextures),oe+=1,E},this.resetTextureUnits=function(){oe=0},this.getTextureUnits=function(){return oe},this.setTextureUnits=function(E){oe=E},this.setTexture2D=q,this.setTexture2DArray=function(E,x){let S=r.get(E);E.isRenderTargetTexture===!1&&E.version>0&&S.__version!==E.version?Ee(S,E,x):(E.isExternalTexture&&(S.__webglTexture=E.sourceTexture?E.sourceTexture:null),i.bindTexture(e.TEXTURE_2D_ARRAY,S.__webglTexture,e.TEXTURE0+x))},this.setTexture3D=function(E,x){let S=r.get(E);E.isRenderTargetTexture===!1&&E.version>0&&S.__version!==E.version?Ee(S,E,x):i.bindTexture(e.TEXTURE_3D,S.__webglTexture,e.TEXTURE0+x)},this.setTextureCube=ie,this.rebindTextures=function(E,x,S){let re=r.get(E);x!==void 0&&ve(re.__webglFramebuffer,E,E.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),S!==void 0&&xt(E)},this.setupRenderTarget=function(E){let x=E.texture,S=r.get(E),re=r.get(x);E.addEventListener("dispose",V),C(E);let X=E.textures,le=E.isWebGLCubeRenderTarget===!0,k=X.length>1;if(k||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=x.version,s.memory.textures++),le){S.__webglFramebuffer=[];for(let F=0;F<6;F++)if(x.mipmaps.length>0){S.__webglFramebuffer[F]=[];for(let j=0;j<x.mipmaps.length;j++)S.__webglFramebuffer[F][j]=e.createFramebuffer()}else S.__webglFramebuffer[F]=e.createFramebuffer()}else{if(x.mipmaps.length>0){S.__webglFramebuffer=[];for(let F=0;F<x.mipmaps.length;F++)S.__webglFramebuffer[F]=e.createFramebuffer()}else S.__webglFramebuffer=e.createFramebuffer();if(k)for(let F=0,j=X.length;F<j;F++){let te=r.get(X[F]);te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture(),s.memory.textures++)}if(E.samples>0&&st(E)===!1){S.__webglMultisampledFramebuffer=e.createFramebuffer(),S.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,S.__webglMultisampledFramebuffer);for(let F=0;F<X.length;F++){let j=X[F];S.__webglColorRenderbuffer[F]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,S.__webglColorRenderbuffer[F]);let te=n.convert(j.format,j.colorSpace),xe=n.convert(j.type),ae=P(j.internalFormat,te,xe,j.normalized,j.colorSpace,E.isXRRenderTarget===!0),Le=ft(E);e.renderbufferStorageMultisample(e.RENDERBUFFER,Le,ae,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+F,e.RENDERBUFFER,S.__webglColorRenderbuffer[F])}e.bindRenderbuffer(e.RENDERBUFFER,null),E.depthBuffer&&(S.__webglDepthRenderbuffer=e.createRenderbuffer(),At(S.__webglDepthRenderbuffer,E,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){i.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),pe(e.TEXTURE_CUBE_MAP,x);for(let F=0;F<6;F++)if(x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ve(S.__webglFramebuffer[F][j],E,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,j);else ve(S.__webglFramebuffer[F],E,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);w(x)?T(e.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}else if(k){for(let F=0,j=X.length;F<j;F++){let te=X[F],xe=r.get(te),ae=e.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(ae,xe.__webglTexture),pe(ae,te),ve(S.__webglFramebuffer,E,te,e.COLOR_ATTACHMENT0+F,ae,0),w(te)&&T(ae)}i.unbindTexture()}else{let F=e.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(F,re.__webglTexture),pe(F,x),x.mipmaps.length>0)for(let j=0;j<x.mipmaps.length;j++)ve(S.__webglFramebuffer[j],E,x,e.COLOR_ATTACHMENT0,F,j);else ve(S.__webglFramebuffer,E,x,e.COLOR_ATTACHMENT0,F,0);w(x)?T(F):x.mipmaps.length>0&&e.texParameteri(F,e.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),i.unbindTexture()}E.depthBuffer&&xt(E)},this.updateRenderTargetMipmap=function(E){let x=E.textures;for(let S=0,re=x.length;S<re;S++){let X=x[S];if(w(X)&&X.mipmapsAutoUpdate===!0){let le=R(E),k=r.get(X).__webglTexture;i.bindTexture(le,k),T(le),i.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(st(E)===!1){let x=E.textures,S=E.width,re=E.height,X=e.COLOR_BUFFER_BIT,le=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,k=r.get(E),F=x.length>1;if(F)for(let j=0;j<x.length;j++)i.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,k.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,k.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,k.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,k.__webglFramebuffer);for(let j=0;j<x.length;j++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=e.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=e.STENCIL_BUFFER_BIT)),F){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let te=r.get(x[j]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,te,0)}e.blitFramebuffer(0,0,S,re,0,0,S,re,X,e.NEAREST),l===!0&&(rt.length=0,rt.push(e.COLOR_ATTACHMENT0+j),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&rt.push(le),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),F)for(let j=0;j<x.length;j++){i.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,k.__webglColorRenderbuffer[j]);let te=r.get(x[j]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,k.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.TEXTURE_2D,te,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,k.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let x=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}},this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=st,this.dispose=function(){for(let E of g){let x=E.deref();x!==void 0&&(x.isRenderTarget===!0?D(x):Z(x))}g.clear(),p.clear()}}function Cd(e,t){function i(r,a=""){let n,s=Ge.getTransfer(a);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779)if(s==="srgb")if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===33776)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===33776)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===35840||r===35841||r===35842||r===35843)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===35840)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===36196||r===37492)return s==="srgb"?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===37496)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return n.COMPRESSED_R11_EAC;if(r===37489)return n.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return n.COMPRESSED_RG11_EAC;if(r===37491)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===37808)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return s==="srgb"?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===36492||r===36494||r===36495)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===36492)return s==="srgb"?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===36283||r===36284||r===36285||r===36286)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===36283)return n.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:i}}var Ld=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nd=`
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

}`,Dd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ao(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new pi({vertexShader:Ld,fragmentShader:Nd,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ri(new In(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fd=class extends ki{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,p=null,u=null,d=null,g=typeof XRWebGLBinding<"u",_=new Dd,m={},f=t.getContextAttributes(),b=null,w=null,T=[],R=[],P=new Qe,v=null,y=null,C=new li;C.viewport=new lt;let U=new li;U.viewport=new lt;let N=[C,U],V=new mh,Z=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Xa,T[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Xa,T[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=T[Y];return ee===void 0&&(ee=new Xa,T[Y]=ee),ee.getHandSpace()};function B(Y){let ee=R.indexOf(Y.inputSource);if(ee===-1)return;let pe=T[ee];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||n),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function K(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",z);for(let Y=0;Y<T.length;Y++){let ee=R[Y];ee!==null&&(R[Y]=null,T[Y].disconnect(ee))}Z=null,D=null,_.reset();for(let Y in m)delete m[Y];if(e.setRenderTarget(b),u=null,p=null,h=null,r=null,w=null,Se.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(P.width,P.height,!1),y!==null){let Y=y.camera;Y.fov=y.fov,Y.zoom=y.zoom,Y.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&we("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){s=Y,i.isPresenting===!0&&we("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p===null?u:p},this.getBinding=function(){return h===null&&g&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",K),r.addEventListener("inputsourceschange",z),f.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,pe=null,_e=null;f.depth&&(_e=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=f.stencil?_a:Nr,pe=f.stencil?Cn:Wi);let $={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:a};h=this.getBinding(),p=h.createProjectionLayer($),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),w=new ui(p.textureWidth,p.textureHeight,{format:dr,type:Gi,depthTexture:new fr(p.textureWidth,p.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ee={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};u=new XRWebGLLayer(r,t,ee),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new ui(u.framebufferWidth,u.framebufferHeight,{format:dr,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),Se.setContext(r),Se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(Y){for(let ee=0;ee<Y.removed.length;ee++){let pe=Y.removed[ee],_e=R.indexOf(pe);_e>=0&&(R[_e]=null,T[_e].disconnect(pe))}for(let ee=0;ee<Y.added.length;ee++){let pe=Y.added[ee],_e=R.indexOf(pe);if(_e===-1){for(let J=0;J<T.length;J++)if(J>=R.length){R.push(pe),_e=J;break}else if(R[J]===null){R[J]=pe,_e=J;break}if(_e===-1)break}let $=T[_e];$&&$.connect(pe)}}function oe(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ee=Y.near,pe=Y.far;_.texture!==null&&(_.depthNear>0&&(ee=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),V.near=U.near=C.near=ee,V.far=U.far=C.far=pe,(Z!==V.near||D!==V.far)&&(r.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,D=V.far),V.layers.mask=Y.layers.mask|6,C.layers.mask=V.layers.mask&-5,U.layers.mask=V.layers.mask&-3;let _e=Y.parent,$=V.cameras;oe(V,_e);for(let J=0;J<$.length;J++)oe($[J],_e);V.projectionMatrix.copy(C.projectionMatrix),V.projectionMatrixInverse.copy(C.projectionMatrixInverse),y===null&&Y.isPerspectiveCamera&&(y={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,V,_e)};function W(Y,ee,pe){pe===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=yn*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(p!==null||u!==null)return o},this.setFoveation=function(Y){o=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(V)},this.getCameraTexture=function(Y){return m[Y]};let q=null;function ie(Y,ee){if(c=ee.getViewerPose(l||n),d=ee,c!==null){let pe=c.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let _e=!1;pe.length!==V.cameras.length&&(V.cameras.length=0,_e=!0);for(let J=0;J<pe.length;J++){let Ee=pe[J],Ue=null;if(u!==null)Ue=u.getViewport(Ee);else{let At=h.getViewSubImage(p,Ee);Ue=At.viewport,J===0&&(e.setRenderTargetTextures(w,At.colorTexture,At.depthStencilTexture),e.setRenderTarget(w))}let ve=N[J];ve===void 0&&(ve=new li,ve.layers.enable(J),ve.viewport=new lt,N[J]=ve),ve.matrix.fromArray(Ee.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ee.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),J===0&&(V.matrix.copy(ve.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),_e===!0&&V.cameras.push(ve)}let $=r.enabledFeatures;if($&&$.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){h=i.getBinding();let J=h.getDepthInformation(pe[0]);J&&J.isValid&&J.texture&&_.init(J,r.renderState)}if($&&$.includes("camera-access")&&g){e.state.unbindTexture(),h=i.getBinding();for(let J=0;J<pe.length;J++){let Ee=pe[J].camera;if(Ee){let Ue=m[Ee];Ue||(Ue=new Ao,m[Ee]=Ue);let ve=h.getCameraImage(Ee);Ue.sourceTexture=ve}}}}for(let pe=0;pe<T.length;pe++){let _e=R[pe],$=T[pe];_e!==null&&$!==void 0&&$.update(_e,ee,l||n)}q&&q(Y,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),d=null}let Se=new Oo;Se.setAnimationLoop(ie),this.setAnimationLoop=function(Y){q=Y},this.dispose=function(){}}},Ud=new tt,qo=new De;qo.set(-1,0,0,0,1,0,0,0,1);function Od(e,t){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,No(e)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,b,w,T){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?n(m,f):f.isMeshLambertMaterial?(n(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(n(m,f),p(m,f)):f.isMeshPhongMaterial?(n(m,f),h(m,f),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(n(m,f),u(m,f),f.isMeshPhysicalMaterial&&d(m,f,T)):f.isMeshMatcapMaterial?(n(m,f),g(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),_(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,w):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===1&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===1&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let b=t.get(f),w=b.envMap,T=b.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(Ud.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(qo),m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,w){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=w*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function p(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function u(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function d(m,f,b){m.ior.value=f.ior,f.diffuseRoughness>0&&(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,i(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===1&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.retroreflectivity>0&&(m.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){let b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Id(e,t,i,r){let a={},n={};function s(b,w){let T=w.program;r.uniformBlockBinding(b,T,a[b.id])}function o(b,w){let T=a[b.id];T===void 0&&(g(b),T=l(b),a[b.id]=T,b.addEventListener("dispose",m));let R=w.program;r.updateUBOMapping(b,R);let P=t.render.frame;n[b.id]!==P&&(c(b),n[b.id]=P)}function l(b){let w=e.createBuffer(),T=b.__size,R=b.usage;return e.bindBuffer(e.UNIFORM_BUFFER,w),e.bufferData(e.UNIFORM_BUFFER,T,R),e.bindBuffer(e.UNIFORM_BUFFER,null),w}function c(b){let w=a[b.id],T=b.uniforms,R=b.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let P=0,v=T.length;P<v;P++){let y=T[P];if(Array.isArray(y))for(let C=0,U=y.length;C<U;C++)h(y[C],P,C,R);else h(y,P,0,R)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,w,T,R){if(u(b,w,T,R)===!0){let P=b.__offset,v=b.value;if(Array.isArray(v)){let y=0;for(let C=0;C<v.length;C++){let U=v[C],N=_(U,!0);p(U,b.__data,y),y+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,P,b.__data)}}function p(b,w,T){typeof b=="number"||typeof b=="boolean"?w[T]=b:b.isMatrix3?(w[T]=b.elements[0],w[T+1]=b.elements[1],w[T+2]=b.elements[2],w[T+3]=0,w[T+4]=b.elements[3],w[T+5]=b.elements[4],w[T+6]=b.elements[5],w[T+7]=0,w[T+8]=b.elements[6],w[T+9]=b.elements[7],w[T+10]=b.elements[8],w[T+11]=0):ArrayBuffer.isView(b)?w.set(b.subarray(0,w.length-T),T):b.toArray(w,T)}function u(b,w,T,R){let P=b.value,v=w+"_"+T;if(Array.isArray(P)){R[v]===void 0&&(R[v]=[]);let y=R[v],C=!1;for(let U=0;U<P.length;U++)d(P[U],y,U)===!0&&(C=!0);return C}return d(P,R,v)}function d(b,w,T){if(w[T]===void 0)return w[T]=typeof b=="number"||typeof b=="boolean"?b:ArrayBuffer.isView(b)?b.slice():b.clone(),!0;{let R=w[T];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return w[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(R.equals(b)===!1)return R.copy(b),!0}}return!1}function g(b){let w=b.uniforms,T=0;for(let P=0,v=w.length;P<v;P++){let y=Array.isArray(w[P])?w[P]:[w[P]];for(let C=0,U=y.length;C<U;C++){let N=y[C],V=Array.isArray(N.value)?N.value:[N.value],Z=Array.isArray(w[P])||Array.isArray(N.value),D=T;for(let B=0,K=V.length;B<K;B++){let z=_(V[B],Z),oe=T%16,W=oe%z.boundary,q=oe+W;T+=W,q!==0&&16-q<z.storage&&(T+=16-q),B===0&&(D=T),T+=z.storage}N.__data=new(N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array)((T-D)/Float32Array.BYTES_PER_ELEMENT),N.__offset=D}}let R=T%16;return R>0&&(T+=16-R),b.__size=T,b.__cache={},this}function _(b,w){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?we("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):we("WebGLRenderer: Unsupported uniform value type.",b),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(b){let w=b.target;w.removeEventListener("dispose",m),e.deleteBuffer(a[w.id]),delete a[w.id],delete n[w.id]}function f(){for(let b in a)e.deleteBuffer(a[b]);a={},n={}}return{bind:s,update:o,dispose:f}}var zd=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),oi=null;function Bd(){return oi===null&&(oi=new Dn(zd,16,16,Ma,di),oi.name="DFG_LUT",oi.minFilter=Kt,oi.magFilter=Kt,oi.wrapS=Mi,oi.wrapT=Mi,oi.generateMipmaps=!1,oi.needsUpdate=!0),oi}var Hd=class{constructor(e={}){let{canvas:t=vc(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Gi}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let g=u,_=new Set([vo,go,mo]),m=new Set([Gi,Wi,ho,Cn,uo,po]),f=new Uint32Array(4),b=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]},T=null,R=null,P=[],v=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,N=null,V=null,Z=null,D=null;this._outputColorSpace=Zt;let B=0,K=0,z=null,oe=-1,W=null,q=new lt,ie=new lt,Se=null,Y=new Ye(0),ee=0,pe=t.width,_e=t.height,$=1,J=null,Ee=null,Ue=new lt(0,0,pe,_e),ve=new lt(0,0,pe,_e),At=!1,St=new wa,xt=new Zc,rt=!1,ft=!1,st=new tt,It=new H,Ct=new lt,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},E=!1;function x(){return z===null?$:1}let S=i;function re(M,L){return t.getContext(M,L)}let X,le,k,F,j,te,xe,ae,Le,Re,Ne,We,je,me,Pe,Be,He,A,ce,ne,ye,Ae,Te;try{let M={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r187"),t.addEventListener("webglcontextlost",yt,!1),t.addEventListener("webglcontextrestored",Ke,!1),t.addEventListener("webglcontextcreationerror",bt,!1),S===null){let L="webgl2";if(S=re(L,M),S===null)throw re(L)?Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(M){throw t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),Ce("WebGLRenderer: "+M.message),M}function Ze(){X=new Wh(S),X.init(),ye=new Cd(S,X),le=new Nh(S,X,e,ye),k=new Pd(S,X),le.reversedDepthBuffer&&p&&k.buffers.depth.setReversed(!0),V=S.createFramebuffer(),Z=S.createFramebuffer(),D=S.createFramebuffer(),F=new jh(S),j=new fd,te=new Ad(S,X,k,j,le,ye,F),xe=new Gh(C),ae=new Rh(S),Ae=new Ch(S,ae),Le=new Xh(S,ae,F,Ae),Re=new Yh(S,Le,ae,Ae,F),A=new qh(S,le,te),Pe=new Dh(j),Ne=new pd(C,xe,X,le,Ae,Pe),We=new Od(C,j),je=new gd,me=new yd(X),He=new Ah(C,xe,k,Re,d,o),Be=new Rd(C,Re,le),Te=new Id(S,F,le,k),ce=new Lh(S,X,F),ne=new kh(S,X,F),F.programs=Ne.programs,C.capabilities=le,C.extensions=X,C.properties=j,C.renderLists=je,C.shadowMap=Be,C.state=k,C.info=F}g!==1009&&(y=new Kh(g,t.width,t.height,s,r,a));let Fe=new Fd(C,S);this.xr=Fe,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){let M=X.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=X.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(M){M!==void 0&&($=M,this.setSize(pe,_e,!1))},this.getSize=function(M){return M.set(pe,_e)},this.setSize=function(M,L,G=!0){Fe.isPresenting?we("WebGLRenderer: Can't change size while VR device is presenting."):(pe=M,_e=L,t.width=Math.floor(M*$),t.height=Math.floor(L*$),G===!0&&(t.style.width=M+"px",t.style.height=L+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,M,L))},this.getDrawingBufferSize=function(M){return M.set(pe*$,_e*$).floor()},this.setDrawingBufferSize=function(M,L,G){pe=M,_e=L,$=G,t.width=Math.floor(M*G),t.height=Math.floor(L*G),this.setViewport(0,0,M,L)},this.setEffects=function(M){if(g===1009)Ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");else{if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){we("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])}},this.getCurrentViewport=function(M){return M.copy(q)},this.getViewport=function(M){return M.copy(Ue)},this.setViewport=function(M,L,G,I){M.isVector4?Ue.set(M.x,M.y,M.z,M.w):Ue.set(M,L,G,I),k.viewport(q.copy(Ue).multiplyScalar(x()).round())},this.getScissor=function(M){return M.copy(ve)},this.setScissor=function(M,L,G,I){M.isVector4?ve.set(M.x,M.y,M.z,M.w):ve.set(M,L,G,I),k.scissor(ie.copy(ve).multiplyScalar(x()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(M){k.setScissorTest(At=M)},this.setOpaqueSort=function(M){J=M},this.setTransparentSort=function(M){Ee=M},this.getClearColor=function(M){return M.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,G=!0){let I=0;if(M){let O=!1;if(z!==null){let se=z.texture.format;O=_.has(se)}if(O){let se=z.texture.type,ue=m.has(se),he=He.getClearColor(),fe=He.getClearAlpha(),be=he.r,Ve=he.g,Xe=he.b;ue?(f[0]=be,f[1]=Ve,f[2]=Xe,f[3]=fe,S.clearBufferuiv(S.COLOR,0,f)):(b[0]=be,b[1]=Ve,b[2]=Xe,b[3]=fe,S.clearBufferiv(S.COLOR,0,b))}else I|=S.COLOR_BUFFER_BIT}L&&(I|=S.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(I|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I!==0&&S.clear(I)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),N=M},this.dispose=function(){t.removeEventListener("webglcontextlost",yt,!1),t.removeEventListener("webglcontextrestored",Ke,!1),t.removeEventListener("webglcontextcreationerror",bt,!1),He.dispose(),je.dispose(),me.dispose(),te.dispose(),j.dispose(),xe.dispose(),Re.dispose(),Le.dispose(),Ae.dispose(),Te.dispose(),Ne.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Wn),Fe.removeEventListener("sessionend",Xn),Ui.stop()};function yt(M){M.preventDefault(),as("WebGLRenderer: Context Lost."),U=!0}function Ke(){as("WebGLRenderer: Context Restored."),U=!1;let M=F.autoReset,L=Be.enabled,G=Be.autoUpdate,I=Be.needsUpdate,O=Be.type;Ze(),F.autoReset=M,Be.enabled=L,Be.autoUpdate=G,Be.needsUpdate=I,Be.type=O}function bt(M){Ce("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function mt(M){let L=M.target;L.removeEventListener("dispose",mt),Vr(L)}function Vr(M){al(M),j.remove(M)}function al(M){let L=j.get(M).programs;L!==void 0&&(L.forEach(function(G){Ne.releaseProgram(G)}),M.isShaderMaterial&&Ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,L,G,I,O,se){L===null&&(L=Lt);let ue=O.isMesh&&O.matrixWorld.determinantAffine()<0,he=ol(M,L,G,I,O);k.setMaterial(I,ue);let fe=G.index,be=1;if(I.wireframe===!0){if(fe=Le.getWireframeAttribute(G),fe===void 0)return;be=2}let Ve=G.drawRange,Xe=G.attributes.position,ge=Ve.start*be,Je=(Ve.start+Ve.count)*be;se!==null&&(ge=Math.max(ge,se.start*be),Je=Math.min(Je,(se.start+se.count)*be)),fe===null?Xe!=null&&(ge=Math.max(ge,0),Je=Math.min(Je,Xe.count)):(ge=Math.max(ge,0),Je=Math.min(Je,fe.count));let nt=Je-ge;if(nt<0||nt===1/0)return;Ae.setup(O,I,he,G,fe);let et,qe=ce;if(fe!==null&&(et=ae.get(fe),qe=ne,qe.setIndex(et)),O.isMesh)I.wireframe===!0?(k.setLineWidth(I.wireframeLinewidth*x()),qe.setMode(S.LINES)):qe.setMode(S.TRIANGLES);else if(O.isLine){let Tt=I.linewidth;Tt===void 0&&(Tt=1),k.setLineWidth(Tt*x()),O.isLineSegments?qe.setMode(S.LINES):O.isLineLoop?qe.setMode(S.LINE_LOOP):qe.setMode(S.LINE_STRIP)}else O.isPoints?qe.setMode(S.POINTS):O.isSprite&&qe.setMode(S.TRIANGLES);if(O.isBatchedMesh)if(X.get("WEBGL_multi_draw"))qe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Tt=O._multiDrawStarts,Me=O._multiDrawCounts,Bt=O._multiDrawCount,ni=fe?ae.get(fe).bytesPerElement:1,Oi=j.get(I).currentProgram.getUniforms();for(let Et=0;Et<Bt;Et++)Oi.setValue(S,"_gl_DrawID",Et),qe.render(Tt[Et]/ni,Me[Et])}else if(O.isInstancedMesh)qe.renderInstances(ge,nt,O.count);else if(G.isInstancedBufferGeometry){let Tt=G._maxInstanceCount===void 0?1/0:G._maxInstanceCount,Me=Math.min(G.instanceCount,Tt);qe.renderInstances(ge,nt,Me)}else qe.render(ge,nt)};function Gn(M,L,G,I){N!==null&&M.isNodeMaterial&&N.setObject(I,M),rt===!0&&Pe.setState(M,G,!1),M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,vr(M,L,I),M.side=0,M.needsUpdate=!0,vr(M,L,I),M.side=2):vr(M,L,I)}this.compile=function(M,L,G=null){G===null&&(G=M),N!==null&&N.renderStart(M,L,G),R=me.get(G),R.init(L),v.push(R),G.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(R.pushLight(O),O.castShadow&&R.pushShadow(O))}),M!==G&&M.traverseVisible(function(O){O.isLight&&O.layers.test(L.layers)&&(R.pushLight(O),O.castShadow&&R.pushShadow(O))}),R.setupLights(),N!==null&&N.updateLights(R.state.lightsArray),ft=this.localClippingEnabled,rt=Pe.init(this.clippingPlanes,ft),rt===!0&&Pe.setGlobalState(this.clippingPlanes,L),N!==null&&Be.render(R.state.shadowsArray,G,L);let I=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let se=O.material;if(se)if(Array.isArray(se))for(let ue=0;ue<se.length;ue++){let he=se[ue];Gn(he,G,L,O),I.add(he)}else Gn(se,G,L,O),I.add(se)}),R=v.pop(),N!==null&&N.renderEnd(),I},this.compileAsync=function(M,L,G=null){let I=this.compile(M,L,G);return new Promise(O=>{function se(){I.forEach(function(ue){let he=j.get(ue).currentProgram;(he===void 0||he.isReady())&&I.delete(ue)}),I.size===0?O(M):setTimeout(se,10)}X.get("KHR_parallel_shader_compile")===null?setTimeout(se,10):se()})};let Na=null;function nl(M){Na&&Na(M)}function Wn(){Ui.stop()}function Xn(){Ui.start()}let Ui=new Oo;Ui.setAnimationLoop(nl),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(M){Na=M,Fe.setAnimationLoop(M),M===null?Ui.stop():Ui.start()},Fe.addEventListener("sessionstart",Wn),Fe.addEventListener("sessionend",Xn),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){Ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;N!==null&&N.renderStart(M,L);let G=Fe.enabled===!0&&Fe.isPresenting===!0,I=y!==null&&(z===null||G)&&y.begin(C,z);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(L),L=Fe.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,L,z),R=me.get(M,v.length),R.init(L),R.state.textureUnits=te.getTextureUnits(),v.push(R),st.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?xt.setFromArrayCamera(L):St.setFromProjectionMatrix(st,Xi,L.reversedDepth),ft=this.localClippingEnabled,rt=Pe.init(this.clippingPlanes,ft),T=je.get(M,P.length),T.init(),P.push(T),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let se=C.xr.getDepthSensingMesh();se!==null&&Da(se,L,-1/0,C.sortObjects)}Da(M,L,0,C.sortObjects),T.finish(),N!==null&&N.updateLights(R.state.lightsArray),C.sortObjects===!0&&T.sort(J,Ee),E=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,E&&He.addToRenderList(T,M),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Pe.beginShadows();let O=R.state.shadowsArray;if(Be.render(O,M,L),rt===!0&&Pe.endShadows(),(I&&y.hasRenderPass())===!1){let se=T.opaque,ue=T.transmissive;if(R.setupLights(),L.isArrayCamera){let he=L.cameras;if(ue.length>0)for(let fe=0,be=he.length;fe<be;fe++)jn(se,ue,M,he[fe]);E&&He.render(M);for(let fe=0,be=he.length;fe<be;fe++){let Ve=he[fe];kn(T,M,Ve,Ve.viewport)}}else ue.length>0&&jn(se,ue,M,L),E&&He.render(M),kn(T,M,L)}z!==null&&K===0&&(te.updateMultisampleRenderTarget(z),te.updateRenderTargetMipmap(z)),I&&y.end(C),M.isScene===!0&&M.onAfterRender(C,M,L),Ae.resetDefaultState(),oe=-1,W=null,v.pop(),v.length>0?(R=v[v.length-1],te.setTextureUnits(R.state.textureUnits),rt===!0&&Pe.setGlobalState(C.clippingPlanes,R.state.camera)):R=null,P.pop(),T=P.length>0?P[P.length-1]:null,N!==null&&N.renderEnd()};function Da(M,L,G,I){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(L);else if(M.isLight)R.pushLight(M),M.castShadow&&R.pushShadow(M);else if(M.isSprite){let se=L.isArrayCamera?xt:St;if(!M.frustumCulled||M.intersectsFrustum(se)){I&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(st);let ue=Re.update(M),he=M.material;he.visible&&T.push(M,ue,he,G,Ct.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let se=L.isArrayCamera?xt:St;if(!M.frustumCulled||M.intersectsFrustum(se)){let ue=Re.update(M),he=M.material;if(I&&(M.boundingSphere===void 0?(ue.boundingSphere===null&&ue.computeBoundingSphere(),Ct.copy(ue.boundingSphere.center)):(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(st)),Array.isArray(he)){let fe=ue.groups;for(let be=0,Ve=fe.length;be<Ve;be++){let Xe=fe[be],ge=he[Xe.materialIndex];ge&&ge.visible&&T.push(M,ue,ge,G,Ct.z,Xe,L)}}else he.visible&&T.push(M,ue,he,G,Ct.z,null,L)}}}let O=M.children;for(let se=0,ue=O.length;se<ue;se++)Da(O[se],L,G,I)}function kn(M,L,G,I){let{opaque:O,transmissive:se,transparent:ue}=M;R.setupLightsView(G),rt===!0&&Pe.setGlobalState(C.clippingPlanes,G),I&&k.viewport(q.copy(I)),O.length>0&&Gr(O,L,G),se.length>0&&Gr(se,L,G),ue.length>0&&Gr(ue,L,G),k.buffers.depth.setTest(!0),k.buffers.depth.setMask(!0),k.buffers.color.setMask(!0),k.setPolygonOffset(!1)}function jn(M,L,G,I){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(R.state.transmissionRenderTarget[I.id]===void 0){let Xe=X.has("EXT_color_buffer_half_float")||X.has("EXT_color_buffer_float");R.state.transmissionRenderTarget[I.id]=new ui(1,1,{generateMipmaps:!0,type:Xe?di:Gi,minFilter:Fr,samples:Math.max(4,le.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let O=R.state.transmissionRenderTarget[I.id],se=I.viewport||q;O.setSize(se.z*C.transmissionResolutionScale,se.w*C.transmissionResolutionScale);let ue=C.getRenderTarget(),he=C.getActiveCubeFace(),fe=C.getActiveMipmapLevel();C.setRenderTarget(O),C.getClearColor(Y),ee=C.getClearAlpha(),ee<1&&C.setClearColor(16777215,.5),C.clear(),E&&He.render(G);let be=C.toneMapping;C.toneMapping=0;let Ve=I.viewport;if(I.viewport!==void 0&&(I.viewport=void 0),R.setupLightsView(I),rt===!0&&Pe.setGlobalState(C.clippingPlanes,I),Gr(M,G,I),te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O),X.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let ge=0,Je=L.length;ge<Je;ge++){let{object:nt,geometry:et,material:qe,group:Tt}=L[ge];if(qe.side===2&&nt.layers.test(I.layers)){let Me=qe.side;qe.side=1,qe.needsUpdate=!0,qn(nt,G,I,et,qe,Tt),qe.side=Me,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(te.updateMultisampleRenderTarget(O),te.updateRenderTargetMipmap(O))}C.setRenderTarget(ue,he,fe),C.setClearColor(Y,ee),Ve!==void 0&&(I.viewport=Ve),C.toneMapping=be}function Gr(M,L,G){let I=L.isScene===!0?L.overrideMaterial:null;for(let O=0,se=M.length;O<se;O++){let ue=M[O],{object:he,geometry:fe,group:be}=ue,Ve=ue.material;Ve.allowOverride===!0&&I!==null&&(Ve=I),he.layers.test(G.layers)&&qn(he,L,G,fe,Ve,be)}}function qn(M,L,G,I,O,se){N!==null&&O.isNodeMaterial&&N.setObject(M,O),M.onBeforeRender(C,L,G,I,O,se),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(C,L,G,I,M,se),O.transparent===!0&&O.side===2&&O.forceSinglePass===!1?(O.side=1,O.needsUpdate=!0,C.renderBufferDirect(G,L,I,O,M,se),O.side=0,O.needsUpdate=!0,C.renderBufferDirect(G,L,I,O,M,se),O.side=2):C.renderBufferDirect(G,L,I,O,M,se),M.onAfterRender(C,L,G,I,O,se)}function Yn(M){let L=0;for(let G of M)G.texture!==null&&L++;return L}function vr(M,L,G){L.isScene!==!0&&(L=Lt);let I=j.get(M),O=R.state.lights,se=R.state.shadowsArray,ue=O.state.version,he=Ne.getParameters(M,O.state,se,L,G,R.state.lightProbeGridArray),fe=Ne.getProgramCacheKey(he),be=I.programs;I.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,I.fog=L.fog;let Ve=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;I.envMap=xe.get(M.envMap||I.environment,Ve),I.envMapRotation=I.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,be===void 0&&(M.addEventListener("dispose",mt),be=new Map,I.programs=be,I.programVariants=new Map);let Xe=be.get(fe);if(Xe!==void 0){if(I.currentProgram===Xe&&I.lightsStateVersion===ue)return Kn(M,he),Xe}else he.uniforms=Ne.getUniforms(M),N!==null&&M.isNodeMaterial&&N.build(M,G,he),M.onBeforeCompile(he,C),Xe=Ne.acquireProgram(he,fe),be.set(fe,Xe),I.uniforms=he.uniforms;let ge=I.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ge.clippingPlanes=Pe.uniform),Kn(M,he),I.needsLights=cl(M),I.lightsStateVersion=ue,I.needsLights&&(ge.ambientLightColor.value=O.state.ambient,ge.lightProbe.value=O.state.probe,ge.sunLights.value=O.state.sun,ge.sunLightShadows.value=O.state.sunShadow,ge.directionalLights.value=O.state.directional,ge.directionalLightShadows.value=O.state.directionalShadow,ge.spotLights.value=O.state.spot,ge.spotLightShadows.value=O.state.spotShadow,ge.rectAreaLights.value=O.state.rectArea,ge.ltc_1.value=O.state.rectAreaLTC1,ge.ltc_2.value=O.state.rectAreaLTC2,ge.pointLights.value=O.state.point,ge.pointLightShadows.value=O.state.pointShadow,ge.hemisphereLights.value=O.state.hemi,ge.sunShadowMatrix.value=O.state.sunShadowMatrix,ge.sunShadowCascade.value=O.state.sunShadowCascade,ge.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ge.spotLightMatrix.value=O.state.spotLightMatrix,ge.spotLightMap.value=O.state.spotLightMap,ge.pointShadowMatrix.value=O.state.pointShadowMatrix),I.numLightProbeGrids=Yn(R.state.lightProbeGridArray),I.currentProgram=Xe,I.uniformsList=null,Xe}function sl(M,L,G,I,O){let se=j.get(M),ue=se.currentProgram.id+","+I+","+O,he=se.programVariants.get(ue);return he===void 0?(he=vr(M,L,G),se.programVariants.set(ue,he)):(se.currentProgram=he,se.uniformsList=null,se.outputColorSpace=I,se.toneMapping=O),he}function Zn(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=xa.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function Kn(M,L){let G=j.get(M);G.outputColorSpace=L.outputColorSpace,G.batching=L.batching,G.batchingColor=L.batchingColor,G.instancing=L.instancing,G.instancingColor=L.instancingColor,G.instancingMorph=L.instancingMorph,G.skinning=L.skinning,G.morphTargets=L.morphTargets,G.morphNormals=L.morphNormals,G.morphColors=L.morphColors,G.morphTargetsCount=L.morphTargetsCount,G.numClippingPlanes=L.numClippingPlanes,G.numIntersection=L.numClipIntersection,G.vertexAlphas=L.vertexAlphas,G.vertexTangents=L.vertexTangents,G.toneMapping=L.toneMapping}function ol(M,L,G,I,O){L.isScene!==!0&&(L=Lt),te.resetTextureUnits();let se=L.fog,ue=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?L.environment:null,he=z===null?C.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Ge.workingColorSpace,fe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap,be=xe.get(I.envMap||ue,fe),Ve=I.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xe=!!G.attributes.tangent&&(!!I.normalMap||I.anisotropy>0),ge=!!G.morphAttributes.position,Je=!!G.morphAttributes.normal,nt=!!G.morphAttributes.color,et=0;I.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(et=C.toneMapping);let qe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Tt=qe===void 0?0:qe.length,Me=j.get(I),Bt=R.state.lights;if(rt===!0&&(ft===!0||M!==W)){let it=M===W&&I.id===oe;Pe.setState(I,M,it)}let ni=!1,Oi=!1;I.version===Me.__version?Me.needsLights&&Me.lightsStateVersion!==Bt.state.version||O.isBatchedMesh&&Me.batching===!1||!O.isBatchedMesh&&Me.batching===!0||O.isBatchedMesh&&Me.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Me.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Me.instancing===!1||!O.isInstancedMesh&&Me.instancing===!0||O.isSkinnedMesh&&Me.skinning===!1||!O.isSkinnedMesh&&Me.skinning===!0||O.isInstancedMesh&&Me.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Me.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Me.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Me.instancingMorph===!1&&O.morphTexture!==null?ni=!0:Me.envMap===be?I.fog===!0&&Me.fog!==se||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==Pe.numPlanes||Me.numIntersection!==Pe.numIntersection)?ni=!0:Me.vertexAlphas===Ve&&Me.vertexTangents===Xe&&Me.morphTargets===ge&&Me.morphNormals===Je&&Me.morphColors===nt&&Me.morphTargetsCount===Tt&&Me.numLightProbeGrids===Yn(R.state.lightProbeGridArray)?(Me.outputColorSpace!==he||Me.toneMapping!==et)&&(Oi=!0):ni=!0:ni=!0:(ni=!0,Me.__version=I.version);let Et=Me.currentProgram;(ni===!0||Oi===!0)&&(Et=Oi===!0?sl(I,L,O,he,et):vr(I,L,O),N&&I.isNodeMaterial&&N.onUpdateProgram(I,Et,Me));let Wr=!1,wi=!1,Ii=!1,ke=Et.getUniforms(),_t=Me.uniforms;if(k.useProgram(Et.program)&&(Wr=!0,wi=!0,Ii=!0),I.id!==oe&&(oe=I.id,wi=!0),Wr||W!==M){k.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),ke.setValue(S,"projectionMatrix",M.projectionMatrix),ke.setValue(S,"viewMatrix",M.matrixWorldInverse);let it=ke.map.cameraPosition;it!==void 0&&it.setValue(S,It.setFromMatrixPosition(M.matrixWorld)),le.logarithmicDepthBuffer&&ke.setValue(S,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(I.isMeshPhongMaterial||I.isMeshToonMaterial||I.isMeshLambertMaterial||I.isMeshBasicMaterial||I.isMeshStandardMaterial||I.isShaderMaterial)&&ke.setValue(S,"isOrthographic",M.isOrthographicCamera===!0),W!==M&&(W=M,wi=!0,Ii=!0)}if(Me.needsLights&&(Bt.state.sunShadowMap.length>0&&ke.setValue(S,"sunShadowMap",Bt.state.sunShadowMap,te),Bt.state.directionalShadowMap.length>0&&ke.setValue(S,"directionalShadowMap",Bt.state.directionalShadowMap,te),Bt.state.spotShadowMap.length>0&&ke.setValue(S,"spotShadowMap",Bt.state.spotShadowMap,te),Bt.state.pointShadowMap.length>0&&ke.setValue(S,"pointShadowMap",Bt.state.pointShadowMap,te)),O.isSkinnedMesh){ke.setOptional(S,O,"bindMatrix"),ke.setOptional(S,O,"bindMatrixInverse");let it=O.skeleton;it&&(it.boneTexture===null&&it.computeBoneTexture(),ke.setValue(S,"boneTexture",it.boneTexture,te))}O.isBatchedMesh&&(ke.setOptional(S,O,"batchingTexture"),ke.setValue(S,"batchingTexture",O._matricesTexture,te),ke.setOptional(S,O,"batchingIdTexture"),ke.setValue(S,"batchingIdTexture",O._indirectTexture,te),ke.setOptional(S,O,"batchingColorTexture"),O._colorsTexture!==null&&ke.setValue(S,"batchingColorTexture",O._colorsTexture,te));let Jt=G.morphAttributes;if((Jt.position!==void 0||Jt.normal!==void 0||Jt.color!==void 0)&&A.update(O,G,Et),(wi||Me.receiveShadow!==O.receiveShadow)&&(Me.receiveShadow=O.receiveShadow,ke.setValue(S,"receiveShadow",O.receiveShadow)),(I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial)&&I.envMap===null&&L.environment!==null&&(_t.envMapIntensity.value=L.environmentIntensity),_t.dfgLUT!==void 0&&(_t.dfgLUT.value=Bd()),wi){if(ke.setValue(S,"toneMappingExposure",C.toneMappingExposure),Me.needsLights&&ll(_t,Ii),se&&I.fog===!0&&We.refreshFogUniforms(_t,se),We.refreshMaterialUniforms(_t,I,$,_e,R.state.transmissionRenderTarget[M.id]),Me.needsLights&&Me.numLightProbeGrids>0){let it=w,Nt=0;for(let fi of R.state.lightProbeGridArray)fi.texture!==null&&(it.textures[Nt]=fi.texture,it.min[Nt]=fi.boundingBox.min,it.max[Nt]=fi.boundingBox.max,it.resolution[Nt]=fi.resolution,Nt++);for(let fi in it)it[fi].length=Nt;_t.probesSH.value=it.textures,_t.probesMin.value=it.min,_t.probesMax.value=it.max,_t.probesResolution.value=it.resolution}xa.upload(S,Zn(Me),_t,te)}if(I.isShaderMaterial&&I.uniformsNeedUpdate===!0&&(xa.upload(S,Zn(Me),_t,te),I.uniformsNeedUpdate=!1),I.isSpriteMaterial&&ke.setValue(S,"center",O.center),ke.setValue(S,"modelViewMatrix",O.modelViewMatrix),ke.setValue(S,"normalMatrix",O.normalMatrix),ke.setValue(S,"modelMatrix",O.matrixWorld),I.uniformsGroups!==void 0){let it=I.uniformsGroups;for(let Nt=0,fi=it.length;Nt<fi;Nt++){let Qn=it[Nt];Te.update(Qn,Et),Te.bind(Qn,Et)}}return Et}function ll(M,L){M.ambientLightColor.needsUpdate=L,M.lightProbe.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function cl(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(M,L,G){let I=j.get(M);I.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,I.__autoAllocateDepthBuffer===!1&&(I.__useRenderToTexture=!1),j.get(M.texture).__webglTexture=L,j.get(M.depthTexture).__webglTexture=I.__autoAllocateDepthBuffer?void 0:G,I.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let G=j.get(M);G.__webglFramebuffer=L,G.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,G=0){z=M,B=L,K=G;let I=null,O=!1,se=!1;if(M){let ue=j.get(M);if(ue.__useDefaultFramebuffer!==void 0){k.bindFramebuffer(S.FRAMEBUFFER,ue.__webglFramebuffer),q.copy(M.viewport),ie.copy(M.scissor),Se=M.scissorTest,k.viewport(q),k.scissor(ie),k.setScissorTest(Se),oe=-1;return}if(ue.__webglFramebuffer===void 0)te.setupRenderTarget(M);else if(ue.__hasExternalTextures)te.rebindTextures(M,j.get(M.texture).__webglTexture,j.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let be=M.depthTexture;if(ue.__boundDepthTexture!==be){if(be!==null&&j.has(be)&&(M.width!==be.image.width||M.height!==be.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(M)}}let he=M.texture;(he.isData3DTexture||he.isDataArrayTexture||he.isCompressedArrayTexture)&&(se=!0);let fe=j.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(I=Array.isArray(fe[L])?fe[L][G]:fe[L],O=!0):I=M.samples>0&&te.useMultisampledRTT(M)===!1?j.get(M).__webglMultisampledFramebuffer:Array.isArray(fe)?fe[G]:fe,q.copy(M.viewport),ie.copy(M.scissor),Se=M.scissorTest}else q.copy(Ue).multiplyScalar($).floor(),ie.copy(ve).multiplyScalar($).floor(),Se=At;if(G!==0&&(I=V),k.bindFramebuffer(S.FRAMEBUFFER,I)&&k.drawBuffers(M,I),k.viewport(q),k.scissor(ie),k.setScissorTest(Se),O){let ue=j.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+L,ue.__webglTexture,G)}else if(se){let ue=L;for(let he=0;he<M.textures.length;he++){let fe=j.get(M.textures[he]);S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0+he,fe.__webglTexture,G,ue)}}else if(M!==null&&G!==0){let ue=j.get(M.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ue.__webglTexture,G)}oe=-1};function Jn(M){let L=j.get(M);return(L.__readFormat!==M.format||L.__readType!==M.type)&&(L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=le.textureFormatReadable(M.format),L.__typeReadable=le.textureTypeReadable(M.type)),L}this.readRenderTargetPixels=function(M,L,G,I,O,se,ue,he=0){if(!(M&&M.isWebGLRenderTarget)){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let fe=j.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue],Array.isArray(fe)&&(fe=fe[0])),fe){k.bindFramebuffer(S.FRAMEBUFFER,fe);try{let be=M.textures[he],Ve=be.format,Xe=be.type;M.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+he);let ge=Jn(be);if(ge.__formatReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){Ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=M.width-I&&G>=0&&G<=M.height-O&&S.readPixels(L,G,I,O,ye.convert(Ve),ye.convert(Xe),se)}finally{let be=z===null?null:j.get(z).__webglFramebuffer;k.bindFramebuffer(S.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(M,L,G,I,O,se,ue,he=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let fe=j.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(fe=fe[ue],Array.isArray(fe)&&(fe=fe[0])),fe){if(L>=0&&L<=M.width-I&&G>=0&&G<=M.height-O){k.bindFramebuffer(S.FRAMEBUFFER,fe);let be=M.textures[he],Ve=be.format,Xe=be.type;M.textures.length>1&&S.readBuffer(S.COLOR_ATTACHMENT0+he);let ge=Jn(be);if(ge.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Je),S.bufferData(S.PIXEL_PACK_BUFFER,se.byteLength,S.STREAM_READ),S.readPixels(L,G,I,O,ye.convert(Ve),ye.convert(Xe),0),S.bindBuffer(S.PIXEL_PACK_BUFFER,null);let nt=z===null?null:j.get(z).__webglFramebuffer;k.bindFramebuffer(S.FRAMEBUFFER,nt);let et=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await xc(S,et,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Je),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,se),S.bindBuffer(S.PIXEL_PACK_BUFFER,null),S.deleteBuffer(Je),S.deleteSync(et),se}throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,L=null,G=0){let I=2**-G,O=Math.floor(M.image.width*I),se=Math.floor(M.image.height*I),ue=L===null?0:L.x,he=L===null?0:L.y;te.setTexture2D(M,0),S.copyTexSubImage2D(S.TEXTURE_2D,G,0,0,ue,he,O,se),k.unbindTexture()},this.copyTextureToTexture=function(M,L,G=null,I=null,O=0,se=0){let ue,he,fe,be,Ve,Xe,ge,Je,nt,et=M.isCompressedTexture?M.mipmaps[se]:M.image;if(G!==null)ue=G.max.x-G.min.x,he=G.max.y-G.min.y,fe=G.isBox3?G.max.z-G.min.z:1,be=G.min.x,Ve=G.min.y,Xe=G.isBox3?G.min.z:0;else{let ke=2**-O;ue=Math.floor(et.width*ke),he=Math.floor(et.height*ke),fe=M.isDataArrayTexture?et.depth:M.isData3DTexture?Math.floor(et.depth*ke):1,be=0,Ve=0,Xe=0}I===null?(ge=0,Je=0,nt=0):(ge=I.x,Je=I.y,nt=I.z);let qe=ye.convert(L.format),Tt=ye.convert(L.type),Me;L.isData3DTexture?(te.setTexture3D(L,0),Me=S.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(te.setTexture2DArray(L,0),Me=S.TEXTURE_2D_ARRAY):(te.setTexture2D(L,0),Me=S.TEXTURE_2D),k.activeTexture(S.TEXTURE0),k.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,L.flipY),k.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),k.pixelStorei(S.UNPACK_ALIGNMENT,L.unpackAlignment);let Bt=k.getParameter(S.UNPACK_ROW_LENGTH),ni=k.getParameter(S.UNPACK_IMAGE_HEIGHT),Oi=k.getParameter(S.UNPACK_SKIP_PIXELS),Et=k.getParameter(S.UNPACK_SKIP_ROWS),Wr=k.getParameter(S.UNPACK_SKIP_IMAGES);k.pixelStorei(S.UNPACK_ROW_LENGTH,et.width),k.pixelStorei(S.UNPACK_IMAGE_HEIGHT,et.height),k.pixelStorei(S.UNPACK_SKIP_PIXELS,be),k.pixelStorei(S.UNPACK_SKIP_ROWS,Ve),k.pixelStorei(S.UNPACK_SKIP_IMAGES,Xe);let wi=M.isDataArrayTexture||M.isData3DTexture,Ii=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let ke=j.get(M),_t=j.get(L),Jt=j.get(ke.__renderTarget),it=j.get(_t.__renderTarget);k.bindFramebuffer(S.READ_FRAMEBUFFER,Jt.__webglFramebuffer),k.bindFramebuffer(S.DRAW_FRAMEBUFFER,it.__webglFramebuffer);for(let Nt=0;Nt<fe;Nt++)wi&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,j.get(M).__webglTexture,O,Xe+Nt),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,j.get(L).__webglTexture,se,nt+Nt)),S.blitFramebuffer(be,Ve,be+ue,Ve+he,ge,Je,ge+ue,Je+he,S.DEPTH_BUFFER_BIT,S.NEAREST);k.bindFramebuffer(S.READ_FRAMEBUFFER,null),k.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||j.has(M)){let ke=j.get(M),_t=j.get(L);k.bindFramebuffer(S.READ_FRAMEBUFFER,Z),k.bindFramebuffer(S.DRAW_FRAMEBUFFER,D);for(let Jt=0;Jt<fe;Jt++)wi?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ke.__webglTexture,O,Xe+Jt):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,ke.__webglTexture,O),Ii?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,_t.__webglTexture,se,nt+Jt):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,_t.__webglTexture,se),O===0?Ii?S.copyTexSubImage3D(Me,se,ge,Je,nt+Jt,be,Ve,ue,he):S.copyTexSubImage2D(Me,se,ge,Je,be,Ve,ue,he):S.blitFramebuffer(be,Ve,be+ue,Ve+he,ge,Je,ge+ue,Je+he,S.COLOR_BUFFER_BIT,S.NEAREST);k.bindFramebuffer(S.READ_FRAMEBUFFER,null),k.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else Ii?M.isDataTexture||M.isData3DTexture?S.texSubImage3D(Me,se,ge,Je,nt,ue,he,fe,qe,Tt,et.data):L.isCompressedArrayTexture?S.compressedTexSubImage3D(Me,se,ge,Je,nt,ue,he,fe,qe,et.data):S.texSubImage3D(Me,se,ge,Je,nt,ue,he,fe,qe,Tt,et):M.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,se,ge,Je,ue,he,qe,Tt,et.data):M.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,se,ge,Je,et.width,et.height,qe,et.data):S.texSubImage2D(S.TEXTURE_2D,se,ge,Je,ue,he,qe,Tt,et);k.pixelStorei(S.UNPACK_ROW_LENGTH,Bt),k.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ni),k.pixelStorei(S.UNPACK_SKIP_PIXELS,Oi),k.pixelStorei(S.UNPACK_SKIP_ROWS,Et),k.pixelStorei(S.UNPACK_SKIP_IMAGES,Wr),se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&S.generateMipmap(Me),k.unbindTexture()},this.initRenderTarget=function(M){j.get(M).__webglFramebuffer===void 0&&te.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?te.setTextureCube(M,0):M.isData3DTexture?te.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?te.setTexture2DArray(M,0):te.setTexture2D(M,0),k.unbindTexture()},this.resetState=function(){B=0,K=0,z=null,k.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}},ai={desktop:20,mobile:12,corner:3},Vd=e=>e**3-(e-2)**3,pt=Math.PI*2,Q=(...e)=>new H(...e),$e=(e,t,i)=>new zt().setFromEuler(new pr(e,t,i,"ZXY")),Xt=e=>Math.min(1,Math.max(0,e)),Ie=e=>Xt(e)**2*(3-2*Xt(e)),Pr=$e(.46,-.69,.13),un=Q(-1.6,0,0),Gd=new zt,La=$e(-.54,-.74,-.32).multiply($e(Math.PI/2,0,0)),$s=Q(16.2,10.7,12),Wd=e=>e===ai.desktop?1.13:1.42,{cos:eo,sin:to}=Math,Ti=(e,t,i=Gd,r=0)=>({p:e,s:t,q:i,heat:r}),Xd=(e,t,i)=>new zt().setFromRotationMatrix(new tt().makeBasis(e,t,i)),Ra=(e,t)=>Array.from({length:e},(i,r)=>t(r/e,r)),qt=(e,t=!1,i=448)=>new Jc(e,t,"centripetal").getSpacedPoints(i),Ei=(e,t=!0)=>qt(Ra(240,i=>e(pt*i)),t);function Ft(e,t,i=Q()){let r=Xt(t)*(e.length-1),a=Math.min(Math.floor(r),e.length-2);return i.lerpVectors(e[a],e[a+1],r-a)}var Yo=[];for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let i=-1;i<=1;i++)Math.max(i,e,t)===1&&Yo.push(Q(i,e,t));function Zo(e,t){let i=[];for(let r=e-1;r>=0;r--)for(let a=0;a<e;a++)for(let n=0;n<e;n++){let s=a%2?n:e-n-1;if(Math.min(s,r,a)&&Math.max(s,r,a)<e-1)continue;let o=t(s,r,a,Q(s,r,a).addScalar(.5-e/2));o&&i.push(o)}return i}function kd(e){let t=$e(0,0,e);return Ei(i=>Q(17.85*eo(i),-6.5*to(i)+.58*eo(2*i+.45),17.8*to(i)).applyQuaternion(t))}function Ot(e,t,i,r,a=1){return{voxels:e,line:t,orbit:kd(i),dock:r,scale:a}}function ii(e,t,i,r,a,n,s={}){let{open:o=!1,twist:l=0,round:c=!1,up:h=Q(0,0,1),warp:p}=s,u=qt(Ra(200,(d,g)=>t(o?g/199:d)),!o,i);for(let d=0;d<i;d++){let g=d/i,_=d===0?o?0:i-1:d-1,m=u[d+1].clone().sub(u[_]).normalize(),f=Q().crossVectors(m,h).normalize().applyAxisAngle(m,l*g),b=Q().crossVectors(m,f),w=Xd(f,b,m);for(let T=0;T<a;T++)for(let R=0;R<r;R++){let P=R-(r-1)/2,v=T-(a-1)/2;if(c&&Math.hypot(P,v)>r/2)continue;let y=u[d].clone().addScaledVector(f,P*n).addScaledVector(b,v*n);p&&p(y,g,P,v,f,b),e.push(Ti(y,n,w))}}}function Hn(e){return qt([[-10,10,10],[-10,10,-10],[10,10,-10],[10,-10,-10],[10,-10,10],[-10,-10,10],[-10,10,10],[10,10,10],[10,10,-10]].flatMap((t,i,r)=>{let a=Q(...t).applyQuaternion(e),n=r[i-1];return i?[a.clone().lerp(Q(...n).applyQuaternion(e),.045),a]:[a]}))}var{cos:Pt,sin:ht,PI:Dr}=Math;function jd(e){let t=20/e,i=Q(1,1,1).multiplyScalar(10-1.5*t).applyQuaternion(Pr).add(un),r=Zo(e,(s,o,l,c)=>{if(Math.min(s,o,l)>=e-3)return;let h=[s,o,l].findIndex((p,u,d)=>p===e-4&&d.every((g,_)=>u===_||g>=e-3));return Ti(c.multiplyScalar(t).applyQuaternion(Pr).add(un),t,Pr,-1-h)}),a=[i];function n(s,o,l){let c=a.at(-1);for(let h=1;h<=80;h++){let p=h/80,u=1-p;a.push(c.clone().multiplyScalar(u**3).addScaledVector(s,3*u*u*p).addScaledVector(o,3*u*p*p).addScaledVector(l,p**3))}}return n(Q(-6,2.4,21),Q(-20.9,-5,8),Q(-18.9,-9,8)),n(Q(-17.4,-12,8),Q(-9,-8,16),Q(-6.7,-6.8,16)),n(Q(-3.25,-5,16),Q(-7.3,-8.5,16),Q(-4.3,-8.4,16.5)),n(Q(.8,-8.23,17.35),Q(18.9,1.3,11),$s),{voxels:r,home:i,pose:Pr,dock:$s,line:Hn(Pr).map(s=>s.add(un)),orbit:qt(a)}}function qd(e){let t=[],i=e===ai.desktop,r=a=>Q(9.4*ht(2*a)+4.55*ht(a),9.4*Pt(2*a)-4.55*Pt(a),-5*ht(3*a)).applyQuaternion($e(.12,-.22,-.26)).multiplyScalar(.96).add(Q(0,-.75,0));return ii(t,a=>r(a*pt),i?102:78,i?5:3,i?5:3,i?1.23:1.78,{round:!0}),Ot(t,Ei(r),.44,Q(5.5,3.8,11))}function Yd(e){let t=[],i=e===ai.desktop,r=$e(.78,.08,.53),a=n=>Q(12.3*Pt(n),10.2*ht(n),1.65*ht(2*n)).applyQuaternion(r);return ii(t,n=>a(n*pt),i?89:50,i?12:7,2,i?.91:1.55,{twist:Dr,up:Q(0,0,1).applyQuaternion(r)}),Ot(t,Ei(n=>a(n*2).add(Q(5.4*Pt(n)*Pt(2*n),5.4*Pt(n)*ht(2*n),-5.4*ht(n)).applyQuaternion(r))),-.34,Q(-1,1,10))}function Zd(e){let t=[],i=e===ai.desktop,r=$e(.73,-.31,.54),a=(n,s)=>Q(8.82*Pt(n)+s*4.7,s<0?8.82*ht(n):0,s>0?8.82*ht(n):0).applyQuaternion(r);for(let n of[-1,1]){let s=i?4:3;ii(t,o=>a(o*pt,n),i?67:39,s,s,i?.96:1.54,{up:(n<0?Q(0,0,1):Q(0,1,0)).applyQuaternion(r)})}return Ot(t,Ei(n=>n<Dr?a(n*2,-1):a(Dr-n*2,1)),.19,Q(1,-4.7,10))}function Kd(e){let t=[],i=e===ai.desktop,r=$e(.41,0,-.26),a=(n,s)=>Q(11.9*Pt(n),6.8*s,11.9*ht(n)).applyQuaternion(r);for(let n of[1,0,-1])ii(t,s=>a(s*pt,n),i?79:57,i?3:2,i?3:2,i?1:1.44,{up:Q(0,1,0).applyQuaternion(r)});return Ot(t,Ei(n=>a(n*3,1-n/Dr),!1),.49,Q(-1,-2.3,15.2),.88)}function Jd(e){let t=[],i=e===ai.desktop,r=$e(.65,-.3,-.35),a=n=>Q(11.9*Pt(n),3.2*ht(2*n+.8),9.85*ht(n)).applyQuaternion(r);return ii(t,n=>a(n*pt),i?82:50,2,i?13:7,i?.97:1.64,{up:Q(0,1,0).applyQuaternion(r),warp(n,s,o,l,c){n.addScaledVector(c,.046*l*l*Pt(s*pt*3))}}),Ot(t,Ei(n=>a(n).add(Q(0,5.5,0).applyQuaternion(r))),.33,Q(2,-.25,13.2))}function Qd(e){let t=[],i=e===ai.desktop,r=$e(.43,-.35,.29),a=(n,s)=>{let o=4.6+s*10,l=n+1.27*s;return Q(o*Pt(l),o*ht(l),5.5*ht(Dr*(s-.31))).applyQuaternion(r)};for(let n=0;n<9;n++)ii(t,s=>a(n*pt/9,s),i?19:13,i?6:3,2,i?1.08:1.55,{open:!0,up:Q(0,0,1).applyQuaternion(r),twist:1.15});return Ot(t,Ei(n=>a(n,.5-.5*Pt(n*9))),-.54,Q(0,-1,4))}function $d(e){let t=$e(.55,-.66,-.18),i=19/e,r=e/4|0,a=[[[0,0]],[[-r,-r],[0,0],[r,r]],[[-r,-r],[-r,r],[0,0],[r,-r],[r,r]]];return Ot(Zo(e,(n,s,o,l)=>{if(Math.max(n,s,o)<3)return;let[c,h,p]=s===e-1?[0,l.x,l.z]:o===e-1?[1,l.x,l.y]:[2,l.z,l.y],u=Math.max(n,s,o)===e-1&&a[c].some(([d,g])=>Math.hypot(h-d,p-g)<(e===20?2:1.1));return Ti(l.multiplyScalar(i).applyQuaternion(t),i,t,u&&c?.78:0)}),Hn(t),.38,Q(0,11.8,0).applyQuaternion(t),.9)}function ep(e){let t=[],i=e===ai.desktop?18:9,r=$e(.5,-.73,.02),a=19/i;function n(s,o,l){let c=[s,o,l];return c.every(h=>h>=0&&h<i)&&[3,9].every(h=>c.filter(p=>Math.floor(p*h/i)%3==1).length<2)}for(let s=i-1;s>=0;s--)for(let o=0;o<i;o++)for(let l=0;l<i;l++)!n(l,s,o)||n(l+1,s,o)&&n(l,s+1,o)&&n(l,s,o+1)||t.push(Ti(Q(l,s,o).addScalar(.5-i/2).multiplyScalar(a).applyQuaternion(r),a,r));return Ot(t,Hn(r),-.35,Q(0,0,10.4).applyQuaternion(r))}function tp(e){let t=[],i=e===ai.desktop?23:14,r=$e(.37,-.55,.28),a=18/i;for(let n=0;n<i;n++)for(let s=0;s<i;s++)for(let o=0;o<i;o++){let l=Q(o,n,s).addScalar(.5-i/2),[c,h,p]=l.clone().multiplyScalar(pt*1.21/i).toArray();Math.abs(ht(c)*Pt(h)+ht(h)*Pt(p)+ht(p)*Pt(c))<5.6/i&&t.push(Ti(l.multiplyScalar(a).applyQuaternion(r),a,r))}return Ot(t,Ei(n=>Q(10*Pt(n),10*ht(n),7*ht(3*n)).applyQuaternion(r)),.44,Q(4.4,1.8,12))}var Ko=[["cube",jd],["knot",qd],["die",$d],["mobius",Yd],["menger",ep],["hopf",Zd],["iris",Qd],["gyroid",tp],["rings",Kd],["cuff",Jd]],hr=Ko.length,{cos:Rn,sin:Cr,PI:ip}=Math;function rp(e){let t=[],i=e===20,r=(a,n)=>{let s=ip*(a-.5)*.84;return Q(n*(2.2+9.4*Rn(s)),11*Cr(s),n*4*Cr(s)).applyQuaternion($e(.12,-.13,.27))};for(let a of[-1,1])ii(t,n=>r(n,a),i?32:21,i?4:3,i?8:5,i?.96:1.55,{open:!0,twist:a*1.25,warp(n,s,o,l,c,h){n.addScaledVector(h,l*.07*(1-2*s)).addScaledVector(c,-o*.48*(2*s-1)**2)}});return{...Ot(t,qt([...Ra(48,a=>r(a,-1)),...Ra(48,a=>r(1-a,1))],!0),-.27,Q(0,.35,5)),fill:.6}}function ap(e){let t=[],i=e===20,r=$e(.29,-.38,-.045),a=i?15:10,n=i?10:7,s=i?5:3,o=i?.88:1.33,l=[];for(let c=-1;c<=1;c++){let h=(u,d,g)=>Q(c*10.4+(u-(n-1)/2)*o,c*2.7+(d-(a-1)/2)*o,(g-(s-1)/2)*o).applyQuaternion(r),p=i?3:2;for(let u=0;u<a;u++)for(let d=0;d<n;d++)for(let g=0;g<s;g++)d>=p&&d<n-p&&u<a-p||t.push(Ti(h(d,u,g),o,r));l.push(h(0,0,s),h(0,a-1,s),h(n-1,a-1,s),h(n-1,0,s))}return{...Ot(t,qt(l),.32,Q(0,-2,3.8).applyQuaternion(r),.86),fill:.7}}function np(e){let t=[],i=e===20,r=$e(.4,-.54,-.055),a=i?1.06:1.72,n=[];for(let s=1;s>=-1;s--){let o=(i?18:11)-s*(i?3:2),l=(i?12:8)-s*2,c=(h,p,u)=>Q((h-o/2+.5)*a,6.8*s+(p-.5)*a,(u-l/2+.5)*a).applyQuaternion(r);for(let h=0;h<o;h++)for(let p=0;p<2;p++)for(let u=0;u<l;u++)t.push(Ti(c(h,p,u),a,r));n.push(c(0,1.5,l),c(o,1.5,l),c(o,1.5,0),c(0,1.5,0))}return{...Ot(t,qt(n),-.21,Q(2,3.3,4).applyQuaternion(r),.83),fill:.6}}function sp(e){let t=[],i=e===20,r=i?20:13,a=i?15:9,n=i?3:2,s=i?1.02:1.57,o=[];for(let l of[-1,1]){let c=$e(.22,l*.73,-l*.22),h=(p,u,d)=>Q((p-n/2+.5)*s,(u-r/2+.5)*s,(d-a/2+.5)*s).applyQuaternion(c).add(Q(8*l,l*.65,0));for(let p=0;p<r;p++)for(let u=0;u<a;u++)for(let d=0;d<n;d++)t.push(Ti(h(d,p,u),s,c));o.push(h(1,0,a),h(1,r,a),h(1,r,0),h(1,0,0))}return{...Ot(t,qt(o,!0),.24,Q(.2,.3,2)),fill:.8}}function op(e){let t=[],i=e===20,r=a=>Q(14*Cr(a),11*(1-Rn(a))-6,-2*Cr(2*a)).applyQuaternion($e(.35,-.24,-.17));return ii(t,a=>r((a-.5)*2.87),i?42:27,i?3:2,i?16:10,i?.94:1.53,{open:!0,twist:.18,warp(a,n,s,o,l){a.addScaledVector(l,.046*o*o),a.y+=.038*o*o}}),{...Ot(t,Ei(a=>r(1.43*Rn(a)).add(Q(0,0,7*Cr(a)))),.29,Q(-1,.35,3)),fill:.95}}var{cos:dn,sin:pn,PI:io}=Math;function lp(e,t){let i=[],r=e===20;for(let n=0;n<4;n++)ii(i,s=>{let o=Ft(t,.32+.65*s);return o.y-=2.55+n*1.72*pn(io*s),o.z-=2.4+n*4.85,o.x+=1.2+n*1.38*dn(io*s),o},r?41:23,1,r?5:3,r?1.04:1.71,{open:!0,twist:-.42});for(let n=0;n<3;n++)ii(i,s=>Q(-1+(13-n*1.6)*dn(s*4.85+.9),2+(10-n*1.8)*pn(s*4.85+.9)+2.8*s,-6+n*4+10*s),r?47:27,1,r?5:3,r?1.06:1.8,{open:!0,twist:1.15});for(let n of[.43,.79]){let s=Ft(t,n),o=Ft(t,n+.03).sub(Ft(t,n-.03)).normalize(),l=Q().crossVectors(Q(0,0,1),o).normalize(),c=Q().crossVectors(o,l);ii(i,h=>s.clone().addScaledVector(l,4.2*dn(h*pt)).addScaledVector(c,4.2*pn(h*pt)),r?25:15,r?2:1,r?6:5,r?1.08:1.78,{up:o})}let a=Math.max(1,...i.map(({p:n})=>Math.max(Math.abs(n.x)/19.5,Math.abs(n.y)/15.4)));if(a>1)for(let n of i)n.p.divideScalar(a);return i}function Hr(e,t,i,r,a,n,s,o){let l=20/e,c=[],h=p=>Q(...p).multiplyScalar(s).applyQuaternion(t);for(let p=e-1;p>=0;p--)for(let u=0;u<e;u++)for(let d=0;d<e;d++){let g=(d+.5)*l-10,_=(p+.5)*l-10,m=(u+.5)*l-10;i(g,_,m)&&(i(g+l,_,m)&&i(g-l,_,m)&&i(g,_+l,m)&&i(g,_-l,m)&&i(g,_,m+l)&&i(g,_,m-l)||c.push(Ti(h([g,_,m]),l*s,t)))}return{...Ot(c,qt(r.map(h),!0),n,h(a),o),fill:1}}function cp(e){return Hr(e,$e(.37,-.58,-.09),(t,i,r)=>{let a=Math.hypot(t+2.9,r),n=Math.max(Math.abs(t),Math.abs(r)*1.23);return i<-5?i>=-9&&n<(i<-7.5?8.8:10)&&Math.abs(t)+Math.abs(r)<16:i<-3&&[2.4,-2.4].some(s=>Math.hypot(t-5.3,r-s)<1.86)?!0:i<5.6&&a<(i<-3.2?3.65:i<-1.6?2.42:1.34)},[[-10,-5,7],[-6,-5,5],[-4,-3,1],[-4,5,0],[-5,8,0],[-3,9,0],[-1,8,0],[-2,5,0],[-2,-3,1],[4,-4,4],[10,-5,7],[10,-8,7],[-10,-8,7]],[-2.9,e===12?7.55:8.15,.42],.28,1.31,e===12?1.29:1.49)}function hp(e){let t=[[-3.6,-1],[-3.6,1],[-4.5,4],[-5.6,5.3],[-7,6],[-8,6.6],[-9,7],[-9,7],[-8,7],[-2,7],[-2.8,7],[-3.7,7],[-4.5,6.8],[-5.1,6],[-5.5,5.5]];return Hr(e,$e(.195,-.32,.035),(i,r,a)=>{if(r<-5)return r>=-10&&Math.hypot(i,a)<(r<-7.6?8.2:r<-6.3?6.3:7.3);let n=t[Math.floor(10-r)];if(!n||i<n[0]||i>n[1]||i<-4&&r<1.6||i<-.8&&i>-4.38&&r>1.2&&r<3.6)return!1;let s=i>n[1]-1.6?1.8:i<-5?2.35:r>8?1.7:3.68-.14*r;return Math.abs(a)<s},[[-8,-9,2],[-6,-6,2],[-2,0,2],[-2,2,2],[-8,1.6,2],[-9,3,2],[-4,7,2],[-3,10,1],[0,8.5,1],[4,7.5,1],[6.8,3,1],[6,-5,2],[8,-9,2],[0,-9,7]],[-2.1,5.7,3.85],-.23,1.32,e===12?.57:.69)}function up(e){return Hr(e,$e(.21,-.26,-.21),(t,i,r)=>{let a=Math.hypot(t,r),n=Math.abs(i);return n>10?!1:n>=7.8?a<8.5:Math.hypot(Math.abs(t)-7,r)<1.39||n>1.45&&a<n*.69+.9&&a>n*.69-1.42},[[-8,9,0],[0,9,8],[8,9,0],[6,7,1],[1,.3,1],[6,-7,1],[8,-9,0],[0,-9,8],[-8,-9,0],[-6,-7,1],[-1,-.3,1],[-6,7,1]],[0,0,.7],.34,1.31,.86)}function dp(e){return Hr(e,$e(.43,.16,-.48),(t,i,r)=>{let a=Math.hypot(t+4,i-2);return a<6&&a>2.65?Math.abs(r)<2.06:Math.abs(r)<1.87&&t>=0&&t<10&&(i>.4&&i<3.34||t>3.32&&t<5.2&&i>-3.3&&i<1||t>6.65&&i>-1.8&&i<1)},[[-10,2,1],[-8,6,1],[-4,8,1],[0,6,1],[2,3.5,1],[10,3.5,1],[9,-3,1],[7,-3,1],[6,0,1],[4,-3,1],[3,0,1],[1,0,1],[-3,-4,1],[-8,-2,1]],[8.3,-3.3,0],.34,1.44,1.04)}function pp(e){return Hr(e,$e(.32,-.33,.36),(t,i,r)=>{let a=Math.hypot(t,r);return i>5.6||i<-10?!1:i>4?a<1.72:i>1.9?a<5.1:i>0?a<8.25:i>-2?a<10:a<1.18+(i+10)*.94},[[0,8,0],[2,4,0],[8,2,0],[10,-1,0],[5,-6,0],[0,-10,0],[-5,-6,0],[-10,-1,0],[-8,2,0],[-2,4,0]],[0,e===12?7:7.65,.32],-.15,1.41,1.12)}var Di=[...Ko,["exchange",rp],["gates",ap],["layers",np],["opening",sp],["palm",op],["joystick",cp],["knight",hp],["hourglass",up],["key",dp],["top",pp]],{sin:fa,cos:fn,PI:ro,hypot:fp}=Math,ct={lead:135,draw:630,wake:275,travel:635,stagger:410,change:1320,page:1120,circuit:1020,flight:1690,catch:120,return:540},Mt=(e,t,i)=>e+(t-e)*i,Jo=()=>Array.from({length:449},()=>Q()),Qo=()=>({p:Q(),q:new zt,s:0,heat:0}),Pn=e=>({p:e.p.clone(),q:e.q.clone(),s:e.s,heat:e.heat}),mp=new Fi(Q(-.48,-.48,-.48),Q(.48,.48,.48)),Wt=(e,t=1,i=1,r=i,a=0)=>({path:e,power:t,head:i,tip:r,tail:a}),Lr=e=>.26*Xt(e)+.74*Ie(e);function $o(e){let t=(i,r)=>Math.abs(i)<=r?i:Math.sign(i)*(r+Math.tanh(Math.abs(i)-r));return e.x=t(e.x,19.1),e.y=t(e.y,14.7),e}function ao(e,t,i){let r=Di[e]?.[1](t);if(!r)throw Error("unknown figure index");let a=r;a.orbit.forEach((s,o)=>$o(s.addScaledVector(i[o],a.home?1:.35))),Di[e]?.[0]==="cuff"&&a.voxels.forEach((s,o)=>s.p.addScaledVector(Ft(i,o/a.voxels.length),.26));let n=a;return n.size=Wd(t)*(a.scale??1),n.power=a.home?1:.78,n}function gp(e){let t=1/Math.max(1,...e.map(i=>Math.max(Math.abs(i.x)/17.7,Math.abs(i.y)/14.15)));return e.map(i=>Q(i.x*t,i.y*t,19+i.z*.08))}function vp(e,t,i){let{orbit:r,dock:a,voxels:n}=e,s=1/0,o;for(let{p:u}of n){let d=fp(u.x+5-i.x*.58,u.y+3-i.y*.72)-.31*u.z+Math.max(0,8-u.distanceTo(a));d<s&&(s=d,o=u)}if(!o)return qt([t,a]);let l=t.clone().lerp(r[0],.48).add(Q(0,4,4));l.y=Math.min(13,l.y);let c=o.clone().add(Q(3,-1.5,1)),h=o.clone().add(Q(-3,1.5,-1)),p=h.clone().lerp(a,.54).add(Q(-1.6,2.7,5));return qt(o?[t,l,...r.slice().reverse().filter((u,d)=>d%8==0).slice(0,38),c,o,h,p,a]:[t,l,a])}function no(e,t,i){let r=Math.tan(i),a=l=>l.p.x+r*l.p.y,n=l=>l.p.y-r*l.p.x,s=e.slice().sort((l,c)=>a(l)-a(c)),o=[];for(let l=0;l<s.length;l+=t){let c=s.slice(l,l+t).sort((h,p)=>n(h)-n(p));for(let h=0;h<c.length;h+=3)o.push(...c.slice(h,h+3).sort((p,u)=>p.p.z-u.p.z))}return o}function xp(e,t){let i=Math.ceil(e.count/45),r=e.layers.reduce((d,g)=>g.power>d.power?g:d,Wt(t.orbit,0));e.layers=e.layers.filter(d=>d!==r);let a=.036*t.orbit[0].y-.018*r.path[0].y,n=$e(0,0,a),s=qt(Array.from({length:65},(d,g)=>{let _=g/32-1;return Q(_*14.8,6*_-5.7*fa(ro*_),1+4*fn(ro*_)).applyQuaternion(n)}),!1,i),o=no(e.from,45,a+.23),l=no(t.voxels,45,a+.23),c=(d,g)=>{let _=Math.floor(g*d.length/e.count),m=d[_]??d[d.length-1]??Qo();return _===Math.floor((g-1)*d.length/e.count)?{...m,s:0}:m},h=Jo(),p=h.map((d,g)=>{let _=g/448*pt;return Q(17.8*fn(_),5*fn(_)-7*fa(_)+1.85*fa(_*2),18*fa(_)).applyQuaternion(n)}),u=[];for(let d=0;d<i;d++){let g=d/(i-1),_=s[d+1].clone().sub(s[d]).normalize(),m=Q(-_.y,_.x,0).normalize().applyAxisAngle(_,(g-.5)*3.9),f=Q().crossVectors(_,m),b=new zt().setFromRotationMatrix(new tt().makeBasis(_,m,f)),w=s[d].clone().lerp(s[d+1],.5);for(let T=0;T<45&&u.length<e.count;T++){let R=u.length,P=c(o,R),v=c(l,R),y=(T/3|0)-7,C=T%3-1,U=w.clone().addScaledVector(m,y*.79).addScaledVector(f,C*.79+.023*y*y);u.push({a:P,b:v,p:U,rotation:b,delay:.32*(1-g)+.048*(y+7)/14})}}return{courses:u,path:h,arc:p,source:r,travel:.632}}var{sin:vt,cos:el,PI:kt}=Math;function _p(e,t){let{pose:i,cells:r}=e,a=Q(),n=Q();for(let s=0;s<t.count;s++){let o=t.from[s],l=i.voxels[s],c=o??l,h=l??o,p=r[s],u=s/t.count,d=(t.delay[s]??0)*ct.stagger,g=t.toss?Xt(t.time/460):Xt((t.time-ct.wake-d)/ct.travel),_=t.toss?0:vt(kt*Xt((t.time-d)/315)),m=Ie(g)+.043*vt(kt*Xt((g-.69)/.31)),f=vt(kt*Ie(g))*(t.toss?.055:1);p.p.lerpVectors(c.p,h.p,m),_>.001&&(n.copy(c.p).sub(t.hit),n.z=2.4,p.p.addScaledVector(n.normalize(),_*1.52)),f>1e-4&&(Ft(i.line,u,a),p.p.lerp(a,.55*f),p.p.y+=(el(pt*u)*2+.85)*f,p.p.z+=(2.65+vt(2*pt*u)*3.25)*f),p.q.slerpQuaternions(c.q,h.q,Ie(g)),p.s=Mt(o?.s??0,l?.s??0,Ie(g))*(1-.23*f-.11*_),p.heat=Mt(c.heat,h.heat,Ie(g))}e.body=r.slice(0,t.count)}function Mp(e,t){let{pose:i,cells:r}=e,a=t.fold;if(!a)return!0;let{courses:n,path:s,arc:o,source:l,travel:c}=a,h=Xt(t.time/ct.page),p=Ie(h);for(let m=0;m<t.count;m++){let{a:f,b,p:w,rotation:T,delay:R}=n[m],P=Ie((h-R)/c),v=1-Math.abs(2*P-1)**3,y=r[m];y.p.lerpVectors(f.p,b.p,P).lerp(w,v),y.q.slerpQuaternions(P<.5?f.q:b.q,T,v),y.s=Mt(Mt(f.s,b.s,P),.78,v),y.heat=Mt(f.heat,b.heat,P)}e.body=r.slice(0,t.count);let u=vt(kt*p);for(let m=0;m<=448;m++)s[m]?.lerpVectors(l.path[m],i.orbit[m],p).lerp(o[m],u);let d=i.home?.45-.4*p:.05+.4*p,g=Ie(t.time/205),_=Ie((t.time-ct.page+205)/205);return e.layers.push(Wt(s,Mt(l.power,i.power,p),Mt(l.head,1,g),Mt(Mt(l.tip,d,g),1,_),l.tail*(1-g))),e.rider.lerpVectors(t.start,i.dock,p).lerp(Ft(s,d),u),e.riderQ.slerpQuaternions(t.q,La,p).premultiply($e(0,.35*u,-.56*u)),e.socket.lerpVectors(t.socket,i.home??i.dock,p),e.light=Mt(t.light,+!!i.home,p)*(1-u),h===1}function Sp(e,t){let{pose:i,rider:r,riderQ:a}=e,n=Ie(t.time/ct.lead),s=Lr((t.time-ct.lead)/ct.draw),o=Ie((t.time-820)/500);e.layers.push(Wt(t.path,1-o,s),Wt(i.orbit,i.power*o)),Ft(t.path,s,r).lerp(t.start,1-n).lerp(i.dock,o),r.y+=1.25*vt(kt*n)+1.3*vt(kt*o),r.z+=2*vt(kt*o),a.slerpQuaternions(t.q,La,n).premultiply($e(.15*vt(pt*s),.24*vt(pt*s),-.65*vt(kt*s)));let l=Ie((t.time-690)/600);return e.socket.copy(i.home??i.dock),e.light=i.home?l:0,t.light&&t.time<530&&(e.socket.copy(t.socket),e.light=t.light*(1-Ie(t.time/530))),t.time>=ct.change}function tl(e,t,i,r){if(!r)return;let a=Q();for(let n of e.body){a.copy(n.p).sub(t);let s=a.dot(i);if(s<-9||s>6)continue;a.addScaledVector(i,-s);let o=a.length();if(o>8)continue;let l=r*Ie((s+9)/6)*Ie((6-s)/4),c=Math.max(0,4-o)+1.18*vt(kt*Xt(o/8));o<.001&&a.set(0,1,0),a.normalize().applyAxisAngle(i,.42*l),n.p.addScaledVector(a,l*c),n.p.z+=l*c*.29}}function yp(e,t,i){let r=Q();for(let a=0;a<e.body.length;a++){let n=a/e.body.length,s=t.bridges?.[a],o=e.body[a],l=Ie((i+370-n*220)/605)*(1-Ie((i-940-n*145)/585));if(l===0)continue;let c=vt(kt*l);Ft(e.pose.orbit,n,r),s?(o.p.lerp(s.p,l),o.q.slerp(s.q,l),o.s=Mt(o.s,s.s,l)):o.s*=1-l,o.p.lerp(r,.32*c),o.p.y+=c*(2.5*el(pt*n)+.6),o.p.z+=c*(2+3.2*vt(pt*n)),o.heat*=1-l}}function bp(e,t){let{pose:i,rider:r,riderQ:a}=e,n=t.time,s=!!i.home,o=s?n-ct.circuit:n,l=Lr(o/ct.flight),c=s?1-l:l,h=o-ct.flight,p=vt(kt*Xt(h/ct.catch)),u=s?Ie((h-240)/ct.return):0,d=Ie((h+315)/315)*(1-u),g=s?i.orbit:t.path,_=Ie(n/205);if(e.turn=Mt(t.turn,1-Ie((h+420)/440),Ie(n/390)),s&&yp(e,t,o),o<0){let b=1-Lr(n/650),w=Lr((n-650)/(ct.circuit-650));w?Ft(t.path,w,r):(Ft(g,b,r).addScaledVector(t.start.clone().sub(i.dock),1-Ie(n/320)),r.z+=2*vt(kt*b)),e.layers.push(Wt(g,_,1,b),Wt(t.path,.72,w,w,Ie((w-.42)/.58)))}else{Ft(g,c,r),s?(u&&Ft(t.path,u,r),e.layers.push(Wt(g,1-.75*d,1,c))):e.layers.push(Wt(i.orbit,i.power*_*(.32+.68*d)),Wt(g,1-d,c,c,Math.max(0,c-.38)));let b=Ft(g,c+.015).sub(Ft(g,c-.015)).normalize();s&&b.negate();let w=Ie(o/240)*(1-Ie((h+170)/310));tl(e,r,b,w),e.passing=Math.max(e.passing,w)}let m=vt(pt*c)*_;a.slerpQuaternions(t.q,La,_).premultiply($e(.2*m,.36*m,-.72*m)),e.flash+=p*.58,e.socket.lerpVectors(t.socket,i.home??i.dock,_);let f=s?1-Ie((o+370)/510)+Ie((o-1080)/520):0;return e.light=Mt(t.light,f*(1-.62*d),_),s&&(a.slerp(i.pose,d),e.size=Mt(e.size,20/e.n,d),e.heat*=1-.89*d),h>=(s?ct.return+240:ct.catch+40)}function Tp(e,t){e.intro=(e.intro??0)+t;let i=e.intro,{pose:r}=e;if(i>=1480){e.intro=null,e.body=r.voxels,e.layers=[Wt(r.orbit)];return}e.body===r.voxels&&(e.body=r.voxels.map(Pn)),e.body.forEach((n,s)=>{let{p:o}=r.voxels[s],l=Xt((i-7*(o.y+15))/445),c=1-Ie(l)-.07*vt(kt*Xt((l-.6)/.4));n.p.copy(o).multiplyScalar(1+.024*c),n.p.y+=.26*c});let a=Lr((i-250)/880);e.layers=[Wt(r.orbit,.48+.52*Ie((i-1030)/450)),Wt(r.orbit,.73*(1-Ie((i-1030)/450)),a)]}var{sin:or,hypot:mn}=Math,il=class{studio;bend;clock;pointer;velocity;rider;riderQ;socket;layers;cells;intro;n;index;pose;motion;drag;caught;body;size;fill;turn;flash;passing;light;heat;constructor(e,t,i,r=Jo()){this.studio=e,this.bend=r,this.clock=0,this.pointer=Q(),this.velocity=Q(),this.rider=Q(),this.riderQ=new zt,this.socket=Q(),this.layers=[],this.cells=[],this.intro=null,this.motion=null,this.drag=null,this.caught=!1,this.body=[],this.size=0,this.fill=0,this.turn=0,this.flash=0,this.passing=0,this.light=0,this.heat=1,this.n=0,this.index=0,this.pose=void 0,this.reset(t,i)}reset(e,t,i=!1){this.intro=null,this.n=e,this.index=t,this.pose=ao(t,e,this.bend),this.motion=this.drag=null,this.caught=i,this.pointer.z=this.studio.uniforms.pointer.value.z=0,this.velocity.setScalar(0),this.rest()}resize(e){this.studio.resize(e),this.n!==e&&this.reset(e,this.target,this.caught)}get target(){return this.index}get caption(){return this.index}morphTo(e,t,i=!1,r,a=!1){this.intro=null;let n=this.drag?.delta??Q();if(this.drag=null,t){this.reset(this.n,e,i&&!this.caught);return}if(!a&&!i&&e===this.index&&!this.caught&&!this.motion)return;let s=ao(e,this.n,this.bend),o=this.body.map(Pn),l=Math.max(o.length,s.voxels.length),c=r??this.rider.clone(),h=a?[]:Array.from({length:l},(u,d)=>(o[d]??s.voxels[d]).p.distanceTo(c)),p=Math.max(...h,1);for(;this.cells.length<l;)this.cells.push(Qo());if(this.motion={toss:i,time:0,from:o,count:l,hit:c,delay:h.map(u=>u/p),path:a?null:gp(s.line),start:this.rider.clone(),q:this.riderQ.clone(),size:this.size,light:this.light,socket:this.socket.clone(),flash:this.flash,heat:this.heat,passing:this.passing,layers:this.layers.filter(u=>u.power>.008),fill:this.fill,turn:this.turn},a&&(this.motion.fold=xp(this.motion,s)),this.caught=!1,this.pose=s,this.index=e,this.pointer.z=0,i){let u=this.motion;if(s.home){let{home:d,dock:g}=s;u.bridges=lp(this.n,s.orbit),u.path=qt([d,Q(-5,8,18),Q(-1,13,16),Q(10,13,14),g])}else u.path=vp(s,u.start,n)}}hit(e){let t=this.studio.scene;t.updateMatrixWorld();let i=t.matrixWorld.clone().invert(),r=new bn(Q(e.x,e.y,60),Q(0,0,-1)).applyMatrix4(i),a=new bn,n=new zt,s=Q(),o=Q(),l=1/0,c=null,h=Math.max(this.size*2,21/this.studio.unit),p=this.rider.clone().applyMatrix4(t.matrixWorld);mn(e.x-p.x,e.y-p.y)<h&&(c={kind:"orange",i:448,point:this.rider.clone()},l=r.origin.distanceTo(this.rider)-this.size*2);for(let d of this.body){if(d.s<.04||(o.copy(d.p).applyMatrix4(t.matrixWorld),Math.abs(o.x-e.x)>d.s||Math.abs(o.y-e.y)>d.s)||(n.copy(d.q).invert(),a.origin.copy(r.origin).sub(d.p).applyQuaternion(n).divideScalar(d.s),a.direction.copy(r.direction).applyQuaternion(n),!a.intersectBox(mp,s)))continue;let g=a.origin.distanceTo(s)*d.s;g<l&&(l=g,c={kind:"black",point:d.p.clone()})}if(c?.kind==="orange"||this.motion||this.caught)return c;let u=Math.max(.48,10/this.studio.unit);return this.pose.orbit.forEach((d,g)=>{o.copy(d).applyMatrix4(t.matrixWorld);let _=mn(o.x-e.x,o.y-e.y);_<u&&r.origin.distanceTo(d)<l+.32&&(u=_,c={kind:"line",i:g,point:d})}),c}grab(e,t){this.pointer.z=0,this.drag={start:e,hit:t,delta:Q(),moved:!1,bend:this.bend.map(i=>i.clone()),rider:this.rider.clone(),orbit:this.pose.orbit.map(i=>i.clone())}}dragTo(e){let t=this.drag;if(!t)return;let i=t.delta.copy(e).sub(t.start).clampLength(0,10);if(i.length()*this.studio.unit<4&&!t.moved||(t.moved=!0,this.motion||this.caught))return;let{home:r,orbit:a}=this.pose,n=t.hit.kind==="orange",s=n?r?.81:.3:(t.hit.i??0)/448;if(a.forEach((o,l)=>{let c=l/448,h=(c-s)/(n?.16:.105),p=Math.exp(-h*h)*Ie(c*13)*Ie((1-c)*13),u=this.bend[l].copy(t.bend[l]).addScaledVector(i,p).clampLength(0,10),d=r?1:.35;o.copy(t.orbit[l]).addScaledVector(t.bend[l],-d),u.z=Math.min(Math.max(0,18-o.z),mn(u.x,u.y)*1.3),$o(o.addScaledVector(u,d))}),n){this.rider.copy(t.rider).add(i).clamp(Q(-18,-13,-20),Q(18,13,20)),this.rider.z+=Math.max(0,18-t.rider.z)*Ie(i.length()/3);let o=this.rider.clone().sub(t.rider);r&&a.forEach((l,c)=>l.addScaledVector(o,Ie((c/448-.83)/.17)))}}rest(){let{pose:e,caught:t}=this;this.size=e.size,this.fill=e.fill??0,this.rider.copy(e.dock),this.riderQ.copy(La),this.turn=this.flash=this.passing=0,this.light=+!!e.home,this.socket.copy(e.home??e.dock),this.heat=1,this.body=e.voxels,t&&(e.home&&e.pose?(this.rider.copy(e.home),this.riderQ.copy(e.pose),this.size=20/this.n,this.heat=.22,this.flash=.45):(this.passing=1,this.body=e.voxels.map(Pn),tl(this,this.rider,Q(1,.35,0).normalize(),1))),this.layers=[Wt(e.orbit,t?.23:e.power)]}paint(e){this.clock+=e*.001;let{studio:t,pose:i,pointer:r,rider:a,riderQ:n,motion:s}=this,o=this.clock;if(this.intro!==null&&Tp(this,e),s){s.time+=e;let h=1-Ie(s.time/205);this.layers=s.layers.map(p=>({...p,power:p.power*h})).filter(p=>p.power>.001),this.flash=s.flash*h,this.turn=s.turn*(1-Ie(s.time/410)),this.fill=Mt(s.fill,i.fill??0,Ie(s.time/(s.toss?460:s.fold?ct.page:ct.change))),this.passing=s.passing*h,this.size=Mt(s.size,i.size,1-h),this.heat=Mt(s.heat,1,1-h),s.fold||_p(this,s),(s.fold?Mp(this,s):s.toss?bp(this,s):Sp(this,s))&&(this.motion=null,this.rest())}t.begin(this.body===i.voxels?i:null),t.scene.rotation.set(.014*or(.72*o),.036*or(.48*o)-.072*this.turn,.011*or(.89*o)+.037*this.turn),t.scene.position.y=.19*or(1.12*o),t.scene.scale.setScalar(1+.005*or(1.12*o)-.104*this.turn),t.scene.scale.y*=1-.085*this.flash,t.scene.scale.x*=1+.038*this.flash;let l=t.uniforms.pointer.value;r.z&&l.z<.01&&l.set(r.x,r.y,0);for(let h=e;h>0;h-=10){let p=Math.min(10,h)/1e3;this.velocity.addScaledVector(r.clone().sub(l),310*p).multiplyScalar(Math.exp(-26*p)),l.addScaledVector(this.velocity,p)}if(t.uniforms.passing.value=this.passing,t.uniforms.fill.value=this.fill,t.uniforms.flash.value=this.flash,t.uniforms.socket.value=[...this.socket.toArray(),this.light],t.fire.place(this.socket,11,this.light*(.76+.06*or(o*2))),t.draw(this.layers,o),!t.reuseBody)for(let h of this.body)h.s>.008&&t.cell(h.p,h.q,h.s,h.heat);let c=Q();for(let h of Yo)c.copy(h).multiplyScalar(this.size).applyQuaternion(n).add(a),t.cell(c,n,this.size,2+this.heat);t.uniforms.rider.value.copy(a),t.glint.place(c.copy(a).add(Q(0,-this.size,0)),10,.72*this.heat*Ie((a.z+6)/14)),t.render()}},Ep=`
      attribute vec3 pen;
      attribute float energy;
      varying vec4 vPen;
      void main() {
        vPen = vec4(pen,energy);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }
    `,wp=`
      uniform float strength, head, tail, tip;
      varying vec4 vPen;
      void main() {
        float t = vPen.z;
        if(t > head || t < tail) discard;
        float x = abs(vPen.x);
        float pulse = exp(-abs(t-tip)*22.);
        float core = 1. - smoothstep(.29,.64,x);
        float thread = exp(-x*2.);
        float d = dot(vPen.xy,vPen.xy);
        float haze = vPen.w*(.77*exp(-d*24.) + .18*exp(-d*5.8));
        vec3 c = vPen.w > 0. ? vec3(1.,.235,.035)*haze :
                        vec3(1.,.43,.10)*core + vec3(.7,.235,.047)*thread*(1.-x);
        gl_FragColor = vec4(c * strength*(.94+.37*pulse),0.);
      }
    `,Rp=`
      varying vec2 vUv;
      void main() {
        vUv = uv-.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
      }`,Pp=`
      uniform float intensity;
      varying vec2 vUv;
      void main() {
        float r = length(vUv)*2.;
        float haze = (exp(-r*4.3)-.014) * .79 + .73*exp(-r*19.);
        gl_FragColor = vec4(vec3(1.,.25,.04)*max(0.,haze)*intensity,0.);
      }`,Ap=`
  attribute vec2 finish;
  uniform vec3 pointer;
  varying vec3 vNormal, vPosition, vLocal, vPaint;
  void main() {
    vec3 center = instanceMatrix[3].xyz;
    vec3 p = (instanceMatrix * vec4(position,1.)).xyz;
    vec2 d = center.xy - pointer.xy;
    float lift = exp(-dot(d,d)*.145) * pointer.z * smoothstep(-6.,2.,center.z);
    if(finish.x < 1.5) p += lift * vec3(d*.11, -.94);
    vPosition = p;
    vLocal = position;
    vNormal = normalize(mat3(instanceMatrix)*normal);
    vPaint = vec3(finish, lift);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`,Cp=`
  uniform samplerCube room;
  uniform vec3 obsidian, steel, fire;
  uniform vec4 socket;
  uniform vec3 rider;
  uniform float flash, passing, fill;
  uniform bool simple;
  varying vec3 vNormal, vPosition, vLocal, vPaint;
  float sq(float x) { return x*x; }
  void main() {
    vec3 N = normalize(vNormal);
    vec3 P = vPosition;
    vec3 A = abs(vLocal);
    float edge = smoothstep(.389,.476,min(max(A.x,A.y),min(max(A.y,A.z),max(A.z,A.x))));
    float rim = 1. - max(0.,N.z);
    float hand = vPaint.y;
    float grain = fract(52.982 * fract(dot(gl_FragCoord.xy, vec2(.06711,.005837)))) - .5;
    float left = clamp(dot(N, normalize(vec3(-.84,.58,.21))),0.,1.);
    float sky = max(0.,N.y);
    float key = smoothstep(-5.,26., P.y - .77 * P.x);
    float band = P.x - .62*P.y + 12.7 + 7.6*max(-N.y,0.);
    float softbox = exp(-sq(band*.16));
    float strip = exp(-sq((band + 1.6)*.58));
    float bounce = max(0.,N.x) * .19*smoothstep(-5.,17.,P.y);
    float shade = .004 + key*(.062 + .24*left) + bounce + .043*sky;
    shade += (softbox*.51 + strip*.52) * (sky*sky + .22*left) * (.42 + key);
    shade += (sky * .175 + left*.08) * key;
    if (simple) shade += .018 + .048*sky + .084*rim*rim;
    else {
      vec3 view = normalize(vec3(-P.xy*.013,1.));
      vec3 env = textureLod(room,reflect(-view,N),0.7 + hand*.65).rgb;
      float studio = sqrt(dot(env,vec3(.30,.59,.11)));
      shade += min(studio,4.)*(.018 + .065*sky + .1*rim*rim);
    }
    shade *= (.82 + hand*.34) * (.36 + .64*smoothstep(-11.,8.,P.z));
    shade += .072 * pow(rim,3.);
    if (simple) shade += edge*(.094 + .26*sky);
    else {
      float gleam = pow(max(0.,dot(N,normalize(vec3(-.51,.5,.75)))),6.);
      shade += edge * (.064+.37*gleam+.24*sky+.17*rim) * (.41 + key) * (.48 + .72*hand);
      shade += edge * .23 * exp(-sq((N.y-.51)*5.)) * (.44 + key);
      shade += .067 * pow(max(0.,dot(N,normalize(vec3(-.32,.46,.88)))),8.);
    }
    float returnLight = smoothstep(.405,.486,min(A.x,A.z)) * smoothstep(-.25,.25,-N.x);
    shade += returnLight * (.19 + .27*key) * (.75 + .5*hand);
    shade *= .48 + .52*smoothstep(-10.,-3.,P.z);
    shade += fill*(.038 + .095*sky + edge*.115) * smoothstep(-11.,3.,P.z);
    vec3 color = obsidian + steel * shade + grain*.012;
    float socketD = distance(P,socket.xyz);
    float warmth = exp(-socketD*.65) * socket.w * (.66 + 2.45*edge);
    float reflected = exp(-distance(P,rider)*.58) * (1. + passing * (1.8 + 5.2*edge));
    color += fire * (warmth + .24*reflected + .035*vPaint.z*edge);
    if (vPaint.x > 1.5) {
      float below = smoothstep(.05,.67,-N.y);
      float hot = max(edge * (1.12 - N.y)*.43, below);
      color += (fire * hot + vec3(.25,.055,.006) * (.14+hot)) * (vPaint.x - 2.);
    } else if (vPaint.x < -.01) {
      vec3 side = max(vec3(0.),1.-abs(-vPaint.x - vec3(1.,2.,3.)));
      float interior = smoothstep(.39,.5,dot(side,vLocal));
      color += socket.w * fire * interior * (1. - smoothstep(4.,7.,socketD)) * (.76 + .58*edge);
    } else {
      color = mix(color,fire * (1.08+edge*.2) + vec3(.08,.02,0.), min(1.,vPaint.x));
    }
    color += fire * edge * flash * exp(-socketD*.14);
    gl_FragColor = vec4(color,1.);
  }
`,Gt=e=>({value:e});function Lp(){let e=new ji,t=new jt(new Float32Array(8070),3).setUsage(Ta),i=[],r=[],a=new jt(new Float32Array(t.count),1).setUsage(Ta);for(let l=0;l<=448;l++){i.push(-1,0,l/448,1,0,l/448);let c=2*l;l&&r.push(c-2,c-1,c,c,c-1,c+1)}for(let l=0;l<448;l++){let c=898+4*l,h=(l+.5)/448;i.push(-1,-1,h,1,-1,h,-1,1,h,1,1,h),r.push(c,c+1,c+2,c+2,c+1,c+3)}e.setIndex(r),e.setAttribute("position",t),e.setAttribute("pen",new jt(new Float32Array(i),3)),e.setAttribute("energy",a);let n={strength:Gt(1),head:Gt(1),tail:Gt(0),tip:Gt(1)},s=new ri(e,new pi({side:2,forceSinglePass:!0,transparent:!0,premultipliedAlpha:!0,blending:2,depthWrite:!1,uniforms:n,vertexShader:Ep,fragmentShader:wp}));s.frustumCulled=!1,s.renderOrder=2;let o=s;return o.setPath=(l,c,h,p,u=1,d=u,g=0)=>{if(s.visible=p>.001&&u>g,s.visible){n.strength.value=p,n.head.value=u,n.tail.value=g,n.tip.value=d;for(let _=0;_<=448;_++){let m=l[Math.max(0,_-1)],f=l[Math.min(448,_+1)],b=l[_],w=m.y-f.y,T=f.x-m.x,R=Math.hypot(w,T)||1,P=_/448,v=(.56+.44*Math.min(1,P*9,(1-P)*9))*(.96+.1*Math.sin(P*13-h*.6))*Math.max(.156,1.86/c);for(let U=0;U<2;U++){let N=(U*2-1)*v/R;t.setXYZ(2*_+U,b.x+N*w,b.y+N*T,b.z)}if(_===448)continue;let y=Math.max(1.48,15/c),C=Math.max(.001,Math.min(.62,Math.hypot(b.x-f.x,b.y-f.y)))/y;for(let U=0;U<4;U++){let N=898+_*4+U;t.setXYZ(N,(b.x+f.x)*.5+(U%2?y:-y),(b.y+f.y)*.5+(U>1?y:-y),(b.z+f.z)*.5),a.setX(N,C)}}a.needsUpdate=t.needsUpdate=!0}},o}function so(){let e=new pi({blending:2,premultipliedAlpha:!0,transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{intensity:Gt(1)},vertexShader:Rp,fragmentShader:Pp}),t=new ri(new In,e),i=t;return i.place=(r,a,n)=>{t.position.copy(r),t.scale.setScalar(a),t.visible=n>.001,e.uniforms.intensity.value=n},i}var Np=[67,76,82,69],oo=1,An=8,Dp=15360;function Fp(e=3,t=64){let i=0;for(let r=0;r<e;r++)i+=(t>>r)**2;return An+i*6*3*2}function Up(e,t){let i=new Uint16Array(e*e*4);for(let r=0;r<e*e;r++)i[r*4]=t[r*3],i[r*4+1]=t[r*3+1],i[r*4+2]=t[r*3+2],i[r*4+3]=Dp;return new Dn(i,e,e,dr,di)}async function Op(e){if(typeof DecompressionStream!="function")throw Error("no DecompressionStream");let t=new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"));return new Response(t).arrayBuffer()}function Ip(e){let t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.length<An||Np.some((l,c)=>t[c]!==l))throw Error("not a catchlight room file");if(t[4]!==oo)throw Error(`catchlight room file version ${t[4]} is not ${oo}`);let i=t[5],r=new DataView(t.buffer,t.byteOffset,t.byteLength),a=r.getUint16(6,!0);if(i<1||a<1||t.length!==Fp(i,a))throw Error("the catchlight room file is damaged");let n=An,s=[];for(let l=0;l<i;l++){let c=a>>l,h=[];for(let p=0;p<6;p++){let u=new Uint16Array(c*c*3);for(let d=0;d<u.length;d++,n+=2)u[d]=r.getUint16(n,!0);h.push(Up(c,u))}s.push(h)}let o=new Fn(s[0]);return o.type=di,o.format=dr,o.generateMipmaps=!1,o.minFilter=Fr,o.magFilter=Kt,o.mipmaps=s.slice(1).map(l=>({image:l})),o.needsUpdate=!0,o}var gn={obsidian:526862,steel:8423571,fire:16742446},lo={width:42,height:34},vn=e=>({value:new Ye(e).convertLinearToSRGB()});function zp(e,t,i,r){let a=i||1;return Math.min(a,a>1?Math.max(1,r):r,1900/Math.max(e,t))}function Bp(){let e=[],t=[],i=[],r=(s,o,l)=>{let c=h=>Q().fromArray(e,h*3);c(o).sub(c(s)).cross(c(l).sub(c(s))).dot(c(s))>0?i.push(s,o,l):i.push(l,o,s)},a=new Map;for(let s=0;s<8;s++){let o=[1,2,4].map(l=>s&l?1:-1);for(let l=0;l<3;l++)e.push(...o.map((c,h)=>c*(h===l?.5:.428))),t.push(...o.map((c,h)=>h===l?c:0));a.set(s,s*3),r(s*3,s*3+1,s*3+2)}for(let[s,o]of a)for(let l=0;l<3;l++){let c=(l+1)%3,h=(l+2)%3;if(!(s&1<<l)){let d=a.get(s|1<<l);d!==void 0&&(r(o+c,o+h,d+c),r(d+c,o+h,d+h))}if(s&1<<c||s&1<<h)continue;let p=(a.get(s|1<<c)??0)+l,u=(a.get(s|1<<h)??0)+l;r(o+l,p,u),r(p,(a.get(s|1<<c|1<<h)??0)+l,u)}let n=new ji;return n.setAttribute("position",new jt(new Float32Array(e),3)),n.setAttribute("normal",new jt(new Float32Array(t),3)),n.setIndex(i),n}function*Hp(e,t){let i=new Hd({canvas:e,context:t,alpha:!0,antialias:!0});i.outputColorSpace=Zt,yield;let r=new Ic,a=new Uo(-21,21,17,-17,.1,150);a.position.z=72,yield;let n={simple:Gt(!1),room:Gt(null),obsidian:vn(gn.obsidian),steel:vn(gn.steel),fire:vn(gn.fire),socket:Gt([0,0,0,1]),rider:Gt(Q()),pointer:Gt(Q(0,0,0)),flash:Gt(0),passing:Gt(0),fill:Gt(0)},s=new pi({uniforms:n,vertexShader:Ap,fragmentShader:Cp}),o=[],l=so(),c=so();r.add(l,c);let h=new tt,p=Q(),u,d,g=0,_=0,m=0,f=0,b=2,w=null;function T(R){let P=e.clientWidth,v=e.clientHeight,y=zp(P,v,window.devicePixelRatio,b);if(i.setPixelRatio(y),i.setSize(Math.max(1,P),Math.max(1,v),!1),_=Math.max(.1,Math.min(P/lo.width,v/lo.height)),a.right=P/_/2,a.left=-a.right,a.top=v/_/2,a.bottom=-a.top,a.updateProjectionMatrix(),m===R)return;w=null,u&&(r.remove(u),u.geometry.dispose(),u.dispose()),m=R;let C=Vd(m);u=new qc(Bp(),s,C),u.instanceMatrix.setUsage(Ta),u.frustumCulled=!1,d=new Tn(new Float32Array(C*2),2).setUsage(Ta),u.geometry.setAttribute("finish",d);for(let U=0;U<C;U++)d.setY(U,(Math.sin(U*37.17)*471.7%1+1)*.5);r.add(u)}return{resize:T,uniforms:n,async reflect(R){n.room.value=Ip(await Op(R))},fire:l,glint:c,scene:r,get unit(){return _},get count(){return u?.count??0},get ratio(){return i.getPixelRatio()},get simple(){return n.simple.value},lowerQuality(){let R=i.getPixelRatio(),P=devicePixelRatio>1?1:.8;R>P+.01?(b=Math.max(P,R*.75),i.setPixelRatio(b)):n.simple.value=!0},begin(R){f=R&&R===w?R.voxels.length:0,w=R,g=f},draw(R,P){for(let v=0;v<Math.max(R.length,o.length);v++){let y=o[v];y||(y=Lp(),o[v]=y,r.add(y));let C=R[v];C?y.setPath(C.path,_,P,C.power,C.head,C.tip,C.tail):y.visible=!1}},get reuseBody(){return f>0},cell(R,P,v,y){h.compose(R,P,p.setScalar(v*.955)),u?.setMatrixAt(g,h),d?.setX(g++,y)},compile(){return i.compileAsync(r,a)},render(){if(u&&d){u.count=g;for(let R of[u.instanceMatrix,d])R.clearUpdateRanges(),R.addUpdateRange(f*R.itemSize,(g-f)*R.itemSize),R.needsUpdate=!0;i.render(r,a)}}}}function*Vp(e,t){if(t!==void 0)return t;yield;try{return e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return null}}function Gp(e){for(;;){let t=e.next();if(t.done)return t.value}}function Wp(){let e=globalThis.scheduler;return typeof e?.yield=="function"?e.yield():typeof MessageChannel=="function"?new Promise(t=>{let i=new MessageChannel;i.port1.onmessage=()=>{i.port1.close(),t()},i.port2.postMessage(0)}):new Promise(t=>setTimeout(t,0))}async function Xp(e,t=Wp){for(;;){let i=e.next();if(i.done)return i.value;i.value&&await i.value,await t()}}var kp=5e3,jp=1e3/45;function qp(e,t,i,r){let a=0,n=0,s=0,o=0,l=0,c,h,p=[];if(i){let d=t.getExtension("WEBGL_debug_renderer_info");h=t.getParameter(d?.UNMASKED_RENDERER_WEBGL??t.RENDERER),c=document.createElement("aside"),c.id="stats",document.body.append(c)}function u(){let d=p.length,g=p.slice().sort((b,w)=>w-b).slice(0,Math.ceil(d*.01)),_=g.reduce((b,w)=>b+w,0)/g.length,m=1e3*d/l,f=r().stats(d?m.toFixed(1):"\u2014",d?_.toFixed(1):"\u2014",e.count,e.simple,devicePixelRatio.toFixed(2),e.ratio.toFixed(2));c&&(c.textContent=[...f,h??""].join(`
`))}return{reset(){a=n=s=o=l=p.length=0},frame(d){if(d>0&&(a+=d,s++,d>jp&&n++,a>=1e3&&(s>=3&&n/s>=.75&&(e.lowerQuality(),o=350),a=n=s=0)),i){if(d>0)for(p.push(d),l+=d;p.length>1&&l-(p[0]??0)>=kp;)l-=p.shift()??0;o+=d,(!d||o>=350)&&(u(),o=0)}}}}var Yp=class{stage;stack;hooks;sections=[];slots=[];footer=null;piece;chapter=0;observer;constructor(e,t,i){this.stage=e,this.stack=t,this.hooks=i}pageFigure(){return document.querySelector("main")?.getAttribute("data-figure")??void 0}figureOf(e){return this.sections[e]?.getAttribute("data-figure")??void 0}bind(){this.observer?.disconnect();let e=document.querySelector("main");this.piece=e?.dataset.piece,this.footer=document.querySelector("footer"),this.sections=e?[...e.querySelectorAll("section[data-figure]")]:[],this.slots=this.sections.map(t=>t.querySelector(".slot, [data-catchlight-slot]")),this.chapter=this.activeSection(),this.place(),e&&typeof ResizeObserver<"u"&&(this.observer=new ResizeObserver(()=>{this.alignStage(),this.followPage()}),this.observer.observe(e))}alignStage(){if(!this.stack.matches)return;let e=this.slots[this.chapter];e&&(this.stage.style.setProperty("--slot-top",`${e.offsetTop}px`),this.stage.style.setProperty("--slot-size",`${e.offsetWidth}px`))}place(){this.sections.forEach((e,t)=>e.classList.toggle("active",t===this.chapter)),this.alignStage()}selectChapter(e){let t=this.chapter;this.chapter=e,this.place(),t!==this.chapter&&this.hooks.onChapterChanged(t)}activeSection(){if(this.sections.length===0)return 0;if(this.stack.matches){let e=this.slots.findIndex(i=>i!==null&&i.getBoundingClientRect().bottom>4);if(e>=0)return e;let t=this.sections.findIndex(i=>i.getBoundingClientRect().bottom>4);return t<0?this.sections.length-1:t}return Math.max(0,this.sections.findLastIndex(e=>e.getBoundingClientRect().top<=.5))}followPage(){let e=this.stack.matches||!this.footer?0:Math.max(0,window.innerHeight-this.footer.getBoundingClientRect().top);this.stage.style.setProperty("--footer-in-view",`${e}px`);let t=this.activeSection();t!==this.chapter&&this.selectChapter(t),this.hooks.onOverlap()}dispose(){this.observer?.disconnect(),this.observer=void 0}};function Zp(e){let{canvas:t,still:i}=e,r=null;function a(c){let h=t.getBoundingClientRect(),p=e.studio.unit*h.width/t.clientWidth;return Q((c.clientX-h.left-h.width/2)/p,(h.top+h.height/2-c.clientY)/p,0)}function n(){let c=e.sculpt();c.drag?.moved&&!c.motion&&(c.bend=c.drag.bend,c.pose.orbit.forEach((h,p)=>{let u=c.drag?.orbit[p];u&&h.copy(u)}),c.rest()),e.shared.captured=c.drag=null,t.classList.remove("drawing"),e.schedule()}function s(c,h=!0){if(!c.isPrimary)return n();if(c.button||e.shared.captured)return;let p=e.sculpt(),u=a(c),d=p.hit(u);d&&(e.shared.captured={id:c.pointerId,start:u,hit:d},h&&t.setPointerCapture(c.pointerId),d.kind!=="black"&&(p.grab(u,d),t.classList.add("drawing")))}function o(c){let h=e.shared.captured;if(h?.id!==c.pointerId)return;if(c.type!=="pointerup")return n();let{start:p,hit:u}=h;u.kind==="black"?a(c).distanceTo(p)*e.studio.unit<9?e.step(1,u.point):n():e.toss()}function l(c){let h=e.shared.parked;if(!r||r.slot!==h||r.start.pointerId!==c.pointerId||!h)return;let{start:p}=r,u=Math.abs(c.clientX-p.clientX),d=Math.abs(c.clientY-p.clientY),g=c.type==="pointerup";(g?Math.hypot(u,d)>9:u<8||u<=d)||(r=null,e.selectChapter(h.i),s(p,!g),g?o(c):e.sculpt().drag&&!e.paused()&&!e.reduced.matches&&e.sculpt().dragTo(a(c)))}e.on(t,"pointerdown",s),e.on(i,"pointerdown",c=>{let h=c,p=e.shared.parked;!p||!h.isPrimary||h.button?r=null:(r={start:h,slot:p},i.setPointerCapture(h.pointerId))}),e.on(i,"lostpointercapture",()=>{r=null}),e.on(i,"pointerup",l),e.on(i,"pointermove",l),e.on(t,"pointermove",c=>{let h=c;if(!h.isPrimary)return;let p=e.sculpt(),u=a(h);if(p.drag)!e.paused()&&!e.reduced.matches&&p.dragTo(u),e.schedule();else if(h.pointerType!=="touch"){let d=p.hit(u)?.kind;p.pointer.set(u.x,u.y,+(d==="black"&&!p.motion)),t.classList.toggle("grab",d==="line"||d==="orange"),t.classList.toggle("press",d==="black")}}),e.on(t,"pointerleave",()=>{e.sculpt().pointer.z=0});for(let c of["pointerup","pointercancel","lostpointercapture"])e.on(t,c,o);return{resetPending:()=>{r=null}}}var co=e=>String(e).padStart(2,"0");function Kp(e){let t=e.pauseButton?.ownerDocument??document;return()=>{let i=e.labels(),r=e.review();if(e.stats.frame(0),e.reviewControls){let a=e.sculpt().caption,n=Di[a]?.[0]??"",s=t.querySelector("#name");s&&(s.textContent=r.figures[n]??n),t.querySelector(".count")?.classList.toggle("chapter",a>=hr);let o=e.tracker.sections.findIndex(h=>h.getAttribute("data-figure")===n),l=t.querySelector("#index");l&&(l.textContent=a<hr?co(a+1):o>=0?co(o):"\u2013");let c=t.querySelector("#throw span");c&&(c.textContent=i[e.sculpt().caught?"release":"toss"])}if(e.pauseButton){let a=e.paused()?i.play:i.pause;e.pauseButton.setAttribute("aria-pressed",String(e.paused())),a&&(e.pauseButton.setAttribute("aria-label",a),e.pauseButton.title=a)}}}function Jp(e){let{canvas:t,reviewControls:i,still:r,studio:a}=e,n=t.ownerDocument;function s(d,g){g.paint(0),r.width=t.width,r.height=t.height,r.getContext("2d")?.drawImage(t,0,0),e.tracker.slots[d]?.append(r),e.shared.parked={i:d,pose:g}}let o=(d,g)=>{let _=Di.findIndex(([f])=>f===d);if(_<0)return;if(i){let f=n.querySelector("#prev"),b=n.querySelector("#next"),w=n.querySelector("#hint");f&&f.setAttribute("aria-label",e.review().prev),b&&b.setAttribute("aria-label",e.review().next),w&&(w.textContent=e.labels().hint)}t.setAttribute("aria-label",e.review().sculpture),e.shared.parked=null,e.resetPending(),r.remove();let m=_!==e.sculpt().target||g;m||e.shared.captured||e.paused()&&e.sculpt().motion?(e.go(_,!1,void 0,!0),e.setLastNull(),e.stack.matches&&m&&!e.paused()&&!e.reduced.matches&&e.setArrival(e.animate(t,[{opacity:.48,translate:"0 0.625rem"},{opacity:1,translate:"0 0"}],340))):e.refresh(),(e.paused()||e.stack.matches||e.reduced.matches)&&e.sculpt().paint(0),e.schedule()};function l(d){return Di.findIndex(([g])=>g===e.tracker.figureOf(d))}function c(d){return new il(a,e.grid(),l(d),e.sculpt().bend)}let h=()=>{let d=e.tracker.chapter+1,g=e.tracker.slots[d];!e.stack.matches||!g||g.getBoundingClientRect().top>=window.innerHeight||e.lost()?(r.remove(),e.shared.parked=null):(e.shared.parked?.i!==d||e.shared.parked.pose.n!==e.grid())&&(s(d,c(d)),e.sculpt().paint(0))},p=d=>{if(!e.stack.matches){e.go(l(e.tracker.chapter));return}let g=e.shared.parked,_=g?.i===e.tracker.chapter&&g.pose.n===e.grid()?g.pose:c(e.tracker.chapter);r.remove(),e.shared.parked=null;let m=e.tracker.slots[d];d===e.tracker.chapter+1&&e.sculpt().n===e.grid()&&m&&m.getBoundingClientRect().top<window.innerHeight&&s(d,e.sculpt()),e.shared.captured=null,e.setSculpt(_),e.sculpt().drag=null,t.classList.remove("drawing","grab","press"),e.refresh(),e.sculpt().paint(0),e.stats.frame(0),e.schedule()};function u(d){if(e.disposed())return;let g=e.stage.style.getPropertyValue("--footer-in-view");e.getArrival()?.cancel(),e.setArrival(null);let _=e.tracker.piece;if(e.tracker.sections.length!==0&&e.tracker.sections[0]?.isConnected||e.tracker.bind(),o(d??e.tracker.figureOf(e.tracker.chapter)??e.tracker.pageFigure(),e.tracker.piece!==void 0&&e.tracker.piece!==_),e.tracker.followPage(),!e.stack.matches&&!e.paused()&&!e.reduced.matches&&!i&&g!==e.stage.style.getPropertyValue("--footer-in-view")){let m=e.stage.querySelector(".art");m&&e.setArrival(e.animate(m,[{translate:`0 calc(-.4 * ${g})`},{}],480))}}return{startMorph:o,overlap:h,chapterChanged:p,morphTo:u}}var Qp=e=>String(e).padStart(2,"0");function $p(e,t={}){return Gp(rl(e,t))}function ef(e,t={}){return Xp(rl(e,t))}function*rl(e,t){let i=document,r=i.body,a=e.closest("[data-catchlight]")??e.parentElement??e,n=window.matchMedia(xl),s=window.matchMedia(_l),o=window.matchMedia("(prefers-reduced-motion: reduce)"),l=new URLSearchParams(window.location.search),c=l.has("figures"),h=o.matches,p=()=>{},u=()=>{},d=()=>{},g=null,_=!1,m=[],f=($,J,Ee,Ue)=>{$.addEventListener(J,Ee,Ue),m.push(()=>$.removeEventListener(J,Ee,Ue))};if(c){r.classList.add("review");let $=i.querySelector("#figure-review");$ instanceof HTMLTemplateElement&&a.append($.content.cloneNode(!0))}let b=new Yp(a,n,{onChapterChanged:$=>u($),onOverlap:()=>d()});b.bind(),b.followPage(),f(window,"scroll",()=>b.followPage(),{passive:!0}),f(n,"change",()=>{b.place(),b.followPage()});let w=()=>t.labels??Ml(a),T=()=>fl(i.documentElement.lang),R=()=>{_=!0,b.dispose();for(let $ of m.splice(0))$()},P=yield*Vp(e,t.context);if(P===null)return r.classList.add("no-scene"),e.hidden=!0,{morphTo:()=>{},cleanup:R,sculpture:null};let v=()=>s.matches?ai.mobile:ai.desktop,y,C,U;try{yield,y=t.createStudio?t.createStudio(e,P):yield*Hp(e,P),yield,C=qp(y,P,l.has("stats"),T);let $=Di.map(([Ee])=>Ee);U=new il(y,v(),vl($,{review:l.get("figure"),chapter:b.chapter,chapterFigure:b.figureOf(b.chapter),pageFigure:b.pageFigure()}));let J=$.indexOf(l.get("figure")??"");!b.chapter&&J<0&&!h&&(U.intro=0)}catch($){return e.hidden=!0,r.classList.add("no-scene"),console.warn("Catchlight",$),{morphTo:()=>{},cleanup:R,sculpture:null}}e.hidden=!1;let N=0,V=null,Z=!1,D=!1,B={captured:null,parked:null},K=()=>{},z=window.devicePixelRatio,oe=i.querySelector("#pause, [data-catchlight-pause]");if(c){let $=i.querySelector("#total");$&&($.textContent=Qp(hr))}p=Kp({stats:C,sculpt:()=>U,labels:w,review:T,paused:()=>h,tracker:b,reviewControls:c,pauseButton:oe});function W(){!D||_||N||i.hidden||Z||i.querySelector("dialog[open]")||(N=window.requestAnimationFrame(q))}function q($){if(N=0,_||i.hidden||Z)return;z!==window.devicePixelRatio&&ie();let J=V===null||h?0:$-V;V=$;let Ee=U.motion;J>0&&C.frame(J),U.paint(Math.min(J,180)),J&&Ee===U.motion||C.frame(0),e.dataset.morph=U.motion?"running":"idle",h||W()}function ie(){z=window.devicePixelRatio,U.resize(v()),p(),W()}function Se($,J=!1,Ee,Ue=!1){if(B.captured)try{let ve=B.captured.id;e.hasPointerCapture(ve)&&e.releasePointerCapture(ve)}catch{}B.captured=null,e.classList.remove("drawing"),U.morphTo(($+Di.length)%Di.length,h||o.matches||Ue&&n.matches,J,Ee,Ue),e.classList.remove("grab"),p(),W()}function Y($=1,J){Se(((U.target<hr?U.target:$>0?-1:0)+$+hr)%hr,!1,J)}let ee=i.createElement("canvas");ee.className="overlap",ee.setAttribute("aria-hidden","true");let pe=Jp({canvas:e,reviewControls:c,still:ee,studio:y,tracker:b,shared:B,resetPending:()=>K(),grid:v,stack:n,reduced:o,paused:()=>h,schedule:W,go:Se,refresh:p,animate:gl,sculpt:()=>U,setSculpt:$=>{U=$},setLastNull:()=>{V=null},setArrival:$=>{g=$},stage:a,disposed:()=>_,getArrival:()=>g,labels:w,review:T,lost:()=>Z,stats:C});d=pe.overlap,u=pe.chapterChanged;function _e(){Se(U.target,!0)}if(c){let $=i.querySelector("#next"),J=i.querySelector("#hint"),Ee=i.querySelector("#prev"),Ue=i.querySelector("#throw");$&&f($,"click",()=>Y()),J&&f(J,"click",()=>Y()),Ee&&f(Ee,"click",()=>Y(-1)),Ue&&f(Ue,"click",_e)}if(f(e,"keydown",$=>{let J=$;J.altKey||J.ctrlKey||J.metaKey||(J.key.toLowerCase()==="t"||J.shiftKey&&J.key==="Enter"?(J.preventDefault(),J.repeat||_e()):(J.key===" "||J.key==="Enter")&&(J.preventDefault(),J.repeat||Y()))}),oe&&f(oe,"click",()=>{g?.cancel(),h=!h,C.reset(),!h&&U.caught&&Se(U.target),V=null,p(),W()}),f(o,"change",()=>{g?.cancel(),h=o.matches,Se(U.target)}),K=Zp({canvas:e,still:ee,sculpt:()=>U,shared:B,studio:y,reduced:o,paused:()=>h,on:f,schedule:W,step:Y,toss:_e,selectChapter:$=>b.selectChapter($)}).resetPending,f(e,"click",$=>{let J=$;!J.detail&&!J.pointerType&&Y()}),f(i,"close",()=>{C.reset(),V=null,W()},!0),f(i,"visibilitychange",()=>{V=null,C.reset(),i.hidden?(window.cancelAnimationFrame(N),N=0):W()}),f(e,"webglcontextlost",$=>{$.preventDefault(),Z=!0,e.hidden=!0,r.classList.remove("ready")}),f(e,"webglcontextrestored",()=>{try{window.location.reload()}catch{e.hidden=!0}}),typeof ResizeObserver<"u"){let $=new ResizeObserver(ie);$.observe(e),m.push(()=>$.disconnect())}return f(window,"resize",ie),f(s,"change",ie),U.resize(v()),yield y.compile?.(),_?{morphTo:()=>{},cleanup:R,sculpture:null}:(D=!0,ie(),U.paint(0),r.classList.add("ready"),t.room?.().then($=>y.reflect?.($)).then(W,()=>{}),{morphTo:pe.morphTo,cleanup:()=>{window.cancelAnimationFrame(N),N=0,g?.cancel(),g=null,R()},get sculpture(){return U}})}window.__catchlightRoom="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";window.__catchlightKit=Vn;})();
