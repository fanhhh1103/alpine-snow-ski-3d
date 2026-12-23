var Rh=Object.defineProperty;var Ch=(s,e,t)=>e in s?Rh(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var re=(s,e,t)=>Ch(s,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wc="attached",Ph="detached";const Vt="srgb",yn="srgb-linear",Co="linear",Tt="srgb";const Sc="300 es";class ls{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tc=1234567;const br=Math.PI/180,Bs=180/Math.PI;function On(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[s&255]+cn[s>>8&255]+cn[s>>16&255]+cn[s>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function st(s,e,t){return Math.max(e,Math.min(t,s))}function Za(s,e){return(s%e+e)%e}function Ih(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Lh(s,e,t){return s!==e?(t-s)/(e-s):0}function Mr(s,e,t){return(1-t)*s+t*e}function Dh(s,e,t,n){return Mr(s,e,1-Math.exp(-t*n))}function Nh(s,e=1){return e-Math.abs(Za(s,e*2)-e)}function Fh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Uh(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function kh(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Bh(s,e){return s+Math.random()*(e-s)}function Oh(s){return s*(.5-Math.random())}function zh(s){s!==void 0&&(Tc=s);let e=Tc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gh(s){return s*br}function Vh(s){return s*Bs}function Hh(s){return(s&s-1)===0&&s!==0}function Wh(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xh(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qh(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function St(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Yh={DEG2RAD:br,RAD2DEG:Bs,generateUUID:On,clamp:st,euclideanModulo:Za,mapLinear:Ih,inverseLerp:Lh,lerp:Mr,damp:Dh,pingpong:Nh,smoothstep:Fh,smootherstep:Uh,randInt:kh,randFloat:Bh,randFloatSpread:Oh,seededRandom:zh,degToRad:Gh,radToDeg:Vh,isPowerOfTwo:Hh,ceilPowerOfTwo:Wh,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:qh,normalize:St,denormalize:qn};class _e{constructor(e=0,t=0){_e.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class it{constructor(e,t,n,i,r,o,a,c,l){it.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],y=i[1],x=i[4],v=i[7],T=i[2],w=i[5],S=i[8];return r[0]=o*_+a*y+c*T,r[3]=o*g+a*x+c*w,r[6]=o*p+a*v+c*S,r[1]=l*_+h*y+u*T,r[4]=l*g+h*x+u*w,r[7]=l*p+h*v+u*S,r[2]=d*_+f*y+m*T,r[5]=d*g+f*x+m*w,r[8]=d*p+f*v+m*S,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=u*_,e[1]=(i*l-h*n)*_,e[2]=(a*n-i*o)*_,e[3]=d*_,e[4]=(h*t-i*c)*_,e[5]=(i*r-a*t)*_,e[6]=f*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(qo.makeScale(e,t)),this}rotate(e){return this.premultiply(qo.makeRotation(-e)),this}translate(e,t){return this.premultiply(qo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const qo=new it;function Mu(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jh(){const s=Pr("canvas");return s.style.display="block",s}const Ac={};function Ao(s){s in Ac||(Ac[s]=!0,console.warn(s))}function Kh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Zh(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $h(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ec=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jh(){const s={enabled:!0,workingColorSpace:yn,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Tt&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Tt&&(i.r=Ls(i.r),i.g=Ls(i.g),i.b=Ls(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?Co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[yn]:{primaries:e,whitePoint:n,transfer:Co,toXYZ:Ec,fromXYZ:Rc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Ec,fromXYZ:Rc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),s}const mt=Jh();function Mi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let fs;class Qh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=Pr("canvas")),fs.width=e.width,fs.height=e.height;const i=fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Pr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Mi(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Mi(t[n]/255)*255):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ef=0;class $a{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=On(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Yo(i[o].image)):r.push(Yo(i[o]))}else r=Yo(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function Yo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tf=0;class Kt extends ls{constructor(e=Kt.DEFAULT_IMAGE,t=Kt.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,c=1009,l=Kt.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=On(),this.name="",this.source=new $a(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=300;Kt.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(l+1)/2,v=(f+1)/2,T=(p+1)/2,w=(h+d)/4,S=(u+_)/4,E=(m+g)/4;return x>v&&x>T?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=S/n):v>T?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=E/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=S/r,i=E/r),this.set(n,i,r,t),this}let y=Math.sqrt((g-m)*(g-m)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nf extends ls{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Kt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new $a(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zn extends nf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class wu extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ir extends Kt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(u!==_||c!==d||l!==f||h!==m){let g=1-a;const p=c*d+l*f+h*m+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),w=Math.atan2(T,p*y);g=Math.sin(g*w)/T,a=Math.sin(a*w)/T}const v=a*y;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+_*v,g===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(e=0,t=0,n=0){U.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jo.copy(this).projectOnVector(e),this.sub(jo)}reflect(e){return this.sub(jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const jo=new U,Cc=new _n;class oi{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(r,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ar),Xr.subVectors(this.max,ar),ds.subVectors(e.a,ar),ps.subVectors(e.b,ar),ms.subVectors(e.c,ar),Ei.subVectors(ps,ds),Ri.subVectors(ms,ps),qi.subVectors(ds,ms);let t=[0,-Ei.z,Ei.y,0,-Ri.z,Ri.y,0,-qi.z,qi.y,Ei.z,0,-Ei.x,Ri.z,0,-Ri.x,qi.z,0,-qi.x,-Ei.y,Ei.x,0,-Ri.y,Ri.x,0,-qi.y,qi.x,0];return!Ko(t,ds,ps,ms,Xr)||(t=[1,0,0,0,1,0,0,0,1],!Ko(t,ds,ps,ms,Xr))?!1:(qr.crossVectors(Ei,Ri),t=[qr.x,qr.y,qr.z],Ko(t,ds,ps,ms,Xr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hi=[new U,new U,new U,new U,new U,new U,new U,new U],Gn=new U,Wr=new oi,ds=new U,ps=new U,ms=new U,Ei=new U,Ri=new U,qi=new U,ar=new U,Xr=new U,qr=new U,Yi=new U;function Ko(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Yi.fromArray(s,r);const a=i.x*Math.abs(Yi.x)+i.y*Math.abs(Yi.y)+i.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const sf=new oi,cr=new U,Zo=new U;class ai{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):sf.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cr.subVectors(e,this.center);const t=cr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(cr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cr.copy(e.center).add(Zo)),this.expandByPoint(cr.copy(e.center).sub(Zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fi=new U,$o=new U,Yr=new U,Ci=new U,Jo=new U,jr=new U,Qo=new U;class ko{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){$o.copy(e).add(t).multiplyScalar(.5),Yr.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub($o);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Yr),a=Ci.dot(this.direction),c=-Ci.dot(Yr),l=Ci.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy($o).addScaledVector(Yr,d),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);const n=fi.dot(this.direction),i=fi.dot(fi)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,i,r){Jo.subVectors(t,e),jr.subVectors(n,e),Qo.crossVectors(Jo,jr);let o=this.direction.dot(Qo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const c=a*this.direction.dot(jr.crossVectors(Ci,jr));if(c<0)return null;const l=a*this.direction.dot(Jo.cross(Ci));if(l<0||c+l>o)return null;const h=-a*Ci.dot(Qo);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class je{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g){je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/gs.setFromMatrixColumn(e,0).length(),r=1/gs.setFromMatrixColumn(e,1).length(),o=1/gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-_*l,t[9]=-a*c,t[2]=_-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=_+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,_=l*u;t[0]=d-_*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=_-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,_=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+_,t[1]=c*u,t[5]=_*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=_-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-_*u}else if(e.order==="XZY"){const d=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+_,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rf,e,of)}lookAt(e,t,n){const i=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Pi.crossVectors(n,An),Pi.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Pi.crossVectors(n,An)),Pi.normalize(),Kr.crossVectors(An,Pi),i[0]=Pi.x,i[4]=Kr.x,i[8]=An.x,i[1]=Pi.y,i[5]=Kr.y,i[9]=An.y,i[2]=Pi.z,i[6]=Kr.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],x=n[7],v=n[11],T=n[15],w=i[0],S=i[4],E=i[8],M=i[12],b=i[1],R=i[5],z=i[9],C=i[13],N=i[2],k=i[6],O=i[10],H=i[14],G=i[3],Z=i[7],q=i[11],oe=i[15];return r[0]=o*w+a*b+c*N+l*G,r[4]=o*S+a*R+c*k+l*Z,r[8]=o*E+a*z+c*O+l*q,r[12]=o*M+a*C+c*H+l*oe,r[1]=h*w+u*b+d*N+f*G,r[5]=h*S+u*R+d*k+f*Z,r[9]=h*E+u*z+d*O+f*q,r[13]=h*M+u*C+d*H+f*oe,r[2]=m*w+_*b+g*N+p*G,r[6]=m*S+_*R+g*k+p*Z,r[10]=m*E+_*z+g*O+p*q,r[14]=m*M+_*C+g*H+p*oe,r[3]=y*w+x*b+v*N+T*G,r[7]=y*S+x*R+v*k+T*Z,r[11]=y*E+x*z+v*O+T*q,r[15]=y*M+x*C+v*H+T*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+_*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+g*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],y=u*g*l-_*d*l+_*c*f-a*g*f-u*c*p+a*d*p,x=m*d*l-h*g*l-m*c*f+o*g*f+h*c*p-o*d*p,v=h*_*l-m*u*l+m*a*f-o*_*f-h*a*p+o*u*p,T=m*u*c-h*_*c-m*a*d+o*_*d+h*a*g-o*u*g,w=t*y+n*x+i*v+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const S=1/w;return e[0]=y*S,e[1]=(_*d*r-u*g*r-_*i*f+n*g*f+u*i*p-n*d*p)*S,e[2]=(a*g*r-_*c*r+_*i*l-n*g*l-a*i*p+n*c*p)*S,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*S,e[4]=x*S,e[5]=(h*g*r-m*d*r+m*i*f-t*g*f-h*i*p+t*d*p)*S,e[6]=(m*c*r-o*g*r-m*i*l+t*g*l+o*i*p-t*c*p)*S,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*S,e[8]=v*S,e[9]=(m*u*r-h*_*r-m*n*f+t*_*f+h*n*p-t*u*p)*S,e[10]=(o*_*r-m*a*r+m*n*l-t*_*l-o*n*p+t*a*p)*S,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*S,e[12]=T*S,e[13]=(h*_*i-m*u*i+m*n*d-t*_*d-h*n*g+t*u*g)*S,e[14]=(m*a*i-o*_*i-m*n*c+t*_*c+o*n*g-t*a*g)*S,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*S,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,_=o*h,g=o*u,p=a*u,y=c*l,x=c*h,v=c*u,T=n.x,w=n.y,S=n.z;return i[0]=(1-(_+p))*T,i[1]=(f+v)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+p))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+x)*S,i[9]=(g-y)*S,i[10]=(1-(d+_))*S,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=gs.set(i[0],i[1],i[2]).length();const o=gs.set(i[4],i[5],i[6]).length(),a=gs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Vn.copy(this);const l=1/r,h=1/o,u=1/a;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,t.setFromRotationMatrix(Vn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=2e3){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(a===2e3)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===2001)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=2e3){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h;let m,_;if(a===2e3)m=(o+r)*u,_=-2*u;else if(a===2001)m=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const gs=new U,Vn=new je,rf=new U(0,0,0),of=new U(1,1,1),Pi=new U,Kr=new U,An=new U,Pc=new je,Ic=new _n;class Cn{constructor(e=0,t=0,n=0,i=Cn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cn.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let af=0;const Lc=new U,vs=new _n,di=new je,Zr=new U,lr=new U,cf=new U,lf=new _n,Dc=new U(1,0,0),Nc=new U(0,1,0),Fc=new U(0,0,1),Uc={type:"added"},uf={type:"removed"},xs={type:"childadded",child:null},ea={type:"childremoved",child:null};class Mt extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=On(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new U,t=new Cn,n=new _n,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new je},normalMatrix:{value:new it}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.multiply(vs),this}rotateOnWorldAxis(e,t){return vs.setFromAxisAngle(e,t),this.quaternion.premultiply(vs),this}rotateX(e){return this.rotateOnAxis(Dc,e)}rotateY(e){return this.rotateOnAxis(Nc,e)}rotateZ(e){return this.rotateOnAxis(Fc,e)}translateOnAxis(e,t){return Lc.copy(e).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dc,e)}translateY(e){return this.translateOnAxis(Nc,e)}translateZ(e){return this.translateOnAxis(Fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Zr.copy(e):Zr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?di.lookAt(lr,Zr,this.up):di.lookAt(Zr,lr,this.up),this.quaternion.setFromRotationMatrix(di),i&&(di.extractRotation(i.matrixWorld),vs.setFromRotationMatrix(di),this.quaternion.premultiply(vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uc),xs.child=e,this.dispatchEvent(xs),xs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(uf),ea.child=e,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),di.multiply(e.parent.matrixWorld)),e.applyMatrix4(di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uc),xs.child=e,this.dispatchEvent(xs),xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,e,cf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,lf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new U(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new U,pi=new U,ta=new U,mi=new U,_s=new U,ys=new U,kc=new U,na=new U,ia=new U,sa=new U,ra=new ct,oa=new ct,aa=new ct;class Yn{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),pi.subVectors(n,t),ta.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(pi),c=Hn.dot(ta),l=pi.dot(pi),h=pi.dot(ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,mi.x),c.addScaledVector(o,mi.y),c.addScaledVector(a,mi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return ra.setScalar(0),oa.setScalar(0),aa.setScalar(0),ra.fromBufferAttribute(e,t),oa.fromBufferAttribute(e,n),aa.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(ra,r.x),o.addScaledVector(oa,r.y),o.addScaledVector(aa,r.z),o}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),pi.subVectors(e,t),Hn.cross(pi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),Hn.cross(pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;_s.subVectors(i,n),ys.subVectors(r,n),na.subVectors(e,n);const c=_s.dot(na),l=ys.dot(na);if(c<=0&&l<=0)return t.copy(n);ia.subVectors(e,i);const h=_s.dot(ia),u=ys.dot(ia);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(_s,o);sa.subVectors(e,r);const f=_s.dot(sa),m=ys.dot(sa);if(m>=0&&f<=m)return t.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(ys,a);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return kc.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(kc,a);const p=1/(g+_+d);return o=_*p,a=d*p,t.copy(n).addScaledVector(_s,o).addScaledVector(ys,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},$r={h:0,s:0,l:0};function ca(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class We{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=mt.workingColorSpace){if(e=Za(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ca(o,r,e+1/3),this.g=ca(o,r,e),this.b=ca(o,r,e-1/3)}return mt.toWorkingColorSpace(this,i),this}setStyle(e,t=Vt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const n=Tu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return mt.fromWorkingColorSpace(ln.copy(this),e),Math.round(st(ln.r*255,0,255))*65536+Math.round(st(ln.g*255,0,255))*256+Math.round(st(ln.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(ln.copy(this),t);const n=ln.r,i=ln.g,r=ln.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=Vt){mt.fromWorkingColorSpace(ln.copy(this),e);const t=ln.r,n=ln.g,i=ln.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL($r);const n=Mr(Ii.h,$r.h,t),i=Mr(Ii.s,$r.s,t),r=Mr(Ii.l,$r.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ln=new We;We.NAMES=Tu;let hf=0;class Kn extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=On(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rn extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yi=ff();function ff(){const s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let c=0;c<256;++c){const l=c-127;l<-27?(n[c]=0,n[c|256]=32768,i[c]=24,i[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,i[c]=-l-1,i[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,i[c]=13,i[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,i[c]=24,i[c|256]=24):(n[c]=31744,n[c|256]=64512,i[c]=13,i[c|256]=13)}const r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,r[c]=l|h}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}function df(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=st(s,-65504,65504),yi.floatView[0]=s;const e=yi.uint32View[0],t=e>>23&511;return yi.baseTable[t]+((e&8388607)>>yi.shiftTable[t])}function pf(s){const e=s>>10;return yi.uint32View[0]=yi.mantissaTable[yi.offsetTable[e]+(s&1023)]+yi.exponentTable[e],yi.floatView[0]}class Au{static toHalfFloat(e){return df(e)}static fromHalfFloat(e){return pf(e)}}const Xt=new U,Jr=new _e;let mf=0;class at{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class Eu extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Ru extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Be extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}}let gf=0;const Ln=new je,la=new Mt,bs=new U,En=new oi,ur=new oi,tn=new U;class rt extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=On(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mu(e)?Ru:Eu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,n){return Ln.makeTranslation(e,t,n),this.applyMatrix4(Ln),this}scale(e,t,n){return Ln.makeScale(e,t,n),this.applyMatrix4(Ln),this}lookAt(e){return la.lookAt(e),la.updateMatrix(),this.applyMatrix4(la.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){const n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ur.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(En.min,ur.min),En.expandByPoint(tn),tn.addVectors(En.max,ur.max),En.expandByPoint(tn)):(En.expandByPoint(ur.min),En.expandByPoint(ur.max))}En.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)tn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(tn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)tn.fromBufferAttribute(a,l),c&&(bs.fromBufferAttribute(e,l),tn.add(bs)),i=Math.max(i,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let E=0;E<n.count;E++)a[E]=new U,c[E]=new U;const l=new U,h=new U,u=new U,d=new _e,f=new _e,m=new _e,_=new U,g=new U;function p(E,M,b){l.fromBufferAttribute(n,E),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,b),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(R),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(R),a[E].add(_),a[M].add(_),a[b].add(_),c[E].add(g),c[M].add(g),c[b].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let E=0,M=y.length;E<M;++E){const b=y[E],R=b.start,z=b.count;for(let C=R,N=R+z;C<N;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const x=new U,v=new U,T=new U,w=new U;function S(E){T.fromBufferAttribute(i,E),w.copy(T);const M=a[E];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),v.crossVectors(w,M);const R=v.dot(c[E])<0?-1:1;o.setXYZW(E,x.x,x.y,x.z,R)}for(let E=0,M=y.length;E<M;++E){const b=y[E],R=b.start,z=b.count;for(let C=R,N=R+z;C<N;C+=3)S(e.getX(C+0)),S(e.getX(C+1)),S(e.getX(C+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new at(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Bc=new je,ji=new ko,Qr=new ai,Oc=new U,eo=new U,to=new U,no=new U,ua=new U,io=new U,zc=new U,so=new U;class Xe extends Mt{constructor(e=new rt,t=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){io.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ua.fromBufferAttribute(u,e),o?io.addScaledVector(ua,h):io.addScaledVector(ua.sub(t),h))}t.add(io)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(Qr.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Qr,Oc)===null||ji.origin.distanceToSquared(Oc)>(e.far-e.near)**2))&&(Bc.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Bc),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){const w=a.getX(v),S=a.getX(v+1),E=a.getX(v+2);i=ro(this,p,e,n,l,h,u,w,S,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=a.getX(g),x=a.getX(g+1),v=a.getX(g+2);i=ro(this,o,e,n,l,h,u,y,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=o[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){const w=v,S=v+1,E=v+2;i=ro(this,p,e,n,l,h,u,w,S,E),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;i=ro(this,o,e,n,l,h,u,y,x,v),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}}function vf(s,e,t,n,i,r,o,a){let c;if(e.side===1?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===0,a),c===null)return null;so.copy(a),so.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(so);return l<t.near||l>t.far?null:{distance:l,point:so.clone(),object:s}}function ro(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,eo),s.getVertexPosition(c,to),s.getVertexPosition(l,no);const h=vf(s,e,t,n,eo,to,no,zc);if(h){const u=new U;Yn.getBarycoord(zc,eo,to,no,u),i&&(h.uv=Yn.getInterpolatedAttribute(i,a,c,l,u,new _e)),r&&(h.uv1=Yn.getInterpolatedAttribute(r,a,c,l,u,new _e)),o&&(h.normal=Yn.getInterpolatedAttribute(o,a,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new U,materialIndex:0};Yn.getNormal(eo,to,no,d.normal),h.face=d,h.barycoord=u}return h}class jt extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(u,2));function m(_,g,p,y,x,v,T,w,S,E,M){const b=v/S,R=T/E,z=v/2,C=T/2,N=w/2,k=S+1,O=E+1;let H=0,G=0;const Z=new U;for(let q=0;q<O;q++){const oe=q*R-C;for(let de=0;de<k;de++){const he=de*b-z;Z[_]=he*y,Z[g]=oe*x,Z[p]=N,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[g]=0,Z[p]=w>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(de/S),u.push(1-q/E),H+=1}}for(let q=0;q<E;q++)for(let oe=0;oe<S;oe++){const de=d+oe+k*q,he=d+oe+k*(q+1),L=d+(oe+1)+k*(q+1),D=d+(oe+1)+k*q;c.push(de,he,D),c.push(he,L,D),G+=6}a.addGroup(f,G,M),f+=G,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Os(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function mn(s){const e={};for(let t=0;t<s.length;t++){const n=Os(s[t]);for(const i in n)e[i]=n[i]}return e}function xf(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Cu(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const _f={clone:Os,merge:mn};var yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gt extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Os(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Br extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Li=new U,Gc=new _e,Vc=new _e;class xn extends Br{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Li.x,Li.y).multiplyScalar(-e/Li.z),Li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Li.x,Li.y).multiplyScalar(-e/Li.z)}getViewSize(e,t){return this.getViewBounds(e,Gc,Vc),t.subVectors(Vc,Gc)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ms=-90,ws=1;class Pu extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new xn(Ms,ws,e,t);i.layers=this.layers,this.add(i);const r=new xn(Ms,ws,e,t);r.layers=this.layers,this.add(r);const o=new xn(Ms,ws,e,t);o.layers=this.layers,this.add(o);const a=new xn(Ms,ws,e,t);a.layers=this.layers,this.add(a);const c=new xn(Ms,ws,e,t);c.layers=this.layers,this.add(c);const l=new xn(Ms,ws,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Iu extends Kt{constructor(e=[],t=301,n,i,r,o,a,c,l,h){super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lu extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Iu(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new gt({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});r.uniforms.tEquirect.value=t;const o=new Xe(i,r),a=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new Pu(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Et extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mf={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mf)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ja{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new Ja(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Du extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class wf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=On()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=On()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const pn=new U;class Qa{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=qn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),i=St(i,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Qa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Hc=new U,Wc=new ct,Xc=new ct,Sf=new U,qc=new je,oo=new U,fa=new ai,Yc=new je,da=new ko;class ec extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wc,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingBox.expandByPoint(oo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ai),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,oo),this.boundingSphere.expandByPoint(oo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fa.copy(this.boundingSphere),fa.applyMatrix4(i),e.ray.intersectsSphere(fa)!==!1&&(Yc.copy(i).invert(),da.copy(e.ray).applyMatrix4(Yc),!(this.boundingBox!==null&&da.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,da)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ph?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Wc.fromBufferAttribute(i.attributes.skinIndex,e),Xc.fromBufferAttribute(i.attributes.skinWeight,e),Hc.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Xc.getComponent(r);if(o!==0){const a=Wc.getComponent(r);qc.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Sf.copy(Hc).applyMatrix4(qc),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class tc extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Bo extends Kt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=1003,h=1003,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const jc=new je,Tf=new je;class Oo{constructor(e=[],t=[]){this.uuid=On(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Tf;jc.multiplyMatrices(a,t[r]),jc.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Oo(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Bo(t,e,e,1023,1015);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new tc),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class zs extends at{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ss=new je,Kc=new je,ao=[],Zc=new oi,Af=new je,hr=new Xe,fr=new ai;class Zn extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Af)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),Zc.copy(e.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Zc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ss),fr.copy(e.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(hr.geometry=this.geometry,hr.material=this.material,hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ss),Kc.multiplyMatrices(n,Ss),hr.matrixWorld=Kc,hr.raycast(e,ao);for(let o=0,a=ao.length;o<a;o++){const c=ao[o];c.instanceId=r,c.object=this,t.push(c)}ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(i*this.count),i,this.count,1028,1015));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const pa=new U,Ef=new U,Rf=new it;class ts{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=pa.subVectors(n,t).cross(Ef.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(pa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rf.getNormalMatrix(e),i=this.coplanarPoint(pa).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new ai,co=new U;class zo{constructor(e=new ts,t=new ts,n=new ts,i=new ts,r=new ts,o=new ts){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],y=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+o,d+h,g+m,v+y).normalize(),n[3].setComponents(c-o,d-h,g-m,v-y).normalize(),n[4].setComponents(c-a,d-u,g-_,v-x).normalize(),t===2e3)n[5].setComponents(c+a,d+u,g+_,v+x).normalize();else if(t===2001)n[5].setComponents(a,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(co.x=i.normal.x>0?e.max.x:e.min.x,co.y=i.normal.y>0?e.max.y:e.min.y,co.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(co)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nu extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Po=new U,Io=new U,$c=new je,dr=new ko,lo=new ai,ma=new U,Jc=new U;class nc extends Mt{constructor(e=new rt,t=new Nu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Po.fromBufferAttribute(t,i-1),Io.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Po.distanceTo(Io);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lo.copy(n.boundingSphere),lo.applyMatrix4(i),lo.radius+=r,e.ray.intersectsSphere(lo)===!1)return;$c.copy(i).invert(),dr.copy(e.ray).applyMatrix4($c);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=h.getX(_),y=h.getX(_+1),x=uo(this,e,dr,c,p,y,_);x&&t.push(x)}if(this.isLineLoop){const _=h.getX(m-1),g=h.getX(f),p=uo(this,e,dr,c,_,g,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){const p=uo(this,e,dr,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=uo(this,e,dr,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Po.fromBufferAttribute(a,i),Io.fromBufferAttribute(a,r),t.distanceSqToSegment(Po,Io,ma,Jc)>n)return;ma.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(ma);if(!(l<e.near||l>e.far))return{distance:l,point:Jc.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Qc=new U,el=new U;class Cf extends nc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Qc.fromBufferAttribute(t,i),el.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Qc.distanceTo(el);e.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pf extends nc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Fu extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tl=new je,Oa=new ko,ho=new ai,fo=new U;class Si extends Mt{constructor(e=new rt,t=new Fu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(i),ho.radius+=r,e.ray.intersectsSphere(ho)===!1)return;tl.copy(i).invert(),Oa.copy(e.ray).applyMatrix4(tl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);fo.fromBufferAttribute(u,g),nl(fo,g,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,_=f;m<_;m++)fo.fromBufferAttribute(u,m),nl(fo,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function nl(s,e,t,n,i,r,o){const a=Oa.distanceSqToPoint(s);if(a<t){const c=new U;Oa.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Uu extends Kt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Lo extends Kt{constructor(e,t,n=1014,i,r,o,a=1003,c=1003,l,h=1026){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $a(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new _e:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new U,i=[],r=[],o=[],a=new U,c=new je;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(st(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(st(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ic extends ci{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class If extends ic{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function sc(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const po=new U,ga=new sc,va=new sc,xa=new sc;class Lf extends ci{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(po.subVectors(i[0],i[1]).add(i[0]),l=po);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(po.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=po),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),ga.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,_,g),va.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,_,g),xa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(ga.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),va.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),xa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(ga.calc(c),va.calc(c),xa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function il(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function Df(s,e){const t=1-s;return t*t*e}function Nf(s,e){return 2*(1-s)*s*e}function Ff(s,e){return s*s*e}function wr(s,e,t,n){return Df(s,e)+Nf(s,t)+Ff(s,n)}function Uf(s,e){const t=1-s;return t*t*t*e}function kf(s,e){const t=1-s;return 3*t*t*s*e}function Bf(s,e){return 3*(1-s)*s*s*e}function Of(s,e){return s*s*s*e}function Sr(s,e,t,n,i){return Uf(s,e)+kf(s,t)+Bf(s,n)+Of(s,i)}class ku extends ci{constructor(e=new _e,t=new _e,n=new _e,i=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new _e){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,i.x,r.x,o.x,a.x),Sr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class zf extends ci{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(e,i.x,r.x,o.x,a.x),Sr(e,i.y,r.y,o.y,a.y),Sr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bu extends ci{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gf extends ci{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ou extends ci{constructor(e=new _e,t=new _e,n=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new _e){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,i.x,r.x,o.x),wr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vf extends ci{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(wr(e,i.x,r.x,o.x),wr(e,i.y,r.y,o.y),wr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class zu extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(il(a,c.x,l.x,h.x,u.x),il(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new _e().fromArray(i))}return this}}var za=Object.freeze({__proto__:null,ArcCurve:If,CatmullRomCurve3:Lf,CubicBezierCurve:ku,CubicBezierCurve3:zf,EllipseCurve:ic,LineCurve:Bu,LineCurve3:Gf,QuadraticBezierCurve:Ou,QuadraticBezierCurve3:Vf,SplineCurve:zu});class Hf extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new za[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new za[i.type]().fromJSON(i))}return this}}class sl extends Hf{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Bu(this.currentPoint.clone(),new _e(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Ou(this.currentPoint.clone(),new _e(e,t),new _e(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new ku(this.currentPoint.clone(),new _e(e,t),new _e(n,i),new _e(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new zu(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new ic(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Or extends rt{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=st(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new U,d=new _e,f=new U,m=new U,_=new U;let g=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:g=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(m)}for(let y=0;y<=t;y++){const x=n+y*h*i,v=Math.sin(x),T=Math.cos(x);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);const S=c[3*w+0]*v,E=c[3*w+1],M=c[3*w+0]*T;l.push(S,E,M)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){const v=x+y*e.length,T=v,w=v+e.length,S=v+e.length+1,E=v+1;r.push(T,w,E),r.push(S,E,w)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Or(e.points,e.segments,e.phiStart,e.phiLength)}}class rc extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new U,h=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Wt extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const _=[],g=n/2;let p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(f,2));function y(){const v=new U,T=new U;let w=0;const S=(t-e)/n;for(let E=0;E<=r;E++){const M=[],b=E/r,R=b*(t-e)+e;for(let z=0;z<=i;z++){const C=z/i,N=C*c+a,k=Math.sin(N),O=Math.cos(N);T.x=R*k,T.y=-b*n+g,T.z=R*O,u.push(T.x,T.y,T.z),v.set(k,S,O).normalize(),d.push(v.x,v.y,v.z),f.push(C,1-b),M.push(m++)}_.push(M)}for(let E=0;E<i;E++)for(let M=0;M<r;M++){const b=_[M][E],R=_[M+1][E],z=_[M+1][E+1],C=_[M][E+1];(e>0||M!==0)&&(h.push(b,R,C),w+=3),(t>0||M!==r-1)&&(h.push(R,z,C),w+=3)}l.addGroup(p,w,0),p+=w}function x(v){const T=m,w=new _e,S=new U;let E=0;const M=v===!0?e:t,b=v===!0?1:-1;for(let z=1;z<=i;z++)u.push(0,g*b,0),d.push(0,b,0),f.push(.5,.5),m++;const R=m;for(let z=0;z<=i;z++){const N=z/i*c+a,k=Math.cos(N),O=Math.sin(N);S.x=M*O,S.y=g*b,S.z=M*k,u.push(S.x,S.y,S.z),d.push(0,b,0),w.x=k*.5+.5,w.y=O*.5*b+.5,f.push(w.x,w.y),m++}for(let z=0;z<i;z++){const C=T+z,N=R+z;v===!0?h.push(N,N+1,C):h.push(N+1,N,C),E+=3}l.addGroup(p,E,v===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class us extends Wt{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Go extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const x=new U,v=new U,T=new U;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],T),c(x,v,T,y)}function c(y,x,v,T){const w=T+1,S=[];for(let E=0;E<=w;E++){S[E]=[];const M=y.clone().lerp(v,E/w),b=x.clone().lerp(v,E/w),R=w-E;for(let z=0;z<=R;z++)z===0&&E===w?S[E][z]=M:S[E][z]=M.clone().lerp(b,z/R)}for(let E=0;E<w;E++)for(let M=0;M<2*(w-E)-1;M++){const b=Math.floor(M/2);M%2===0?(d(S[E][b+1]),d(S[E+1][b]),d(S[E][b])):(d(S[E][b+1]),d(S[E+1][b+1]),d(S[E+1][b]))}}function l(y){const x=new U;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){const y=new U;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];const v=g(y)/2/Math.PI+.5,T=p(y)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let y=0;y<o.length;y+=6){const x=o[y+0],v=o[y+2],T=o[y+4],w=Math.max(x,v,T),S=Math.min(x,v,T);w>.9&&S<.1&&(x<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){const v=y*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function m(){const y=new U,x=new U,v=new U,T=new U,w=new _e,S=new _e,E=new _e;for(let M=0,b=0;M<r.length;M+=9,b+=6){y.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),w.set(o[b+0],o[b+1]),S.set(o[b+2],o[b+3]),E.set(o[b+4],o[b+5]),T.copy(y).add(x).add(v).divideScalar(3);const R=g(T);_(w,b+0,y,R),_(S,b+2,x,R),_(E,b+4,v,R)}}function _(y,x,v,T){T<0&&y.x===1&&(o[x]=y.x-1),v.x===0&&v.z===0&&(o[x]=T/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Go(e.vertices,e.indices,e.radius,e.details)}}class oc extends Go{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new oc(e.radius,e.detail)}}class Gu extends sl{constructor(e){super(e),this.uuid=On(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const i=e.holes[t];this.holes.push(new sl().fromJSON(i))}return this}}function Wf(s,e,t=2){const n=e&&e.length,i=n?e[0]*t:s.length;let r=Vu(s,0,i,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Kf(s,e,r,t)),s.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<i;d+=t){const f=s[d],m=s[d+1];f<a&&(a=f),m<c&&(c=m),f>h&&(h=f),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Lr(r,o,t,a,c,l,0),o}function Vu(s,e,t,n,i){let r;if(i===od(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=rl(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=rl(o/n|0,s[o],s[o+1],r);return r&&Gs(r,r.next)&&(Nr(r),r=r.next),r}function as(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Gs(t,t.next)||Bt(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&ed(s,n,i,r);let a=s;for(;s.prev!==s.next;){const c=s.prev,l=s.next;if(r?qf(s,n,i,r):Xf(s)){e.push(c.i,s.i,l.i),Nr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Yf(as(s),e),Lr(s,e,t,n,i,r,2)):o===2&&jf(s,e,t,n,i,r):Lr(as(s),e,t,n,i,r,1);break}}}function Xf(s){const e=s.prev,t=s,n=s.next;if(Bt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(i,r,o),u=Math.min(a,c,l),d=Math.max(i,r,o),f=Math.max(a,c,l);let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&xr(i,a,r,c,o,l,m.x,m.y)&&Bt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function qf(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Bt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=Math.min(a,c,l),m=Math.min(h,u,d),_=Math.max(a,c,l),g=Math.max(h,u,d),p=Ga(f,m,e,t,n),y=Ga(_,g,e,t,n);let x=s.prevZ,v=s.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&xr(a,h,c,u,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&xr(a,h,c,u,l,d,v.x,v.y)&&Bt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=m&&x.y<=g&&x!==i&&x!==o&&xr(a,h,c,u,l,d,x.x,x.y)&&Bt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==i&&v!==o&&xr(a,h,c,u,l,d,v.x,v.y)&&Bt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Yf(s,e){let t=s;do{const n=t.prev,i=t.next.next;!Gs(n,i)&&Wu(n,t,t.next,i)&&Dr(n,i)&&Dr(i,n)&&(e.push(n.i,t.i,i.i),Nr(t),Nr(t.next),t=s=i),t=t.next}while(t!==s);return as(t)}function jf(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&id(o,a)){let c=Xu(o,a);o=as(o,o.next),c=as(c,c.next),Lr(o,e,t,n,i,r,0),Lr(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Kf(s,e,t,n){const i=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=Vu(s,a,c,n,!1);l===l.next&&(l.steiner=!0),i.push(nd(l))}i.sort(Zf);for(let r=0;r<i.length;r++)t=$f(i[r],t);return t}function Zf(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){const n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function $f(s,e){const t=Jf(s,e);if(!t)return e;const n=Xu(t,s);return as(n,n.next),as(t,t.next)}function Jf(s,e){let t=e;const n=s.x,i=s.y;let r=-1/0,o;if(Gs(s,t))return t;do{if(Gs(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){const u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,c=o.x,l=o.y;let h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Hu(i<l?n:r,i,c,l,i<l?r:n,i,t.x,t.y)){const u=Math.abs(i-t.y)/(n-t.x);Dr(t,s)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Qf(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Qf(s,e){return Bt(s.prev,s,e.prev)<0&&Bt(e.next,s,s.next)<0}function ed(s,e,t,n){let i=s;do i.z===0&&(i.z=Ga(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,td(i)}function td(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Ga(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function nd(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Hu(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function xr(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&Hu(s,e,t,n,i,r,o,a)}function id(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!sd(s,e)&&(Dr(s,e)&&Dr(e,s)&&rd(s,e)&&(Bt(s.prev,s,e.prev)||Bt(s,e.prev,e))||Gs(s,e)&&Bt(s.prev,s,s.next)>0&&Bt(e.prev,e,e.next)>0)}function Bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Gs(s,e){return s.x===e.x&&s.y===e.y}function Wu(s,e,t,n){const i=go(Bt(s,e,t)),r=go(Bt(s,e,n)),o=go(Bt(t,n,s)),a=go(Bt(t,n,e));return!!(i!==r&&o!==a||i===0&&mo(s,t,e)||r===0&&mo(s,n,e)||o===0&&mo(t,s,n)||a===0&&mo(t,e,n))}function mo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function go(s){return s>0?1:s<0?-1:0}function sd(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Wu(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Dr(s,e){return Bt(s.prev,s,s.next)<0?Bt(s,e,s.next)>=0&&Bt(s,s.prev,e)>=0:Bt(s,e,s.prev)<0||Bt(s,s.next,e)<0}function rd(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Xu(s,e){const t=Va(s.i,s.x,s.y),n=Va(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function rl(s,e,t,n){const i=Va(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Nr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Va(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function od(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class ad{static triangulate(e,t,n=2){return Wf(e,t,n)}}class Tr{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Tr.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];ol(e),al(n,e);let o=e.length;t.forEach(ol);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,al(n,t[c]);const a=ad.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function ol(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function al(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class ac extends rt{constructor(e=new Gu([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const n=this,i=[],r=[];for(let a=0,c=e.length;a<c;a++){const l=e[a];o(l)}this.setAttribute("position",new Be(i,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:cd;let x,v=!1,T,w,S,E;p&&(x=p.getSpacedPoints(h),v=!0,d=!1,T=p.computeFrenetFrames(h,!1),w=new U,S=new U,E=new U),d||(g=0,f=0,m=0,_=0);const M=a.extractPoints(l);let b=M.shape;const R=M.holes;if(!Tr.isClockWise(b)){b=b.reverse();for(let K=0,ie=R.length;K<ie;K++){const $=R[K];Tr.isClockWise($)&&(R[K]=$.reverse())}}function C(K){const $=10000000000000001e-36;let fe=K[0];for(let J=1;J<=K.length;J++){const I=J%K.length,A=K[I],W=A.x-fe.x,ee=A.y-fe.y,ue=W*W+ee*ee,ae=Math.max(Math.abs(A.x),Math.abs(A.y),Math.abs(fe.x),Math.abs(fe.y)),Oe=$*ae*ae;if(ue<=Oe){K.splice(I,1),J--;continue}fe=A}}C(b),R.forEach(C);const N=R.length,k=b;for(let K=0;K<N;K++){const ie=R[K];b=b.concat(ie)}function O(K,ie,$){return ie||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ie,$)}const H=b.length;function G(K,ie,$){let fe,J,I;const A=K.x-ie.x,W=K.y-ie.y,ee=$.x-K.x,ue=$.y-K.y,ae=A*A+W*W,Oe=A*ue-W*ee;if(Math.abs(Oe)>Number.EPSILON){const be=Math.sqrt(ae),Le=Math.sqrt(ee*ee+ue*ue),Je=ie.x-W/be,me=ie.y+A/be,De=$.x-ue/Le,Ke=$.y+ee/Le,Ye=((De-Je)*ue-(Ke-me)*ee)/(A*ue-W*ee);fe=Je+A*Ye-K.x,J=me+W*Ye-K.y;const Fe=fe*fe+J*J;if(Fe<=2)return new _e(fe,J);I=Math.sqrt(Fe/2)}else{let be=!1;A>Number.EPSILON?ee>Number.EPSILON&&(be=!0):A<-Number.EPSILON?ee<-Number.EPSILON&&(be=!0):Math.sign(W)===Math.sign(ue)&&(be=!0),be?(fe=-W,J=A,I=Math.sqrt(ae)):(fe=A,J=W,I=Math.sqrt(ae/2))}return new _e(fe/I,J/I)}const Z=[];for(let K=0,ie=k.length,$=ie-1,fe=K+1;K<ie;K++,$++,fe++)$===ie&&($=0),fe===ie&&(fe=0),Z[K]=G(k[K],k[$],k[fe]);const q=[];let oe,de=Z.concat();for(let K=0,ie=N;K<ie;K++){const $=R[K];oe=[];for(let fe=0,J=$.length,I=J-1,A=fe+1;fe<J;fe++,I++,A++)I===J&&(I=0),A===J&&(A=0),oe[fe]=G($[fe],$[I],$[A]);q.push(oe),de=de.concat(oe)}const he=[],L=[];for(let K=0;K<g;K++){const ie=K/g,$=f*Math.cos(ie*Math.PI/2),fe=m*Math.sin(ie*Math.PI/2)+_;for(let J=0,I=k.length;J<I;J++){const A=O(k[J],Z[J],fe);Me(A.x,A.y,-$),ie==0&&he.push(A)}for(let J=0,I=N;J<I;J++){const A=R[J];oe=q[J];const W=[];for(let ee=0,ue=A.length;ee<ue;ee++){const ae=O(A[ee],oe[ee],fe);Me(ae.x,ae.y,-$),ie==0&&W.push(ae)}ie==0&&L.push(W)}}const D=Tr.triangulateShape(he,L),F=D.length,V=m+_;for(let K=0;K<H;K++){const ie=d?O(b[K],de[K],V):b[K];v?(S.copy(T.normals[0]).multiplyScalar(ie.x),w.copy(T.binormals[0]).multiplyScalar(ie.y),E.copy(x[0]).add(S).add(w),Me(E.x,E.y,E.z)):Me(ie.x,ie.y,0)}for(let K=1;K<=h;K++)for(let ie=0;ie<H;ie++){const $=d?O(b[ie],de[ie],V):b[ie];v?(S.copy(T.normals[K]).multiplyScalar($.x),w.copy(T.binormals[K]).multiplyScalar($.y),E.copy(x[K]).add(S).add(w),Me(E.x,E.y,E.z)):Me($.x,$.y,u/h*K)}for(let K=g-1;K>=0;K--){const ie=K/g,$=f*Math.cos(ie*Math.PI/2),fe=m*Math.sin(ie*Math.PI/2)+_;for(let J=0,I=k.length;J<I;J++){const A=O(k[J],Z[J],fe);Me(A.x,A.y,u+$)}for(let J=0,I=R.length;J<I;J++){const A=R[J];oe=q[J];for(let W=0,ee=A.length;W<ee;W++){const ue=O(A[W],oe[W],fe);v?Me(ue.x,ue.y+x[h-1].y,x[h-1].x+$):Me(ue.x,ue.y,u+$)}}}le(),ve();function le(){const K=i.length/3;if(d){let ie=0,$=H*ie;for(let fe=0;fe<F;fe++){const J=D[fe];Pe(J[2]+$,J[1]+$,J[0]+$)}ie=h+g*2,$=H*ie;for(let fe=0;fe<F;fe++){const J=D[fe];Pe(J[0]+$,J[1]+$,J[2]+$)}}else{for(let ie=0;ie<F;ie++){const $=D[ie];Pe($[2],$[1],$[0])}for(let ie=0;ie<F;ie++){const $=D[ie];Pe($[0]+H*h,$[1]+H*h,$[2]+H*h)}}n.addGroup(K,i.length/3-K,0)}function ve(){const K=i.length/3;let ie=0;ce(k,ie),ie+=k.length;for(let $=0,fe=R.length;$<fe;$++){const J=R[$];ce(J,ie),ie+=J.length}n.addGroup(K,i.length/3-K,1)}function ce(K,ie){let $=K.length;for(;--$>=0;){const fe=$;let J=$-1;J<0&&(J=K.length-1);for(let I=0,A=h+g*2;I<A;I++){const W=H*I,ee=H*(I+1),ue=ie+fe+W,ae=ie+J+W,Oe=ie+J+ee,be=ie+fe+ee;we(ue,ae,Oe,be)}}}function Me(K,ie,$){c.push(K),c.push(ie),c.push($)}function Pe(K,ie,$){B(K),B(ie),B($);const fe=i.length/3,J=y.generateTopUV(n,i,fe-3,fe-2,fe-1);Ge(J[0]),Ge(J[1]),Ge(J[2])}function we(K,ie,$,fe){B(K),B(ie),B(fe),B(ie),B($),B(fe);const J=i.length/3,I=y.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);Ge(I[0]),Ge(I[1]),Ge(I[3]),Ge(I[1]),Ge(I[2]),Ge(I[3])}function B(K){i.push(c[K*3+0]),i.push(c[K*3+1]),i.push(c[K*3+2])}function Ge(K){r.push(K.x),r.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return ld(t,n,e)}static fromJSON(e,t){const n=[];for(let r=0,o=e.shapes.length;r<o;r++){const a=t[e.shapes[r]];n.push(a)}const i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new za[i.type]().fromJSON(i)),new ac(n,e.options)}}const cd={generateTopUV:function(s,e,t,n,i){const r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[i*3],h=e[i*3+1];return[new _e(r,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(s,e,t,n,i,r){const o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],m=e[i*3+2],_=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-u),new _e(d,1-m),new _e(_,1-p)]:[new _e(a,1-c),new _e(h,1-u),new _e(f,1-m),new _e(g,1-p)]}};function ld(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Vo extends Go{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Vo(e.radius,e.detail)}}class zt extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],_=[],g=[];for(let p=0;p<h;p++){const y=p*d-o;for(let x=0;x<l;x++){const v=x*u-r;m.push(v,-y,0),_.push(0,0,1),g.push(x/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<a;y++){const x=y+l*p,v=y+l*(p+1),T=y+1+l*(p+1),w=y+1+l*p;f.push(x,v,w),f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.width,e.height,e.widthSegments,e.heightSegments)}}class on extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new U,d=new U,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+x*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(w+v,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){const x=h[p][y+1],v=h[p][y],T=h[p+1][y],w=h[p+1][y+1];(p!==0||o>0)&&f.push(x,v,w),(p!==n-1||c<Math.PI)&&f.push(v,T,w)}this.setIndex(f),this.setAttribute("position",new Be(m,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ii extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new U,u=new U,d=new U;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const _=m/i*r,g=f/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const _=(i+1)*f+m-1,g=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,y=(i+1)*f+m;o.push(_,g,y),o.push(g,p,y)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pt extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class li extends Pt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _e(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class si extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ud extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hd extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function vo(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function fd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function dd(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function cl(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function qu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class zr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class pd extends zr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,c=2*n-t;break;case 2402:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+y*o[l+T]+x*o[c+T]+v*o[u+T];return r}}class Yu extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class md extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class $n{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vo(t,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:vo(e.times,Array),values:vo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new md(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pd(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&fd(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const _=t[u+m];if(_!==t[d+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=2301;class Ks extends $n{constructor(e,t,n){super(e,t,n)}}Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=2300;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;class ju extends $n{constructor(e,t,n,i){super(e,t,n,i)}}ju.prototype.ValueTypeName="color";class Vs extends $n{constructor(e,t,n,i){super(e,t,n,i)}}Vs.prototype.ValueTypeName="number";class gd extends zr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)_n.slerpFlat(r,0,o,l-a,o,l,c);return r}}class Hs extends $n{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new gd(this.times,this.values,this.getValueSize(),e)}}Hs.prototype.ValueTypeName="quaternion";Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends $n{constructor(e,t,n){super(e,t,n)}}Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=2300;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ws extends $n{constructor(e,t,n,i){super(e,t,n,i)}}Ws.prototype.ValueTypeName="vector";class Xs{constructor(e="",t=-1,n=[],i=2500){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=On(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(xd(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push($n.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=dd(c);c=cl(c,1,h),l=cl(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Vs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,_){if(f.length!==0){const g=[],p=[];qu(f,g,p,m),g.length!==0&&_.push(new u(d,g,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){const x=d[m];g.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new Vs(".morphTargetInfluence["+_+"]",g,p))}c=f.length*o}else{const f=".bones["+t[u].name+"]";n(Ws,f+".position",d,"pos",i),n(Hs,f+".quaternion",d,"rot",i),n(Ws,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function vd(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vs;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return ju;case"quaternion":return Hs;case"bool":case"boolean":return Ks;case"string":return Zs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function xd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=vd(s.type);if(s.times===void 0){const t=[],n=[];qu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Bi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _d{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const yd=new _d;class $s{constructor(e){this.manager=e!==void 0?e:yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}$s.DEFAULT_MATERIAL_NAME="__DEFAULT";const gi={};class bd extends Error{constructor(e,t){super(e),this.response=t}}class Ku extends $s{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Bi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(gi[e]!==void 0){gi[e].push({onLoad:t,onProgress:n,onError:i});return}gi[e]=[],gi[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=gi[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){y();function y(){u.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let w=0,S=h.length;w<S;w++){const E=h[w];E.onProgress&&E.onProgress(T)}p.enqueue(v),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new bd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Bi.add(e,l);const h=gi[e];delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=gi[e];if(h===void 0)throw this.manager.itemError(e),l;delete gi[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Md extends $s{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Bi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Pr("img");function c(){h(),Bi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class wd extends $s{constructor(e){super(e)}load(e,t,n,i){const r=new Kt,o=new Md(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Ho extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Sd extends Ho{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const _a=new je,ll=new U,ul=new U;class cc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zo,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;ll.setFromMatrixPosition(e.matrixWorld),t.position.copy(ll),ul.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ul),t.updateMatrixWorld(),_a.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Td extends cc{constructor(){super(new xn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zu extends Ho{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Td}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const hl=new je,pr=new U,ya=new U;class Ad extends cc{constructor(){super(new xn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),ya.copy(n.position),ya.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ya),n.updateMatrixWorld(),i.makeTranslation(-pr.x,-pr.y,-pr.z),hl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl)}}class Ed extends Ho{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ad}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class lc extends Br{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Rd extends cc{constructor(){super(new lc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $u extends Ho{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Rd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ar{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ju extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Cd extends $s{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Bi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Bi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(e,c),r.manager.itemStart(e)}}class Pd extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}class Id{constructor(e,t,n){this.binding=e,this.valueSize=n;let i,r,o;switch(t){case"quaternion":i=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,i=this.valueSize,r=e*i+i;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==i;++a)n[r+a]=n[a];o=t}else{o+=t;const a=t/o;this._mixBufferRegion(n,r,0,a,i)}this.cumulativeWeight=o}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,i,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,i=e*t+t,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=t*this._origIndex;this._mixBufferRegion(n,i,c,1-r,t)}o>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,i);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,i=n*this._origIndex;e.getValue(t,i);for(let r=n,o=i;r!==o;++r)t[r]=t[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,i,r){if(i>=.5)for(let o=0;o!==r;++o)e[t+o]=e[n+o]}_slerp(e,t,n,i){_n.slerpFlat(e,t,e,t,e,n,i)}_slerpAdditive(e,t,n,i,r){const o=this._workIndex*r;_n.multiplyQuaternionsFlat(e,o,e,t,e,n),_n.slerpFlat(e,t,e,t,e,o,i)}_lerp(e,t,n,i,r){const o=1-i;for(let a=0;a!==r;++a){const c=t+a;e[c]=e[c]*o+e[n+a]*i}}_lerpAdditive(e,t,n,i,r){for(let o=0;o!==r;++o){const a=t+o;e[a]=e[a]+e[n+o]*i}}}const uc="\\[\\]\\.:\\/",Ld=new RegExp("["+uc+"]","g"),hc="[^"+uc+"]",Dd="[^"+uc.replace("\\.","")+"]",Nd=/((?:WC+[\/:])*)/.source.replace("WC",hc),Fd=/(WCOD+)?/.source.replace("WCOD",Dd),Ud=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),kd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),Bd=new RegExp("^"+Nd+Fd+Ud+kd+"$"),Od=["material","materials","bones","map"];class zd{constructor(e,t,n){const i=n||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class bt{constructor(e,t,n){this.path=t,this.parsedPath=n||bt.parseTrackName(t),this.node=bt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new bt.Composite(e,t,n):new bt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ld,"")}static parseTrackName(e){const t=Bd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=bt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}bt.Composite=zd;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Gd{constructor(e,t,n=null,i=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=i;const r=t.tracks,o=r.length,a=new Array(o),c={endingStart:2400,endingEnd:2400};for(let l=0;l!==o;++l){const h=r[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const i=this._clip.duration,r=e._clip.duration,o=r/i,a=i/r;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const i=this._mixer,r=i.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=i._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,i){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);const o=this._updateTime(t),a=this._updateWeight(e);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case 2501:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case 2500:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(i,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(e)[0];t*=i,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let i=this.time+e,r=this._loopCount;const o=n===2202;if(e===0)return r===-1?i:o&&(r&1)===1?t-i:i;if(n===2200){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(i>=t)i=t;else if(i<0)i=0;else{this.time=i;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),i>=t||i<0){const a=Math.floor(i/t);i-=t*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=e>0?t:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){const l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=i;if(o&&(r&1)===1)return t-i}return i}_setEndings(e,t,n){const i=this._interpolantSettings;n?(i.endingStart=2401,i.endingEnd=2401):(e?i.endingStart=this.zeroSlopeAtStart?2401:2400:i.endingStart=2402,t?i.endingEnd=this.zeroSlopeAtEnd?2401:2400:i.endingEnd=2402)}_scheduleFading(e,t,n){const i=this._mixer,r=i.time;let o=this._weightInterpolant;o===null&&(o=i._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=t,a[1]=r+e,c[1]=n,this}}const Vd=new Float32Array(1);class Qu extends ls{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){const n=e._localRoot||this._root,i=e._clip.tracks,r=i.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){const d=i[u],f=d.name;let m=h[f];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const _=t&&t._propertyBindings[u].binding.parsedPath;m=new Id(bt.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,i=e._clip.uuid,r=this._actionsByClip[i];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,i,n)}const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const i=this._actions,r=this._actionsByClip;let o=r[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=o;else{const a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=i.length,i.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],i=e._cacheIndex;n._cacheIndex=i,t[i]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;const u=a.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,i=t.length;n!==i;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,i=this._nActiveActions++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,i=--this._nActiveActions,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const i=this._bindingsByRootAndName,r=this._bindings;let o=i[t];o===void 0&&(o={},i[t]=o),o[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,i=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[i],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[r],Object.keys(a).length===0&&delete o[i]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,i=this._nActiveBindings++,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,i=--this._nActiveBindings,r=t[i];e._cacheIndex=i,t[i]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new Yu(new Float32Array(2),new Float32Array(2),1,Vd),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,i=--this._nActiveControlInterpolants,r=t[i];e.__cacheIndex=i,t[i]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const i=t||this._root,r=i.uuid;let o=typeof e=="string"?Xs.findByName(i,e):e;const a=o!==null?o.uuid:e,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=2500),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const h=new Gd(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,r),h}existingAction(e,t){const n=t||this._root,i=n.uuid,r=typeof e=="string"?Xs.findByName(n,e):e,o=r?r.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[i]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,i=this.time+=e,r=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(i,e,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[t];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}function fl(s,e,t,n){const i=Hd(n);switch(t){case 1021:return s*e;case 1024:return s*e;case 1025:return s*e*2;case 1028:return s*e/i.components*i.byteLength;case 1029:return s*e/i.components*i.byteLength;case 1030:return s*e*2/i.components*i.byteLength;case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:return s*e*4/i.components*i.byteLength;case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hd(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"175"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="175");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function eh(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Wd(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],_=u[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const _=u[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Xd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$d=`#ifdef USE_AOMAP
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
#endif`,Jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qd=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Lp=`#ifdef USE_GRADIENTMAP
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
}`,Dp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,kp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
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
	#endif
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
	vec3 f0 = material.specularColor;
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$p=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,E0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,F0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,J0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cm=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,um=`#define NORMAL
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
}`,hm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fm=`#define PHONG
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
}`,dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
#include <packing>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gm=`#define TOON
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
}`,vm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`uniform float size;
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
}`,_m=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Mm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Xd,alphahash_pars_fragment:qd,alphamap_fragment:Yd,alphamap_pars_fragment:jd,alphatest_fragment:Kd,alphatest_pars_fragment:Zd,aomap_fragment:$d,aomap_pars_fragment:Jd,batching_pars_vertex:Qd,batching_vertex:ep,begin_vertex:tp,beginnormal_vertex:np,bsdfs:ip,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:up,color_pars_fragment:hp,color_pars_vertex:fp,color_vertex:dp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:vp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:yp,colorspace_fragment:bp,colorspace_pars_fragment:Mp,envmap_fragment:wp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:Tp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:kp,envmap_vertex:Ep,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Lp,lightmap_pars_fragment:Dp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Up,lights_toon_fragment:Bp,lights_toon_pars_fragment:Op,lights_phong_fragment:zp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Hp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:qp,logdepthbuf_fragment:Yp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Zp,map_fragment:$p,map_pars_fragment:Jp,map_particle_fragment:Qp,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:u0,normal_pars_vertex:h0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:v0,opaque_fragment:x0,packing:_0,premultiplied_alpha_fragment:y0,project_vertex:b0,dithering_fragment:M0,dithering_pars_fragment:w0,roughnessmap_fragment:S0,roughnessmap_pars_fragment:T0,shadowmap_pars_fragment:A0,shadowmap_pars_vertex:E0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:N0,specularmap_pars_fragment:F0,tonemapping_fragment:U0,tonemapping_pars_fragment:k0,transmission_fragment:B0,transmission_pars_fragment:O0,uv_pars_fragment:z0,uv_pars_vertex:G0,uv_vertex:V0,worldpos_vertex:H0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:j0,cube_frag:K0,depth_vert:Z0,depth_frag:$0,distanceRGBA_vert:J0,distanceRGBA_frag:Q0,equirect_vert:em,equirect_frag:tm,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:am,meshmatcap_vert:cm,meshmatcap_frag:lm,meshnormal_vert:um,meshnormal_frag:hm,meshphong_vert:fm,meshphong_frag:dm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:vm,points_vert:xm,points_frag:_m,shadow_vert:ym,shadow_frag:bm,sprite_vert:Mm,sprite_frag:wm},Ee={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},ti={basic:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new We(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:mn([Ee.lights,Ee.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ti.physical={uniforms:mn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const xo={r:0,b:0,g:0},Zi=new Cn,Sm=new je;function Tm(s,e,t,n,i,r,o){const a=new We(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function _(x){let v=!1;const T=m(x);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,v){const T=m(v);T&&(T.isCubeTexture||T.mapping===306)?(h===void 0&&(h=new Xe(new jt(1,1,1),new gt({name:"BackgroundCubeMaterial",uniforms:Os(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zi.copy(v.backgroundRotation),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(Zi)),h.material.toneMapped=mt.getTransfer(T.colorSpace)!==Tt,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Xe(new zt(2,2),new gt({name:"BackgroundMaterial",uniforms:Os(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=mt.getTransfer(T.colorSpace)!==Tt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,v){x.getRGB(xo,Cu(s)),n.buffers.color.setClear(xo.r,xo.g,xo.b,v,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:_,addToRenderList:g,dispose:y}}function Am(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(b,R,z,C,N){let k=!1;const O=u(C,z,R);r!==O&&(r=O,l(r.object)),k=f(b,C,z,N),k&&m(b,C,z,N),N!==null&&e.update(N,s.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,v(b,R,z,C),N!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return s.createVertexArray()}function l(b){return s.bindVertexArray(b)}function h(b){return s.deleteVertexArray(b)}function u(b,R,z){const C=z.wireframe===!0;let N=n[b.id];N===void 0&&(N={},n[b.id]=N);let k=N[R.id];k===void 0&&(k={},N[R.id]=k);let O=k[C];return O===void 0&&(O=d(c()),k[C]=O),O}function d(b){const R=[],z=[],C=[];for(let N=0;N<t;N++)R[N]=0,z[N]=0,C[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:z,attributeDivisors:C,object:b,attributes:{},index:null}}function f(b,R,z,C){const N=r.attributes,k=R.attributes;let O=0;const H=z.getAttributes();for(const G in H)if(H[G].location>=0){const q=N[G];let oe=k[G];if(oe===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor)),q===void 0||q.attribute!==oe||oe&&q.data!==oe.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function m(b,R,z,C){const N={},k=R.attributes;let O=0;const H=z.getAttributes();for(const G in H)if(H[G].location>=0){let q=k[G];q===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(q=b.instanceColor));const oe={};oe.attribute=q,q&&q.data&&(oe.data=q.data),N[G]=oe,O++}r.attributes=N,r.attributesNum=O,r.index=C}function _(){const b=r.newAttributes;for(let R=0,z=b.length;R<z;R++)b[R]=0}function g(b){p(b,0)}function p(b,R){const z=r.newAttributes,C=r.enabledAttributes,N=r.attributeDivisors;z[b]=1,C[b]===0&&(s.enableVertexAttribArray(b),C[b]=1),N[b]!==R&&(s.vertexAttribDivisor(b,R),N[b]=R)}function y(){const b=r.newAttributes,R=r.enabledAttributes;for(let z=0,C=R.length;z<C;z++)R[z]!==b[z]&&(s.disableVertexAttribArray(z),R[z]=0)}function x(b,R,z,C,N,k,O){O===!0?s.vertexAttribIPointer(b,R,z,N,k):s.vertexAttribPointer(b,R,z,C,N,k)}function v(b,R,z,C){_();const N=C.attributes,k=z.getAttributes(),O=R.defaultAttributeValues;for(const H in k){const G=k[H];if(G.location>=0){let Z=N[H];if(Z===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const q=Z.normalized,oe=Z.itemSize,de=e.get(Z);if(de===void 0)continue;const he=de.buffer,L=de.type,D=de.bytesPerElement,F=L===s.INT||L===s.UNSIGNED_INT||Z.gpuType===1013;if(Z.isInterleavedBufferAttribute){const V=Z.data,le=V.stride,ve=Z.offset;if(V.isInstancedInterleavedBuffer){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,V.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ce=0;ce<G.locationSize;ce++)g(G.location+ce);s.bindBuffer(s.ARRAY_BUFFER,he);for(let ce=0;ce<G.locationSize;ce++)x(G.location+ce,oe/G.locationSize,L,q,le*D,(ve+oe/G.locationSize*ce)*D,F)}else{if(Z.isInstancedBufferAttribute){for(let V=0;V<G.locationSize;V++)p(G.location+V,Z.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<G.locationSize;V++)g(G.location+V);s.bindBuffer(s.ARRAY_BUFFER,he);for(let V=0;V<G.locationSize;V++)x(G.location+V,oe/G.locationSize,L,q,oe*D,oe/G.locationSize*V*D,F)}}else if(O!==void 0){const q=O[H];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(G.location,q);break;case 3:s.vertexAttrib3fv(G.location,q);break;case 4:s.vertexAttrib4fv(G.location,q);break;default:s.vertexAttrib1fv(G.location,q)}}}}y()}function T(){E();for(const b in n){const R=n[b];for(const z in R){const C=R[z];for(const N in C)h(C[N].object),delete C[N];delete R[z]}delete n[b]}}function w(b){if(n[b.id]===void 0)return;const R=n[b.id];for(const z in R){const C=R[z];for(const N in C)h(C[N].object),delete C[N];delete R[z]}delete n[b.id]}function S(b){for(const R in n){const z=n[R];if(z[b.id]===void 0)continue;const C=z[b.id];for(const N in C)h(C[N].object),delete C[N];delete z[b.id]}}function E(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:E,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Em(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=h[_]*d[_];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const S=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==1023&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){const E=S===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==1009&&n.convert(S)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==1015&&!E)}function c(S){if(S==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function Cm(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ts,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;c.value=v,v=h(m,d,x,f);for(let T=0;T!==x;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const _=u!==null?u.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)o.copy(u[x]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Pm(s){let e=new WeakMap;function t(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Lu(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ps=4,dl=[.125,.215,.35,.446,.526,.582],is=20,ba=new lc,pl=new We;let Ma=null,wa=0,Sa=0,Ta=!1;const ns=(1+Math.sqrt(5))/2,Ts=1/ns,ml=[new U(-ns,Ts,0),new U(ns,Ts,0),new U(-Ts,0,ns),new U(Ts,0,ns),new U(0,ns,-Ts),new U(0,ns,Ts),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Im=new U;class gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Im}=r;Ma=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ma,wa,Sa),this._renderer.xr.enabled=Ta,e.scissorTest=!1,_o(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ma=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Sa=this._renderer.getActiveMipmapLevel(),Ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:yn,depthBuffer:!1},i=vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lm(r)),this._blurMaterial=Dm(r,e,t)}return i}_compileMaterial(e){const t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,ba)}_sceneToCubeUV(e,t,n,i,r){const c=new xn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(pl),u.toneMapping=0,u.autoClear=!1;const m=new Rn({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new Xe(new jt,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(pl),g=!0);for(let y=0;y<6;y++){const x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const v=this._cubeSize;_o(i,x*v,y>2?v:0,v,v),u.setRenderTarget(i),g&&u.render(_,c),u.render(e,c)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===301||e.mapping===302;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;_o(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,ba)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ml[(i-r-1)%ml.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Xe(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):is;g>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${is}`);const p=[];let y=0;for(let S=0;S<is;++S){const E=S/_,M=Math.exp(-E*E/2);p.push(M),S===0?y+=M:S<g&&(y+=2*M)}for(let S=0;S<p.length;S++)p[S]=p[S]/y;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const v=this._sizeLods[i],T=3*v*(i>x-Ps?i-x+Ps:0),w=4*(this._cubeSize-v);_o(t,T,w,3*v,2*v),c.setRenderTarget(t),c.render(u,ba)}}function Lm(s){const e=[],t=[],n=[];let i=s;const r=s-Ps+1+dl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ps?c=dl[o-s+Ps-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){const S=w%3*2/3-1,E=w>2?0:-1,M=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(M,_*m*w),x.set(d,g*m*w);const b=[w,w,w,w,w,w];v.set(b,p*m*w)}const T=new rt;T.setAttribute("position",new at(y,_)),T.setAttribute("uv",new at(x,g)),T.setAttribute("faceIndex",new at(v,p)),e.push(T),i>Ps&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vl(s,e,t){const n=new zn(s,e,t);return n.texture.mapping=306,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _o(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Dm(s,e,t){const n=new Float32Array(is),i=new U(0,1,0);return new gt({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xl(){return new gt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function _l(){return new gt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Nm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===303||c===304,h=c===301||c===302;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new gl(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new gl(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Fm(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Ao("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Um(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const T=y[x+0],w=y[x+1],S=y[x+2];d.push(T,w,w,S,S,T)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const T=x+0,w=x+1,S=x+2;d.push(T,w,w,S,S,T)}}else return;const g=new(Mu(d)?Ru:Eu)(d,1);g.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function km(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,n,1)}function u(d,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*_[y];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Bm(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Om(s,e,t){const n=new WeakMap,i=new ct;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=a.attributes.position.count*x,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*T*4*u),S=new wu(w,v,T,u);S.type=1015,S.needsUpdate=!0;const E=x*4;for(let b=0;b<u;b++){const R=g[b],z=p[b],C=y[b],N=v*T*4*b;for(let k=0;k<R.count;k++){const O=k*E;f===!0&&(i.fromBufferAttribute(R,k),w[N+O+0]=i.x,w[N+O+1]=i.y,w[N+O+2]=i.z,w[N+O+3]=0),m===!0&&(i.fromBufferAttribute(z,k),w[N+O+4]=i.x,w[N+O+5]=i.y,w[N+O+6]=i.z,w[N+O+7]=0),_===!0&&(i.fromBufferAttribute(C,k),w[N+O+8]=i.x,w[N+O+9]=i.y,w[N+O+10]=i.z,w[N+O+11]=C.itemSize===4?i.w:1)}}d={count:u,texture:S,size:new _e(v,T)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function zm(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const th=new Kt,yl=new Lo(1,1),nh=new wu,ih=new Ir,sh=new Iu,bl=[],Ml=[],wl=new Float32Array(16),Sl=new Float32Array(9),Tl=new Float32Array(4);function Js(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=bl[i];if(r===void 0&&(r=new Float32Array(i),bl[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Qt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function en(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Wo(s,e){let t=Ml[e];t===void 0&&(t=new Int32Array(e),Ml[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Gm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Vm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2fv(this.addr,e),en(t,e)}}function Hm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;s.uniform3fv(this.addr,e),en(t,e)}}function Wm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4fv(this.addr,e),en(t,e)}}function Xm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Tl.set(n),s.uniformMatrix2fv(this.addr,!1,Tl),en(t,n)}}function qm(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Sl.set(n),s.uniformMatrix3fv(this.addr,!1,Sl),en(t,n)}}function Ym(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;wl.set(n),s.uniformMatrix4fv(this.addr,!1,wl),en(t,n)}}function jm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Km(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2iv(this.addr,e),en(t,e)}}function Zm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3iv(this.addr,e),en(t,e)}}function $m(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4iv(this.addr,e),en(t,e)}}function Jm(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qm(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;s.uniform2uiv(this.addr,e),en(t,e)}}function eg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;s.uniform3uiv(this.addr,e),en(t,e)}}function tg(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;s.uniform4uiv(this.addr,e),en(t,e)}}function ng(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(yl.compareFunction=515,r=yl):r=th,t.setTexture2D(e||r,i)}function ig(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ih,i)}function sg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||sh,i)}function rg(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||nh,i)}function og(s){switch(s){case 5126:return Gm;case 35664:return Vm;case 35665:return Hm;case 35666:return Wm;case 35674:return Xm;case 35675:return qm;case 35676:return Ym;case 5124:case 35670:return jm;case 35667:case 35671:return Km;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return Qm;case 36295:return eg;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return ng;case 35679:case 36299:case 36307:return ig;case 35680:case 36300:case 36308:case 36293:return sg;case 36289:case 36303:case 36311:case 36292:return rg}}function ag(s,e){s.uniform1fv(this.addr,e)}function cg(s,e){const t=Js(e,this.size,2);s.uniform2fv(this.addr,t)}function lg(s,e){const t=Js(e,this.size,3);s.uniform3fv(this.addr,t)}function ug(s,e){const t=Js(e,this.size,4);s.uniform4fv(this.addr,t)}function hg(s,e){const t=Js(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function fg(s,e){const t=Js(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function dg(s,e){const t=Js(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pg(s,e){s.uniform1iv(this.addr,e)}function mg(s,e){s.uniform2iv(this.addr,e)}function gg(s,e){s.uniform3iv(this.addr,e)}function vg(s,e){s.uniform4iv(this.addr,e)}function xg(s,e){s.uniform1uiv(this.addr,e)}function _g(s,e){s.uniform2uiv(this.addr,e)}function yg(s,e){s.uniform3uiv(this.addr,e)}function bg(s,e){s.uniform4uiv(this.addr,e)}function Mg(s,e,t){const n=this.cache,i=e.length,r=Wo(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||th,r[o])}function wg(s,e,t){const n=this.cache,i=e.length,r=Wo(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||ih,r[o])}function Sg(s,e,t){const n=this.cache,i=e.length,r=Wo(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||sh,r[o])}function Tg(s,e,t){const n=this.cache,i=e.length,r=Wo(t,i);Qt(n,r)||(s.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||nh,r[o])}function Ag(s){switch(s){case 5126:return ag;case 35664:return cg;case 35665:return lg;case 35666:return ug;case 35674:return hg;case 35675:return fg;case 35676:return dg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return vg;case 5125:return xg;case 36294:return _g;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Mg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return Tg}}class Eg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=og(t.type)}}class Rg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ag(t.type)}}class Cg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Aa=/(\w+)(\])?(\[|\.)?/g;function Al(s,e){s.seq.push(e),s.map[e.id]=e}function Pg(s,e,t){const n=s.name,i=n.length;for(Aa.lastIndex=0;;){const r=Aa.exec(n),o=Aa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Al(t,l===void 0?new Eg(a,s,e):new Rg(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Cg(a),Al(t,u)),t=u}}}class Eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Pg(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function El(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Ig=37297;let Lg=0;function Dg(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Rl=new it;function Ng(s){mt._getMatrix(Rl,mt.workingColorSpace,s);const e=`mat3( ${Rl.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(s)){case Co:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cl(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Dg(s.getShaderSource(e),o)}else return i}function Fg(s,e){const t=Ng(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ug(s,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const yo=new U;function kg(){mt.getLuminanceCoefficients(yo);const s=yo.x.toFixed(4),e=yo.y.toFixed(4),t=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function Og(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zg(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function _r(s){return s!==""}function Pl(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Il(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Gg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ha(s){return s.replace(Gg,Hg)}const Vg=new Map;function Hg(s,e){let t=ot[e];if(t===void 0){const n=Vg.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ha(t)}const Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ll(s){return s.replace(Wg,Xg)}function Xg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dl(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function qg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function Yg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function jg(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function Kg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function Zg(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function $g(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=qg(t),l=Yg(t),h=jg(t),u=Kg(t),d=Zg(t),f=Bg(t),m=Og(r),_=i.createProgram();let g,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(g=[Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[Dl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?ot.tonemapping_pars_fragment:"",t.toneMapping!==0?Ug("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Fg("linearToOutputTexel",t.outputColorSpace),kg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),o=Ha(o),o=Pl(o,t),o=Il(o,t),a=Ha(a),a=Pl(a,t),a=Il(a,t),o=Ll(o),a=Ll(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+o,v=y+p+a,T=El(i,i.VERTEX_SHADER,x),w=El(i,i.FRAGMENT_SHADER,v);i.attachShader(_,T),i.attachShader(_,w),t.index0AttributeName!==void 0?i.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function S(R){if(s.debug.checkShaderErrors){const z=i.getProgramInfoLog(_).trim(),C=i.getShaderInfoLog(T).trim(),N=i.getShaderInfoLog(w).trim();let k=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,T,w);else{const H=Cl(i,T,"vertex"),G=Cl(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+H+`
`+G)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(C===""||N==="")&&(O=!1);O&&(R.diagnostics={runnable:k,programLog:z,vertexShader:{log:C,prefix:g},fragmentShader:{log:N,prefix:p}})}i.deleteShader(T),i.deleteShader(w),E=new Eo(i,_),M=zg(i,_)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=i.getProgramParameter(_,Ig)),b},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=w,this}let Jg=0;class Qg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new e1(e),t.set(e,n)),n}}class e1{constructor(e){this.id=Jg++,this.code=e,this.usedTimes=0}}function t1(s,e,t,n,i,r,o){const a=new Su,c=new Qg,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,b,R,z,C){const N=z.fog,k=C.geometry,O=M.isMeshStandardMaterial?z.environment:null,H=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),G=H&&H.mapping===306?H.image.height:null,Z=m[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const q=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=q!==void 0?q.length:0;let de=0;k.morphAttributes.position!==void 0&&(de=1),k.morphAttributes.normal!==void 0&&(de=2),k.morphAttributes.color!==void 0&&(de=3);let he,L,D,F;if(Z){const yt=ti[Z];he=yt.vertexShader,L=yt.fragmentShader}else he=M.vertexShader,L=M.fragmentShader,c.update(M),D=c.getVertexShaderID(M),F=c.getFragmentShaderID(M);const V=s.getRenderTarget(),le=s.state.buffers.depth.getReversed(),ve=C.isInstancedMesh===!0,ce=C.isBatchedMesh===!0,Me=!!M.map,Pe=!!M.matcap,we=!!H,B=!!M.aoMap,Ge=!!M.lightMap,K=!!M.bumpMap,ie=!!M.normalMap,$=!!M.displacementMap,fe=!!M.emissiveMap,J=!!M.metalnessMap,I=!!M.roughnessMap,A=M.anisotropy>0,W=M.clearcoat>0,ee=M.dispersion>0,ue=M.iridescence>0,ae=M.sheen>0,Oe=M.transmission>0,be=A&&!!M.anisotropyMap,Le=W&&!!M.clearcoatMap,Je=W&&!!M.clearcoatNormalMap,me=W&&!!M.clearcoatRoughnessMap,De=ue&&!!M.iridescenceMap,Ke=ue&&!!M.iridescenceThicknessMap,Ye=ae&&!!M.sheenColorMap,Fe=ae&&!!M.sheenRoughnessMap,nt=!!M.specularMap,Qe=!!M.specularColorMap,wt=!!M.specularIntensityMap,Y=Oe&&!!M.transmissionMap,Re=Oe&&!!M.thicknessMap,se=!!M.gradientMap,ge=!!M.alphaMap,Ie=M.alphaTest>0,Ae=!!M.alphaHash,et=!!M.extensions;let Lt=0;M.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Lt=s.toneMapping);const Dt={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:he,fragmentShader:L,defines:M.defines,customVertexShaderID:D,customFragmentShaderID:F,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:ce,batchingColor:ce&&C._colorsTexture!==null,instancing:ve,instancingColor:ve&&C.instanceColor!==null,instancingMorph:ve&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?s.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:yn,alphaToCoverage:!!M.alphaToCoverage,map:Me,matcap:Pe,envMap:we,envMapMode:we&&H.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:Ge,bumpMap:K,normalMap:ie,displacementMap:d&&$,emissiveMap:fe,normalMapObjectSpace:ie&&M.normalMapType===1,normalMapTangentSpace:ie&&M.normalMapType===0,metalnessMap:J,roughnessMap:I,anisotropy:A,anisotropyMap:be,clearcoat:W,clearcoatMap:Le,clearcoatNormalMap:Je,clearcoatRoughnessMap:me,dispersion:ee,iridescence:ue,iridescenceMap:De,iridescenceThicknessMap:Ke,sheen:ae,sheenColorMap:Ye,sheenRoughnessMap:Fe,specularMap:nt,specularColorMap:Qe,specularIntensityMap:wt,transmission:Oe,transmissionMap:Y,thicknessMap:Re,gradientMap:se,opaque:M.transparent===!1&&M.blending===1&&M.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ie,alphaHash:Ae,combine:M.combine,mapUv:Me&&_(M.map.channel),aoMapUv:B&&_(M.aoMap.channel),lightMapUv:Ge&&_(M.lightMap.channel),bumpMapUv:K&&_(M.bumpMap.channel),normalMapUv:ie&&_(M.normalMap.channel),displacementMapUv:$&&_(M.displacementMap.channel),emissiveMapUv:fe&&_(M.emissiveMap.channel),metalnessMapUv:J&&_(M.metalnessMap.channel),roughnessMapUv:I&&_(M.roughnessMap.channel),anisotropyMapUv:be&&_(M.anisotropyMap.channel),clearcoatMapUv:Le&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Je&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&_(M.sheenRoughnessMap.channel),specularMapUv:nt&&_(M.specularMap.channel),specularColorMapUv:Qe&&_(M.specularColorMap.channel),specularIntensityMapUv:wt&&_(M.specularIntensityMap.channel),transmissionMapUv:Y&&_(M.transmissionMap.channel),thicknessMapUv:Re&&_(M.thicknessMap.channel),alphaMapUv:ge&&_(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ie||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!k.attributes.uv&&(Me||ge),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:le,skinning:C.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:de,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:Me&&M.map.isVideoTexture===!0&&mt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&mt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===2,flipSided:M.side===1,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&M.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Dt.vertexUv1s=l.has(1),Dt.vertexUv2s=l.has(2),Dt.vertexUv3s=l.has(3),l.clear(),Dt}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(y(b,M),x(b,M),b.push(s.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function y(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function x(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const b=m[M.type];let R;if(b){const z=ti[b];R=_f.clone(z.uniforms)}else R=M.uniforms;return R}function T(M,b){let R;for(let z=0,C=h.length;z<C;z++){const N=h[z];if(N.cacheKey===b){R=N,++R.usedTimes;break}}return R===void 0&&(R=new $g(s,b,M,r),h.push(R)),R}function w(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function S(M){c.remove(M)}function E(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:S,programs:h,dispose:E}}function n1(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function i1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Nl(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fl(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,_,g){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:_,group:g},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=_,p.group=g),e++,p}function a(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,_,g){const p=o(u,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||i1),n.length>1&&n.sort(d||Nl),i.length>1&&i.sort(d||Nl)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function s1(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Fl,s.set(n,[o])):i>=r.length?(o=new Fl,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function r1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new We};break;case"SpotLight":t={position:new U,direction:new U,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function o1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let a1=0;function c1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function l1(s){const e=new r1,t=o1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,r=new je,o=new je;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,T=0,w=0,S=0;l.sort(c1);for(let M=0,b=l.length;M<b;M++){const R=l[M],z=R.color,C=R.intensity,N=R.distance,k=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=z.r*C,u+=z.g*C,d+=z.b*C;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],C);S++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const H=R.shadow,G=t.get(R);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[f]=G,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=O,f++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(z).multiplyScalar(C),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[_]=O;const H=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,H.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[_]=H.matrix,R.castShadow){const G=t.get(R);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=k,v++}_++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(z).multiplyScalar(C),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const H=R.shadow,G=t.get(R);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=k,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=O,m++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(C),O.groundColor.copy(R.groundColor).multiplyScalar(C),n.hemi[p]=O,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const E=n.hash;(E.directionalLength!==f||E.pointLength!==m||E.spotLength!==_||E.rectAreaLength!==g||E.hemiLength!==p||E.numDirectionalShadows!==y||E.numPointShadows!==x||E.numSpotShadows!==v||E.numSpotMaps!==T||E.numLightProbes!==S)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,E.directionalLength=f,E.pointLength=m,E.spotLength=_,E.rectAreaLength=g,E.hemiLength=p,E.numDirectionalShadows=y,E.numPointShadows=x,E.numSpotShadows=v,E.numSpotMaps=T,E.numLightProbes=S,n.version=a1++)}function c(l,h){let u=0,d=0,f=0,m=0,_=0;const g=h.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),u++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Ul(s){const e=new l1(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function u1(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Ul(s),e.set(i,[a])):r>=o.length?(a=new Ul(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function d1(s,e,t){let n=new zo;const i=new _e,r=new _e,o=new ct,a=new ud({depthPacking:3201}),c=new hd,l={},h=t.maxTextureSize,u={0:1,1:0,2:2},d=new gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new rt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Xe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(w,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const M=s.getRenderTarget(),b=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),z=s.state;z.setBlending(0),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const C=p!==3&&this.type===3,N=p===3&&this.type!==3;for(let k=0,O=w.length;k<O;k++){const H=w[k],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);const Z=G.getFrameExtents();if(i.multiply(Z),r.copy(G.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Z.x),i.x=r.x*Z.x,G.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Z.y),i.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||C===!0||N===!0){const oe=this.type!==3?{minFilter:1003,magFilter:1003}:{};G.map!==null&&G.map.dispose(),G.map=new zn(i.x,i.y,oe),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();const q=G.getViewportCount();for(let oe=0;oe<q;oe++){const de=G.getViewport(oe);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),z.viewport(o),G.updateMatrices(H,oe),n=G.getFrustum(),v(S,E,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===3&&y(G,E),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(M,b,R)};function y(w,S){const E=e.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(S,null,E,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(S,null,E,f,_,null)}function x(w,S,E,M){let b=null;const R=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)b=R;else if(b=E.isPointLight===!0?c:a,s.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){const z=b.uuid,C=S.uuid;let N=l[z];N===void 0&&(N={},l[z]=N);let k=N[C];k===void 0&&(k=b.clone(),N[C]=k,S.addEventListener("dispose",T)),b=k}if(b.visible=S.visible,b.wireframe=S.wireframe,M===3?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=s.properties.get(b);z.light=E}return b}function v(w,S,E,M,b){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&b===3)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const C=e.update(w),N=w.material;if(Array.isArray(N)){const k=C.groups;for(let O=0,H=k.length;O<H;O++){const G=k[O],Z=N[G.materialIndex];if(Z&&Z.visible){const q=x(w,Z,M,b);w.onBeforeShadow(s,w,S,E,C,q,G),s.renderBufferDirect(E,null,C,q,w,G),w.onAfterShadow(s,w,S,E,C,q,G)}}}else if(N.visible){const k=x(w,N,M,b);w.onBeforeShadow(s,w,S,E,C,k,null),s.renderBufferDirect(E,null,C,k,w,null),w.onAfterShadow(s,w,S,E,C,k,null)}}const z=w.children;for(let C=0,N=z.length;C<N;C++)v(z[C],S,E,M,b)}function T(w){w.target.removeEventListener("dispose",T);for(const E in l){const M=l[E],b=w.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const p1={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function m1(s,e){function t(){let Y=!1;const Re=new ct;let se=null;const ge=new ct(0,0,0,0);return{setMask:function(Ie){se!==Ie&&!Y&&(s.colorMask(Ie,Ie,Ie,Ie),se=Ie)},setLocked:function(Ie){Y=Ie},setClear:function(Ie,Ae,et,Lt,Dt){Dt===!0&&(Ie*=Lt,Ae*=Lt,et*=Lt),Re.set(Ie,Ae,et,Lt),ge.equals(Re)===!1&&(s.clearColor(Ie,Ae,et,Lt),ge.copy(Re))},reset:function(){Y=!1,se=null,ge.set(-1,0,0,0)}}}function n(){let Y=!1,Re=!1,se=null,ge=null,Ie=null;return{setReversed:function(Ae){if(Re!==Ae){const et=e.get("EXT_clip_control");Ae?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Re=Ae;const Lt=Ie;Ie=null,this.setClear(Lt)}},getReversed:function(){return Re},setTest:function(Ae){Ae?V(s.DEPTH_TEST):le(s.DEPTH_TEST)},setMask:function(Ae){se!==Ae&&!Y&&(s.depthMask(Ae),se=Ae)},setFunc:function(Ae){if(Re&&(Ae=p1[Ae]),ge!==Ae){switch(Ae){case 0:s.depthFunc(s.NEVER);break;case 1:s.depthFunc(s.ALWAYS);break;case 2:s.depthFunc(s.LESS);break;case 3:s.depthFunc(s.LEQUAL);break;case 4:s.depthFunc(s.EQUAL);break;case 5:s.depthFunc(s.GEQUAL);break;case 6:s.depthFunc(s.GREATER);break;case 7:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=Ae}},setLocked:function(Ae){Y=Ae},setClear:function(Ae){Ie!==Ae&&(Re&&(Ae=1-Ae),s.clearDepth(Ae),Ie=Ae)},reset:function(){Y=!1,se=null,ge=null,Ie=null,Re=!1}}}function i(){let Y=!1,Re=null,se=null,ge=null,Ie=null,Ae=null,et=null,Lt=null,Dt=null;return{setTest:function(yt){Y||(yt?V(s.STENCIL_TEST):le(s.STENCIL_TEST))},setMask:function(yt){Re!==yt&&!Y&&(s.stencilMask(yt),Re=yt)},setFunc:function(yt,Sn,Pn){(se!==yt||ge!==Sn||Ie!==Pn)&&(s.stencilFunc(yt,Sn,Pn),se=yt,ge=Sn,Ie=Pn)},setOp:function(yt,Sn,Pn){(Ae!==yt||et!==Sn||Lt!==Pn)&&(s.stencilOp(yt,Sn,Pn),Ae=yt,et=Sn,Lt=Pn)},setLocked:function(yt){Y=yt},setClear:function(yt){Dt!==yt&&(s.clearStencil(yt),Dt=yt)},reset:function(){Y=!1,Re=null,se=null,ge=null,Ie=null,Ae=null,et=null,Lt=null,Dt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,T=null,w=null,S=new We(0,0,0),E=0,M=!1,b=null,R=null,z=null,C=null,N=null;const k=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let Z=null,q={};const oe=s.getParameter(s.SCISSOR_BOX),de=s.getParameter(s.VIEWPORT),he=new ct().fromArray(oe),L=new ct().fromArray(de);function D(Y,Re,se,ge){const Ie=new Uint8Array(4),Ae=s.createTexture();s.bindTexture(Y,Ae),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let et=0;et<se;et++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Re,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Ie):s.texImage2D(Re+et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ie);return Ae}const F={};F[s.TEXTURE_2D]=D(s.TEXTURE_2D,s.TEXTURE_2D,1),F[s.TEXTURE_CUBE_MAP]=D(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),F[s.TEXTURE_2D_ARRAY]=D(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),F[s.TEXTURE_3D]=D(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(s.DEPTH_TEST),o.setFunc(3),K(!1),ie(1),V(s.CULL_FACE),B(0);function V(Y){h[Y]!==!0&&(s.enable(Y),h[Y]=!0)}function le(Y){h[Y]!==!1&&(s.disable(Y),h[Y]=!1)}function ve(Y,Re){return u[Y]!==Re?(s.bindFramebuffer(Y,Re),u[Y]=Re,Y===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=Re),Y===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=Re),!0):!1}function ce(Y,Re){let se=f,ge=!1;if(Y){se=d.get(Re),se===void 0&&(se=[],d.set(Re,se));const Ie=Y.textures;if(se.length!==Ie.length||se[0]!==s.COLOR_ATTACHMENT0){for(let Ae=0,et=Ie.length;Ae<et;Ae++)se[Ae]=s.COLOR_ATTACHMENT0+Ae;se.length=Ie.length,ge=!0}}else se[0]!==s.BACK&&(se[0]=s.BACK,ge=!0);ge&&s.drawBuffers(se)}function Me(Y){return m!==Y?(s.useProgram(Y),m=Y,!0):!1}const Pe={100:s.FUNC_ADD,101:s.FUNC_SUBTRACT,102:s.FUNC_REVERSE_SUBTRACT};Pe[103]=s.MIN,Pe[104]=s.MAX;const we={200:s.ZERO,201:s.ONE,202:s.SRC_COLOR,204:s.SRC_ALPHA,210:s.SRC_ALPHA_SATURATE,208:s.DST_COLOR,206:s.DST_ALPHA,203:s.ONE_MINUS_SRC_COLOR,205:s.ONE_MINUS_SRC_ALPHA,209:s.ONE_MINUS_DST_COLOR,207:s.ONE_MINUS_DST_ALPHA,211:s.CONSTANT_COLOR,212:s.ONE_MINUS_CONSTANT_COLOR,213:s.CONSTANT_ALPHA,214:s.ONE_MINUS_CONSTANT_ALPHA};function B(Y,Re,se,ge,Ie,Ae,et,Lt,Dt,yt){if(Y===0){_===!0&&(le(s.BLEND),_=!1);return}if(_===!1&&(V(s.BLEND),_=!0),Y!==5){if(Y!==g||yt!==M){if((p!==100||v!==100)&&(s.blendEquation(s.FUNC_ADD),p=100,v=100),yt)switch(Y){case 1:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.ONE,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case 1:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case 2:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case 3:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case 4:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}y=null,x=null,T=null,w=null,S.set(0,0,0),E=0,g=Y,M=yt}return}Ie=Ie||Re,Ae=Ae||se,et=et||ge,(Re!==p||Ie!==v)&&(s.blendEquationSeparate(Pe[Re],Pe[Ie]),p=Re,v=Ie),(se!==y||ge!==x||Ae!==T||et!==w)&&(s.blendFuncSeparate(we[se],we[ge],we[Ae],we[et]),y=se,x=ge,T=Ae,w=et),(Lt.equals(S)===!1||Dt!==E)&&(s.blendColor(Lt.r,Lt.g,Lt.b,Dt),S.copy(Lt),E=Dt),g=Y,M=!1}function Ge(Y,Re){Y.side===2?le(s.CULL_FACE):V(s.CULL_FACE);let se=Y.side===1;Re&&(se=!se),K(se),Y.blending===1&&Y.transparent===!1?B(0):B(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const ge=Y.stencilWrite;a.setTest(ge),ge&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),fe(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?V(s.SAMPLE_ALPHA_TO_COVERAGE):le(s.SAMPLE_ALPHA_TO_COVERAGE)}function K(Y){b!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),b=Y)}function ie(Y){Y!==0?(V(s.CULL_FACE),Y!==R&&(Y===1?s.cullFace(s.BACK):Y===2?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):le(s.CULL_FACE),R=Y}function $(Y){Y!==z&&(O&&s.lineWidth(Y),z=Y)}function fe(Y,Re,se){Y?(V(s.POLYGON_OFFSET_FILL),(C!==Re||N!==se)&&(s.polygonOffset(Re,se),C=Re,N=se)):le(s.POLYGON_OFFSET_FILL)}function J(Y){Y?V(s.SCISSOR_TEST):le(s.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=s.TEXTURE0+k-1),Z!==Y&&(s.activeTexture(Y),Z=Y)}function A(Y,Re,se){se===void 0&&(Z===null?se=s.TEXTURE0+k-1:se=Z);let ge=q[se];ge===void 0&&(ge={type:void 0,texture:void 0},q[se]=ge),(ge.type!==Y||ge.texture!==Re)&&(Z!==se&&(s.activeTexture(se),Z=se),s.bindTexture(Y,Re||F[Y]),ge.type=Y,ge.texture=Re)}function W(){const Y=q[Z];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{s.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ae(){try{s.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Oe(){try{s.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function be(){try{s.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Le(){try{s.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Je(){try{s.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{s.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function De(){try{s.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{s.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ye(Y){he.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),he.copy(Y))}function Fe(Y){L.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),L.copy(Y))}function nt(Y,Re){let se=l.get(Re);se===void 0&&(se=new WeakMap,l.set(Re,se));let ge=se.get(Y);ge===void 0&&(ge=s.getUniformBlockIndex(Re,Y.name),se.set(Y,ge))}function Qe(Y,Re){const ge=l.get(Re).get(Y);c.get(Re)!==ge&&(s.uniformBlockBinding(Re,ge,Y.__bindingPointIndex),c.set(Re,ge))}function wt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,q={},u={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,T=null,w=null,S=new We(0,0,0),E=0,M=!1,b=null,R=null,z=null,C=null,N=null,he.set(0,0,s.canvas.width,s.canvas.height),L.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:le,bindFramebuffer:ve,drawBuffers:ce,useProgram:Me,setBlending:B,setMaterial:Ge,setFlipSided:K,setCullFace:ie,setLineWidth:$,setPolygonOffset:fe,setScissorTest:J,activeTexture:I,bindTexture:A,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:ue,texImage2D:De,texImage3D:Ke,updateUBOMapping:nt,uniformBlockBinding:Qe,texStorage2D:Je,texStorage3D:me,texSubImage2D:ae,texSubImage3D:Oe,compressedTexSubImage2D:be,compressedTexSubImage3D:Le,scissor:Ye,viewport:Fe,reset:wt}}function g1(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):Pr("canvas")}function _(I,A,W){let ee=1;const ue=J(I);if((ue.width>W||ue.height>W)&&(ee=W/Math.max(ue.width,ue.height)),ee<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ae=Math.floor(ee*ue.width),Oe=Math.floor(ee*ue.height);u===void 0&&(u=m(ae,Oe));const be=A?m(ae,Oe):u;return be.width=ae,be.height=Oe,be.getContext("2d").drawImage(I,0,0,ae,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Oe+")."),be}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(I,A,W,ee,ue=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ae=A;if(A===s.RED&&(W===s.FLOAT&&(ae=s.R32F),W===s.HALF_FLOAT&&(ae=s.R16F),W===s.UNSIGNED_BYTE&&(ae=s.R8)),A===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.R8UI),W===s.UNSIGNED_SHORT&&(ae=s.R16UI),W===s.UNSIGNED_INT&&(ae=s.R32UI),W===s.BYTE&&(ae=s.R8I),W===s.SHORT&&(ae=s.R16I),W===s.INT&&(ae=s.R32I)),A===s.RG&&(W===s.FLOAT&&(ae=s.RG32F),W===s.HALF_FLOAT&&(ae=s.RG16F),W===s.UNSIGNED_BYTE&&(ae=s.RG8)),A===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RG8UI),W===s.UNSIGNED_SHORT&&(ae=s.RG16UI),W===s.UNSIGNED_INT&&(ae=s.RG32UI),W===s.BYTE&&(ae=s.RG8I),W===s.SHORT&&(ae=s.RG16I),W===s.INT&&(ae=s.RG32I)),A===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RGB8UI),W===s.UNSIGNED_SHORT&&(ae=s.RGB16UI),W===s.UNSIGNED_INT&&(ae=s.RGB32UI),W===s.BYTE&&(ae=s.RGB8I),W===s.SHORT&&(ae=s.RGB16I),W===s.INT&&(ae=s.RGB32I)),A===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(ae=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(ae=s.RGBA16UI),W===s.UNSIGNED_INT&&(ae=s.RGBA32UI),W===s.BYTE&&(ae=s.RGBA8I),W===s.SHORT&&(ae=s.RGBA16I),W===s.INT&&(ae=s.RGBA32I)),A===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(ae=s.RGB9_E5),A===s.RGBA){const Oe=ue?Co:mt.getTransfer(ee);W===s.FLOAT&&(ae=s.RGBA32F),W===s.HALF_FLOAT&&(ae=s.RGBA16F),W===s.UNSIGNED_BYTE&&(ae=Oe===Tt?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(ae=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(ae=s.RGB5_A1)}return(ae===s.R16F||ae===s.R32F||ae===s.RG16F||ae===s.RG32F||ae===s.RGBA16F||ae===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(I,A){let W;return I?A===null||A===1014||A===1020?W=s.DEPTH24_STENCIL8:A===1015?W=s.DEPTH32F_STENCIL8:A===1012&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===1014||A===1020?W=s.DEPTH_COMPONENT24:A===1015?W=s.DEPTH_COMPONENT32F:A===1012&&(W=s.DEPTH_COMPONENT16),W}function T(I,A){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==1003&&I.minFilter!==1006?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function w(I){const A=I.target;A.removeEventListener("dispose",w),E(A),A.isVideoTexture&&h.delete(A)}function S(I){const A=I.target;A.removeEventListener("dispose",S),b(A)}function E(I){const A=n.get(I);if(A.__webglInit===void 0)return;const W=I.source,ee=d.get(W);if(ee){const ue=ee[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&M(I),Object.keys(ee).length===0&&d.delete(W)}n.remove(I)}function M(I){const A=n.get(I);s.deleteTexture(A.__webglTexture);const W=I.source,ee=d.get(W);delete ee[A.__cacheKey],o.memory.textures--}function b(I){const A=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(A.__webglFramebuffer[ee]))for(let ue=0;ue<A.__webglFramebuffer[ee].length;ue++)s.deleteFramebuffer(A.__webglFramebuffer[ee][ue]);else s.deleteFramebuffer(A.__webglFramebuffer[ee]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[ee])}else{if(Array.isArray(A.__webglFramebuffer))for(let ee=0;ee<A.__webglFramebuffer.length;ee++)s.deleteFramebuffer(A.__webglFramebuffer[ee]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ee=0;ee<A.__webglColorRenderbuffer.length;ee++)A.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[ee]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const W=I.textures;for(let ee=0,ue=W.length;ee<ue;ee++){const ae=n.get(W[ee]);ae.__webglTexture&&(s.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(W[ee])}n.remove(I)}let R=0;function z(){R=0}function C(){const I=R;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),R+=1,I}function N(I){const A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function k(I,A){const W=n.get(I);if(I.isVideoTexture&&$(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){const ee=I.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{L(W,I,A);return}}t.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+A)}function O(I,A){const W=n.get(I);if(I.version>0&&W.__version!==I.version){L(W,I,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+A)}function H(I,A){const W=n.get(I);if(I.version>0&&W.__version!==I.version){L(W,I,A);return}t.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+A)}function G(I,A){const W=n.get(I);if(I.version>0&&W.__version!==I.version){D(W,I,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+A)}const Z={1e3:s.REPEAT,1001:s.CLAMP_TO_EDGE,1002:s.MIRRORED_REPEAT},q={1003:s.NEAREST,1004:s.NEAREST_MIPMAP_NEAREST,1005:s.NEAREST_MIPMAP_LINEAR,1006:s.LINEAR,1007:s.LINEAR_MIPMAP_NEAREST,1008:s.LINEAR_MIPMAP_LINEAR},oe={512:s.NEVER,519:s.ALWAYS,513:s.LESS,515:s.LEQUAL,514:s.EQUAL,518:s.GEQUAL,516:s.GREATER,517:s.NOTEQUAL};function de(I,A){if(A.type===1015&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===1006||A.magFilter===1007||A.magFilter===1005||A.magFilter===1008||A.minFilter===1006||A.minFilter===1007||A.minFilter===1005||A.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Z[A.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Z[A.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Z[A.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,q[A.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,oe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===1003||A.minFilter!==1005&&A.minFilter!==1008||A.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,i.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(I,A){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",w));const ee=A.source;let ue=d.get(ee);ue===void 0&&(ue={},d.set(ee,ue));const ae=N(A);if(ae!==I.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ue[ae].usedTimes++;const Oe=ue[I.__cacheKey];Oe!==void 0&&(ue[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&M(A)),I.__cacheKey=ae,I.__webglTexture=ue[ae].texture}return W}function L(I,A,W){let ee=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ee=s.TEXTURE_3D);const ue=he(I,A),ae=A.source;t.bindTexture(ee,I.__webglTexture,s.TEXTURE0+W);const Oe=n.get(ae);if(ae.version!==Oe.__version||ue===!0){t.activeTexture(s.TEXTURE0+W);const be=mt.getPrimaries(mt.workingColorSpace),Le=A.colorSpace===""?null:mt.getPrimaries(A.colorSpace),Je=A.colorSpace===""||be===Le?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je);let me=_(A.image,!1,i.maxTextureSize);me=fe(A,me);const De=r.convert(A.format,A.colorSpace),Ke=r.convert(A.type);let Ye=x(A.internalFormat,De,Ke,A.colorSpace,A.isVideoTexture);de(ee,A);let Fe;const nt=A.mipmaps,Qe=A.isVideoTexture!==!0,wt=Oe.__version===void 0||ue===!0,Y=ae.dataReady,Re=T(A,me);if(A.isDepthTexture)Ye=v(A.format===1027,A.type),wt&&(Qe?t.texStorage2D(s.TEXTURE_2D,1,Ye,me.width,me.height):t.texImage2D(s.TEXTURE_2D,0,Ye,me.width,me.height,0,De,Ke,null));else if(A.isDataTexture)if(nt.length>0){Qe&&wt&&t.texStorage2D(s.TEXTURE_2D,Re,Ye,nt[0].width,nt[0].height);for(let se=0,ge=nt.length;se<ge;se++)Fe=nt[se],Qe?Y&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Fe.width,Fe.height,De,Ke,Fe.data):t.texImage2D(s.TEXTURE_2D,se,Ye,Fe.width,Fe.height,0,De,Ke,Fe.data);A.generateMipmaps=!1}else Qe?(wt&&t.texStorage2D(s.TEXTURE_2D,Re,Ye,me.width,me.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,me.width,me.height,De,Ke,me.data)):t.texImage2D(s.TEXTURE_2D,0,Ye,me.width,me.height,0,De,Ke,me.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Qe&&wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ye,nt[0].width,nt[0].height,me.depth);for(let se=0,ge=nt.length;se<ge;se++)if(Fe=nt[se],A.format!==1023)if(De!==null)if(Qe){if(Y)if(A.layerUpdates.size>0){const Ie=fl(Fe.width,Fe.height,A.format,A.type);for(const Ae of A.layerUpdates){const et=Fe.data.subarray(Ae*Ie/Fe.data.BYTES_PER_ELEMENT,(Ae+1)*Ie/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,Ae,Fe.width,Fe.height,1,De,et)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Fe.width,Fe.height,me.depth,De,Fe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,se,Ye,Fe.width,Fe.height,me.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,se,0,0,0,Fe.width,Fe.height,me.depth,De,Ke,Fe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,se,Ye,Fe.width,Fe.height,me.depth,0,De,Ke,Fe.data)}else{Qe&&wt&&t.texStorage2D(s.TEXTURE_2D,Re,Ye,nt[0].width,nt[0].height);for(let se=0,ge=nt.length;se<ge;se++)Fe=nt[se],A.format!==1023?De!==null?Qe?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,se,0,0,Fe.width,Fe.height,De,Fe.data):t.compressedTexImage2D(s.TEXTURE_2D,se,Ye,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?Y&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,Fe.width,Fe.height,De,Ke,Fe.data):t.texImage2D(s.TEXTURE_2D,se,Ye,Fe.width,Fe.height,0,De,Ke,Fe.data)}else if(A.isDataArrayTexture)if(Qe){if(wt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Re,Ye,me.width,me.height,me.depth),Y)if(A.layerUpdates.size>0){const se=fl(me.width,me.height,A.format,A.type);for(const ge of A.layerUpdates){const Ie=me.data.subarray(ge*se/me.data.BYTES_PER_ELEMENT,(ge+1)*se/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,me.width,me.height,1,De,Ke,Ie)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,De,Ke,me.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ye,me.width,me.height,me.depth,0,De,Ke,me.data);else if(A.isData3DTexture)Qe?(wt&&t.texStorage3D(s.TEXTURE_3D,Re,Ye,me.width,me.height,me.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,De,Ke,me.data)):t.texImage3D(s.TEXTURE_3D,0,Ye,me.width,me.height,me.depth,0,De,Ke,me.data);else if(A.isFramebufferTexture){if(wt)if(Qe)t.texStorage2D(s.TEXTURE_2D,Re,Ye,me.width,me.height);else{let se=me.width,ge=me.height;for(let Ie=0;Ie<Re;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,Ye,se,ge,0,De,Ke,null),se>>=1,ge>>=1}}else if(nt.length>0){if(Qe&&wt){const se=J(nt[0]);t.texStorage2D(s.TEXTURE_2D,Re,Ye,se.width,se.height)}for(let se=0,ge=nt.length;se<ge;se++)Fe=nt[se],Qe?Y&&t.texSubImage2D(s.TEXTURE_2D,se,0,0,De,Ke,Fe):t.texImage2D(s.TEXTURE_2D,se,Ye,De,Ke,Fe);A.generateMipmaps=!1}else if(Qe){if(wt){const se=J(me);t.texStorage2D(s.TEXTURE_2D,Re,Ye,se.width,se.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,Ke,me)}else t.texImage2D(s.TEXTURE_2D,0,Ye,De,Ke,me);g(A)&&p(ee),Oe.__version=ae.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function D(I,A,W){if(A.image.length!==6)return;const ee=he(I,A),ue=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+W);const ae=n.get(ue);if(ue.version!==ae.__version||ee===!0){t.activeTexture(s.TEXTURE0+W);const Oe=mt.getPrimaries(mt.workingColorSpace),be=A.colorSpace===""?null:mt.getPrimaries(A.colorSpace),Le=A.colorSpace===""||Oe===be?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);const Je=A.isCompressedTexture||A.image[0].isCompressedTexture,me=A.image[0]&&A.image[0].isDataTexture,De=[];for(let ge=0;ge<6;ge++)!Je&&!me?De[ge]=_(A.image[ge],!0,i.maxCubemapSize):De[ge]=me?A.image[ge].image:A.image[ge],De[ge]=fe(A,De[ge]);const Ke=De[0],Ye=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),nt=x(A.internalFormat,Ye,Fe,A.colorSpace),Qe=A.isVideoTexture!==!0,wt=ae.__version===void 0||ee===!0,Y=ue.dataReady;let Re=T(A,Ke);de(s.TEXTURE_CUBE_MAP,A);let se;if(Je){Qe&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,nt,Ke.width,Ke.height);for(let ge=0;ge<6;ge++){se=De[ge].mipmaps;for(let Ie=0;Ie<se.length;Ie++){const Ae=se[Ie];A.format!==1023?Ye!==null?Qe?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,Ae.width,Ae.height,Ye,Ae.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,nt,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,0,0,Ae.width,Ae.height,Ye,Fe,Ae.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie,nt,Ae.width,Ae.height,0,Ye,Fe,Ae.data)}}}else{if(se=A.mipmaps,Qe&&wt){se.length>0&&Re++;const ge=J(De[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Re,nt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(me){Qe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,De[ge].width,De[ge].height,Ye,Fe,De[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,nt,De[ge].width,De[ge].height,0,Ye,Fe,De[ge].data);for(let Ie=0;Ie<se.length;Ie++){const et=se[Ie].image[ge].image;Qe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,et.width,et.height,Ye,Fe,et.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,nt,et.width,et.height,0,Ye,Fe,et.data)}}else{Qe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ye,Fe,De[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,nt,Ye,Fe,De[ge]);for(let Ie=0;Ie<se.length;Ie++){const Ae=se[Ie];Qe?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,0,0,Ye,Fe,Ae.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ie+1,nt,Ye,Fe,Ae.image[ge])}}}g(A)&&p(s.TEXTURE_CUBE_MAP),ae.__version=ue.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function F(I,A,W,ee,ue,ae){const Oe=r.convert(W.format,W.colorSpace),be=r.convert(W.type),Le=x(W.internalFormat,Oe,be,W.colorSpace),Je=n.get(A),me=n.get(W);if(me.__renderTarget=A,!Je.__hasExternalTextures){const De=Math.max(1,A.width>>ae),Ke=Math.max(1,A.height>>ae);ue===s.TEXTURE_3D||ue===s.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Le,De,Ke,A.depth,0,Oe,be,null):t.texImage2D(ue,ae,Le,De,Ke,0,Oe,be,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ie(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,ue,me.__webglTexture,0,K(A)):(ue===s.TEXTURE_2D||ue>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,ue,me.__webglTexture,ae),t.bindFramebuffer(s.FRAMEBUFFER,null)}function V(I,A,W){if(s.bindRenderbuffer(s.RENDERBUFFER,I),A.depthBuffer){const ee=A.depthTexture,ue=ee&&ee.isDepthTexture?ee.type:null,ae=v(A.stencilBuffer,ue),Oe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=K(A);ie(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,be,ae,A.width,A.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,be,ae,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,ae,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Oe,s.RENDERBUFFER,I)}else{const ee=A.textures;for(let ue=0;ue<ee.length;ue++){const ae=ee[ue],Oe=r.convert(ae.format,ae.colorSpace),be=r.convert(ae.type),Le=x(ae.internalFormat,Oe,be,ae.colorSpace),Je=K(A);W&&ie(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Je,Le,A.width,A.height):ie(A)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Je,Le,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Le,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(I,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(A.depthTexture);ee.__renderTarget=A,(!ee.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),k(A.depthTexture,0);const ue=ee.__webglTexture,ae=K(A);if(A.depthTexture.format===1026)ie(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ue,0);else if(A.depthTexture.format===1027)ie(A)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0,ae):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ve(I){const A=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){const ee=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ee){const ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ee.removeEventListener("dispose",ue)};ee.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=ee}if(I.depthTexture&&!A.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");le(A.__webglFramebuffer,I)}else if(W){A.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[ee]),A.__webglDepthbuffer[ee]===void 0)A.__webglDepthbuffer[ee]=s.createRenderbuffer(),V(A.__webglDepthbuffer[ee],I,!1);else{const ue=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ae=A.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,ae),s.framebufferRenderbuffer(s.FRAMEBUFFER,ue,s.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),V(A.__webglDepthbuffer,I,!1);else{const ee=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ue=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ue),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,ue)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(I,A,W){const ee=n.get(I);A!==void 0&&F(ee.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&ve(I)}function Me(I){const A=I.texture,W=n.get(I),ee=n.get(A);I.addEventListener("dispose",S);const ue=I.textures,ae=I.isWebGLCubeRenderTarget===!0,Oe=ue.length>1;if(Oe||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=A.version,o.memory.textures++),ae){W.__webglFramebuffer=[];for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer[be]=[];for(let Le=0;Le<A.mipmaps.length;Le++)W.__webglFramebuffer[be][Le]=s.createFramebuffer()}else W.__webglFramebuffer[be]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){W.__webglFramebuffer=[];for(let be=0;be<A.mipmaps.length;be++)W.__webglFramebuffer[be]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Oe)for(let be=0,Le=ue.length;be<Le;be++){const Je=n.get(ue[be]);Je.__webglTexture===void 0&&(Je.__webglTexture=s.createTexture(),o.memory.textures++)}if(I.samples>0&&ie(I)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let be=0;be<ue.length;be++){const Le=ue[be];W.__webglColorRenderbuffer[be]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[be]);const Je=r.convert(Le.format,Le.colorSpace),me=r.convert(Le.type),De=x(Le.internalFormat,Je,me,Le.colorSpace,I.isXRRenderTarget===!0),Ke=K(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke,De,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+be,s.RENDERBUFFER,W.__webglColorRenderbuffer[be])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),V(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ae){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),de(s.TEXTURE_CUBE_MAP,A);for(let be=0;be<6;be++)if(A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)F(W.__webglFramebuffer[be][Le],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,Le);else F(W.__webglFramebuffer[be],I,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(A)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let be=0,Le=ue.length;be<Le;be++){const Je=ue[be],me=n.get(Je);t.bindTexture(s.TEXTURE_2D,me.__webglTexture),de(s.TEXTURE_2D,Je),F(W.__webglFramebuffer,I,Je,s.COLOR_ATTACHMENT0+be,s.TEXTURE_2D,0),g(Je)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let be=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(be=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(be,ee.__webglTexture),de(be,A),A.mipmaps&&A.mipmaps.length>0)for(let Le=0;Le<A.mipmaps.length;Le++)F(W.__webglFramebuffer[Le],I,A,s.COLOR_ATTACHMENT0,be,Le);else F(W.__webglFramebuffer,I,A,s.COLOR_ATTACHMENT0,be,0);g(A)&&p(be),t.unbindTexture()}I.depthBuffer&&ve(I)}function Pe(I){const A=I.textures;for(let W=0,ee=A.length;W<ee;W++){const ue=A[W];if(g(ue)){const ae=y(I),Oe=n.get(ue).__webglTexture;t.bindTexture(ae,Oe),p(ae),t.unbindTexture()}}}const we=[],B=[];function Ge(I){if(I.samples>0){if(ie(I)===!1){const A=I.textures,W=I.width,ee=I.height;let ue=s.COLOR_BUFFER_BIT;const ae=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Oe=n.get(I),be=A.length>1;if(be)for(let Le=0;Le<A.length;Le++)t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Le=0;Le<A.length;Le++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ue|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ue|=s.STENCIL_BUFFER_BIT)),be){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Le]);const Je=n.get(A[Le]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Je,0)}s.blitFramebuffer(0,0,W,ee,0,0,W,ee,ue,s.NEAREST),c===!0&&(we.length=0,B.length=0,we.push(s.COLOR_ATTACHMENT0+Le),I.depthBuffer&&I.resolveDepthBuffer===!1&&(we.push(ae),B.push(ae),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,B)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),be)for(let Le=0;Le<A.length;Le++){t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.RENDERBUFFER,Oe.__webglColorRenderbuffer[Le]);const Je=n.get(A[Le]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Oe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Le,s.TEXTURE_2D,Je,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const A=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function K(I){return Math.min(i.maxSamples,I.samples)}function ie(I){const A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function $(I){const A=o.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function fe(I,A){const W=I.colorSpace,ee=I.format,ue=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==yn&&W!==""&&(mt.getTransfer(W)===Tt?(ee!==1023||ue!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),A}function J(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(l.width=I.naturalWidth||I.width,l.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(l.width=I.displayWidth,l.height=I.displayHeight):(l.width=I.width,l.height=I.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=ce,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=F,this.useMultisampledRTT=ie}function v1(s,e){function t(n,i=""){let r;const o=mt.getTransfer(i);if(n===1009)return s.UNSIGNED_BYTE;if(n===1017)return s.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return s.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===1010)return s.BYTE;if(n===1011)return s.SHORT;if(n===1012)return s.UNSIGNED_SHORT;if(n===1013)return s.INT;if(n===1014)return s.UNSIGNED_INT;if(n===1015)return s.FLOAT;if(n===1016)return s.HALF_FLOAT;if(n===1021)return s.ALPHA;if(n===1022)return s.RGB;if(n===1023)return s.RGBA;if(n===1024)return s.LUMINANCE;if(n===1025)return s.LUMINANCE_ALPHA;if(n===1026)return s.DEPTH_COMPONENT;if(n===1027)return s.DEPTH_STENCIL;if(n===1028)return s.RED;if(n===1029)return s.RED_INTEGER;if(n===1030)return s.RG;if(n===1031)return s.RG_INTEGER;if(n===1033)return s.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===33776)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===33776)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===35840)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===36196||n===37492)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===37496)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===37808)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===36492)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===36492)return r.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const x1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_1=`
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

}`;class y1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Kt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new gt({vertexShader:x1,fragmentShader:_1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b1 extends ls{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const _=new y1,g=t.getContextAttributes();let p=null,y=null;const x=[],v=[],T=new _e;let w=null;const S=new xn;S.viewport=new ct;const E=new xn;E.viewport=new ct;const M=[S,E],b=new Pd;let R=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let D=x[L];return D===void 0&&(D=new ha,x[L]=D),D.getTargetRaySpace()},this.getControllerGrip=function(L){let D=x[L];return D===void 0&&(D=new ha,x[L]=D),D.getGripSpace()},this.getHand=function(L){let D=x[L];return D===void 0&&(D=new ha,x[L]=D),D.getHandSpace()};function C(L){const D=v.indexOf(L.inputSource);if(D===-1)return;const F=x[D];F!==void 0&&(F.update(L.inputSource,L.frame,l||o),F.dispatchEvent({type:L.type,data:L.inputSource}))}function N(){i.removeEventListener("select",C),i.removeEventListener("selectstart",C),i.removeEventListener("selectend",C),i.removeEventListener("squeeze",C),i.removeEventListener("squeezestart",C),i.removeEventListener("squeezeend",C),i.removeEventListener("end",N),i.removeEventListener("inputsourceschange",k);for(let L=0;L<x.length;L++){const D=v[L];D!==null&&(v[L]=null,x[L].disconnect(D))}R=null,z=null,_.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,y=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){a=L,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(L){if(i=L,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",C),i.addEventListener("selectstart",C),i.addEventListener("selectend",C),i.addEventListener("squeeze",C),i.addEventListener("squeezestart",C),i.addEventListener("squeezeend",C),i.addEventListener("end",N),i.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,V=null,le=null;g.depth&&(le=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,F=g.stencil?1027:1026,V=g.stencil?1020:1014);const ve={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(ve),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zn(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new Lo(d.textureWidth,d.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const F={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,F),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zn(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function k(L){for(let D=0;D<L.removed.length;D++){const F=L.removed[D],V=v.indexOf(F);V>=0&&(v[V]=null,x[V].disconnect(F))}for(let D=0;D<L.added.length;D++){const F=L.added[D];let V=v.indexOf(F);if(V===-1){for(let ve=0;ve<x.length;ve++)if(ve>=v.length){v.push(F),V=ve;break}else if(v[ve]===null){v[ve]=F,V=ve;break}if(V===-1)break}const le=x[V];le&&le.connect(F)}}const O=new U,H=new U;function G(L,D,F){O.setFromMatrixPosition(D.matrixWorld),H.setFromMatrixPosition(F.matrixWorld);const V=O.distanceTo(H),le=D.projectionMatrix.elements,ve=F.projectionMatrix.elements,ce=le[14]/(le[10]-1),Me=le[14]/(le[10]+1),Pe=(le[9]+1)/le[5],we=(le[9]-1)/le[5],B=(le[8]-1)/le[0],Ge=(ve[8]+1)/ve[0],K=ce*B,ie=ce*Ge,$=V/(-B+Ge),fe=$*-B;if(D.matrixWorld.decompose(L.position,L.quaternion,L.scale),L.translateX(fe),L.translateZ($),L.matrixWorld.compose(L.position,L.quaternion,L.scale),L.matrixWorldInverse.copy(L.matrixWorld).invert(),le[10]===-1)L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const J=ce+$,I=Me+$,A=K-fe,W=ie+(V-fe),ee=Pe*Me/I*J,ue=we*Me/I*J;L.projectionMatrix.makePerspective(A,W,ee,ue,J,I),L.projectionMatrixInverse.copy(L.projectionMatrix).invert()}}function Z(L,D){D===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(D.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(i===null)return;let D=L.near,F=L.far;_.texture!==null&&(_.depthNear>0&&(D=_.depthNear),_.depthFar>0&&(F=_.depthFar)),b.near=E.near=S.near=D,b.far=E.far=S.far=F,(R!==b.near||z!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,z=b.far),S.layers.mask=L.layers.mask|2,E.layers.mask=L.layers.mask|4,b.layers.mask=S.layers.mask|E.layers.mask;const V=L.parent,le=b.cameras;Z(b,V);for(let ve=0;ve<le.length;ve++)Z(le[ve],V);le.length===2?G(b,S,E):b.projectionMatrix.copy(S.projectionMatrix),q(L,b,V)};function q(L,D,F){F===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(F.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=Bs*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(L){c=L,d!==null&&(d.fixedFoveation=L),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=L)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let oe=null;function de(L,D){if(h=D.getViewerPose(l||o),m=D,h!==null){const F=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let V=!1;F.length!==b.cameras.length&&(b.cameras.length=0,V=!0);for(let ce=0;ce<F.length;ce++){const Me=F[ce];let Pe=null;if(f!==null)Pe=f.getViewport(Me);else{const B=u.getViewSubImage(d,Me);Pe=B.viewport,ce===0&&(e.setRenderTargetTextures(y,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(y))}let we=M[ce];we===void 0&&(we=new xn,we.layers.enable(ce),we.viewport=new ct,M[ce]=we),we.matrix.fromArray(Me.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Me.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),ce===0&&(b.matrix.copy(we.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),V===!0&&b.cameras.push(we)}const le=i.enabledFeatures;if(le&&le.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const ce=u.getDepthInformation(F[0]);ce&&ce.isValid&&ce.texture&&_.init(e,ce,i.renderState)}}for(let F=0;F<x.length;F++){const V=v[F],le=x[F];V!==null&&le!==void 0&&le.update(V,D,l||o)}oe&&oe(L,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),m=null}const he=new eh;he.setAnimationLoop(de),this.setAnimationLoop=function(L){oe=L},this.dispose=function(){}}}const $i=new Cn,M1=new je;function w1(s,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Cu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=e.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,$i.copy(v),$i.x*=-1,$i.y*=-1,$i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),g.envMapRotation.value.setFromMatrix4(M1.makeRotationFromEuler($i)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function S1(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=i[y.id];v===void 0&&(m(y),v=h(y),i[y.id]=v,y.addEventListener("dispose",g));const T=x.program;n.updateUBOMapping(y,T);const w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const x=u();y.__bindingPointIndex=x;const v=s.createBuffer(),T=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],v=y.uniforms,T=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,S=v.length;w<S;w++){const E=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,b=E.length;M<b;M++){const R=E[M];if(f(R,w,M,T)===!0){const z=R.__offset,C=Array.isArray(R.value)?R.value:[R.value];let N=0;for(let k=0;k<C.length;k++){const O=C[k],H=_(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,z+N,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,N),N+=H.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,v,T){const w=y.value,S=x+"_"+v;if(T[S]===void 0)return typeof w=="number"||typeof w=="boolean"?T[S]=w:T[S]=w.clone(),!0;{const E=T[S];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return T[S]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(y){const x=y.uniforms;let v=0;const T=16;for(let S=0,E=x.length;S<E;S++){const M=Array.isArray(x[S])?x[S]:[x[S]];for(let b=0,R=M.length;b<R;b++){const z=M[b],C=Array.isArray(z.value)?z.value:[z.value];for(let N=0,k=C.length;N<k;N++){const O=C[N],H=_(O),G=v%T,Z=G%H.boundary,q=G+Z;v+=Z,q!==0&&T-q<H.storage&&(v+=T-q),z.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=H.storage}}}const w=v%T;return w>0&&(v+=T-w),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class T1{constructor(e={}){const{canvas:t=jh(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=Vt;let w=0,S=0,E=null,M=-1,b=null;const R=new ct,z=new ct;let C=null;const N=new We(0);let k=0,O=t.width,H=t.height,G=1,Z=null,q=null;const oe=new ct(0,0,O,H),de=new ct(0,0,O,H);let he=!1;const L=new zo;let D=!1,F=!1;const V=new je,le=new je,ve=new U,ce=new ct,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function we(){return E===null?G:1}let B=n;function Ge(P,X){return t.getContext(P,X)}try{const P={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r175"),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),B===null){const X="webgl2";if(B=Ge(X,P),B===null)throw Ge(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let K,ie,$,fe,J,I,A,W,ee,ue,ae,Oe,be,Le,Je,me,De,Ke,Ye,Fe,nt,Qe,wt,Y;function Re(){K=new Fm(B),K.init(),Qe=new v1(B,K),ie=new Rm(B,K,e,Qe),$=new m1(B,K),ie.reverseDepthBuffer&&d&&$.buffers.depth.setReversed(!0),fe=new Bm(B),J=new n1,I=new g1(B,K,$,J,ie,Qe,fe),A=new Pm(v),W=new Nm(v),ee=new Wd(B),wt=new Am(B,ee),ue=new Um(B,ee,fe,wt),ae=new zm(B,ue,ee,fe),Ye=new Om(B,ie,I),me=new Cm(J),Oe=new t1(v,A,W,K,ie,wt,me),be=new w1(v,J),Le=new s1,Je=new u1(K),Ke=new Tm(v,A,W,$,ae,f,c),De=new d1(v,ae,ie),Y=new S1(B,fe,ie,$),Fe=new Em(B,K,fe),nt=new km(B,K,fe),fe.programs=Oe.programs,v.capabilities=ie,v.extensions=K,v.properties=J,v.renderLists=Le,v.shadowMap=De,v.state=$,v.info=fe}Re();const se=new b1(v,B);this.xr=se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=K.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=K.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(P){P!==void 0&&(G=P,this.setSize(O,H,!1))},this.getSize=function(P){return P.set(O,H)},this.setSize=function(P,X,te=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=P,H=X,t.width=Math.floor(P*G),t.height=Math.floor(X*G),te===!0&&(t.style.width=P+"px",t.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(O*G,H*G).floor()},this.setDrawingBufferSize=function(P,X,te){O=P,H=X,G=te,t.width=Math.floor(P*te),t.height=Math.floor(X*te),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(R)},this.getViewport=function(P){return P.copy(oe)},this.setViewport=function(P,X,te,Q){P.isVector4?oe.set(P.x,P.y,P.z,P.w):oe.set(P,X,te,Q),$.viewport(R.copy(oe).multiplyScalar(G).round())},this.getScissor=function(P){return P.copy(de)},this.setScissor=function(P,X,te,Q){P.isVector4?de.set(P.x,P.y,P.z,P.w):de.set(P,X,te,Q),$.scissor(z.copy(de).multiplyScalar(G).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(P){$.setScissorTest(he=P)},this.setOpaqueSort=function(P){Z=P},this.setTransparentSort=function(P){q=P},this.getClearColor=function(P){return P.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor(...arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,te=!0){let Q=0;if(P){let j=!1;if(E!==null){const ye=E.texture.format;j=ye===1033||ye===1031||ye===1029}if(j){const ye=E.texture.type,Te=ye===1009||ye===1014||ye===1012||ye===1020||ye===1017||ye===1018,Ne=Ke.getClearColor(),ze=Ke.getClearAlpha(),$e=Ne.r,Ze=Ne.g,qe=Ne.b;Te?(m[0]=$e,m[1]=Ze,m[2]=qe,m[3]=ze,B.clearBufferuiv(B.COLOR,0,m)):(_[0]=$e,_[1]=Ze,_[2]=qe,_[3]=ze,B.clearBufferiv(B.COLOR,0,_))}else Q|=B.COLOR_BUFFER_BIT}X&&(Q|=B.DEPTH_BUFFER_BIT),te&&(Q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Ke.dispose(),Le.dispose(),Je.dispose(),J.dispose(),A.dispose(),W.dispose(),ae.dispose(),wt.dispose(),Y.dispose(),Oe.dispose(),se.dispose(),se.removeEventListener("sessionstart",tr),se.removeEventListener("sessionend",ui),Tn.stop()};function ge(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const P=fe.autoReset,X=De.enabled,te=De.autoUpdate,Q=De.needsUpdate,j=De.type;Re(),fe.autoReset=P,De.enabled=X,De.autoUpdate=te,De.needsUpdate=Q,De.type=j}function Ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function et(P){const X=P.target;X.removeEventListener("dispose",et),Lt(X)}function Lt(P){Dt(P),J.remove(P)}function Dt(P){const X=J.get(P).programs;X!==void 0&&(X.forEach(function(te){Oe.releaseProgram(te)}),P.isShaderMaterial&&Oe.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,te,Q,j,ye){X===null&&(X=Me);const Te=j.isMesh&&j.matrixWorld.determinant()<0,Ne=ne(P,X,te,Q,j);$.setMaterial(Q,Te);let ze=te.index,$e=1;if(Q.wireframe===!0){if(ze=ue.getWireframeAttribute(te),ze===void 0)return;$e=2}const Ze=te.drawRange,qe=te.attributes.position;let ht=Ze.start*$e,xt=(Ze.start+Ze.count)*$e;ye!==null&&(ht=Math.max(ht,ye.start*$e),xt=Math.min(xt,(ye.start+ye.count)*$e)),ze!==null?(ht=Math.max(ht,0),xt=Math.min(xt,ze.count)):qe!=null&&(ht=Math.max(ht,0),xt=Math.min(xt,qe.count));const Ot=xt-ht;if(Ot<0||Ot===1/0)return;wt.setup(j,Q,Ne,te,ze);let Rt,dt=Fe;if(ze!==null&&(Rt=ee.get(ze),dt=nt,dt.setIndex(Rt)),j.isMesh)Q.wireframe===!0?($.setLineWidth(Q.wireframeLinewidth*we()),dt.setMode(B.LINES)):dt.setMode(B.TRIANGLES);else if(j.isLine){let Ve=Q.linewidth;Ve===void 0&&(Ve=1),$.setLineWidth(Ve*we()),j.isLineSegments?dt.setMode(B.LINES):j.isLineLoop?dt.setMode(B.LINE_LOOP):dt.setMode(B.LINE_STRIP)}else j.isPoints?dt.setMode(B.POINTS):j.isSprite&&dt.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Ao("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))dt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const Ve=j._multiDrawStarts,Gt=j._multiDrawCounts,pt=j._multiDrawCount,hn=ze?ee.get(ze).bytesPerElement:1,Ti=J.get(Q).currentProgram.getUniforms();for(let fn=0;fn<pt;fn++)Ti.setValue(B,"_gl_DrawID",fn),dt.render(Ve[fn]/hn,Gt[fn])}else if(j.isInstancedMesh)dt.renderInstances(ht,Ot,j.count);else if(te.isInstancedBufferGeometry){const Ve=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Gt=Math.min(te.instanceCount,Ve);dt.renderInstances(ht,Ot,Gt)}else dt.render(ht,Ot)};function yt(P,X,te){P.transparent===!0&&P.side===2&&P.forceSinglePass===!1?(P.side=1,P.needsUpdate=!0,Wi(P,X,te),P.side=0,P.needsUpdate=!0,Wi(P,X,te),P.side=2):Wi(P,X,te)}this.compile=function(P,X,te=null){te===null&&(te=P),p=Je.get(te),p.init(X),x.push(p),te.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),P!==te&&P.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const Q=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ye=j.material;if(ye)if(Array.isArray(ye))for(let Te=0;Te<ye.length;Te++){const Ne=ye[Te];yt(Ne,te,j),Q.add(Ne)}else yt(ye,te,j),Q.add(ye)}),p=x.pop(),Q},this.compileAsync=function(P,X,te=null){const Q=this.compile(P,X,te);return new Promise(j=>{function ye(){if(Q.forEach(function(Te){J.get(Te).currentProgram.isReady()&&Q.delete(Te)}),Q.size===0){j(P);return}setTimeout(ye,10)}K.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Sn=null;function Pn(P){Sn&&Sn(P)}function tr(){Tn.stop()}function ui(){Tn.start()}const Tn=new eh;Tn.setAnimationLoop(Pn),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(P){Sn=P,se.setAnimationLoop(P),P===null?Tn.stop():Tn.start()},se.addEventListener("sessionstart",tr),se.addEventListener("sessionend",ui),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),P.isScene===!0&&P.onBeforeRender(v,P,X,E),p=Je.get(P,x.length),p.init(X),x.push(p),le.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),L.setFromProjectionMatrix(le),F=this.localClippingEnabled,D=me.init(this.clippingPlanes,F),g=Le.get(P,y.length),g.init(),y.push(g),se.enabled===!0&&se.isPresenting===!0){const ye=v.xr.getDepthSensingMesh();ye!==null&&nr(ye,X,-1/0,v.sortObjects)}nr(P,X,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(Z,q),Pe=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Pe&&Ke.addToRenderList(g,P),this.info.render.frame++,D===!0&&me.beginShadows();const te=p.state.shadowsArray;De.render(te,P,X),D===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=g.opaque,j=g.transmissive;if(p.setupLights(),X.isArrayCamera){const ye=X.cameras;if(j.length>0)for(let Te=0,Ne=ye.length;Te<Ne;Te++){const ze=ye[Te];sr(Q,j,P,ze)}Pe&&Ke.render(P);for(let Te=0,Ne=ye.length;Te<Ne;Te++){const ze=ye[Te];ir(g,P,ze,ze.viewport)}}else j.length>0&&sr(Q,j,P,X),Pe&&Ke.render(P),ir(g,P,X);E!==null&&S===0&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),P.isScene===!0&&P.onAfterRender(v,P,X),wt.resetDefaultState(),M=-1,b=null,x.pop(),x.length>0?(p=x[x.length-1],D===!0&&me.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function nr(P,X,te,Q){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)te=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||L.intersectsSprite(P)){Q&&ce.setFromMatrixPosition(P.matrixWorld).applyMatrix4(le);const Te=ae.update(P),Ne=P.material;Ne.visible&&g.push(P,Te,Ne,te,ce.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||L.intersectsObject(P))){const Te=ae.update(P),Ne=P.material;if(Q&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ce.copy(P.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),ce.copy(Te.boundingSphere.center)),ce.applyMatrix4(P.matrixWorld).applyMatrix4(le)),Array.isArray(Ne)){const ze=Te.groups;for(let $e=0,Ze=ze.length;$e<Ze;$e++){const qe=ze[$e],ht=Ne[qe.materialIndex];ht&&ht.visible&&g.push(P,Te,ht,te,ce.z,qe)}}else Ne.visible&&g.push(P,Te,Ne,te,ce.z,null)}}const ye=P.children;for(let Te=0,Ne=ye.length;Te<Ne;Te++)nr(ye[Te],X,te,Q)}function ir(P,X,te,Q){const j=P.opaque,ye=P.transmissive,Te=P.transparent;p.setupLightsView(te),D===!0&&me.setGlobalState(v.clippingPlanes,te),Q&&$.viewport(R.copy(Q)),j.length>0&&Hi(j,X,te),ye.length>0&&Hi(ye,X,te),Te.length>0&&Hi(Te,X,te),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function sr(P,X,te,Q){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new zn(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const ye=p.state.transmissionRenderTarget[Q.id],Te=Q.viewport||R;ye.setSize(Te.z*v.transmissionResolutionScale,Te.w*v.transmissionResolutionScale);const Ne=v.getRenderTarget();v.setRenderTarget(ye),v.getClearColor(N),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear(),Pe&&Ke.render(te);const ze=v.toneMapping;v.toneMapping=0;const $e=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),D===!0&&me.setGlobalState(v.clippingPlanes,Q),Hi(P,te,Q),I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye),K.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let qe=0,ht=X.length;qe<ht;qe++){const xt=X[qe],Ot=xt.object,Rt=xt.geometry,dt=xt.material,Ve=xt.group;if(dt.side===2&&Ot.layers.test(Q.layers)){const Gt=dt.side;dt.side=1,dt.needsUpdate=!0,Hr(Ot,te,Q,Rt,dt,Ve),dt.side=Gt,dt.needsUpdate=!0,Ze=!0}}Ze===!0&&(I.updateMultisampleRenderTarget(ye),I.updateRenderTargetMipmap(ye))}v.setRenderTarget(Ne),v.setClearColor(N,k),$e!==void 0&&(Q.viewport=$e),v.toneMapping=ze}function Hi(P,X,te){const Q=X.isScene===!0?X.overrideMaterial:null;for(let j=0,ye=P.length;j<ye;j++){const Te=P[j],Ne=Te.object,ze=Te.geometry,$e=Te.group;let Ze=Te.material;Ze.allowOverride===!0&&Q!==null&&(Ze=Q),Ne.layers.test(te.layers)&&Hr(Ne,X,te,ze,Ze,$e)}}function Hr(P,X,te,Q,j,ye){P.onBeforeRender(v,X,te,Q,j,ye),P.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(v,X,te,Q,P,ye),j.transparent===!0&&j.side===2&&j.forceSinglePass===!1?(j.side=1,j.needsUpdate=!0,v.renderBufferDirect(te,X,Q,j,P,ye),j.side=0,j.needsUpdate=!0,v.renderBufferDirect(te,X,Q,j,P,ye),j.side=2):v.renderBufferDirect(te,X,Q,j,P,ye),P.onAfterRender(v,X,te,Q,j,ye)}function Wi(P,X,te){X.isScene!==!0&&(X=Me);const Q=J.get(P),j=p.state.lights,ye=p.state.shadowsArray,Te=j.state.version,Ne=Oe.getParameters(P,j.state,ye,X,te),ze=Oe.getProgramCacheKey(Ne);let $e=Q.programs;Q.environment=P.isMeshStandardMaterial?X.environment:null,Q.fog=X.fog,Q.envMap=(P.isMeshStandardMaterial?W:A).get(P.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,$e===void 0&&(P.addEventListener("dispose",et),$e=new Map,Q.programs=$e);let Ze=$e.get(ze);if(Ze!==void 0){if(Q.currentProgram===Ze&&Q.lightsStateVersion===Te)return or(P,Ne),Ze}else Ne.uniforms=Oe.getUniforms(P),P.onBeforeCompile(Ne,v),Ze=Oe.acquireProgram(Ne,ze),$e.set(ze,Ze),Q.uniforms=Ne.uniforms;const qe=Q.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(qe.clippingPlanes=me.uniform),or(P,Ne),Q.needsLights=ke(P),Q.lightsStateVersion=Te,Q.needsLights&&(qe.ambientLightColor.value=j.state.ambient,qe.lightProbe.value=j.state.probe,qe.directionalLights.value=j.state.directional,qe.directionalLightShadows.value=j.state.directionalShadow,qe.spotLights.value=j.state.spot,qe.spotLightShadows.value=j.state.spotShadow,qe.rectAreaLights.value=j.state.rectArea,qe.ltc_1.value=j.state.rectAreaLTC1,qe.ltc_2.value=j.state.rectAreaLTC2,qe.pointLights.value=j.state.point,qe.pointLightShadows.value=j.state.pointShadow,qe.hemisphereLights.value=j.state.hemi,qe.directionalShadowMap.value=j.state.directionalShadowMap,qe.directionalShadowMatrix.value=j.state.directionalShadowMatrix,qe.spotShadowMap.value=j.state.spotShadowMap,qe.spotLightMatrix.value=j.state.spotLightMatrix,qe.spotLightMap.value=j.state.spotLightMap,qe.pointShadowMap.value=j.state.pointShadowMap,qe.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=Ze,Q.uniformsList=null,Ze}function rr(P){if(P.uniformsList===null){const X=P.currentProgram.getUniforms();P.uniformsList=Eo.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function or(P,X){const te=J.get(P);te.outputColorSpace=X.outputColorSpace,te.batching=X.batching,te.batchingColor=X.batchingColor,te.instancing=X.instancing,te.instancingColor=X.instancingColor,te.instancingMorph=X.instancingMorph,te.skinning=X.skinning,te.morphTargets=X.morphTargets,te.morphNormals=X.morphNormals,te.morphColors=X.morphColors,te.morphTargetsCount=X.morphTargetsCount,te.numClippingPlanes=X.numClippingPlanes,te.numIntersection=X.numClipIntersection,te.vertexAlphas=X.vertexAlphas,te.vertexTangents=X.vertexTangents,te.toneMapping=X.toneMapping}function ne(P,X,te,Q,j){X.isScene!==!0&&(X=Me),I.resetTextureUnits();const ye=X.fog,Te=Q.isMeshStandardMaterial?X.environment:null,Ne=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:yn,ze=(Q.isMeshStandardMaterial?W:A).get(Q.envMap||Te),$e=Q.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Ze=!!te.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),qe=!!te.morphAttributes.position,ht=!!te.morphAttributes.normal,xt=!!te.morphAttributes.color;let Ot=0;Q.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ot=v.toneMapping);const Rt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,dt=Rt!==void 0?Rt.length:0,Ve=J.get(Q),Gt=p.state.lights;if(D===!0&&(F===!0||P!==b)){const dn=P===b&&Q.id===M;me.setState(Q,P,dn)}let pt=!1;Q.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Gt.state.version||Ve.outputColorSpace!==Ne||j.isBatchedMesh&&Ve.batching===!1||!j.isBatchedMesh&&Ve.batching===!0||j.isBatchedMesh&&Ve.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ve.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ve.instancing===!1||!j.isInstancedMesh&&Ve.instancing===!0||j.isSkinnedMesh&&Ve.skinning===!1||!j.isSkinnedMesh&&Ve.skinning===!0||j.isInstancedMesh&&Ve.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ve.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ve.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ve.instancingMorph===!1&&j.morphTexture!==null||Ve.envMap!==ze||Q.fog===!0&&Ve.fog!==ye||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==me.numPlanes||Ve.numIntersection!==me.numIntersection)||Ve.vertexAlphas!==$e||Ve.vertexTangents!==Ze||Ve.morphTargets!==qe||Ve.morphNormals!==ht||Ve.morphColors!==xt||Ve.toneMapping!==Ot||Ve.morphTargetsCount!==dt)&&(pt=!0):(pt=!0,Ve.__version=Q.version);let hn=Ve.currentProgram;pt===!0&&(hn=Wi(Q,X,j));let Ti=!1,fn=!1,Ai=!1;const ft=hn.getUniforms(),sn=Ve.uniforms;if($.useProgram(hn.program)&&(Ti=!0,fn=!0,Ai=!0),Q.id!==M&&(M=Q.id,fn=!0),Ti||b!==P){$.buffers.depth.getReversed()?(V.copy(P.projectionMatrix),Zh(V),$h(V),ft.setValue(B,"projectionMatrix",V)):ft.setValue(B,"projectionMatrix",P.projectionMatrix),ft.setValue(B,"viewMatrix",P.matrixWorldInverse);const bn=ft.map.cameraPosition;bn!==void 0&&bn.setValue(B,ve.setFromMatrixPosition(P.matrixWorld)),ie.logarithmicDepthBuffer&&ft.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ft.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),b!==P&&(b=P,fn=!0,Ai=!0)}if(j.isSkinnedMesh){ft.setOptional(B,j,"bindMatrix"),ft.setOptional(B,j,"bindMatrixInverse");const dn=j.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ft.setValue(B,"boneTexture",dn.boneTexture,I))}j.isBatchedMesh&&(ft.setOptional(B,j,"batchingTexture"),ft.setValue(B,"batchingTexture",j._matricesTexture,I),ft.setOptional(B,j,"batchingIdTexture"),ft.setValue(B,"batchingIdTexture",j._indirectTexture,I),ft.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&ft.setValue(B,"batchingColorTexture",j._colorsTexture,I));const In=te.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ye.update(j,te,hn),(fn||Ve.receiveShadow!==j.receiveShadow)&&(Ve.receiveShadow=j.receiveShadow,ft.setValue(B,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(sn.envMap.value=ze,sn.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&X.environment!==null&&(sn.envMapIntensity.value=X.environmentIntensity),fn&&(ft.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ve.needsLights&&Se(sn,Ai),ye&&Q.fog===!0&&be.refreshFogUniforms(sn,ye),be.refreshMaterialUniforms(sn,Q,G,H,p.state.transmissionRenderTarget[P.id]),Eo.upload(B,rr(Ve),sn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Eo.upload(B,rr(Ve),sn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ft.setValue(B,"center",j.center),ft.setValue(B,"modelViewMatrix",j.modelViewMatrix),ft.setValue(B,"normalMatrix",j.normalMatrix),ft.setValue(B,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const dn=Q.uniformsGroups;for(let bn=0,Xo=dn.length;bn<Xo;bn++){const Xi=dn[bn];Y.update(Xi,hn),Y.bind(Xi,hn)}}return hn}function Se(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function ke(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(P,X,te){const Q=J.get(P);Q.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),J.get(P.texture).__webglTexture=X,J.get(P.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:te,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){const te=J.get(P);te.__webglFramebuffer=X,te.__useDefaultFramebuffer=X===void 0};const ut=B.createFramebuffer();this.setRenderTarget=function(P,X=0,te=0){E=P,w=X,S=te;let Q=!0,j=null,ye=!1,Te=!1;if(P){const ze=J.get(P);if(ze.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(B.FRAMEBUFFER,null),Q=!1;else if(ze.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(ze.__hasExternalTextures)I.rebindTextures(P,J.get(P.texture).__webglTexture,J.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const qe=P.depthTexture;if(ze.__boundDepthTexture!==qe){if(qe!==null&&J.has(qe)&&(P.width!==qe.image.width||P.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const $e=P.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Te=!0);const Ze=J.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ze[X])?j=Ze[X][te]:j=Ze[X],ye=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?j=J.get(P).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[te]:j=Ze,R.copy(P.viewport),z.copy(P.scissor),C=P.scissorTest}else R.copy(oe).multiplyScalar(G).floor(),z.copy(de).multiplyScalar(G).floor(),C=he;if(te!==0&&(j=ut),$.bindFramebuffer(B.FRAMEBUFFER,j)&&Q&&$.drawBuffers(P,j),$.viewport(R),$.scissor(z),$.setScissorTest(C),ye){const ze=J.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,ze.__webglTexture,te)}else if(Te){const ze=J.get(P.texture),$e=X;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ze.__webglTexture,te,$e)}else if(P!==null&&te!==0){const ze=J.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ze.__webglTexture,te)}M=-1},this.readRenderTargetPixels=function(P,X,te,Q,j,ye,Te){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=J.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne){$.bindFramebuffer(B.FRAMEBUFFER,Ne);try{const ze=P.texture,$e=ze.format,Ze=ze.type;if(!ie.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-Q&&te>=0&&te<=P.height-j&&B.readPixels(X,te,Q,j,Qe.convert($e),Qe.convert(Ze),ye)}finally{const ze=E!==null?J.get(E).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(P,X,te,Q,j,ye,Te){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=J.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Te!==void 0&&(Ne=Ne[Te]),Ne)if(X>=0&&X<=P.width-Q&&te>=0&&te<=P.height-j){$.bindFramebuffer(B.FRAMEBUFFER,Ne);const ze=P.texture,$e=ze.format,Ze=ze.type;if(!ie.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.bufferData(B.PIXEL_PACK_BUFFER,ye.byteLength,B.STREAM_READ),B.readPixels(X,te,Q,j,Qe.convert($e),Qe.convert(Ze),0);const ht=E!==null?J.get(E).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,ht);const xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Kh(B,xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,qe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ye),B.deleteBuffer(qe),B.deleteSync(xt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,te=0){const Q=Math.pow(2,-te),j=Math.floor(P.image.width*Q),ye=Math.floor(P.image.height*Q),Te=X!==null?X.x:0,Ne=X!==null?X.y:0;I.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,te,0,0,Te,Ne,j,ye),$.unbindTexture()};const vt=B.createFramebuffer(),an=B.createFramebuffer();this.copyTextureToTexture=function(P,X,te=null,Q=null,j=0,ye=null){ye===null&&(j!==0?(Ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let Te,Ne,ze,$e,Ze,qe,ht,xt,Ot;const Rt=P.isCompressedTexture?P.mipmaps[ye]:P.image;if(te!==null)Te=te.max.x-te.min.x,Ne=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,$e=te.min.x,Ze=te.min.y,qe=te.isBox3?te.min.z:0;else{const In=Math.pow(2,-j);Te=Math.floor(Rt.width*In),Ne=Math.floor(Rt.height*In),P.isDataArrayTexture?ze=Rt.depth:P.isData3DTexture?ze=Math.floor(Rt.depth*In):ze=1,$e=0,Ze=0,qe=0}Q!==null?(ht=Q.x,xt=Q.y,Ot=Q.z):(ht=0,xt=0,Ot=0);const dt=Qe.convert(X.format),Ve=Qe.convert(X.type);let Gt;X.isData3DTexture?(I.setTexture3D(X,0),Gt=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),Gt=B.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),Gt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const pt=B.getParameter(B.UNPACK_ROW_LENGTH),hn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Ti=B.getParameter(B.UNPACK_SKIP_PIXELS),fn=B.getParameter(B.UNPACK_SKIP_ROWS),Ai=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(B.UNPACK_SKIP_IMAGES,qe);const ft=P.isDataArrayTexture||P.isData3DTexture,sn=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){const In=J.get(P),dn=J.get(X),bn=J.get(In.__renderTarget),Xo=J.get(dn.__renderTarget);$.bindFramebuffer(B.READ_FRAMEBUFFER,bn.__webglFramebuffer),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,Xo.__webglFramebuffer);for(let Xi=0;Xi<ze;Xi++)ft&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(P).__webglTexture,j,qe+Xi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,J.get(X).__webglTexture,ye,Ot+Xi)),B.blitFramebuffer($e,Ze,Te,Ne,ht,xt,Te,Ne,B.DEPTH_BUFFER_BIT,B.NEAREST);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||J.has(P)){const In=J.get(P),dn=J.get(X);$.bindFramebuffer(B.READ_FRAMEBUFFER,vt),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,an);for(let bn=0;bn<ze;bn++)ft?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,In.__webglTexture,j,qe+bn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,In.__webglTexture,j),sn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,dn.__webglTexture,ye,Ot+bn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,dn.__webglTexture,ye),j!==0?B.blitFramebuffer($e,Ze,Te,Ne,ht,xt,Te,Ne,B.COLOR_BUFFER_BIT,B.NEAREST):sn?B.copyTexSubImage3D(Gt,ye,ht,xt,Ot+bn,$e,Ze,Te,Ne):B.copyTexSubImage2D(Gt,ye,ht,xt,$e,Ze,Te,Ne);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else sn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(Gt,ye,ht,xt,Ot,Te,Ne,ze,dt,Ve,Rt.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,ye,ht,xt,Ot,Te,Ne,ze,dt,Rt.data):B.texSubImage3D(Gt,ye,ht,xt,Ot,Te,Ne,ze,dt,Ve,Rt):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ye,ht,xt,Te,Ne,dt,Ve,Rt.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ye,ht,xt,Rt.width,Rt.height,dt,Rt.data):B.texSubImage2D(B.TEXTURE_2D,ye,ht,xt,Te,Ne,dt,Ve,Rt);B.pixelStorei(B.UNPACK_ROW_LENGTH,pt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,hn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Ti),B.pixelStorei(B.UNPACK_SKIP_ROWS,fn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ai),ye===0&&X.generateMipmaps&&B.generateMipmap(Gt),$.unbindTexture()},this.copyTextureToTexture3D=function(P,X,te=null,Q=null,j=0){return Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,X,te,Q,j)},this.initRenderTarget=function(P){J.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),$.unbindTexture()},this.resetState=function(){w=0,S=0,E=null,$.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}function rh(s,e=!1){const t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new rt;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0;const u=[];for(let d=0;d<s.length;++d){const f=s[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in r){const u=kl(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<o[h].length;++_)f.push(o[h][_][d]);const m=kl(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function kl(s){let e,t,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new at(o,t,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const _=h.getComponent(d,m);a.setComponent(d+u,m,_)}}else o.set(h.array,c);c+=h.count*t}return i!==void 0&&(a.gpuType=i),a}function Bl(s,e){if(e===0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===2||e===1){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===2)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class A1 extends $s{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new I1(t)}),this.register(function(t){return new L1(t)}),this.register(function(t){return new G1(t)}),this.register(function(t){return new V1(t)}),this.register(function(t){return new H1(t)}),this.register(function(t){return new N1(t)}),this.register(function(t){return new F1(t)}),this.register(function(t){return new U1(t)}),this.register(function(t){return new k1(t)}),this.register(function(t){return new P1(t)}),this.register(function(t){return new B1(t)}),this.register(function(t){return new D1(t)}),this.register(function(t){return new z1(t)}),this.register(function(t){return new O1(t)}),this.register(function(t){return new R1(t)}),this.register(function(t){return new W1(t)}),this.register(function(t){return new X1(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Ar.extractUrlBase(e);o=Ar.resolveURL(l,this.path)}else o=Ar.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ku(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===oh){try{o[lt.KHR_BINARY_GLTF]=new q1(e)}catch(u){i&&i(u);return}r=JSON.parse(o[lt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new rv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case lt.KHR_MATERIALS_UNLIT:o[u]=new C1;break;case lt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Y1(r,this.dracoLoader);break;case lt.KHR_TEXTURE_TRANSFORM:o[u]=new j1;break;case lt.KHR_MESH_QUANTIZATION:o[u]=new K1;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function E1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const lt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class R1{constructor(e){this.parser=e,this.name=lt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new We(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],yn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new $u(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ed(h),l.distance=u;break;case"spot":l=new Zu(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),_i(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class C1{constructor(){this.name=lt.KHR_MATERIALS_UNLIT}getMaterialType(){return Rn}extendParams(e,t,n){const i=[];e.color=new We(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],yn),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Vt))}return Promise.all(i)}}class P1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class I1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new _e(a,a)}return Promise.all(r)}}class L1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class D1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class N1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],yn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Vt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class F1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class U1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],yn),Promise.all(r)}}class k1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class B1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],yn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Vt)),Promise.all(r)}}class O1{constructor(e){this.parser=e,this.name=lt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class z1{constructor(e){this.parser=e,this.name=lt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:li}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class G1{constructor(e){this.parser=e,this.name=lt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class V1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class H1{constructor(e){this.parser=e,this.name=lt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class W1{constructor(e){this.name=lt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class X1{constructor(e){this.name=lt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Fn.TRIANGLES&&l.mode!==Fn.TRIANGLE_STRIP&&l.mode!==Fn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const m of u){const _=new je,g=new U,p=new _n,y=new U(1,1,1),x=new Zn(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,_.compose(g,p,y));for(const v in c)if(v==="_COLOR_0"){const T=c[v];x.instanceColor=new zs(T.array,T.itemSize,T.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);Mt.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const oh="glTF",mr=12,Ol={JSON:1313821514,BIN:5130562};class q1{constructor(e){this.name=lt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,mr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==oh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-mr,r=new DataView(e,mr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Ol.JSON){const l=new Uint8Array(e,mr+o,a);this.content=n.decode(l)}else if(c===Ol.BIN){const l=mr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Y1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=lt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Wa[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Wa[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ds[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}u(f)},a,l,yn,d)})})}}class j1{constructor(){this.name=lt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class K1{constructor(){this.name=lt.KHR_MESH_QUANTIZATION}}class ah extends zr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,_=m-l,g=-2*f+3*d,p=f-d,y=1-g,x=p-d+u;for(let v=0;v!==a;v++){const T=o[_+v+a],w=o[_+v+c]*h,S=o[m+v+a],E=o[m+v]*h;r[v]=y*T+x*w+g*S+p*E}return r}}const Z1=new _n;class $1 extends ah{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return Z1.fromArray(r).normalize().toArray(r),r}}const Fn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ds={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},zl={9728:1003,9729:1006,9984:1004,9985:1007,9986:1005,9987:1008},Gl={33071:1001,33648:1002,10497:1e3},Ea={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wa={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J1={CUBICSPLINE:void 0,LINEAR:2301,STEP:2300},Ra={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Q1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Pt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),s.DefaultMaterial}function Ji(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function _i(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ev(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function tv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nv(s){let e;const t=s.extensions&&s.extensions[lt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ca(t.attributes):e=s.indices+":"+Ca(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Ca(s.targets[n]);return e}function Ca(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Xa(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const sv=new je;class rv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new E1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new wd(this.options.manager):this.textureLoader=new Cd(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ku(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ji(r,a,i),_i(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[lt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(Ar.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ea[i.type],a=Ds[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new at(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Ea[i.type],l=Ds[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==u){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=t.cache.get(y);x||(_=new l(a,p*f,i.count*f/h),x=new wf(_,f/h),t.cache.add(y,x)),g=new Qa(x,c,d%f/h,m)}else a===null?_=new l(i.count*c):_=new l(a,d,i.count*c),g=new at(_,c,m);if(i.sparse!==void 0){const p=Ea.SCALAR,y=Ds[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,T=new y(o[1],x,i.sparse.count*p),w=new l(o[2],v,i.sparse.count*c);a!==null&&(g=new at(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let S=0,E=T.length;S<E;S++){const M=T[S];if(g.setX(M,w[S*c]),c>=2&&g.setY(M,w[S*c+1]),c>=3&&g.setZ(M,w[S*c+2]),c>=4&&g.setW(M,w[S*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=zl[d.magFilter]||1006,h.minFilter=zl[d.minFilter]||1008,h.wrapS=Gl[d.wrapS]||1e3,h.wrapT=Gl[d.wrapT]||1e3,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==1003&&h.minFilter!==1006,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(_){const g=new Kt(_);g.needsUpdate=!0,d(g)}),t.load(Ar.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),_i(u,o),u.userData.mimeType=o.mimeType||iv(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[lt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[lt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[lt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Fu,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Nu,Kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Pt}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[lt.KHR_MATERIALS_UNLIT]){const u=i[lt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],yn),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Vt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=2);const h=r.alphaMode||Ra.OPAQUE;if(h===Ra.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ra.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new _e(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Rn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rn){const u=r.emissiveFactor;a.emissive=new We().setRGB(u[0],u[1],u[2],yn)}return r.emissiveTexture!==void 0&&o!==Rn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Vt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),_i(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ji(i,u,r),u})}createUniqueName(e){const t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[lt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vl(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=nv(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[lt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Vl(new rt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Q1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const _=h[f],g=o[f];let p;const y=l[f];if(g.mode===Fn.TRIANGLES||g.mode===Fn.TRIANGLE_STRIP||g.mode===Fn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new ec(_,y):new Xe(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Fn.TRIANGLE_STRIP?p.geometry=Bl(p.geometry,1):g.mode===Fn.TRIANGLE_FAN&&(p.geometry=Bl(p.geometry,2));else if(g.mode===Fn.LINES)p=new Cf(_,y);else if(g.mode===Fn.LINE_STRIP)p=new nc(_,y);else if(g.mode===Fn.LINE_LOOP)p=new Pf(_,y);else if(g.mode===Fn.POINTS)p=new Si(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&tv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),_i(p,r),g.extensions&&Ji(i,p,g),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ji(i,u[0],r),u[0];const d=new Et;r.extensions&&Ji(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new xn(Yh.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new lc(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),_i(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new je;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Oo(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],_=u[3],g=u[4],p=[];for(let y=0,x=d.length;y<x;y++){const v=d[y],T=f[y],w=m[y],S=_[y],E=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const M=n._createAnimationTracks(v,T,w,S,E);if(M)for(let b=0;b<M.length;b++)p.push(M[b])}return new Xs(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,sv)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new tc:l.length>1?h=new Et:l.length===1?h=l[0]:h=new Mt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),_i(h,r),r.extensions&&Ji(n,h,r),r.matrix!==void 0){const u=new je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Et;n.name&&(r.name=i.createUniqueName(n.name)),_i(r,n),n.extensions&&Ji(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof Kn||d instanceof Kt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Di[r.path]===Di.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Di[r.path]){case Di.weights:l=Vs;break;case Di.rotation:l=Hs;break;case Di.translation:case Di.scale:l=Ws;break;default:switch(n.itemSize){case 1:l=Vs;break;case 2:case 3:default:l=Ws;break}break}const h=i.interpolation!==void 0?J1[i.interpolation]:2301,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const m=new l(c[d]+"."+Di[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Xa(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Hs?$1:ah;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function ov(s,e,t){const n=e.attributes,i=new oi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){const h=Xa(Ds[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new U,c=new U;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=Xa(Ds[d.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new ai;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Vl(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=Wa[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return mt.workingColorSpace!==yn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),_i(s,e),ov(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?ev(s,e.targets,t):s})}const av={bouncedLight:!0,flashlight:!1,reflections:!0,haze:!0,grain:!0,cameraMotion:!0,aa:!0,nativeResolution:!1,sdfGrooves:!0,sdfCliffs:!0};function Pa(s=2){return new Promise(e=>{let t=Math.max(1,s);const n=()=>{t-=1,t<=0?e():requestAnimationFrame(n)};requestAnimationFrame(n)})}function cv(s){const e=new Uint8Array(s);let t="";const n=32768;for(let i=0;i<e.length;i+=n)t+=String.fromCharCode(...e.subarray(i,i+n));return btoa(t)}function lv(s,e){if(typeof document>"u")return null;const t=document.createElement("div");t.id="dimillian-director-hud",t.style.cssText=["position:fixed","top:12px","right:12px","z-index:99999","width:min(280px,calc(100vw - 60px));max-height:calc(100vh - 60px);overflow:auto","padding:16px","border-radius:10px","background:rgba(15,31,48,0.92)","backdrop-filter:blur(8px)","color:#eef2f7","font:12px/1.45 ui-monospace,SFMono-Regular,Menlo,monospace","box-shadow:0 8px 24px rgba(0,0,0,0.45)","border:1px solid rgba(255,255,255,0.12)","user-select:none"].join(";");const n=document.createElement("div");n.style.cssText="font:600 11px system-ui;color:#e1bd83;letter-spacing:.16em;margin-bottom:10px",n.textContent="雪境   /   导演面板";const i=document.createElement("div");i.style.cssText="margin-bottom:8px;white-space:pre-line;color:#bad5cf;";const r=document.createElement("select");r.style.cssText="width:100%;margin:4px 0 10px;padding:7px;border-radius:5px;background:#1a3436;color:#fff;border:1px solid #353f52;",r.setAttribute("aria-label","切换机位");const o={summit:"檐下出发",slalom:"大回转旗门",canyon:"天然 U 谷",fork:"双线选择",ice_arch:"冰洞入口",ice_exit:"冰川出口",bridge:"雪桥起跑",bridge_air:"峡谷飞跃",snowpark:"特技公园",rail:"彩虹磨杆",park_air:"连跳腾空",village:"灯火雪村",finish:"终点冲刺",summit_drop:"山顶俯冲",underfoot:"回望双轨",forest:"雪松林弯",jump:"跳台坡唇",airborne:"越过林海",approach:"准备进屋",soup_cabin:"大肥鱼热汤屋"};for(const x of e){const v=document.createElement("option");v.value=x.name,v.textContent=`${o[x.name]??x.name}   /   ${x.name}`,r.appendChild(v)}r.addEventListener("change",()=>{s.teleport(r.value),r.blur()});const a=document.createElement("div");a.style.cssText="display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-bottom:8px;";const c=new Map;for(const[x,v]of[["bouncedLight","反弹光   G"],["flashlight","手电筒   F"],["sdfGrooves","雪板凹痕"],["sdfCliffs","远景岩壁"],["reflections","雪面反光"],["haze","山谷薄雾"],["aa","边缘抗锯齿"],["grain","胶片颗粒"],["cameraMotion","随身镜头"],["nativeResolution","原生像素"]]){const T=document.createElement("button");T.type="button",T.style.cssText="padding:7px 9px;border-radius:5px;border:1px solid rgba(255,255,255,0.16);cursor:pointer;font:12px system-ui;text-align:left;",T.addEventListener("click",()=>{const w=s.getToggles()[x];s.setToggle(x,!w),p()}),T.dataset.label=v,c.set(x,T),a.appendChild(T)}const l=document.createElement("div");l.style.cssText="display:flex;align-items:center;gap:6px;margin-bottom:8px;";const h=document.createElement("span");h.textContent="Exp +0.00";const u=document.createElement("input");u.type="range",u.min="-1.5",u.max="1.5",u.step="0.05",u.value="0",u.style.cssText="accent-color:#e3c189;min-width:0;flex:1",u.setAttribute("aria-label","曝光补偿"),u.addEventListener("input",()=>{const x=Number(u.value);s.setExposureBias(x),h.textContent=`Exp ${x>=0?"+":""}${x.toFixed(2)}`}),l.append(h,u);const d=document.createElement("button");d.type="button",d.textContent="拍摄 4K 并复制机位    P",d.style.cssText="width:100%;padding:9px;border-radius:5px;border:none;background:#e5c18c;color:#142525;cursor:pointer;font:600 13px system-ui;",d.addEventListener("click",()=>{s.captureCleanPhoto({download:!0,copyPose:!0})});const f=document.createElement("div");f.textContent="方向键滑行 · 空格跳跃 · V 跟拍 · H 收起",f.style.cssText="margin-top:6px;font-size:10px;color:#8e9ab0;";const m=document.createElement("div");m.style.cssText="position:fixed;bottom:16px;right:16px;z-index:100000;padding:7px 11px;border-radius:8px;background:rgba(15,20,28,0.9);color:#b7f0c8;font:12px ui-monospace,monospace;display:none;",t.append(n,i,r,a,l,d,f),document.body.append(t,m);let _=!1;t.style.display="none";let g=null;const p=()=>{if(!_)return;const x=s.getTelemetry(),v=s.getToggles(),T=s.getExposureBias();u.value=String(T),h.textContent=`EV ${T>=0?"+":""}${T.toFixed(2)}`,i.textContent=`${x.room}   ·   ${x.renderWidth} × ${x.renderHeight}
${x.drawCalls} draws  ·  ${x.triangles.toLocaleString()} tris  ·  ${x.distanceM.toFixed(0)} m
${x.speedKmh.toFixed(1)} km/h  ·  ${x.grounded?"贴雪":"腾空 "+Math.round(x.airborneMs)+" ms"}  ·  刃声 ${x.frictionGain.toFixed(3)}
POSE: (${x.pose.x.toFixed(2)}, ${x.pose.y.toFixed(2)}, ${x.pose.z.toFixed(2)})`;for(const[w,S]of c){const E=!!v[w];S.textContent=`${E?"●":"○"} ${S.dataset.label}`,S.setAttribute("aria-pressed",String(E)),S.style.background=E?"rgba(93,178,155,0.22)":"rgba(255,255,255,0.06)",S.style.color=E?"#d5ffe3":"#9aa4b5"}},y=window.setInterval(p,400);return t.addEventListener("remove",()=>window.clearInterval(y)),p(),{setVisible(x){_=x,document.body.classList.toggle("directing",x),t.style.display=x?"block":"none",x&&p()},select:x=>{r.value=x},isVisible:()=>_,flashToast(x){m.textContent=x,m.style.display="block",g!==null&&window.clearTimeout(g),g=window.setTimeout(()=>{m.style.display="none"},2200)},refresh:p}}function uv(s){var h;const e=new Map;for(const u of s.views)e.set(u.name,u);const t={...av},{hooks:n}=s;let i=0,r=null,o=null;const a=(u,d)=>(t[u]=!!d,n.onToggle(u,t[u]),n.renderNow(),o==null||o.refresh(),t[u]),c={version:"2.0.0",listViews:()=>s.views.map(u=>u.name),getViewSpecs:()=>s.views.map(u=>({...u,pose:{...u.pose}})),async teleport(u){const d=e.get(u);if(!d)throw new Error(`[dimillian-probe] Unknown view: "${u}". Available: ${[...e.keys()].join(", ")}`);n.applyPose(d.pose,d.fov,d.name),o==null||o.select(d.name),n.renderNow(),await Pa(2),o==null||o.refresh()},async setPose(u){n.applyPose(u,u.fov??65),n.renderNow(),await Pa(2)},listThresholds:()=>s.thresholds.map(u=>({...u})),setToggle:a,getToggles:()=>({...t}),setFixedExposure(u){n.onFixedExposure(u),n.renderNow()},setExposureBias(u){var d;i=Number(u)||0,(d=n.onExposureBias)==null||d.call(n,i),n.renderNow()},getExposureBias:()=>i,freezeDeterministic(u){u?(r??(r={grain:t.grain,cameraMotion:t.cameraMotion}),t.grain=t.cameraMotion=!1):r&&(Object.assign(t,r),r=null),n.onToggle("grain",t.grain),n.onToggle("cameraMotion",t.cameraMotion),n.onDeterministic(u),u&&(o==null||o.setVisible(!1)),n.renderNow()},setHudVisible(u){o==null||o.setVisible(u)},async captureCleanPhoto({download:u=!1,copyPose:d=!1,prefix:f="雪境"}={}){var w,S,E,M,b;const m=(o==null?void 0:o.isVisible())??!1;o==null||o.setVisible(!1);const _=((w=n.getCanvas)==null?void 0:w.call(n))??(typeof document<"u"?document.querySelector("canvas"):null);if(!_)throw m&&(o==null||o.setVisible(!0)),new Error("[dimillian-probe] captureCleanPhoto: 未找到渲染 canvas");let g,p;try{(S=n.photoSize)==null||S.call(n,!0),n.renderNow(),g=_.toDataURL("image/png"),p=c.getTelemetry()}finally{(E=n.photoSize)==null||E.call(n,!1),n.renderNow(),m&&(o==null||o.setVisible(!0))}const y=((M=n.readCamera)==null?void 0:M.call(n))??p.pose,x=`${f}_${p.room}_${p.renderWidth}x${p.renderHeight}.png`,v={filename:x,width:p.renderWidth,height:p.renderHeight,room:p.room,pose:y,toggles:{...t},exposureBias:i,dataUrl:g};if(u&&typeof document<"u"){const R=document.createElement("a");R.href=g,R.download=x,R.click()}let T=!1;if(d&&typeof navigator<"u"&&((b=navigator.clipboard)!=null&&b.writeText)){const R=JSON.stringify({room:p.room,pose:y,exposureBias:i,toggles:t});try{await navigator.clipboard.writeText(R),T=!0}catch(z){console.warn("Clipboard unavailable",z)}}return u&&(o==null||o.flashToast(`照片已保存${T?" · 机位已复制":""}`)),v},async recordAudio(u=6e3){var p;const d=await((p=n.getAudioStream)==null?void 0:p.call(n));if(!d)throw new Error("[dimillian-probe] hooks.getAudioStream 未提供 Web Audio MediaStream");if(typeof MediaRecorder>"u")throw new Error("[dimillian-probe] 当前浏览器不支持 MediaRecorder");const f=MediaRecorder.isTypeSupported("audio/webm;codecs=opus")?"audio/webm;codecs=opus":"audio/webm",m=[],_=new MediaRecorder(d,{mimeType:f}),g=new Promise((y,x)=>{_.ondataavailable=v=>{v.data&&v.data.size>0&&m.push(v.data)},_.onerror=v=>x(v),_.onstop=async()=>{const T=await new Blob(m,{type:f}).arrayBuffer();y({mimeType:f,durationMs:u,base64:cv(T)})}});return _.start(),await new Promise(y=>setTimeout(y,u)),_.stop(),g},isReady:()=>{var u;return((u=n.isReady)==null?void 0:u.call(n))??!0},async waitReady(u=15e3){const d=performance.now();for(;performance.now()-d<u;){if(!n.isReady||n.isReady())return await Pa(2),!0;await new Promise(f=>setTimeout(f,50))}return!1},getTelemetry(){const{room:u,pose:d}=n.readPose(),f=n.readRendererStats();return{room:u,pose:d,...f,footstepCount:f.footstepCount??0,grounded:f.grounded??!0}}},l=globalThis;if(l.__DIMILLIAN__=c,s.enableHud!==!1&&(o=lv(c,s.views),o==null||o.setVisible(!1)),(h=l.location)!=null&&h.search){const u=new URLSearchParams(l.location.search),d=u.get("start");d&&e.has(d)&&c.teleport(d),u.get("deterministic")==="1"&&c.freezeDeterministic(!0)}return s.bindHotkeys!==!1&&l.addEventListener&&l.addEventListener("keydown",u=>{const d=u;if(d.repeat||d.metaKey||d.ctrlKey||d.altKey||d.key.toLowerCase()!=="h"&&d.target instanceof HTMLElement&&d.target.matches("input, select, textarea, [contenteditable]"))return;const f=d.key.toLowerCase();f==="g"?a("bouncedLight",!t.bouncedLight):f==="f"?a("flashlight",!t.flashlight):f==="h"&&o?o.setVisible(!o.isVisible()):f==="p"&&c.captureCleanPhoto({download:!0,copyPose:!0})}),c}const hv=`#include <common>
#include <logdepthbuf_pars_fragment>
varying vec3 pos,face;
varying vec2 occlusion;
uniform sampler2D cliff,snow;
uniform vec3 sun;
vec3 triplanar(sampler2D surface,vec3 p,vec3 w) {
  return texture2D(surface,p.zy).rgb*w.x+texture2D(surface,p.xz).rgb*w.y+texture2D(surface,p.xy).rgb*w.z;
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n=normalize(face);
  vec3 weights=pow(abs(n),vec3(4.));weights/=dot(weights,vec3(1.));
  vec3 uv=pos*vec3(1.,.54,1.);
  uv.y+=.17*uv.x+.09*uv.z;
  float dist=length(pos);
  vec3 raw=triplanar(cliff,uv/182.,weights);
  vec3 detail=triplanar(cliff,(uv+raw*14.)/42.,weights);
  float broad=dot(raw,vec3(2.74));
  float grit=dot(detail,vec3(2.76));
  // Grazing snow settles on shelves, selects gullies and is eroded from the steepest faces.
  float layer=sin(pos.y*.91+pos.z*.163+pos.x*.187+grit*1.1);
  float ice=triplanar(snow,pos*.016,weights).r;
  float ledge=n.y+.235*(broad-.8)+.13*(grit-.83)+.036*layer+.16*(ice-.58);
  float cover=smoothstep(.303,.554,ledge+pos.y*.00064);
  float relief=(grit*.33+broad*.67+.074*layer)*mix(.7,.21,cover);
  vec3 sx=dFdx(pos),sy=dFdy(pos);
  vec3 r=cross(sy,n),s=cross(n,sx);
  float det=dot(sx,r);
  n=normalize(abs(det)*n-sign(det)*(r*dFdx(relief)+s*dFdy(relief))*.78);
  vec3 granite=raw*(.51+.44*grit)*vec3(.72,.77,.88);
  vec3 albedo=mix(granite,vec3(.86,.895,.979)*(.72+.48*ice),cover);
  float mu=max(0.,dot(n,sun));
  float show=.085+.915*occlusion.x;
  vec3 cold=vec3(.114,.182,.346)*(.61+.39*n.y);
  vec3 light=vec3(5.06,2.27,.965)*mu*show;
  vec3 color=albedo*(cold+light)*occlusion.y;
  float nearSun=pow(max(0.,dot(normalize(pos),sun)),6.);
  vec3 mist=mix(vec3(.196,.262,.431),vec3(1.36,.463,.185),nearSun);
  float air=1.-exp(-max(dist-160.,0.)*.00038);
  air=1.-(1.-air)*(1.-smoothstep(34.,361.,-pos.y)*.83);
  color=mix(color,mist,air);
  // Radiance is square-root encoded in RGB; the fourth channel carries actual
  // radial distance. Unoccupied rays are cleared to alpha=0.
  gl_FragColor=vec4(sqrt(max(color,vec3(0.))*.21),min(dist/3900.,1.));
}
`,fv=`varying vec3 viewRay;
varying vec2 st;
uniform samplerCube rockMap;
uniform highp sampler3D skyNoise;
uniform sampler2D cloud;
uniform vec3 sun,drift;
uniform float showRange,clock,haze;
void main(){
  vec3 ray=normalize(viewRay);
  float h=ray.y;
  float sd=length(ray-sun);
  float warmth=exp(-sd*2.11);
  vec3 horizon=mix(vec3(.324,.335,.466),vec3(3.25,.512,.081),warmth);
  vec3 top=vec3(.076,.163,.352);
  vec3 c=mix(horizon,top,smoothstep(.011,.382,h));
  vec2 p=ray.xz/max(.071,h+.031);
  vec3 at=vec3(p*vec2(.219,.659)+vec2(clock*.0006,0.),.71);
  float veil=texture(skyNoise,at).r*.61+texture(skyNoise,at*3.18).r*.29
    +texture(skyNoise,at*10.4).r*.1;
  c=mix(c,mix(vec3(.408,.423,.519),vec3(2.02,.674,.216),warmth*1.12),
    smoothstep(.493,.655,veil)*smoothstep(.025,.128,h)*.71);
  c=mix(c,vec3(.24,.31,.51),smoothstep(.0,.27,-h));
  c+=vec3(1.97,.481,.039)*exp(-sd*9.);
  c+=vec3(4.54,1.68,.169)*exp(-sd*37.);
  c+=vec3(10.2,9.91,7.6)*(1.-smoothstep(.0141,.0156,sd));
  vec4 rock=textureCube(rockMap,ray+drift);
  float spread=fwidth(rock.a);
  float cover=smoothstep(.009,.048+spread*.66,rock.a)*showRange;
  vec3 face=rock.rgb*rock.rgb/.21;
  c=mix(c,face,cover);
  vec2 gap=.69/vec2(textureSize(cloud,0));
  vec4 fog=texture2D(cloud,st)*.56+.11*(
    texture2D(cloud,st+gap)+texture2D(cloud,st-gap)+
    texture2D(cloud,st+vec2(gap.x,-gap.y))+texture2D(cloud,st-vec2(gap.x,-gap.y)));
  c=c*(1.-fog.a*haze)+fog.rgb*fog.rgb*(haze/.225);
  c+=vec3(.12,.043,.012)*exp(-sd*3.9)*haze;
  c+=vec3(1.27,.368,.077)*exp(-sd*15.);
  // Spectral falloff of the long path to the low sun, preserving its white core.
  float dust=exp(-sd*2.98)*smoothstep(.016,.104,sd);
  c*=vec3(1.+dust*.14,1.-dust*.29,1.-dust*.56);
  gl_FragColor=vec4(c,1.);
}
`,dv=`varying vec3 viewRay;
uniform highp sampler3D skyNoise,billow;
uniform samplerCube rockMap;
uniform vec3 sun,drift;
uniform float showRange,clock,haze,ceiling;
vec3 density(vec3 p) {
  vec3 q=(p+vec3(clock*1.42,0.,clock*.37))/vec3(408.,291.,458.);
  vec4 f=texture(skyNoise,q+vec3(.187,.342,.681));
  vec3 height=(p.y+112.+vec3(0.,1.47,4.305))/95.;
  float detail=texture(skyNoise,q*7.61+f.rgb*.193).r;
  vec3 d=f.rgb-.504-.184*height*height;
  d.x+=.341*(f.a-.51)+.147*(detail-.5);
  // Convex crowns. The second fetch, thirty metres sunward, gives each lobe a
  // lit shoulder and a blue pocket behind it.
  vec3 b=(p+vec3(clock*1.9,0.,clock*.6))/vec3(236.,150.,236.);
  float lobe=texture(billow,b).r,ahead=texture(billow,b+sun*.13).r;
  float crown=smoothstep(.95,-.35,abs(height.x));
  d.x+=.40*crown*(lobe-.52);
  d.yz+=.40*crown*(ahead-.52);
  return d;
}
void main() {
  vec3 ray=normalize(viewRay);
  if(ray.y>-.006||haze<.5||ray.y<ceiling){gl_FragColor=vec4(0.);return;}
  float hit=textureCube(rockMap,ray+drift).a*showRange;
  float limit=hit>.013?hit*3900.:3000.;
  float mu=max(0.,dot(sun,ray));
  float glow=pow(mu,8.);
  vec3 acc=vec3(0.);
  float trans=1.;
  float pixel=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))));
  float t=max(124.,25./max(.013,-ray.y))*(1.+.012*pixel);
  for(int i=0;i<52;i++) {
    if(t>limit||trans<.018)break;
    vec3 p=ray*t;
    float h=(-p.y-36.)/178.;
    if(h>1.09)break;
    vec3 samples=density(p);
    float d=samples.x;
    float dt=min(limit-t,3.3+.043*t);
    if(d>-.023){
      float cloud=smoothstep(-.023,.185,d);
      float a=1.-exp(-.055*cloud*dt);
      float s1=samples.y;
      float s2=samples.z;
      float through=exp(-max(.0,s1+.02)*9.-max(.0,s2+.03)*6.);
      float diffuse=clamp(.41+(d-s1)*5.,0.,1.);
      float radiance=(.30+.70*diffuse)*through;
      vec3 cold=mix(vec3(.052,.081,.149),vec3(.235,.173,.232),glow);
      vec3 hot=mix(vec3(.47,.295,.155),vec3(2.67,.791,.136),glow);
      vec3 light=cold*(1.-.40*clamp(h,0.,1.))+hot*radiance;
      light+=vec3(3.34,1.32,.194)*glow*pow(through,4.)*pow(1.-cloud,2.);
      acc+=trans*a*light;
      trans*=1.-a;
    }
    t+=max(.05,dt);
  }
  gl_FragColor=vec4(sqrt(acc*.225),1.-trans);
}
`;let bo=!1;function bi(s,e){const t=window.__GPU;if(!t&&!bo)return;const n=s,i=35007;if(bo&&(n.endQuery(i),bo=!1),!t||!e)return;n.getExtension("EXT_disjoint_timer_query_webgl2");const r=n.createQuery();n.beginQuery(i,r),bo=!0,t.push({name:e,query:r})}const Er=new U(-.47,.105,-.877).normalize(),pv=`
  uniform mat4 uLens,uPose;
  varying vec3 viewRay;
  varying vec2 st;
  void main(){
    st=uv;
    viewRay=mat3(uPose)*(uLens*vec4(position.xy,1.,1.)).xyz;
    gl_Position=vec4(position.xy,1.,1.);
  }`;function mv(s){const e=new Ir,t=new Ir,n=new Worker(new URL(""+new URL("range.worker-BqxOeh8e.js",import.meta.url).href,import.meta.url),{type:"module"}),i=new rt,r=new Promise((x,v)=>{n.onerror=T=>{n.terminate(),v(Error("山脊生成失败，"+T.message))},n.onmessage=({data:T})=>{if(T.pos)i.setAttribute("position",new at(T.pos,3)),i.setAttribute("ao",new at(T.shade,2)),i.setIndex(new at(T.indices,1)),i.computeVertexNormals();else{const w=T.size;e.image={width:w,height:w,depth:w,data:T.volume},e.format=1023,e.minFilter=e.magFilter=1006,e.wrapS=e.wrapT=e.wrapR=1e3,e.needsUpdate=!0;const S=T.billowSize;t.image={width:S,height:S,depth:S,data:T.billow},t.format=1030,t.minFilter=t.magFilter=1006,t.wrapS=t.wrapT=t.wrapR=1e3,t.needsUpdate=!0,n.terminate(),x()}}}),o=new zn(1,1,{depthBuffer:!1}),a=new Lu(2048,{minFilter:1006,generateMipmaps:!1}),c={value:new _e},l={ceiling:{value:-.735},skyNoise:{value:e},billow:{value:t},rockMap:{value:a.texture},cloud:{value:o.texture},sun:{value:Er},uPose:{value:s.matrixWorld},uLens:{value:s.projectionMatrixInverse},showRange:{value:1},haze:{value:1},drift:{value:new U},clock:{value:0}};function h(x){const v=new Xe(new zt(2,2),new gt({uniforms:l,vertexShader:pv,fragmentShader:x,depthWrite:!1,depthTest:!1}));return v.frustumCulled=!1,v.renderOrder=-50,v}const u=h(fv),d=h(dv);u.renderOrder=48,u.material.depthTest=!0;const f=new Br;async function m(x,v){await r;const T=new gt({vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 ao;
      varying vec3 face,pos;
      varying vec2 occlusion;
      void main(){
        face=normal;pos=position;occlusion=ao;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:hv,side:2,uniforms:{sun:l.sun,cliff:{value:v.granite},snow:{value:v.powder}}}),w=new Xe(i,T),S=new Pu(3,6e3,a),E=new Du;E.add(w),x.setClearColor(0,0),await x.compileAsync(E,S.children[0]),S.update(x,E),i.dispose(),T.dispose()}function _(x){s.updateMatrixWorld(),bi(x.getContext(),"clouds"),x.setRenderTarget(o),x.render(d,f),x.setRenderTarget(null)}function g(x,v){c.value.set(x,v),o.setSize(Math.ceil(x*.35),Math.ceil(v*.35))}const p={cloudTex:l.cloud,airSize:c,hazeSnow:l.haze,mountains:l.rockMap,driftAir:l.drift,cliffsAir:l.showRange},y={value:new U};return{sky:u,u:l,ready:r,bake:m,render:_,resize:g,aerial:p,anchor:y}}function gv(s){const[e,t,n]=s.grid,i=e*t*n;if(s.probes.length!==i)throw Error("光照探针尺寸不符");const r=new Uint16Array(i*12*4),o=["direct","bounce"];for(const[l,h]of o.entries())for(const[u,d]of["+x","-x","+y","-y","+z","-z"].entries())for(const[f,m]of s.probes.entries())m[h][d].forEach((_,g)=>r[((6*l+u)*i+f)*4+g]=Au.toHalfFloat(_));const a=new Ir(r,e,t,12*n);a.type=1016,a.minFilter=a.magFilter=1006,a.needsUpdate=!0;const c=new U(...s.bounds_min);return{volume:a,min:c,span:new U(...s.bounds_max).sub(c),dims:new U(...s.grid)}}const vv=["spruce","hearth","floor","wool","iron","walnut","granite","powder","fir","fir-bough"];async function xv(s){let e=0;const t=()=>s.step(28+21*++e/18,"正在铺木地板、挂起灯笼…",e+" / 18");async function n(h){const u=await s.bytes("./"+h,()=>s.touch());return s.signal.throwIfAborted(),u}async function i(h){const u=JSON.parse(new TextDecoder().decode(await n(h+".json")));return t(),u}async function r(h,u=!1){const d=await createImageBitmap(new Blob([await n(h)],{type:u?"image/png":"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none",imageOrientation:u?"none":"flipY"}),f=new Kt(d);return f.flipY=!1,u?(f.generateMipmaps=!1,f.minFilter=1006):(f.wrapS=f.wrapT=h.includes("/fir")?1001:1e3,f.colorSpace=Vt,f.anisotropy=4),f.needsUpdate=!0,t(),f}async function o(h){const u="gi/"+h+"/",[d,f,m,_]=await Promise.all([i(u+"atlas"),i(u+"light_probes"),r(u+"direct.png",!0),r(u+"bounce.png",!0)]);if([m,_].some(g=>g.image.width!==d.width||g.image.height!==d.height))throw Error("木屋光照和木板尺寸不一致。");return{atlas:d,probes:gv(f),direct:m,bounce:_}}const[a,c,l]=await Promise.all([o("summit"),o("soup"),Promise.all(vv.map(async h=>[h,await r("materials/"+h+".webp")]))]);return{summit:a,soup:c,maps:Object.fromEntries(l)}}const ch=`
uniform highp sampler3D uGrid;
uniform vec3 uGridMin,uSpan,uDims;
uniform float uBounce;
vec3 sampleProbe(vec3 q,vec3 n,float first){
  vec3 z=(vec3(0.,2.,4.)+q.z+step(n,vec3(0.))+first)/12.;
  vec3 w=n*n;
  return texture(uGrid,vec3(q.xy,z.x)).rgb*w.x+
         texture(uGrid,vec3(q.xy,z.y)).rgb*w.y+
         texture(uGrid,vec3(q.xy,z.z)).rgb*w.z;
}
vec3 irradiance(vec3 p,vec3 n){
  vec3 uvw=(clamp((p-uGridMin)/uSpan,0.,1.)*(uDims-1.)+.5)/uDims;
  return sampleProbe(uvw,n,0.)+uBounce*sampleProbe(uvw,n,6.);
}`;function _v(s){const{volume:e,min:t,span:n,dims:i}=s.probes;return{uGrid:{value:e},uGridMin:{value:t},uSpan:{value:n},uDims:{value:i},uBounce:{value:1},uOrigin:{value:new U}}}const Ns=1520,rn=1624,Mn=1807,At=1732,lh=1964,kn=3012,cs=3936,Fr=[[42,0,3.45],[79,-1.45,3.15],[119,2.64,3.13],[164,-3.68,3.12],[303,2.61,3.34],[357,-3.75,3.17],[414,4.15,3.33],[471,-3.71,3.28],[617,0,3.35],[727,-2.6,3.16],[833,4.7,3.25],[925,-4.77,3.32],[1040,3.28,3.25],[1286,-3.08,3],[1379,1.34,3.21],[1462,0,3.38],[1993,1.8,3.31],[2044,-3.7,3.44],[2112,1.75,3.2],[2563,0,3.75],[2804,-3.81,3.12],[2880,3.67,3.28],[2938,0,3.56],[3176,-2.92,3.5],[3254,3.71,3.27],[3435,-3.6,3.34],[3532,.66,3.24],[3724,2.7,3.53],[3800,-3.79,3.56],[3884,0,3.53]].map(([s,e,t],n)=>({s,x:e,half:t,index:n,red:n%2===0})),Rr=[{s:216,rise:3.1,run:23,air:1.34},{s:548,rise:2.3,run:19,air:1.13},{s:1136,rise:2.4,run:22,air:1.15},{s:2300,rise:4.1,run:24,air:1.71},{s:2450,rise:4.7,run:25,air:1.89},{s:kn,rise:4.8,run:22,air:2.26},{s:3610,rise:2.55,run:21,air:1.26}],Fs=[{start:2164,end:2224,offset:0,height:1.04},{start:2620,end:2688,offset:0,height:1.45},{start:2713,end:2768,offset:3.25,height:1.13}],uh=[411,902,1310,2028,2366,2807,3349,3772],yv=[452,1384,2063,2819,3487],_t=(s,e=0,t=1)=>Math.min(t,Math.max(e,s));function xe(s,e,t){const n=_t((t-s)/(e-s));return n*n*(3-2*n)}const Gr=s=>xe(582,774,s)*(1-xe(1330,1484,s)),Vi=s=>xe(Ns,1610,s)*(1-xe(1868,lh,s)),Oi=s=>13.6*Vi(s),dc=s=>xe(2060,2160,s)*(1-xe(3090,3170,s)),hh=s=>xe(3050,3190,s)*(1-xe(3830,3920,s)),bv=s=>Fr.findIndex(e=>e.s>s);function Do(s,e){return s<=e.start||s>=e.end?0:e.height*xe(e.start,e.start+9,s)*(1-xe(e.end-9,e.end,s))*(.64+.36*Math.sin(Math.PI*(s-e.start)/(e.end-e.start)))}function qa(s,e){return s<620?"山巅回转":s<1472?"弧光峡谷":s<1964?e==="bridge"?"飞越雪桥":e==="ice"?"冰川近道":"双线岔口":s<3140?"飞雪公园":s<cs?"灯火雪村":"大肥鱼热汤屋"}const wi=4e3,Ur=3,No=3996,Qn=1/120,Hl=11.2,pc=8.2,fh=s=>2.05*xe(3652,3680,s)*(1-xe(3896,3922,s)),dh=4.6,Mv=s=>.9+(dh-.9)*xe(17,43,s),ni=(s,e,t,n)=>e+(s-e)*Math.exp(-t*n);function Zt(s){return()=>((s=Math.imul(1664525,s)+1013904223|0)>>>0)/4294967296}function ph(s){return xe(660,960,s)*(1-xe(2400,2800,s))+xe(3240,3650,s)}function tt(s){const e=23*Math.sin(s*.009)+10*Math.sin(s*.015)+ph(s)*10*Math.cos(s*.026);return xe(100,490,s)*(1-xe(3710,3950,s))*e*(1-Vi(s))*(1-.84*dc(s))+Gr(s)*7.1*Math.sin(s*.03)+hh(s)*3.7*Math.cos(s*.031)}function qs(s){return(13.6+1.46*Math.sin(s*.014)+2.32*Gr(s)-2.55*hh(s)+1.93*dc(s))*(1-Vi(s))+6.84*Vi(s)}const kt=s=>qs(s)+Oi(s),Bn=(s,e)=>tt(s)+(e==="bridge"?Oi(s):e==="ice"?-Oi(s):0),wv=s=>1-xe(Ur-2,Ur+2,s)+xe(No-2,No+2,s),Sv=(s,e)=>e==="ice"?xe(rn-2,rn+4,s)*(1-xe(Mn-4,Mn+2,s)):0;function It(s){const e=_t(s-6,0,3984),t=e-Math.max(0,e-3956)**2/56,n=Math.min(t,36),i=t-n+n*n/72,r=6*Math.sin(t*.014)+2*Math.sin(t*.026),o=(.16*t+102*(1-Math.exp(-i*.0041))+r*xe(10,120,t))*(.4+.6*xe(0,24,t));let a=0;for(const l of Rr)if(!(s<l.s-l.run||s>l.s+14)){a=l.rise*(s<l.s?_t(1+(s-l.s)/l.run)**2:1-xe(l.s,l.s+14,s));break}const c=xe(120,220,s)*(1-xe(3800,3960,s))*(1-.91*dc(s))*(1-Vi(s))*(.79*Math.sin(s*.059)+.37*Math.sin(s*.094));return 800-o+c+a-17*xe(kn,kn+51,s)}function Tv(s){return 5.9*xe(1577,1674,s)+4.6*_t((s-(At-25))/25)**2*(1-xe(At,At+11,s))-19*xe(At,At+13,s)*(1-xe(At+25,At+44,s))-5.9*xe(At+3,At+100,s)}function mh(s){const e=Vi(s),t=Gr(s),n=qs(s),i=xe(-14,1,s)*(1-xe(72,92,s)),r=xe(3600,3690,s)*(1-xe(4006,4060,s));return{s,m:e,c:t,width:n,pad:i,town:r,envelope:xe(9,37,s)*(1-xe(3928,3982,s)),flow:.036*Math.sin(s*.048),left:.77+.21*Math.sin(s*.047-1),right:.77+.21*Math.sin(s*.047+1),gorge:e?e*(7.9+1.48*Math.sin(s*.107)):0,drop:e?Tv(s)*e:0,ice:e?3.02*xe(1550,1630,s)*(1-xe(1780,1890,s)):0}}function gh(s,e,t=mh(s)){const{m:n,c:i,width:r,envelope:o}=t,a=Math.abs(e)-13.6*n,c=a-r,l=Math.abs(a),h=.048*Math.sin(s*.54+e*.42)+.081*Math.sin(e*.46-s*.18),u=_t(e,-16,16),d=(h+.0018*u*u+u*t.flow)*(1-.86*i)*(1-.86*n),f=Math.max(0,Math.min(l,r+7)-1.14),m=.70020754*(f<4?f*f/8:f-2),_=Math.max(0,Math.min(9,c+4.55)),g=.046*_*_*(e<0?t.left:t.right)*(1-i);let p=0;if(c>-1.9){const x=Math.max(0,c),v=xe(-.39,3.2,c)*o,T=.64+.355*Math.cos(s*.694+e*.312)+.33*Math.sin(e*.997-s*.45),w=1.68+.92*Math.sin(s*.152+e*.43)+.73*Math.cos(s*.211-e*.217);if(p=v*(T+xe(1,15,c)*w)+x*(.163+.076*Math.cos(s*.014+e*.009))*xe(0,18,x)+xe(14,141,x)*(14+13*Math.sin(s*.016+e*.013)),t.town>0&&(p*=1-t.town*(.8-.42*xe(40,120,x))),t.town>0&&e>0){const S=Math.abs(c-pc);S<4.6&&(p-=fh(s)*(1-xe(1.1,4.6,S)))}t.pad>0&&e>15&&(p+=(Mv(s)-p)*t.pad*xe(15.4,19.5,e)*(1-xe(48,62,e)))}let y=0;if(n>0){const x=xe(4.66,12,-a)*t.gorge,v=xe(1.8,7.1,e)*(1-xe(18.94,25.88,e));y=x+v*t.drop-(1-xe(-7.1,-1.8,e))*t.ice}return o*(d+i*m+g)+p+y}const He=(s,e)=>It(s)+gh(s,e-tt(s)),mc=(s,e,t=0)=>(He(s+.3,e+.3*t)-He(s-.3,e-.3*t))/.6,Fo=(s,e)=>(He(s,e+.25)-He(s,e-.25))*2;function Wl(s){const e=64*Math.round(s/64);return{x:tt(e),y:It(e),z:-e}}function Av(s,e,t,n){return{x:e-n.x,y:t-n.y,z:-s-n.z}}function Ev(s,e,t,n,i=!1){const r=wv(n),o=_t(s/30);return{frictionGain:t?(1-.95*r)*_t(s/5)*(.12+.19*o+.2*Math.abs(e)+(i?.15:0)):0,windGain:(.048+.22*o**1.4)*(1-.966*r)*(t?1:.72),indoor:r}}const Ya={steer:0,tuck:!1,brake:!1,jump:!1,spin:!1};class Mo{constructor(e=0,t=0,n="open"){re(this,"s",0);re(this,"x",0);re(this,"y",800);re(this,"offset",0);re(this,"lateral",0);re(this,"speed",0);re(this,"bank",0);re(this,"yaw",0);re(this,"vertical",0);re(this,"airborneMs",0);re(this,"grounded",!0);re(this,"running",!1);re(this,"landings",0);re(this,"impact",0);re(this,"elapsed",0);re(this,"braking",!1);re(this,"line","open");re(this,"combo",0);re(this,"bestCombo",0);re(this,"passed",0);re(this,"gateScore",0);re(this,"trickScore",0);re(this,"peak",0);re(this,"bestAir",0);re(this,"boosts",0);re(this,"netHits",0);re(this,"railEntries",0);re(this,"grindM",0);re(this,"tricks",0);re(this,"rail",-1);re(this,"trick",null);re(this,"trickPhase",0);re(this,"flight","");re(this,"takeoff",0);re(this,"message","");re(this,"noticeAt",-10);re(this,"lastGate",-1);re(this,"lastPassAt",-10);re(this,"lastBounce",-10);re(this,"flightTime",0);re(this,"nextGate",0);re(this,"nextKicker",0);re(this,"trickDuration",0);re(this,"railAward",0);this.s=e,this.speed=t,this.peak=t*3.6,this.running=t>0,this.line=e>=Ns&&e<lh&&n==="open"?"ice":n,this.x=Bn(e,this.line),this.y=He(e,this.x),this.yaw=-Math.atan(Bn(e+.5,this.line)-Bn(e-.5,this.line));const i=bv(e);this.nextGate=i<0?Fr.length:i;const r=Rr.findIndex(o=>o.s>e);this.nextKicker=r<0?Rr.length:r}get echo(){return Sv(this.s,this.line)}get mix(){return Ev(this.speed,this.bank,this.grounded&&this.rail<0,this.s,this.braking)}get score(){return this.gateScore+this.trickScore}get finished(){return this.s>=wi}get grinding(){return this.rail>=0}start(){!this.running&&!this.finished&&(this.running=!0,this.speed=Math.max(this.speed,3))}cue(e){this.message=e,this.noticeAt=this.elapsed}takeFlight(e,t){const n=this.s+this.speed*t,i=He(n,Bn(n,this.line)+this.offset);this.grounded=!1,this.rail=-1,this.takeoff=this.s,this.flight=e,this.flightTime=t,this.vertical=(i-this.y)/t+.5*Hl*t}perform(e){const t=this.flightTime-this.airborneMs/1e3;this.trick||this.grounded||t<(e==="spin"?.55:.34)||(this.trick=e,this.trickPhase=0,this.trickDuration=Math.min(e==="spin"?.86:.58,t-.072))}step(e,t=Qn){if(!this.running||this.finished)return;this.elapsed+=t,this.impact*=Math.exp(-5.5*t);const n=this.s,i=this.x,r=this.y,o=Vi(n),a=xe(3873,3976,n),c=xe(Ur,16,n)*(1-a);this.braking=e.brake&&this.grounded,this.bank=ni(this.bank,e.steer*c,7.5,t);const l=Math.abs(this.bank),h=mc(n,i,-Math.tan(this.yaw)),u=qs(n),d=xe(u-3.2,u-.34,Math.abs(this.offset)),f=this.line==="bridge"&&n>1652&&n<1837,m=n>kn-55&&n<kn+61;if(this.grounded){const R=(_t(22.8-15*h,19.8,31.5)+(e.tuck?10.15:0)+(this.line==="ice"?5.6*o:0))*(1-.162*l-.245*d),C=Math.max(f||m?22:0,this.braking?0:Math.min(R,3+Math.max(0,wi-n)*.285));this.speed=ni(this.speed,C,this.braking?1.87:.84+a,t),this.braking&&this.speed<.28&&(this.speed=0),e.jump&&n>9&&n<3918&&!f&&!m&&this.echo<.05&&this.takeFlight("manual",1.03)}else(e.spin||e.jump)&&this.perform(e.spin?"spin":"grab");const _=Fo(n,i),g=_t((this.elapsed-this.lastBounce-.12)/.52),p=this.bank*g*this.speed*(.465-.16*o)-this.offset*(.23+a*2.7+o*.87)-_*3.82;this.lateral=ni(this.lateral,p,this.grounded?6.5:1.4,t);const y=this.speed*t;this.s=Math.min(wi,n+y),n<Ns&&this.s>=Ns&&(this.line=e.steer>0||e.steer===0&&this.offset>.65?"bridge":"ice",this.cue(this.line==="ice"?"冰川近道":"雪桥飞跃"));const x=qs(this.s)-.88-1.44*Vi(this.s);if(this.offset+=this.lateral*t*_t(this.speed/3),Math.abs(this.offset)>x){const b=Math.sign(this.offset);this.offset=b*x,this.elapsed-this.lastBounce>1.04?(this.lateral=-b*Math.min(10,this.speed*.49),this.grounded&&(this.speed*=.76),this.netHits++,this.lastBounce=this.elapsed,this.cue("安全网回弹")):this.lateral=0}const v=this.rail;if(this.grounded)if(this.rail=Fs.findIndex(b=>this.s>=b.start&&this.s<b.end&&(v>=0||this.s<b.start+6)&&Math.abs(this.offset-b.offset)<(v>=0?2.3:2.2)&&this.speed>2),this.rail>=0){const b=Fs[this.rail];v!==this.rail&&(this.railEntries++,this.railAward=0,this.cue("上杆")),this.offset=ni(this.offset,b.offset,13,t),this.lateral*=.22,this.grindM+=y;const R=Math.floor(this.grindM*5);this.trickScore+=R-Math.floor((this.grindM-y)*5),this.railAward+=y}else v>=0&&this.railAward>0&&this.cue("磨杆  +"+Math.round(this.railAward*5));this.x=Bn(this.s,this.line)+this.offset,y>0&&(this.yaw=ni(this.yaw,-Math.atan2(this.x-i,y),9,t));let T=He(this.s,this.x);this.rail>=0&&(T+=Do(this.s,Fs[this.rail]));const w=Rr[this.nextKicker],S=w&&n<w.s&&this.s>=w.s;S&&this.nextKicker++;const E=this.grounded;if(this.grounded&&this.line==="bridge"&&n<At&&this.s>=At?(this.speed=Math.max(this.speed,22),this.y=T,this.takeFlight("bridge",2.61)):this.grounded&&S&&(this.speed>3||w.s===kn)&&(w.s===kn&&(this.speed=Math.max(this.speed,22)),this.y=T,this.takeFlight(w.s===kn?"rooftop":w.s>2200?"park":"kicker",w.air)),!this.grounded){if(this.airborneMs+=t*1e3,this.bestAir=Math.max(this.bestAir,this.airborneMs),E||(this.vertical-=Hl*t,this.y+=this.vertical*t),this.trick&&(this.trickPhase=_t(this.trickPhase+t/this.trickDuration),this.trickPhase>=1)){const b=(this.trick==="spin"?420:260)+(this.flight==="bridge"?180:0);this.tricks++,this.trickScore+=b,this.cue((this.trick==="spin"?"转体 360°":"抓板")+"  +"+b),this.trick=null,this.trickPhase=0}!E&&this.y<=T&&(this.impact=_t((T-r-this.vertical*t)/t/8,.53,1),this.grounded=!0,this.vertical=0,this.trick=null,this.trickPhase=0,this.airborneMs>1140&&this.elapsed-this.noticeAt>1.2&&this.cue("腾空 "+(this.airborneMs/1e3).toFixed(2)+" 秒"),this.airborneMs=0,this.landings++)}this.grounded&&(this.y=T);const M=Fr[this.nextGate];M&&this.s>=M.s&&(this.nextGate++,Math.abs(this.x-tt(M.s)-M.x)<=M.half&&this.y-T<2.4?(this.combo++,this.passed++,this.boosts++,this.bestCombo=Math.max(this.bestCombo,this.combo),this.speed=Math.min(44,this.speed+2.62),this.gateScore+=100+25*Math.min(8,this.combo-1),this.lastGate=M.index,this.lastPassAt=this.elapsed,this.cue("穿旗 ×"+this.combo+"  +"+(100+25*Math.min(8,this.combo-1)))):this.combo=0),n<cs&&this.s>=cs&&this.cue("冲线  "+this.score+" 分"),this.peak=Math.max(this.peak,this.speed*3.6),this.finished&&(this.running=!1,this.speed=0,this.bank=0,this.yaw=0,this.lateral=this.offset=this.x=0,this.braking=!1)}}const vh=`#include <common>
#include <logdepthbuf_pars_fragment>
uniform highp sampler3D volume;
uniform float time,steam;
varying vec3 rayOrigin,hitPoint;
float noise(vec3 p){return texture(volume,p/32.).r;}
float turbulence(vec3 p) {
  return .54*noise(p)+.28*noise(p*2.11+1.12)+.135*noise(p*4.26)+.045*noise(p*9.17);
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 ray=normalize(hitPoint-rayOrigin);
  vec3 inv=1./(ray+1.e-8);
  vec3 lo=(-.5-hitPoint)*inv,hi=(.5-hitPoint)*inv;
  vec3 back=max(lo,hi);
  float len=min(back.x,min(back.y,back.z));
  vec3 light=vec3(0.);
  float alpha=0.;
  const int steps=20;
  float dt=len/float(steps);
  for(int i=0;i<steps;i++){
    vec3 p=hitPoint+ray*((float(i)+.5)*dt);
    float h=p.y+.5;
    float t=time*mix(2.82,.53,steam);
    float bound=smoothstep(.0,.091,.5-max(abs(p.x),abs(p.z)));
    float edge=bound*smoothstep(.0,.087,h)*(1.-smoothstep(.67,.986,h));
    if(edge<.001)continue;
    if(steam>.5) {
      vec3 u=p*vec3(3.7,5.6,3.1);
      u.y-=t*1.65;
      vec2 bend=vec2(noise(u)-.5,noise(u+13.17)-.5);
      p.xz+=(.13+.46*h)*bend+vec2(-.082*sin(h*8.+t)-h*.099,0.);
      float f=turbulence(vec3(p.x*6.7,p.y*4.1-t*1.89,p.z*5.1)+vec3(bend,0.)*2.);
      float swirl=exp(-abs(f-.515)*38.)*.98+.121*f;
      float density=swirl*exp(-dot(p.xz,p.xz)*mix(38.,17.,h));
      float a=(1.-exp(-density*dt*3.82))*edge*pow(1.-h,.82);
      light+=(1.-alpha)*a*mix(vec3(2.13,1.04,.46),vec3(.85,.831,1.01),h);
      alpha+=(1.-alpha)*a;
    } else {
      // Several hot columns share rising turbulence. Extinction integrates
      // through the depth of the hearth, including the low gaps over the logs.
      vec3 u=vec3(p.x*8.1,p.y*4.7-t*1.24,p.z*5.7);
      float f=turbulence(u+vec3(1.81*noise(u*.62),0.,0.));
      p.x+=.28*(f-.48)*h+.029*sin(12.*p.y-1.27*t);
      p.z+=.05*sin(15.*p.x+t+5.*f);
      float core=1.;
      for(int j=0;j<5;j++){
        float k=float(j);
        vec2 d=p.xz-vec2(-.32+.152*k+.034*sin(k+1.38*t-6.*h),.091*sin(k*8.8));
        d.x*=1.25;
        float r=length(d);
        core=min(core,r*(.68+h*1.53)+h*(.124+.076*sin(k*8.1+t)));
      }
      float detail=noise(u*3.72+t*.22);
      float hot=saturate(.42+(.092-core)*6.74+(f-.5)*2.77+.39*(detail-.5)-.46*h);
      float a=(1.-exp(-hot*hot*dt*13.))*edge;
      vec3 c=mix(vec3(1.69,.059,.001),vec3(10.,1.91,.061),smoothstep(.12,.59,hot));
      c+=vec3(6.2,4.91,1.99)*smoothstep(.57,.97,hot);
      light+=(1.-alpha)*c*a;
      alpha+=(1.-alpha)*a;
    }
  }
  if(alpha<.002)discard;
  gl_FragColor=vec4(light/max(alpha,.0001),alpha);
}
`,Rv=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 rayOrigin,hitPoint;
void main(){
  hitPoint=position;
  rayOrigin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
}`;function Cv(){const s=Zt(4787),e=Uint8Array.from({length:32**3},()=>s()*255),t=new Ir(e,32,32,32);return t.format=1028,t.minFilter=t.magFilter=1006,t.wrapR=t.wrapS=t.wrapT=1e3,t.needsUpdate=!0,t}function Pv(s,e,t,n){function i(l,h,u,d,f,m,_){const g=new Xe(new jt,new gt({uniforms:{volume:{value:e},steam:{value:+l},time:t},vertexShader:Rv,fragmentShader:vh,transparent:!0,depthWrite:!1}));g.position.set(h,u,d),g.scale.set(f,m,_),s.add(g)}i(!1,-2.335,.952,-1.693,1.35,1.205,.764),n&&(i(!0,1.637,2.14,-1.53,.928,1.526,.73),i(!0,.618,1.369,-1.28,.251,.485,.242));const r=Zt(9297),o=[];for(let l=0;l<84;l++)o.push(r(),r(),r());const a=new rt;a.setAttribute("position",new Be(o,3));const c=new Si(a,new gt({uniforms:{time:t},depthWrite:!1,transparent:!0,blending:2,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time; varying float v;
      void main(){
        float h=fract(position.y+time*(.36+.77*position.z));
        vec3 p=vec3((position.x-.5)*1.08+.077*sin(10.*h+position.y*27.),h*.91,position.z*.43);
        v=(1.-h)*(1.-h)*(.48+.52*sin(time*10.+position.x*170.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(8.*v/gl_Position.w,1.2,3.8);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <logdepthbuf_pars_fragment>
      varying float v; void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(6.,.97,.085,v*(1.-smoothstep(.08,.5,length(gl_PointCoord-.5))));
      }`}));c.position.set(-2.335,.517,-1.74),s.add(c)}const gr=new U;function Dn(s,e,t,n,i,r){const o=2*Math.PI*i/4,a=Math.max(r-2*i,0),c=Math.PI/4;gr.copy(e),gr[n]=0,gr.normalize();const l=.5*o/(o+a),h=1-gr.angleTo(s)/c;return Math.sign(gr[t])===1?h*l:a/(o+a)+l+l*(1-h)}class kr extends jt{constructor(e=1,t=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,i,i,i),i===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,f=h.length/6,m=new U,_=.5/i;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/f)){case 0:m.set(1,0,0),d[p+0]=Dn(m,c,"z","y",r,n),d[p+1]=1-Dn(m,c,"y","z",r,t);break;case 1:m.set(-1,0,0),d[p+0]=1-Dn(m,c,"z","y",r,n),d[p+1]=1-Dn(m,c,"y","z",r,t);break;case 2:m.set(0,1,0),d[p+0]=1-Dn(m,c,"x","z",r,e),d[p+1]=Dn(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),d[p+0]=1-Dn(m,c,"x","z",r,e),d[p+1]=1-Dn(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),d[p+0]=1-Dn(m,c,"x","y",r,e),d[p+1]=1-Dn(m,c,"y","x",r,t);break;case 5:m.set(0,0,-1),d[p+0]=Dn(m,c,"x","y",r,e),d[p+1]=1-Dn(m,c,"y","x",r,t);break}}}const Iv=`#include <common>
#include <logdepthbuf_pars_vertex>
attribute vec2 uv1;
attribute float surface;
attribute vec3 tint;
uniform vec3 uOrigin;
varying vec3 P,N,V,base,probe;
varying vec2 chart,st;
flat out int kind;
// PROBES
void main(){
  P=position;
  N=normal;
  V=cameraPosition-uOrigin-position;
  kind=int(surface+.5);
  base=tint;
  chart=uv1;
  st=uv;
  probe=vec3(0.);
  if(chart.x<0.)probe=irradiance(P+normal*.095,normal);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  #include <logdepthbuf_vertex>
}
`,Lv=`#include <common>
#include <logdepthbuf_pars_fragment>
uniform sampler2D uSpruce,uWalnut,uStone,uIron,uFloor,uWool,uDirect,uIndirect;
uniform float uBounce,uTime,uReflect,uTorch;
varying vec3 P,N,V,base,probe;
varying vec2 chart,st;
flat in int kind;
const vec3 sun=vec3(-.47,.105,-.877);
const vec3 stove=vec3(-2.335,.838,-1.52);
const vec3 pendant=vec3(1.62,2.291,-1.294);
float sat(float v){return clamp(v,0.,1.);}
float hash2(vec2 p){
  vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise2(vec2 uv) {
  vec2 f=fract(uv),i=floor(uv);
  f=f*f*(3.-2.*f);
  return mix(mix(hash2(i),hash2(i+vec2(1,0)),f.x),mix(hash2(i+vec2(0,1)),hash2(i+1.),f.x),f.y);
}
// The B99 channel transform keeps the brightest fire patch in eight bits.
vec3 decodeLight(vec3 x){
  vec3 t=pow(x,vec3(2.2));
  return t/max(1.-t,vec3(.001));
}
float valueOf(vec3 v){return dot(v,vec3(.24,.63,.13));}
float line(float x,float w){return 1.-smoothstep(w,w*1.72,abs(x));}
float seam(float a){return abs(fract(a+.5)-.5);}
vec3 microNormal(vec3 n,vec3 dx,vec3 dy,float h){
  vec3 r1=cross(dy,n),r2=cross(n,dx);
  float det=dot(dx,r1);
  vec3 grad=(dFdx(h)*r1+dFdy(h)*r2)*sign(det);
  return normalize(max(abs(det),.00000001)*n-grad);
}
// GGX distribution and Schlick masking as in Afterlight. The five fixtures
// illuminate diffuse surfaces through the offline solve, highlights remain live.
vec3 lobe(vec3 n,vec3 v,vec3 l,vec3 F0,float rough) {
  vec3 h=normalize(l+v);
  float a2=pow(max(.14,rough),4.),hn=sat(dot(n,h)),ln=sat(dot(n,l)),nv=sat(dot(v,n));
  float k=pow(rough+1.,2.)*.125;
  float d=1.-hn*hn*(1.-a2);
  float distribution=a2/(PI*d*d+1.e-7);
  float g=.25/max(.001,mix(nv,1.,k)*mix(ln,1.,k));
  vec3 F=F0+(1.-F0)*pow(1.-sat(dot(h,v)),5.);
  return min(F*ln*distribution*g,vec3(3.5));
}
void main(){
  #include <logdepthbuf_fragment>
  vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
  vec3 an=abs(n);
  vec3 dx=dFdx(P),dy=dFdy(P);
  vec3 eye=normalize(V);
  float dist=length(V);
  vec2 plane=an.y>.65?P.xz:(an.x>an.z?P.zy:P.xy);
  vec3 energy=probe;
  bool outside=chart.x>0.&&!gl_FrontFacing;
  if(chart.x>0.){
    energy=decodeLight(texture2D(uDirect,chart).rgb)+uBounce*decodeLight(texture2D(uIndirect,chart).rgb);
  }
  if(outside)energy=vec3(.24,.32,.50)+vec3(1.54,.77,.34)*sat(dot(n,sun));
  float rough=.74,metal=0.,height=0.,ao=1.;
  vec3 albedo=base,emission=vec3(0.);
  float soot=1.-smoothstep(.48,1.84,length((P-stove)*vec3(.72,.86,1.)));
  if(kind==0||kind==1||kind==2||kind==3||kind==4||kind==5||kind==6){
    bool floorBoard=kind==2;
    bool panels=kind==0||kind==1||floorBoard||kind==3;
    bool counter=kind==3||kind==4;
    vec2 uv=plane;
    if(kind==1||kind==3||kind==6)uv=uv.yx;
    if(floorBoard)uv=P.zx;
    if(kind==5&&an.y>.6&&abs(P.x)>4.)uv=P.zx;
    float width=floorBoard?.268:kind==3?.24:kind==1?.21:.287;
    float sel=floor(uv.y/width);
    float variation=hash2(vec2(sel+.22,3.1));
    float joint=seam(uv.y/width)*width;
    if(floorBoard)joint=min(joint,seam(uv.x/2.41+variation)*2.41);
    vec2 wUv=(uv+vec2(variation*3.41,variation*.59)*float(panels))*vec2(.47,.91);
    vec3 wood;
    if(floorBoard)wood=texture2D(uFloor,wUv).rgb*vec3(1.95,1.69,1.27);
    else if(counter)wood=texture2D(uWalnut,wUv*.91).rgb*vec3(1.97,4.61,8.24);
    else wood=texture2D(uSpruce,wUv).rgb*vec3(1.19,1.99,5.9);
    float grain=valueOf(wood);
    float weather=noise2(uv*vec2(.63,4.2)+24.3);
    float crack=1.-smoothstep(.0008,.0034,joint);
    float bevel=1.-smoothstep(.0006,.012,joint);
    float edge=panels?bevel:0.;
    wood*=mix(.86,1.11,weather)*(panels?mix(.78,1.19,variation):1.);
    // Boot wear on the threshold, soot rising above the hearth, dark feet.
    float wear=floorBoard?(1.-smoothstep(.46,1.89,abs(P.x)))*(.49+.49*weather):0.;
    wood=mix(wood,vec3(.36,.299,.236),wear*.21);
    float rift=noise2(uv*vec2(6.,122.)+weather);
    albedo*=wood*(.81+.38*rift);
    if(kind==5||kind==6)albedo*=.71;
    ao*=1.-edge*.43-(panels?crack*.4:0.);
    if(kind==0||kind==3)ao*=.53+.47*smoothstep(.04,.31,P.y);
    height=.0067*grain+.0013*weather-edge*.0041+.00094*rift;
    rough=(counter?.39:floorBoard?.65:.78)-.21*grain-.14*wear+.18*edge;
    if(floorBoard){
      ao*=.60+.40*smoothstep(0.,.13,min(4.49-abs(P.x),4.-abs(P.z)));
      ao*=.53+.47*smoothstep(.0,.22,max(abs(P.x+2.335)-1.16,abs(P.z+1.66)-.74));
    }
    if(counter&&n.y>.8){
      float kettle=smoothstep(.27,.51,length(P.xz-vec2(1.637,-1.534)));
      float bowl=smoothstep(.107,.236,length(P.xz-vec2(.55,-1.292)));
      ao*=.24+.76*kettle*bowl;
    }
    if(P.y>1.5&&P.x< -1.2)albedo*=1.-.51*soot;
    if(kind==4&&n.y<-.6)ao*=.119;
    if(kind==3) {
      float inset=min(min(abs(P.x-.87),abs(P.x-2.06)),min(abs(P.y-.25),abs(P.y-.792)));
      ao*=mix(.49,1.,smoothstep(.022,.166,inset));
    }
  } else if(kind==7||kind==8||kind==9){
    vec3 w=pow(an,vec3(5.));
    w/=max(.001,w.x+w.y+w.z);
    vec3 q=P*1.03;
    vec3 stone=texture2D(uStone,q.zy).rgb*w.x+texture2D(uStone,q.xz).rgb*w.y+texture2D(uStone,q.xy).rgb*w.z;
    float m=valueOf(stone);
    float charred=(kind==8?.88:kind==7?.27:.41)*soot;
    float roughGrain=noise2(plane*16.);
    albedo*=stone*(1.3+.36*roughGrain)*(1.-charred);
    height=.016*m+.0031*roughGrain;
    rough=.93-m*.3;
    if(kind==7)ao=.34;
    if(kind==7&&an.x>.7) {
      vec2 brick=P.zy*vec2(2.17,3.94);
      brick.x+=hash2(vec2(floor(brick.y),.713));
      float edge=min(seam(brick.x)*1.96,seam(brick.y));
      float chisel=(1.-smoothstep(.008,.107,edge+.017*(roughGrain-.5)));
      height-=.024*chisel;
      ao*=.81+.42*hash2(floor(brick));
      ao*=1.-chisel*.74;
    }
    if(kind==8)ao*=.113;
    if(kind==9){
      albedo*=mix(vec3(.62,.66,.78),vec3(1.13,1.17,1.19),roughGrain);
      ao*=.62+.38*smoothstep(.0,.23,min(seam(st.x),seam(st.y)));
    }
  } else if(kind==10||kind==11||kind==12){
    vec3 scale=texture2D(uIron,plane*1.64+st*.19).rgb;
    float m=valueOf(scale);
    float polish=smoothstep(.77,.99,st.y);
    metal=kind==11?.86:.67;
    rough=clamp(.57-m*3.-.22*polish,.27,.74);
    albedo*=scale*2.3;
    if(kind==11)albedo=base*(.69+scale*17.);
    if(kind==10)albedo*=mix(.51,1.23,smoothstep(.012,.082,m));
    rough=clamp(rough+.061*sin(312.*P.y+21.*m),.21,.86);
    height=.022*m;
    if(kind==12) {
      float flake=noise2(plane*34.+st*1.6);
      float ember=pow(sat((flake-.34)*1.85),3.)*(.7+.3*sin(7.*uTime+P.x*23.));
      emission=vec3(5.,.51,.024)*ember;
    }
  } else if(kind==13){
    vec3 wool=texture2D(uWool,st*vec2(.32,.78)).rgb;
    float band=seam(st.x*1.45-.225);
    float stripe=1.-smoothstep(.007,.015,band);
    float border=1.-smoothstep(.033,.044,min(st.x,1.-st.x));
    float small=line(abs(st.x-.5)-.341,.009);
    float weft=sin(st.x*397.)*sin(st.y*726.);
    float weave=smoothstep(.089,.29,wool.r);
    albedo*=mix(vec3(.855,.668,.431),vec3(.038,.11,.185),max(max(stripe,border),small))*(.34+weave*.65+.13*weft);
    ao*=.7+.3*abs(cos(st.x*15.4));
    if(P.y<.12){
      vec2 stitch=fract(st*vec2(6.,2.))-.5;
      float diamond=abs(stitch.x)+abs(stitch.y);
      float stitchMask=line(diamond-.42,.013)+line(diamond-.255,.026)+.88*line(diamond-.052,.041);
      float hem=max(line(seam(st.y)-.058,.011),line(seam(st.x)-.056,.004));
      albedo=mix(albedo,vec3(.045,.096,.173),max(hem,stitchMask)*.74);
      ao*=.47+.31*weave;
    }
    height=.0033*valueOf(wool);
    rough=.97;
  } else if(kind==18) {
    float annual=length(st-.5)*94.+.7*noise2(st*21.);
    float heart=.79+.16*sin(annual)+.12*sin(annual*2.4);
    albedo=vec3(.487,.246,.094)*heart*base;
    height=.00028*heart;rough=.88;
  } else if(kind==14){
    rough=.27;
    float ring=line(st.y-.544,.023)+line(st.y-.636,.008)+line(st.y-.59,.011)*step(.54,fract(st.x*46.));
    albedo*=mix(vec3(1.),vec3(.12,.23,.35),ring);
    albedo*=.81+.27*noise2(st*175.);
  } else if(kind==15){
    rough=.18;
    vec2 d=P.xz*14.;
    float soup=noise2(d+uTime*.32+noise2(d*2.+uTime*.19));
    height=soup*.005;
    albedo*=.63+.51*soup;
    emission=vec3(.102,.024,.002)*soup;
  } else if(kind==16){
    gl_FragColor=vec4(base*(5.86+.4*sin(uTime*4.7+P.x)),1.);
    return;
  }
  vec3 b=microNormal(n,dx,dy,height);
  n=normalize(mix(n,b,.95-.39*smoothstep(3.,12.,dist)));
  vec3 F0=mix(vec3(.041),min(albedo,vec3(.87)),metal);
  vec3 fire=stove-P,lantern=pendant-P;
  float pulse=.94+.065*sin(13.3*uTime)+.054*sin(19.19*uTime);
  vec3 spec=lobe(n,eye,normalize(fire),F0,rough)*vec3(5.8,2.11,.43)*pulse/(.63+dot(fire,fire));
  spec+=lobe(n,eye,normalize(lantern),F0,rough)*vec3(3.05,1.48,.56)/(.19+dot(lantern,lantern));
  spec+=lobe(n,eye,normalize(sun),F0,rough)*vec3(3.4,2.2,.99)*sat(energy.x-.43);
  vec3 reflected=reflect(-eye,n);
  float rim=pow(1.-sat(dot(n,eye)),5.);
  spec+=(F0+rim*(1.-F0))*mix(vec3(.12,.075,.052),vec3(.56,.79,1.12),smoothstep(.71,.996,-reflected.z))*(1.-rough);
  // Project a broad reflection of the open door and mullions on glazed
  // surfaces. The steel rim and rubbed bar top see the same cold window.
  vec3 windowPoint=P+reflected*((-4.-P.z)/min(-.001,reflected.z));
  float soft=.019+.36*rough;
  float paneMask=1.-smoothstep(.93,1.03+soft,max(abs(windowPoint.x-1.38)*.49,abs(windowPoint.y-1.86)*1.03));
  float lattice=smoothstep(.031,.04+soft,min(seam((windowPoint.x+.64)/.81),abs(windowPoint.y-2.04)));
  float glassLobe=paneMask*(.29+.71*lattice)*smoothstep(-.02,.44,-reflected.z);
  spec+=glassLobe*(F0+.47*rim)*vec3(.73,1.17,1.77)*(1.-rough);
  spec+=soot*(.15+.71*rim)*vec3(.21,.065,.013)*pulse;
  if(kind==10||kind==11){
    float coal=pow(sat(dot(normalize(fire),reflected)),8.);
    spec+=coal*vec3(1.35,.395,.062)*pulse;
  }
  if(kind==8)spec*=.042;
  if(kind==7||kind==9)spec*=.38;
  vec3 result=albedo*energy*ao*(1.-metal*.49)*mix(1.,pulse,.91*soot);
  if(kind==3||kind==4||kind==5||kind==6) result.gb*=vec2(1.13,1.07);
  if(kind==17)result*=.81;
  result+=uReflect*spec*ao+emission;
  result+=uTorch*albedo*max(0.,dot(n,eye))*2./(.8+dist*dist);
  result=mix(result,vec3(.26,.35,.47),smoothstep(48.,330.,dist)*.97);
  gl_FragColor=vec4(result,1.);
}
`,Ia={spruce:0,ceiling:1,floor:2,cabinet:3,walnut:4,beam:5,post:6,rafter:5,brace:5,mullion:5,sill:5,door:3,mantel:4,hearth:7,coal:8,chimney:7,flue:9,"hearth-side":7},nn=Math.PI;function Xl(s,e,t,n){const i=new Et,r=s?4e3:-1;i.position.set(0,It(r),-r);const o=Zt(s?10768:5392),a={value:0},c={..._v(e),uDirect:{value:e.direct},uIndirect:{value:e.bounce},uTime:a,uTorch:{value:0},uReflect:{value:1},uSpruce:{value:t.spruce},uStone:{value:t.hearth},uIron:{value:t.iron},uWalnut:{value:t.walnut},uFloor:{value:t.floor},uWool:{value:t.wool}},l=new gt({uniforms:c,side:2,vertexShader:Iv.replace("// PROBES",ch),fragmentShader:Lv}),h=[],u=[];function d(C,N,k,O,H=[0,0,0],G){const Z=C.index?C.toNonIndexed():C;Z.applyMatrix4(new je().makeRotationFromEuler(new Cn(...H,"ZYX"))),Z.translate(...O);const q=Z.attributes.position.count,oe=new We(k),de=new Float32Array(q*3);for(let he=0;he<q;he++)oe.toArray(de,he*3);return Z.setAttribute("surface",new at(new Float32Array(q).fill(N),1)),Z.setAttribute("tint",new at(de,3)),Z.setAttribute("uv1",new at(G?new Float32Array(G):new Float32Array(q*2).fill(-1),2)),(G?h:u).push(Z),Z}function f(C){if(C.uv.length*3!==C.positions.length*2||Ia[C.kind]===void 0)throw Error("木屋光照贴图与木构不匹配。");const N=new rt;N.setAttribute("position",new Be(C.positions,3)),N.setAttribute("uv",new Be(C.uv,2)),N.computeVertexNormals(),d(N,Ia[C.kind],16777215,[0,0,0],[0,0,0],C.uv)}for(const C of e.atlas.surfaces)f(C);const m=(C,N,k,O=16777215,H=.016,G=[0,0,0])=>d(H?new kr(...N,1,H):new jt(...N),k,O,C,G),_=(C,N,k,O,H,G=[0,0,0],Z=12)=>d(new Wt(N,N*1.024,k,Z),O,H,C,G),g=(C,N,k,O,H,G=[nn/2,0,0])=>d(new ii(N,k,7,28),O,H,C,G),p=(C,N,k,O,H=32)=>d(new Or(N.map(G=>new _e(G[0],G[1])),H),k,O,C),y=12620388,x=11955755;for(const C of e.atlas.props){const N=Ia[C.kind];if(N===void 0)throw Error("木屋构件缺少材质。");m(C.center,C.size,N,C.kind==="mullion"?13086616:16772053,C.kind==="mullion"?.005:.018,[0,C.yaw,C.roll])}function v(C,N,k){_([C,N,k],.096,.049,10,y),_([C,N+.148,k],.061,.208,16,16757308),p([C,N,k],[[.105,.243],[.122,.258],[.074,.295],[.041,.301],[.041,.329],[0,.329]],11,x,14);for(const O of[0,nn*.5,nn,nn*1.5])_([C+.084*Math.sin(O),N+.135,k+.084*Math.cos(O)],.007,.235,10,y,[0,0,0],6);g([C,N+.361,k],.057,.006,11,x,[0,0,0])}function T(C,N,k){_([C,(N+4.16)/2,k],.014,4.16-N,10,9860434),p([C,N,k],[[0,.305],[.086,.291],[.096,.178],[.263,.053],[.363,.016],[.364,-.012],[.339,-.016]],11,12157513),_([C,N+.024,k],.286,.026,16,16752187),g([C,N-.007,k],.355,.011,11,8210977),g([C,N+.15,k],.115,.007,10,y);for(let O=0;O<6;O++)g([C,N+.37+O*.118,k],.062,.008,11,x,O%2?[0,nn/2,0]:[0,0,0]);d(new on(.078,18,12),16,16769181,[C,N-.019,k])}T(1.62,2.43,-1.294),T(-.69,2.73,2.677);for(const C of[-1,1]){const N=s?4:-4;for(const k of[-1,1])m([C*2.29,2.32,N+k*.135],[.322,.079,.267],5,15257535),v(C*2.29,2.386,N+k*.196);m([C*2.558,4.18,0],[5.47,.245,9.32],17,15002870,.112,[0,0,-C*.32774]);for(let k=0;k<18;k++){const O=.097+o()*.14;d(new on(1,8,6).scale(O,.075+o()*.091,.18+o()*.116),17,14740735,[C*5.073,3.29,(k-8.5)*.518])}}const w=-2.335;function S(C,N,k,O,H,G){const Z=new We(14604753).multiplyScalar(.62+.55*o()),q=new kr(O,H,G,1,Math.min(.064,H*.25)),oe=q.attributes.position;for(let de=0;de<oe.count;de++){const he=oe.getX(de),L=oe.getY(de),D=oe.getZ(de);oe.setXYZ(de,he+.019*Math.sin(21*L+7*D),L+.009*Math.cos(17*he-8*D),D+.029*Math.sin(15*he-7*L))}d(q,9,Z.getHex(),[C,N,k],[0,.047*(o()-.5),.068*(o()-.5)])}for(const C of[-1,1])for(let N=0;N<5;N++)S(w+C*.894,.425+N*.24,-1.395,.34+o()*.03,.241,.169);for(let C=0;C<5;C++)S(w+(C-2)*.43,1.636,-1.382,.429,.281,.212);for(let C=0;C<7;C++)S(w+(C-3)*.33,.152,-.926,.331,.272,.124);for(let C=0;C<7;C++){let N=w-.845;for(;N<w+.8;){const k=Math.min(w+.851-N,.32+o()*.39);S(N+k*.5,2.073+C*.295,-1.463,k-.006,.289,.093),N+=k}}for(let C=0;C<6;C++){const N=(o()-.5)*.62;_([w+(o()-.5)*.27,.367+.046*C,-1.61-.227*o()],.072+o()*.035,.82+.33*o(),12,10183494,[N,0,nn/2+.18*Math.sin(C*2)])}for(let C=0;C<50;C++){const N=w+(o()-.5)*1.36;d(new Vo(.018+o()*.034,0),12,9459010,[N,.335,-1.87+o()*.57])}for(let C=-3;C<=3;C++)_([w+C*.182,.45,-1.307],.012,.187,10,9995891,[-.17,0,0],8),d(new on(.019,8,5),11,x,[w+C*.182,.545,-1.319]);for(const C of[.379,.489])_([w,C,-1.32],.017,1.24,10,y,[0,0,nn/2],10);for(let C=0;C<(s?18:5);C++){const N=(s?-1.015:-1.187)+.158*(C%3)+.026*o(),k=.104+Math.floor(C/3)*.156+.018*o(),O=(s?-1.94:-2.265)+o()*.176,H=.073+.013*o();_([N,k,O],H,.567,5,9529940,[nn/2,0,0],18),_([N,k,O+.286],.87*H,.011,18,16308402,[nn/2,0,0],18)}for(const C of[-1,1]){const N=w+C*.735;g([N,1.83,-1.144],.046,.011,10,y,[0,0,0]),_([N,1.621,-1.143],.016,.345,10,y);const k=C===1?.075:.137;_([N,1.43,-1.14],k,.065,10,12298643,[nn/2,0,0],24),g([N,1.43,-1.093],k,.009,11,x,[0,0,0])}p([w+.35,1.93,-1.53],[[0,0],[.105,0],[.14,.14],[.136,.224],[.06,.29],[.062,.379],[.075,.384],[.075,.402],[.047,.398]],14,9325862),v(w-.54,1.944,-1.44);for(let C=0;C<11;C++){const N=w+.997+(o()-.5)*.136,k=1.51+o()*.113,O=-1.052+(o()-.5)*.093;_([N,k+.117,O],.0028,.366,5,14137959,[0,0,.2*(o()-.5)],5);for(let H=0;H<6;H++){const G=N+.039*(H%2?1:-1);d(new on(1,5,4).scale(.013,.047,.009),17,H%2?6648885:11046989,[G,k+.04-H*.032,O],[0,.26,H%2?.93:-.82])}}if(g([w+.976,1.761,-1.112],.072,.008,11,x,[nn/2,0,0]),s){p([1.637,.99,-1.534],[[.05,0],[.25,0],[.335,.034],[.38,.127],[.388,.218],[.374,.286],[.338,.333],[.338,.38],[.369,.391],[.368,.413],[.319,.413],[.318,.313]],10,15589063,52);for(const q of[-1,1]){g([1.637+q*.374,1.32,-1.534],.083,.019,10,13347205,[.18,0,.05*q]);for(const oe of[1.19,1.23])_([1.637+q*.238,oe,-1.534+.3],.017,.029,11,x,[nn/2,0,0],9)}g([1.637,1.399,-1.534],.363,.0085,11,9330733);const k=(q,oe,de,he)=>{_([q,oe,de],he,.009,15,16748048,[0,0,0],44);for(let L=0;L<46;L++){const D=o()*nn*2,F=Math.sqrt(o())*he*.881,V=.007+he*o()*.047;m([q+Math.cos(D)*F,oe+.006,de+Math.sin(D)*F],[V*1.63,V*.72,V],17,[6064944,16768390,16020258,7836726][L%4],0,[.28,D,.2])}};k(1.637,1.381,-1.534,.318),_([1.637+.182,1.613,-1.534-.131],.018,.696,5,16773045,[.16,0,-.46]),d(new on(1,12,10).scale(.046,.13,.024),5,16768664,[1.637+.31,1.887,-1.534-.08],[.16,0,-.46]);const O=(q,oe,de,he,L)=>{p([q,oe,de],[[.01,0],[.47*he,0],[.47*he,.075*he],[.73*he,.24*he],[.95*he,.59*he],[he,.83*he],[.988*he,.903*he],[.927*he,.911*he],[.89*he,.674*he],[.02,.22*he]],14,L)};O(.55,.997,-1.292,.169,16774618),k(.55,1.128,-1.292,.151),v(2.6,.925,-3.44);for(let q=0;q<5;q++)O(1.715,.909+q*.048,-3.49,.134,q%2?14014404:6782095);for(let q=0;q<4;q++){const oe=2.364+q*.235,de=-1.84+.125*Math.sin(3.41*q+.22),he=.093-q*.003,L=.163+.101*o();p([oe,.997,de],[[0,0],[he*.79,0],[he,.028],[he,L*.77],[he*.82,L*.928],[he*.82,L],[he*.95,L+.011],[0,L+.011]],14,[3492162,9982250,12888706,6192232][q],20),_([oe,1.025+L,de],he*.79,.036,4,15978385),d(new on(.018,8,5),11,x,[oe,1.065+L,de])}const H=new Gu;H.moveTo(0,0),H.bezierCurveTo(-.031,.084,-.207,.06,-.283,.131),H.bezierCurveTo(-.19,.149,-.068,.136,0,.085),H.bezierCurveTo(.068,.136,.19,.149,.283,.131),H.bezierCurveTo(.207,.06,.031,.084,.028,.016),H.lineTo(.061,-.068),H.lineTo(-.043,-.068),H.lineTo(0,0);for(const[q,oe,de,he]of[[1.105,-1.058,11,11239991],[1,-1.04,17,2386317]]){const L=new ac(H,{depth:.012,bevelThickness:.003,bevelSize:.003,bevelSegments:2,curveSegments:12});L.scale(q,q,1),d(L,de,he,[.234,.47,oe])}for(const q of[-.37,.855,2.06,3.39])for(const oe of[.232,.793])_([q,oe,-.986],.017,.025,11,x,[nn/2,0,0],10);_([-.015,1.032,-1.344],.013,.352,4,16043658,[nn/2,.64,0]),d(new on(1,12,9).scale(.047,.012,.069),4,16763014,[.112,1.027,-1.239],[0,.64,0]),p([-.219,.994,-1.647],[[0,0],[.084,0],[.091,.159],[.086,.169],[.079,.166],[.072,.023],[0,.034]],14,7557181),g([-.315,1.092,-1.647],.051,.01,14,7951162,[0,0,0]);for(const q of[[.15,.028,.16,1.18,1.93],[2.79,.024,.267,1.11,2.03]]){const[oe,de,he,L,D]=q;d(new zt(L,D),13,14727060,[oe,de,he],[-nn/2,0,0])}const G=new zt(1,1,14,30),Z=G.attributes.position;for(let q=0;q<Z.count;q++){const oe=Z.getX(q),de=Z.getY(q)+.5,he=.009*Math.sin(oe*31+.83*de),L=Math.min(0,de-.39);Z.setXYZ(q,1.038+.338*oe,1.009+L+he,-.921-Math.max(0,de-.38)*.85+he)}G.computeVertexNormals(),d(G,13,16772574,[0,0,0]);for(let q=0;q<36;q++){const oe=.875+q*.0094;_([oe,.605,-.918],.0027,.04+.034*o(),17,q%4===0?3162962:14993056,[0,0,.095*Math.sin(q)],4)}for(const q of[2.94,3.96]){_([q,.58,-.31],.243,.095,4,13932388);for(let oe=0;oe<3;oe++){const de=oe*2*nn/3;_([q+.174*Math.sin(de),.295,-.31+.174*Math.cos(de)],.039,.56,5,13211505)}}for(let q=0;q<4;q++)for(let oe=0;oe<4;oe++)O(3.73,.836+.63*q,-3.63+oe*.36,.147,oe%2?6721174:16572337)}if(!s){v(2.742,.623,-3.26),d(new zt(2.71,1.09),13,12954250,[0,.027,-3.38],[-nn/2,0,0]);for(const C of[-1.97,1.97])_([C,1.064,-3.723],.031,1.94,5,13277816,[0,0,-C*.038]),g([C-Math.sign(C)*.06,.21,-3.726],.085,.009,10,y);for(const C of[-3.33,-3.67])_([2.98,.726,C],.097,.195,14,3821903),g([2.878,.74,C],.071,.011,14,3821903,[0,0,0]);for(const C of[-1,1]){const N=C*2.139;for(const k of[.574,2.148])m([N,k,-3.853],[.174,.113,.042],10,11041871,.011),g([N,k-.043,-3.817],.066,.012,11,x,[0,0,0])}}const E=(C,N)=>{const k=new Xe(rh(C),l);return k.name=N,i.add(k),k},M=E(h,"Baked interior");M.castShadow=!0;const b=E(u,"Lodge fixtures"),R=new Et;Pv(R,n,a,s),R.traverse(C=>C.layers.set(1)),i.add(R);function z(C,N,k,O,H,G){a.value=C,c.uBounce.value=+N,c.uOrigin.value.copy(i.position).add(k),c.uReflect.value=+O,c.uTorch.value=+H,R.visible=G<46,b.visible=G<188}return{room:i,shell:M,update:z,uniforms:c}}function Dv(s){const e=[],t=[],n=(r,o,a,c,l)=>{for(let f=0;f<a.length-1;f++)for(let m=0;m<c.length-1;m++)e.push({at:[(a[f]+a[f+1])/2,(c[m]+c[m+1])/2],w:a[f+1]-a[f],h:c[m+1]-c[m],plane:r,depth:o,cold:l});const h=o-Math.sign(o)*.072,u=a[a.length-1]-a[0],d=c[c.length-1]-c[0];for(const f of a)t.push({at:[f,(c[0]+c[c.length-1])/2],w:.062,h:d,plane:r,depth:r==="x"?o-Math.sign(o)*.106:h,cold:l});for(const f of c)t.push({at:[(a[0]+a[a.length-1])/2,f],w:u,h:.062,plane:r,depth:r==="x"?o-Math.sign(o)*.102:h,cold:l})},i=[.98,1.87,2.48];for(const r of[-1,1]){const o=[r*3.23-.75,r*3.23,r*3.23+.75];n("z",4,o,i,.62),s||n("z",-4,o,i,.55),n("x",r*4.5,[-2.13,-1.36,-.59,.19,.96,1.73],[.98,1.99,2.72],1)}return s?n("z",-4,[-.64,.17,.98,1.79,2.6,3.41],[.9,2.03,2.82],.4):n("z",4,[-2.03,-1.22,-.41,.41,1.22,2.03],[.93,2.05,2.82],.6),{glass:e,bars:t}}const Nv=`#include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 look;attribute vec2 span;varying vec2 q,s;varying vec3 v,ray;
  void main(){q=uv;s=span;v=look;vec4 w=modelMatrix*vec4(position,1.);ray=w.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*w;
    #include <logdepthbuf_vertex>
  }`,Fv=`
  // Feathers: a barbed ridge every few centimetres along slowly turning stems.
  float feather(vec2 p){
    float sum=0.,a=.55;
    for(int i=0;i<4;i++){
      vec2 bend=texture(skyNoise,vec3(p*.35,float(i)*.21)).rg-.5;
      vec2 k=p+bend*.42;
      float stem=abs(fract(k.x*1.35+k.y*.38)-.5)*2.;
      float barb=abs(fract(k.y*8.6-stem*3.4*sign(fract(k.x*1.35+k.y*.38)-.5))-.5)*2.;
      sum+=a*(.42*pow(1.-stem,7.)+.80*pow(1.-barb,3.)*pow(1.-stem,.7));
      p=mat2(.76,.65,-.65,.76)*p*1.92+3.1;a*=.56;
    }
    return sum;
  }`;function ql(s,e,t){const{glass:n,bars:i}=Dv(e),r={value:0},o=Zt(e?6121:6011),a=(g,p)=>{const y=[],x=[],v=[],T=[],w=[];for(const b of g){const R=y.length/3,z=o()*20;for(const[C,N]of[[0,0],[1,0],[0,1],[1,1]]){const k=b.at[0]+(C-.5)*b.w,O=b.at[1]+(N-.5)*b.h;b.plane==="z"?y.push(k,O,b.depth):y.push(b.depth,O,k),x.push(C,N),v.push(b.cold,z,b.plane==="x"?1:b.depth<0?0:.5),T.push(b.w,b.h)}w.push(R,R+1,R+2,R+1,R+3,R+2)}const S=new rt;S.setAttribute("position",new Be(y,3)),S.setAttribute("uv",new Be(x,2)),S.setAttribute("look",new Be(v,3)),S.setAttribute("span",new Be(T,2)),S.setIndex(w);const E=p==="bar",M=new Xe(S,new gt({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-6,uniforms:{skyNoise:t.u.skyNoise,billow:t.u.billow},vertexShader:Nv,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D skyNoise,billow;varying vec2 q,s;varying vec3 v,ray;${Fv}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 m=q*s;vec2 e=min(m,s-m);
        float n=texture(skyNoise,vec3(m*.9+v.y,v.y*.37)).r,fine=texture(billow,vec3(m*5.3+v.y,.3)).g;
        ${E?`
        // Rime builds from the joints and along the lower edges of the timber.
        float along=s.x>s.y?q.y:q.x;
        float ice=smoothstep(.50,.86,n*.75+fine*.62-.30*(s.x>s.y?along:abs(along-.5)*1.6)+.14*v.x);
        float a=ice*.80;vec3 c=mix(vec3(.42,.50,.74),vec3(1.10,.62,.34),.30)*(.55+.6*fine);
        `:`
        // Ice grows inward from the cold bars and is deepest at the sill.
        float reach=mix(.10,.34,v.x)*(.45+1.25*n)*(1.+.8*(1.-q.y));
        float edge=min(e.x,e.y*.8),grown=1.-smoothstep(0.,reach,edge);
        float f=feather(m*3.4+v.y);
        float ice=clamp(grown*1.2+(f-.55)*1.1*smoothstep(reach*1.9,reach*.4,edge),0.,1.);
        ice=max(ice,v.x>.9?.62+.38*f:0.);
        float film=.05+.10*n*v.x;
        // Light arrives from outside and scatters; the fire warms the near side.
        float sunny=pow(max(0.,dot(normalize(ray),vec3(-.47,.105,-.877))),5.);
        vec3 outside=mix(vec3(.30,.42,.74),vec3(.44,.50,.74),n)*(v.z>.9?.85:1.)+vec3(3.0,1.35,.48)*sunny;
        vec3 c=outside*(.42+.75*f)+vec3(.30,.14,.05)*(1.-q.y)*.6+pow(fine,5.)*vec3(1.2,1.1,1.0);
        float a=max(film,ice*(.55+.42*f));`}
        gl_FragColor=vec4(c,min(a,.95));if(a<.012)discard;
      }`}));return M.name="Frost "+p,M.renderOrder=p==="bar"?21:20,M},c=new Et;c.add(a(n,"glass"),a(i,"bar")),s.add(c);const l=new Et,h={value:1080},u=[],d=230;for(let g=0;g<d;g++)u.push(o(),o(),o());const f=new rt;f.setAttribute("position",new Be(u,3));const m=new Si(f,new gt({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:r,height:h},vertexShader:`#include <common>
    #include <logdepthbuf_pars_vertex>
    uniform float time,height;varying float heat;varying vec2 dir;varying float thin;
    float h(float a){return fract(sin(a*127.1)*43758.5453);}
    vec3 path(vec3 k,float t,float lap,float leap){
      if(leap<.5)return vec3((k.x-.5)*1.05+.10*sin(9.*t+k.y*27.)*t,.10+t*1.45,k.z*.40+.05*sin(t*13.+k.x*40.));
      float a=(h(lap+k.x)-.5)*2.4,go=.55+1.0*h(lap+k.y);
      float w=t*1.25,up=1.9+1.5*h(lap+k.z);
      float y=.20+up*w-4.9*w*w;
      if(y<-.12)y=-.12+.10*abs(sin((w-.5)*9.))*exp(-(w-.5)*5.);
      return vec3((k.x-.5)*.8+sin(a)*go*w,y,.20+cos(a)*go*w);
    }
    void main(){
      vec3 k=position;float leap=step(.80,k.y),rate=mix(.42+.75*k.z,.30+.25*k.z,leap);
      float phase=time*rate+k.x*7.,t=fract(phase),lap=floor(phase);
      if(leap>.5&&h(lap*3.1+k.z)>.55)t=1.;
      vec3 p=path(k,t,lap,leap),p2=path(k,min(1.,t+.011*rate*2.),lap,leap);
      vec4 a=modelViewMatrix*vec4(p,1.),b=modelViewMatrix*vec4(p2,1.);
      gl_Position=projectionMatrix*a;vec4 q=projectionMatrix*b;
      vec2 mv=(q.xy/q.w-gl_Position.xy/gl_Position.w)*height*vec2(.9,.5);
      float size=clamp(height*.0052/max(.3,-a.z),1.3,height*.006),len=min(length(mv),height*.018);
      dir=len>.4?normalize(mv):vec2(1.,0.);gl_PointSize=size+len;thin=size/(size+len);
      heat=(1.-t)*(1.-t*.5)*(.55+.45*sin(time*19.+k.x*170.))*step(t,.999);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`#include <common>
    #include <logdepthbuf_pars_fragment>
    varying float heat,thin;varying vec2 dir;void main(){
      #include <logdepthbuf_fragment>
      vec2 d=gl_PointCoord-.5;d.y=-d.y;float al=max(0.,abs(dot(d,dir))-.5*(1.-thin)),o=dot(d,vec2(-dir.y,dir.x));
      float m=1.-smoothstep(.10,.5,length(vec2(al,o))/thin);
      gl_FragColor=vec4(mix(vec3(5.5,.75,.05),vec3(11.,4.6,1.1),heat),m*heat);}`}));if(m.position.set(-2.335,.46,-1.72),m.frustumCulled=!1,l.add(m),e){const g=[],p=[],y=(T,w,S,E,M,b)=>{for(let R=0;R<b;R++)g.push(T,w,S),p.push(R/b,o(),E,M)};y(1.637,1.42,-1.534,.25,1.75,30),y(.55,1.14,-1.292,.1,.62,14);const x=new rt;x.setAttribute("position",new Be(g,3)),x.setAttribute("seed",new Be(p,4));const v=new Si(x,new gt({transparent:!0,depthWrite:!1,uniforms:{time:r,height:h,billow:t.u.billow},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 seed;uniform float time,height;varying float a,r,up;varying vec2 q;
      void main(){float t=fract(seed.x+time*(.115+.05*seed.y)),R=seed.z;
        float turn=seed.y*6.28+t*2.2;
        vec3 p=position+vec3(cos(turn)*R*(.35+.75*t)+.10*sin(t*6.+time*.6)*t,t*seed.w,sin(turn)*R*(.35+.75*t));
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;
        gl_PointSize=min(height*R*(1.5+2.6*t)/max(.4,-v.z),height*.46);
        a=smoothstep(0.,.14,t)*pow(1.-t,1.25);r=seed.y*6.28+t*1.7;q=seed.xy;up=t;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float time;varying float a,r,up;varying vec2 q;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 e=mat2(c,s,-s,c)*d;
        float n=texture(billow,vec3(e*.62+q*3.,time*.05+q.y)).r,f=texture(billow,vec3(e*1.7+q*5.,time*.09)).g;
        float m=smoothstep(.5,.05,length(d)+.44*(.60-n*.7-f*.3))*(.35+1.1*n*n);
        // Lit from above by the pendant, from the left by the hearth.
        vec3 tint=mix(vec3(1.05,.52,.24),vec3(1.35,.98,.68),clamp(up*1.1-d.y*.6,0.,1.));
        gl_FragColor=vec4(tint*(.55+.7*n),m*a*.30);if(gl_FragColor.a<.003)discard;}`}));v.frustumCulled=!1,v.renderOrder=40,l.add(v)}l.traverse(g=>g.layers.set(1)),s.add(l);function _(g,p,y){r.value=g,h.value=y,l.visible=p<30,c.visible=p<120}return{update:_,still:c,live:l}}const hs=`uniform sampler2D cloudTex;
uniform vec2 airSize;
uniform float hazeSnow;
uniform samplerCube mountains;
uniform vec3 driftAir;
uniform float cliffsAir;
vec4 cloudAt(vec2 p){
  vec2 uv=p/airSize,delta=.63/vec2(textureSize(cloudTex,0));
  vec4 taps=texture2D(cloudTex,uv+delta)+texture2D(cloudTex,uv-delta)
    +texture2D(cloudTex,uv+vec2(delta.x,-delta.y))+texture2D(cloudTex,uv-vec2(delta.x,-delta.y));
  return .58*texture2D(cloudTex,uv)+.105*taps;
}
vec3 atmosphere(vec3 original,vec3 viewPos) {
  float farM=length(viewPos);
  if(farM<27.||hazeSnow<.1)return original;
  vec3 ray=inverseTransformDirection(-normalize(viewPos),viewMatrix);
  vec4 mist=cloudAt(gl_FragCoord.xy);
  vec4 rock=textureCube(mountains,ray+driftAir);
  float nearSun=pow(max(0.,dot(ray,vec3(-.47,.105,-.877))),7.);
  float ridge=smoothstep(.011,.055,rock.a)*cliffsAir;
  vec3 ambient=mix(vec3(.189,.24,.394),vec3(.661,.32,.176),nearSun);
  vec3 farSky=mix(ambient,rock.rgb*rock.rgb/.21,ridge);
  float t=smoothstep(36.,315.,farM);
  vec3 cold=mix(original,ambient,.51*t);
  float cover=smoothstep(58.,247.,farM);
  vec3 suspended=farSky*(1.-mist.a)+mist.rgb*mist.rgb/.225;
  float hazeDistance=length(ray-vec3(-.47,.105,-.877));
  float warmDust=exp(-hazeDistance*2.98)*smoothstep(.016,.104,hazeDistance);
  suspended*=vec3(1.+warmDust*.14,1.-warmDust*.29,1.-warmDust*.56);
  float hide=cover*max(mist.a,smoothstep(128.,327.,farM)*ridge);
  return mix(cold,suspended,hide);
}
`,zi=14,gc=[],ri={lampAt:{value:Array.from({length:zi},()=>new ct(0,-9999,0,1))},lampTint:{value:Array.from({length:zi},()=>new U)},lampGlow:{value:Array.from({length:zi},()=>new U)},lampCount:{value:0}};function wn(s,e,t,n=1,i=1,r=16751164,o=0){gc.push({s,x:e,y:t,color:new We(r),power:n,halo:i,flicker:o})}function Uv(){gc.sort((s,e)=>s.s-e.s)}function kv(s,e,t){const n=ri;let i=0;if(!t){const r=gc.filter(o=>o.s>s-26&&o.s<s+150).map(o=>({l:o,rank:o.power*o.power*(o.s<s?.5:1)/(18+Math.abs(o.s-s))})).sort((o,a)=>a.rank-o.rank);for(const{l:o}of r){if(i===zi)break;const c=Math.min(1,Math.max(0,(150-(o.s-s))/36))*Math.min(1,Math.max(0,(o.s-s+26)/9))*(1+o.flicker*(.13*Math.sin(e*11.3+o.s)+.09*Math.sin(e*19.7+o.x)));n.lampAt.value[i].set(o.x,o.y,-o.s,.34+.2*o.flicker),n.lampTint.value[i].set(o.color.r,o.color.g,o.color.b).multiplyScalar(o.power*c*7.5),n.lampGlow.value[i].set(o.color.r,o.color.g,o.color.b).multiplyScalar(o.halo*c*.045),i++}}n.lampCount.value=i}const Qs=`
uniform vec4 lampAt[${zi}];uniform vec3 lampTint[${zi}];uniform int lampCount;
vec3 warmLight(vec3 at,vec3 n){
  vec3 sum=vec3(0.);
  for(int i=0;i<${zi};i++){
    if(i>=lampCount)break;
    vec3 d=lampAt[i].xyz-at;
    float r2=dot(d,d);
    // A zero normal asks for the ambient response of a snowflake.
    float wrap=max(0.,(dot(d,n)*inversesqrt(r2)+.32)/1.32);
    float edge=1.-smoothstep(420.,900.,r2);
    sum+=lampTint[i]*wrap*edge/(3.2+r2);
  }
  return sum;
}
`,Ut={from:600,to:1600,arm:704,release:812,spent:1425},vc=Ut.to-Ut.from,os=s=>It(Ut.from)+(It(Ut.to)-It(Ut.from))*(s-Ut.from)/vc;function xh(s,e=1){return(43+(Math.sin(s*.038+2*e)*5.7+Math.sin(s*.0171+e)*7.5+Math.sin(s*.154)*2.1))*xe(602,690,s)*(1-xe(1389,1496,s))}function Yl(s){return s<770?108-68*xe(704,770,s):s<1060?40-13*xe(770,1060,s):s<1160?27-45*xe(1060,1160,s):-18-74*xe(1160,1360,s)}class jl{constructor(){re(this,"active",!1);re(this,"front",0);re(this,"intensity",0);re(this,"fall",0);re(this,"length",30);re(this,"released",!1);re(this,"near",0);re(this,"skill",0)}seed(e){this.skill=0,this.released=e.s>Ut.arm,this.front=e.s+Yl(e.s),this.fall=xe(Ut.arm-4,766,e.s),this.shape(e)}shape(e){this.intensity=xe(Ut.arm-6,Ut.arm+22,e.s)*(1-xe(Ut.spent-130,Ut.spent,Math.max(e.s,this.front-120))),this.active=this.intensity>.002&&Gr(e.s)>.02,this.length=46+190*xe(735,930,e.s);const t=this.front-e.s;this.near=this.active?this.intensity*(.28+.72*Math.exp(-(((t-14)/74)**2))):0}step(e,t){if(e.s<Ut.arm){this.released=!1,this.active=!1,this.near=this.intensity=0,this.front=e.s+108,this.fall=0,this.skill=0;return}this.released||(this.released=!0,this.fall=0,this.front=Ut.release),this.skill=ni(this.skill,_t((27.5-e.speed)*1.35,-13,8),.7,t);const n=e.s+Yl(e.s)+this.skill,i=e.running?Math.max(9,e.speed+(n-this.front)*.9):0;(e.s>748||n>this.front)&&(this.front+=i*t),this.fall=_t(this.fall+t/2.3),this.shape(e)}}function Bv(){const e=new Uint16Array(2e3),t=Au.toHalfFloat;for(let i=0;i<500;i++){const r=Ut.from+vc*(i+.5)/500;e.set([t(tt(r)),t(It(r)-os(r)),t(kt(r)),t(xh(r))],i*4)}const n=new Bo(e,500,1,1023,1016);return n.minFilter=n.magFilter=1006,n.wrapS=n.wrapT=1001,n.needsUpdate=!0,n}function Ov(s,e,t){const i=Zt(66017),r=new on(1,14,10),o=r.attributes.position;for(let u=0;u<o.count;u++){const d=o.getX(u),f=o.getY(u),m=o.getZ(u),_=1+.21*Math.sin(5*d+3*f)*Math.cos(4*m-2*d);o.setXYZ(u,d*_,f*_*.82,m*_)}r.computeVertexNormals();const a=new Ju;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("normal",r.attributes.normal);const c=new Float32Array(900*4);for(let u=0;u<900;u++)c.set([i(),i(),i(),i()],u*4);a.setAttribute("seed",new zs(c,4)),a.instanceCount=900;const l={slide:{value:new ct},keep:{value:9.5},clock:{value:0},corridor:{value:t},powder:{value:e.powder},line:{value:new _e(os(Ut.from),(os(Ut.to)-os(Ut.from))/vc)}},h=new Xe(a,new gt({uniforms:l,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec4 seed;
    uniform vec4 slide;uniform float clock,keep;uniform sampler2D corridor;uniform vec2 line;
    varying vec3 vN,vP,vWorld;varying float vUp;
    mat3 turn(vec3 a,float t){
      float c=cos(t),s=sin(t);a=normalize(a);vec3 k=a*(1.-c);
      return mat3(c+a.x*k.x,a.y*k.x+a.z*s,a.z*k.x-a.y*s,a.x*k.y-a.z*s,c+a.y*k.y,a.z*k.y+a.x*s,a.x*k.z+a.y*s,a.y*k.z-a.x*s,c+a.z*k.z);
    }
    void main(){
      float cycle=clock*(.16+.13*seed.y)+seed.x*7.;
      float t=fract(cycle),lap=floor(cycle);
      float h1=fract(seed.z+lap*.618),h2=fract(seed.w+lap*.381);
      float u=mix(-9.,54.,t);                       // slides back through the head
      float s=slide.x-u;
      vec4 c=texture2D(corridor,vec2((s-600.)/1000.,.5));
      float d=mix(c.z+4.,9.5+4.*h2,pow(t,.55))+3.*(h1-.5);
      d=max(d,keep+5.*h2);
      float bank=.7*max(0.,min(d,c.z+5.)-2.6);
      float hop=abs(sin((cycle*3.+h1)*3.14159*2.))*(1.-t)*(1.1+3.6*h2);
      float size=(.05+.42*h1*h1*h1*h1)*smoothstep(0.,.06,t)*(1.-smoothstep(.86,1.,t))*slide.y;
      vec3 at=vec3(c.x+d,line.x+line.y*(s-600.)+c.y+bank+hop+size*.4,-s);
      mat3 r=turn(vec3(h1-.5,.23,h2-.5),clock*(3.+5.*h2)+h1*9.);
      vec3 p=at+r*(position*size);
      vN=r*normal;vP=position;vUp=hop+bank;
      vec4 view=viewMatrix*modelMatrix*vec4(p,1.);
      vWorld=(modelMatrix*vec4(p,1.)).xyz;
      gl_Position=projectionMatrix*view;
      if(size<.02||slide.z<.92)gl_Position=vec4(9.,9.,9.,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    uniform sampler2D powder;
    varying vec3 vN,vP,vWorld;varying float vUp;
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(vN);
      float grain=texture2D(powder,vP.xz*.31+vP.y*.2).r;
      n=normalize(n+(grain-.55)*.7);
      float sunny=max(0.,dot(n,vec3(-.47,.105,-.877)))*smoothstep(1.,8.,vUp);
      vec3 c=(.45+.62*grain)*(vec3(.21,.31,.55)*(.62+.38*n.y)+vec3(2.6,1.32,.6)*sunny);
      gl_FragColor=vec4(c,1.);
    }`}));return h.frustumCulled=!1,h.visible=!1,s.add(h),{mesh:h,uniforms:l}}const er=`// The same sunset the sky shader draws, cheap enough for a reflected ray.
vec3 heaven(vec3 r,samplerCube ridges){
  float sd=length(r-vec3(-.47,.105,-.877));
  float warmth=exp(-sd*2.11);
  vec3 low=mix(vec3(.324,.335,.466),vec3(3.25,.712,.151),warmth);
  vec3 c=mix(low,vec3(.076,.163,.352),smoothstep(.011,.382,r.y));
  c+=vec3(1.97,.681,.139)*exp(-sd*9.)+vec3(4.54,2.2,.6)*exp(-sd*37.);
  c=mix(c,vec3(.30,.37,.56),smoothstep(0.,.25,-r.y));
  vec4 rock=textureCube(ridges,r);
  return mix(c,rock.rgb*rock.rgb/.21,smoothstep(.009,.05,rock.a)*step(-.2,r.y));
}
`,zv=(()=>{const s=Zt(77123);return Float32Array.from({length:4096},()=>s())})(),ei=(s,e,t)=>zv[(Math.imul(s,73856093)^Math.imul(e,19349663)^Math.imul(t,83492791))&4095];function Fi(s,e,t){const n=Math.floor(s),i=Math.floor(e),r=Math.floor(t);let o=s-n,a=e-i,c=t-r;o=o*o*(3-2*o),a=a*a*(3-2*a),c=c*c*(3-2*c);const l=(h,u,d)=>h+(u-h)*d;return l(l(l(ei(n,i,r),ei(n+1,i,r),o),l(ei(n,i+1,r),ei(n+1,i+1,r),o),a),l(l(ei(n,i,r+1),ei(n+1,i,r+1),o),l(ei(n,i+1,r+1),ei(n+1,i+1,r+1),o),a),c)}function As(s,e,t,n){let i=0,r=.5,o=1;for(let a=0;a<n;a++){const c=1-Math.abs(2*Fi(s,e,t)-1);i+=r*c*c*o,o=.4+.6*c,r*=.52,s*=2.07,e*=2.03,t*=2.11}return i}function Kl(s,e){const t=Math.floor(s),n=Math.floor(e);let i=9,r=9;for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=Math.hypot(t+a+ei(t+a,n+o,3)-s,n+o+ei(t+a,n+o,8)-e);c<i?(r=i,i=c):c<r&&(r=c)}return 1-xe(0,.62,r-i)}const ss=[1668,1724,1775].map((s,e)=>({s,x:Bn(s,"ice")+[-1.7,1.9,-.6][e],r:[1.55,1.9,1.35][e]})),Gv=`#include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec2 cap;varying vec2 vCap;varying vec3 p,N,V;
  void main(){
    p=position;N=normal;vCap=cap;
    vec4 hit=modelMatrix*vec4(position,1.);V=cameraPosition-hit.xyz;
    gl_Position=projectionMatrix*viewMatrix*hit;
    #include <logdepthbuf_vertex>
  }`,Vv=`#include <common>
  #include <logdepthbuf_pars_fragment>
  uniform sampler2D rock,frost;uniform highp sampler3D billow,skyNoise;uniform float wind;
  varying vec2 vCap;varying vec3 p,N,V;
  ${hs}${er}
  const vec3 SUN=vec3(-.47,.105,-.877);
  vec3 tri(sampler2D m,vec3 at,vec3 w){return texture2D(m,at.zy).rgb*w.x+texture2D(m,at.xz).rgb*w.y+texture2D(m,at.xy).rgb*w.z;}
  vec3 bump(vec3 n,float h,float k){
    vec3 dx=dFdx(-V),dy=dFdy(-V),a=cross(dy,n),b=cross(n,dx);float det=dot(dx,a);
    return normalize(abs(det)*n-sign(det)*k*(dFdx(h)*a+dFdy(h)*b));
  }`;function Hv(s,e,t){const n={...e.aerial,rock:{value:s.maps.granite},frost:{value:s.maps.powder},billow:e.u.billow,skyNoise:e.u.skyNoise,wind:t,wells:{value:ss.map(c=>new ct(c.x,-c.s,c.r,0))}},i=(c,l={})=>new gt({uniforms:n,side:2,vertexShader:Gv,fragmentShader:Vv+c,...l}),r=i(`
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
      float dist=length(V);
      vec3 u=p;u.y+=p.z*.11+1.7*sin(p.x*.13+p.z*.05);
      vec3 broad=tri(rock,u*vec3(.031,.047,.031),w),mid=tri(rock,u*vec3(.13,.21,.13)+broad.r*.4,w),fine=tri(rock,u*.61,w);
      float grit=dot(mid,vec3(2.7)),pebble=dot(fine,vec3(2.7)),mass=dot(broad,vec3(2.7));
      float relief=mass*2.2+grit*.62+pebble*.10;
      vec3 m=bump(n,relief,mix(.30,.10,smoothstep(16.,120.,dist)));
      m=normalize(mix(m,n,.25+.5*smoothstep(40.,190.,dist)));
      float powder=tri(frost,p*.23,w).r,run=texture2D(frost,vec2(p.z*.21+p.x*.2,p.y*.017)).r;
      float hold=m.y*.85+n.y*.95+.40*(powder-.55)+.44*(run-.55)-.16*(grit-.8)+.16;
      float snow=max(smoothstep(.34,.66,hold),smoothstep(.45,.75,vCap.x+.3*(powder-.55)));
      float hollow=mix(.34,1.,vCap.y);
      vec3 stone=(broad*.55+mid*.65)*vec3(.82,.86,.97)*(.62+.55*grit)*(.72+.4*pebble);
      stone=mix(stone,vec3(.16,.105,.075),.30*smoothstep(.55,.72,texture2D(frost,u.zy*.019).g));
      vec3 albedo=mix(stone,vec3(.86,.90,.98)*(.70+.5*powder),snow);
      // The far wall throws its shadow a third of the way up this one.
      float high=vCap.x>1.5?1.:0.;
      float lit=smoothstep(9.,30.,p.y-FLOOR(-p.z));
      float sunny=max(0.,dot(m,SUN))*lit*hollow;
      vec3 sky=vec3(.155,.235,.46)*(.55+.45*m.y)+vec3(.05,.065,.11);
      vec3 c=albedo*(sky*hollow*1.25+vec3(3.7,1.72,.74)*sunny);
      c+=snow*vec3(.55,.25,.11)*pow(1.-max(0.,dot(m,eye)),3.)*lit*.6;
      gl_FragColor=vec4(atmosphere(c,(viewMatrix*vec4(-V,0.)).xyz*-1.),1.);
    }`),o=i(`
    uniform vec4 wells[3];
    float vein(vec3 q){float a=texture(skyNoise,q).r,b=texture(skyNoise,q*2.7+.3).g;return pow(1.-abs(2.*fract(a*2.6+.35*b)-1.),6.)*smoothstep(.30,.62,b);}
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      float rim=vCap.x,rise=vCap.y;
      float dent=texture(billow,p*vec3(.31,.31,.21)).r,small=texture(billow,p*vec3(1.05,1.05,.72)).g;
      n=bump(n,dent*.62+small*.12,.30*(1.-.75*smoothstep(8.,60.,length(V))));
      float s=-p.z;
      float inlet=exp(-max(0.,s-1624.)/11.),outlet=exp(-max(0.,1807.-s)/19.);
      float shaft=0.,eye2=0.;
      for(int i=0;i<3;i++){float d=length(p.xz-wells[i].xy)/wells[i].z;shaft+=exp(-d*d*.30);eye2+=1.-smoothstep(.55,1.05,d+.35*(dent-.5));}
      shaft*=smoothstep(.10,.95,rise);eye2*=smoothstep(.80,.97,rise);
      float open=clamp(.015+.16*rise*rise+.80*shaft+.50*inlet+.62*outlet+.15*rim*(.4+rise),0.,1.6);
      float path=mix(4.6,.42,clamp(open,0.,1.))*(.62+.75*dent);
      vec3 pass=exp(-path*vec3(.94,.315,.098));
      vec3 body=pass*vec3(.27,.50,.74)*(.085+1.55*open);
      vec3 bend=refract(-eye,n,.763);
      float one=vein((p+bend*.45)*vec3(.071,.071,.052)),two=vein((p+bend*1.5)*vec3(.043,.043,.031)+.37);
      body+=one*vec3(.13,.31,.46)*(.05+.7*open)+two*vec3(.03,.12,.26)*(.10+.7*open);
      float air=smoothstep(.66,.83,texture(billow,(p+bend*.8)*1.9).g);
      body+=air*vec3(.10,.21,.30)*open;
      vec3 r=reflect(-eye,normalize(mix(normalize(N)*sign(dot(normalize(N),eye)),n,.45)));
      float f=.022+.978*pow(1.-max(0.,dot(n,eye)),5.);
      vec3 mirror=vec3(.018,.060,.13)
        +vec3(1.9,.86,.42)*pow(max(0.,-r.z),14.)*(.02+1.1*outlet)
        +vec3(.55,.68,1.05)*pow(max(0.,r.z),7.)*(.12+1.1*inlet)
        +vec3(.55,.95,1.25)*pow(max(0.,r.y),5.)*(.10+1.2*shaft);
      vec3 c=mix(body,mirror,clamp(f*1.15,0.,1.))+mirror*vec3(.55,.8,1.)*.13*(.4+rim);
      // Hoar frost whitens the two mouths; daylight burns through the shafts.
      float hoar=smoothstep(.55,1.05,max(inlet,outlet)*(.62+.5*dent));
      c=mix(c,vec3(.50,.62,.86)*(.55+.6*dent)+vec3(.72,.33,.14)*outlet*max(0.,dot(n,SUN)),hoar*.72);
      c+=eye2*vec3(2.0,2.9,3.6);
      
      gl_FragColor=vec4(c,1.);
    }`),a=i(`
    void main(){
      #include <logdepthbuf_fragment>
      vec3 n=normalize(N),eye=normalize(V);if(dot(n,eye)<0.)n=-n;
      vec3 w=pow(abs(n),vec3(4.));w/=dot(w,vec3(1.));
      float powder=tri(frost,p*.21,w).r,dent=texture(billow,p*vec3(.13,.21,.13)).r,fine=texture(billow,p*.72).g;
      vec3 m=bump(n,dent*1.3+fine*.24+powder*.2,.55);
      float snow=smoothstep(.10,.50,m.y+.6*(powder-.5)+.75*(vCap.x-.45));
      float path=1.1+2.6*(1.-dent)*(.5+fine);
      vec3 blue=exp(-path*vec3(1.02,.46,.20))*vec3(.40,.62,.84)*(.55+.5*m.y)+vec3(.016,.045,.09);
      float sunny=max(0.,dot(m,SUN));
      vec3 c=blue*(1.05+1.3*sunny)+vec3(.95,.45,.2)*pow(max(0.,dot(reflect(-eye,m),SUN)),26.)*1.4;
      c+=smoothstep(.72,.9,fine)*vec3(.16,.28,.36);
      vec3 cap=vec3(.86,.90,.98)*(.74+.45*powder)*(vec3(.20,.30,.56)*(.6+.4*m.y)+vec3(2.5,1.22,.56)*sunny);
      c=mix(c,cap,snow);
      c=mix(c,vec3(.07,.18,.33),(1.-vCap.y)*.62);
      gl_FragColor=vec4(atmosphere(c,(viewMatrix*vec4(-V,0.)).xyz*-1.),1.);
    }`);return{cliff:r,ice:o,crust:a,uniforms:n}}class vr{constructor(){re(this,"xyz",[]);re(this,"cap",[])}add(e,t,n,i,r){this.xyz.push(e,t,-n),this.cap.push(i,r)}mesh(e,t,n=!0){const i=new rt,r=[],o=this.cap.length/2;for(let c=0;c<o-e;c++){if((c+1)%e===0)continue;const l=c+e;r.push(c,c+1,l,l,c+1,l+1)}i.setAttribute("position",new Be(this.xyz,3)),i.setAttribute("cap",new Be(this.cap,2)),i.setIndex(r),i.computeVertexNormals();const a=new Xe(i,t);return a.castShadow=n,a}}function Wv(s,e){const t=[[0,-.5],[.05,-.44],[.1,-.34],[.19,-.19],[.25,-.06],[.39,.1],[.5,.22],[.74,.36],[1,.5],[0,.52]],n=new Or(t.map(([r,o])=>new _e(r,o)),9),i=new Zn(n,new gt({uniforms:s.uniforms,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 p,N,V;varying float tip;
      void main(){
        vec4 hit=modelMatrix*instanceMatrix*vec4(position,1.);p=(instanceMatrix*vec4(position,1.)).xyz;
        N=mat3(instanceMatrix)*normal;V=cameraPosition-hit.xyz;tip=position.y+.5;
        gl_Position=projectionMatrix*viewMatrix*hit;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform samplerCube mountains;varying vec3 p,N,V;varying float tip;
      ${er}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(N),e=normalize(V);
        float ring=texture(billow,p*vec3(.9,3.1,.9)).g;
        n=normalize(n+vec3(0.,(ring-.45)*.34,0.));
        float f=.04+.96*pow(1.-abs(dot(n,e)),4.);
        float s=-p.z,out_=exp(-max(0.,1807.-s)/17.),in_=exp(-abs(s-1624.)/9.);
        vec3 through=exp(-(1.-f)*(.4+tip*1.5)*vec3(1.15,.40,.12))*vec3(.42,.76,1.02)*(.20+.85*out_+.62*in_+.10*ring);
        through+=vec3(.20,.42,.58)*pow(1.-abs(dot(n,e)),2.)*(.35+out_)+vec3(.30,.55,.72)*pow(max(0.,1.-abs(n.x*.8+.25)),12.)*.35;
        vec3 c=through+min(heaven(reflect(-e,n),mountains),vec3(4.))*f*(.16+.85*out_+.8*in_);
        c+=vec3(1.6,.72,.3)*pow(max(0.,dot(-e,vec3(-.47,.105,-.877))),7.)*out_*(1.-.5*f);
        gl_FragColor=vec4(c,1.);
      }`}),e);return i.count=0,i.frustumCulled=!1,i}function Xv(s,e,t){const n=Hv(s,t,e),i=It(600),r=It(1500);n.cliff.fragmentShader=n.cliff.fragmentShader.replace("void main(){",`#define FLOOR(s) (${i.toFixed(2)}+(${((r-i)/900).toFixed(6)})*((s)-600.))
void main(){`);const o=[],a=Zt(90331),c=new Mt;function l(x,v,T){s.parent.add(T),o.push({from:x,to:v,mesh:T})}const h=Wv(n.ice,1500);let u=[];function d(x,v,T,w,S,E=0){c.position.set(x,v-S/2,-T),c.rotation.set(E*.6,a()*6.3,E),c.scale.set(w,S,w),c.updateMatrix(),u.push(c.matrix.clone())}function f(x,v){if(!u.length)return;const T=new Zn(h.geometry,h.material,u.length);u.forEach((w,S)=>T.setMatrixAt(S,w)),T.frustumCulled=!1,u=[],l(x,v,T)}function m(x,v,T){const w=new vr,S=Math.ceil((v-x)/1.15),E=34;for(let M=0;M<=S;M++){const b=x+(v-x)*M/S,R=tt(b),z=R+T*(kt(b)+2.1),C=He(b,z),N=It(b),k=Math.min(1,...uh.map(L=>xe(13,52,Math.abs(b-L)))),O=Math.max(C-N+.2,xh(b,T)*(.6+.4*k))+N,H=O-C,G=xe(0,16,H);for(let L=0;L<=E;L++){const D=L/E,F=C-3+D*(H+3),V=D*5.2+Fi(b*.028,T*7,2)*1.7,le=Math.floor(V)+xe(.72,1,V-Math.floor(V));let ve=1+H*.055*le+D*H*.06;const ce=As(b*.021,F*.017,T*3.1,3),Me=As(b*.075,F*.061,T*9.7,4),Pe=Fi(b*.55,F*.47,T*5),we=(ce-.42)*13.5+(Me-.4)*5.2+(Pe-.5)*.72;ve-=we*G*(.35+.65*Math.sin(Math.PI*Math.min(1,D*1.12))),ve=Math.max(ve,.15-D*1.4),w.add(z+T*ve,F,b,0,Math.min(1,Math.max(0,.62+we*.105)))}const Z=Fi(b*.061,T*4,9),q=G*(.5+2.9*Math.max(0,Z-.28)),oe=G*(1.1+2.7*Fi(b*.09,2,T)),de=w.xyz.length-3,he=(w.xyz[de]-z)*T;for(const[L,D,F]of[[-q*.45,.02,.9],[-q*.86,.34,1],[-q,.72,1],[-q*.82,1.1,1],[-q*.3,1.42,1],[1.7,1.62,1],[5.2,1.42,1],[12,.86,1],[23,-2.1/Math.max(oe,.4),1],[38,-9/Math.max(oe,.4),1]])w.add(z+T*(he+L),O+D*oe,b,F,.86+.14*Math.min(1,D));G>.8&&M%2===0&&a()>.35&&d(z+T*(he-q*.5),O+.1,b,.1+.16*a(),1.1+a()**2*4.6)}l(x,v,w.mesh(E+11,n.cliff)),f(x,v)}function _(){const x=new vr,v=560,T=112,w=(b,R)=>{const z=R*Math.PI,C=Bn(b,"ice"),N=He(b,C),k=z*8.3,O=k*.48+.5*Math.sin(b*.11),H=.28+.72*xe(0,9,Math.min(b-rn,Mn-b)),G=Kl(O,b*.27)*H+.5*(1-H),Z=Kl(k*1.15+9,b*.62)*H,q=1.05*(Fi(b*.1,z*1.4,4)-.5)+.8*(Fi(b*.043,z*.8,11)-.35),oe=1+.16*Math.sin(b*.071+1)*Math.sin(z),de=7.62+q+.98*(1-G)*Math.sin(z)**.5-.34*G+.2*(1-Z);return{x:C+Math.cos(z)*de,y:N-1.35+Math.sin(z)*de*1.36*oe,rim:.7*G+.3*Z,rise:Math.sin(z)}};for(let b=0;b<=v;b++){const R=rn-.6+b/v*(Mn-rn+1.2);for(let z=0;z<=T;z++){const C=w(R,z/T);x.add(C.x,C.y,R,C.rim,C.rise)}}l(rn,Mn,x.mesh(T+1,n.ice,!1));const S=(b,R)=>{const z=R*Math.PI,C=Math.cos(z),N=Math.sin(z),k=Bn(b,"ice"),O=He(b,k),H=C<0?34:11.9,G=17.5+3.6*Math.sin(b*.047)+4.4*(Fi(b*.08,2,1)-.5),Z=As(C*2.2+3,b*.055,1.7,4),q=k+C*H*(.95+.1*Z),oe=G*N**(C<0?.52:.78)*(.8+.34*Z),de=(q-k)/9.9,he=Math.abs(de)<1?.7+15.6*Math.sqrt(1-de*de):0;return{x:q,y:O-3+Math.max(0,oe,he+3*xe(0,.5,he)),crack:Z}},E=new vr,M=60;for(let b=0;b<=70;b++){const R=rn-1.2+b/70*(Mn-rn+2.4);for(let z=0;z<=M;z++){const C=S(R,z/M);E.add(C.x,C.y,R,.72,.8+.2*C.crack)}}l(rn,Mn,E.mesh(M+1,n.crust));for(const[b,R]of[[rn-.6,-1],[Mn+.6,1]]){const z=new vr,C=11;for(let N=0;N<=T;N++){const k=N/T,O=w(b,k),H=S(b+R*.6,k);for(let G=0;G<=C;G++){const Z=G/C,q=O.x+(H.x-O.x)*Z,oe=O.y+(H.y-O.y)*Z,de=As(q*.16+4,oe*.13,b*.1,4),he=Math.sin(Math.PI*Math.min(1,Z*.93))*(1.1+4.6*(de-.2))*(.3+.7*Math.sin(k*Math.PI));z.add(q,oe,b+R*Math.max(-.2,he),xe(.34,.92,Z)*.98,Math.min(1,.42+de*.9+Z*.2))}}l(b-2,b+2,z.mesh(C+1,n.crust))}for(let b=0;b<470;b++){const R=b<120,z=R?b<62?rn-.3+a()*2.4:Mn+.3-a()*2.6:rn+(Mn-rn)*a(),C=.5+(a()-.5)*(R?.62:.5),N=w(z,C),k=a()**3;d(N.x*.985+Bn(z,"ice")*.015,N.y+1.15,z,.06+.2*k+.03*a(),(R?1.5:1.35)+k*(R?3.6:2.7)+a()*.8,(a()-.5)*.1)}f(rn,Mn)}function g(){for(const x of[-1,1]){const v=new vr;for(let T=0;T<=52;T++){const w=At-8+T*1.22,S=Bn(w,"bridge")+x*5.58,E=xe(At-6,At+13,w)*(1-xe(At+26,At+53,w));for(let M=0;M<12;M++){const b=M/11,R=S+x*(b*7+(As(w*.11,b*2,x,3)-.4)*2.4);v.add(R,He(w,R)-2.31+E*(2.3+1.9*b+2.2*(As(w*.17,b*1.3,x+5,3)-.3)),w,b>.86?1:0,.55+.4*b)}}l(At-8,At+56,v.mesh(12,n.cliff))}}function*p(){for(let x=600;x<1500;x+=150){for(const v of[-1,1])m(x,x+150,v);yield .76*(x-450)/900}_(),g(),yield 1}function y(x){for(const v of o)v.mesh.visible=x>=v.from-262&&x<=v.to+119,v.mesh instanceof Xe&&!(v.mesh instanceof Zn)&&(v.mesh.castShadow=v.mesh.visible&&x>=v.from-70&&x<=v.to+49)}return{build:p,update:y,materials:n}}const qt=5,Us=.218,La=qt*160;function qv(s,e,t,n=1){const i=Math.abs(Math.abs(s)/n-Us)-.064,r=e*(1+Math.sign(s)*t*.22),o=1-xe(-.042,.017,i),a=1-xe(0,.037,Math.abs(i-.029));return{dist:i,dy:(-.047*o+.018*a)*r,shade:(a*.32-o)*r}}class xc{constructor(){re(this,"rows",new Array(La));re(this,"prev");re(this,"count",0);re(this,"breaks",0)}clear(){this.rows.fill(void 0),this.prev=void 0,this.count=this.breaks=0}at(e){const t=this.rows[e%La];return(t==null?void 0:t.index)===e?t:void 0}stamp(e,t,n,i,r){if(!r){this.prev&&this.breaks++,this.prev=void 0;return}const o=this.prev;if(this.prev={s:e,x:t},!o||o.s>=e)return;const a=(t-o.x)/(e-o.s),c=Math.hypot(1,_t(a,-1,1));for(let l=Math.floor(o.s*qt)+1;l<=Math.floor(e*qt);++l)this.rows[l%La]={index:l,x:o.x+(l/qt-o.s)*a,edge:n,pressure:i,scale:c},this.count++}}const _h=s=>Math.max(0,s-4005)*.335,Yt=40,ks=[0,.09,.114,.125,.14,.154,.175,.2,.218,.237,.26,.282,.296,.311,.325,.344,.41,.63,1],yh=[1.6,2.6,4,6,8,11,15,21,30,48,72,100,135,180,240,310],ja=ks.length-1+14+yh.length,vn=2*ja+1;function Yv(s,e,t){const n=Math.abs(s),i=Math.sign(s),r=(t==null?void 0:t.x)??0,o=(t==null?void 0:t.scale)??1;if(n<ks.length)return r+i*ks[n]*o;const a=n-ks.length+1;return a<=14?r+i*o+(i*(e-o)-r)*a/14:i*(e+yh[a-15])}function bh(s){const e=[];for(let t=0;t<s;t++)for(let n=0;n<vn-1;n++){const i=t*vn+n;e.push(i,i+1,i+vn,i+1,i+vn+1,i+vn)}return new at(new Uint16Array(e),1)}const jv=bh(Yt*qt),Kv=bh(Yt/2);class Zv{constructor(){re(this,"centres",new xc);re(this,"station",0);re(this,"offset",0);re(this,"lookAhead",12);re(this,"sign",0);re(this,"revision",-1)}prepare(e,t,n){const i=Math.floor(e*qt);if(i===this.revision)return!1;this.revision=i,this.station=e,this.sign=n==="bridge"?1:n==="ice"?-1:0;const r=t-tt(e)-this.sign*Oi(e);return this.lookAhead=Math.max(Math.abs(this.offset),Math.abs(r))>.081||Oi(e+14)>.01?12:.6,this.offset=r,!0}forecast(e){const t=e/qt;if(t<this.station-.22)return;const n=(this.sign*Oi(t)+this.offset)*(1-xe(0,this.lookAhead,t-this.station));if(!(Math.abs(n)<1e-4))return{index:e,x:tt(t)+n,scale:1,edge:0,pressure:0}}clear(){this.centres.clear(),this.revision=-1,this.sign=0,this.offset=0}sample(e,t){this.centres.stamp(e,t,0,0,!0)}row(e,t){return t.at(e)??this.centres.at(e)}}class $v{constructor(e,t){re(this,"mesh");re(this,"pos");re(this,"grooming");re(this,"shade");re(this,"normals");re(this,"bounds",new oi);re(this,"start",1/0);re(this,"last",-1);re(this,"fullUpload",!0);re(this,"written",0);this.near=t;const n=t?jv:Kv,i=vn*((t?Yt*qt:Yt/2)+1);this.pos=new at(new Float32Array(i*3),3),this.pos.onUpload(()=>{this.fullUpload=!1}),this.shade=new at(new Float32Array(i),1);const r=new rt;r.setAttribute("position",this.pos),this.normals=new at(new Float32Array(i*3),3),r.setAttribute("normal",this.normals),r.setAttribute("track",this.shade),this.grooming=new at(new Float32Array(i*2),2),r.setAttribute("trailUV",this.grooming),r.setIndex(n),this.mesh=new Xe(r,e),this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1}makeRow(e,t,n=!1){const i=this.start+(this.near?e/qt:e*2),r=tt(i),o=It(i)-_h(i),a=kt(i)+1,c=mh(i),l=Oi(i),h=c.width,u=t&&{...t,x:t.x-r},d=n?ks.length+13:ja;for(let f=-d;f<=d;f++){const m=e*vn+f+ja,_=Yv(f,a,u),g=u&&u.pressure>0&&Math.abs(f)<ks.length?qv(_-u.x,u.pressure,u.edge,u.scale):null,p=g?xe(4,8,i)*(1-xe(3991,3995,i))*(1+.12*Math.sin(i*27+_*13)+.08*Math.cos(i*13)):0;this.pos.setXYZ(m,r+_-this.mesh.position.x,o+gh(i,_,c)-this.mesh.position.y+((g==null?void 0:g.dy)??0)*p,this.start-i),this.grooming.setXY(m,_-Math.sign(_)*l,h),this.shade.setX(m,((g==null?void 0:g.shade)??0)*p)}}smooth(e,t){const n=this.pos.count/vn-1;for(let i=e;i<=t;i++)for(let r=0;r<vn;r++){const o=i*vn+r,a=r===0?o:o-1,c=r===vn-1?o:o+1,l=i===0?o:o-vn,h=i===n?o:o+vn,u=(this.pos.getY(c)-this.pos.getY(a))/(this.pos.getX(c)-this.pos.getX(a)),d=(this.pos.getY(h)-this.pos.getY(l)-u*(this.pos.getX(h)-this.pos.getX(l)))/(this.pos.getZ(l)-this.pos.getZ(h)),f=1/Math.sqrt(1+u*u+d*d);this.normals.setXYZ(o,-u*f,f,d*f)}}get ready(){return this.written>(this.near?Yt*qt:Yt/2)}begin(e){this.start=e,this.fullUpload=!0,this.mesh.position.set(tt(e),It(e),-e),this.last=-1,this.written=0}fill(e,t,n,i=1/0){if(this.ready)return;const r=this.near?Yt*qt:Yt/2,o=this.written,a=Math.min(r,o+i-1);for(let c=o;c<=a;c++){const l=this.start*qt+c,h=this.near&&t?n.row(l,e):void 0;this.makeRow(c,h??(this.near&&t?n.forecast(l):void 0)),h&&(this.last=c)}if(this.written=a+1,this.smooth(Math.max(0,o-1),this.ready?a:a-1),!!this.ready){this.bounds.setFromBufferAttribute(this.pos).expandByScalar(.18).translate(this.mesh.position);for(const c of[this.pos,this.shade,this.normals,this.grooming])c.clearUpdateRanges(),c.needsUpdate=!0}}carve(e,t,n){const i=Math.floor(e*qt)-this.start*qt,r=Math.max(this.last+1,0),o=Math.min(i+Math.ceil(n.lookAhead*qt)+1,Yt*qt);if(r>o)return;for(let c=r;c<=o;c++){const l=this.start*qt+c;this.makeRow(c,c<=i?n.row(l,t):n.forecast(l),!0)}this.last=Math.min(i,Yt*qt);const a=Math.max(0,r-1);this.smooth(a,o);for(const c of[this.pos,this.shade,this.normals,this.grooming])this.fullUpload||c.addUpdateRange(a*vn*c.itemSize,(o-a+1)*vn*c.itemSize),c.needsUpdate=!0}}function Jv(s){const e=new on(1,6,4),t=new si({color:16774379}),n=1632,i=new Zn(e,t,n),r=new Mt;i.receiveShadow=!0,i.frustumCulled=!1,i.instanceMatrix.setUsage(35048),i.count=0,s.add(i);let o=-1;return(a,c,l,h)=>{const u=Math.floor(a*qt);if(i.visible=l&&a>7&&a<3995,!i.visible){o=-1;return}if(!(u===o&&!h)){o=u,i.count=0;for(let d=u-50;d<=u;d++){const f=c.at(d-1),m=c.at(d);if(!f||!m)continue;const _=Zt(8237+Math.imul(d,31991));for(const g of[-1,1])for(const p of[-1,1])for(let y=0;y<8;y++){const x=_(),v=(d-x)/qt,T=m.x+(f.x-m.x)*x+(g*Us+p*(.096+(_()-.41)*.047))*m.scale,w=(.0026+_()**2*.0135)*m.pressure;r.position.set(T,He(v,T)+.009*m.pressure+_()*.006,-v),r.rotation.set(.39*_(),_()*3,.6*_()),r.scale.set(w*1.13,w*.79,w*1.33),r.updateMatrix(),i.setMatrixAt(i.count++,r.matrix)}}i.visible=i.count>0,i.visible&&(i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,i.count*16),i.instanceMatrix.needsUpdate=!0)}}}function Qv(s,e,t){const n=new Zv,i=Jv(s),r={value:1},o={value:new U},a=new si({color:16775935});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{sheen:r,originAnchor:o,powderMap:{value:e},gust:t.u.clock,...ri,wells:{value:ss.map(T=>new ct(T.x,-T.s,T.r,0))},...t.aerial}),v.vertexShader=`uniform vec3 originAnchor; attribute float track; attribute vec2 trailUV; varying vec2 groom; varying vec3 spot; varying float groove;
`+v.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
       spot=position+(vec3(modelMatrix[3])+originAnchor); groove=track;groom=trailUV;`),v.fragmentShader=`
      varying vec3 spot;
      varying float groove;
      varying vec2 groom;
      uniform float sheen;
      uniform sampler2D powderMap;uniform float gust;uniform vec4 wells[3];
      float hashSnow(vec2 i) {
        vec3 q=fract(i.xyx*vec3(.1031,.1193,.1378));
        q+=dot(q,q.yxz+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float snowNoise(vec2 p){
        vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
        return mix(mix(hashSnow(i),hashSnow(i+vec2(1,0)),f.x),mix(hashSnow(i+vec2(0,1)),hashSnow(i+1.),f.x),f.y);
      }
      // A tiny population of differently oriented ice facets. Highlights
      // appear only while the sun-eye half vector crosses a facet direction.
      float sparkle(vec2 p,vec3 h,float pixel) {
        vec2 id=floor(p);
        float a=hashSnow(id),b=hashSnow(id+vec2(38.,77.));
        float radius=length(fract(p)-(.18+vec2(a,b)*.64));
        vec3 facet=normalize(vec3((a-.5)*2.31,1.,(b-.5)*2.44));
        float glint=pow(max(0.,dot(facet,h)),84.);
        float edge=.085+pixel*.38;
        return glint*(1.-smoothstep(.0,edge,radius))*(1.-smoothstep(.7,2.3,pixel));
      }
`+v.fragmentShader,v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
`+hs+Qs),v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 at=spot.xz;
      float metres=length(vViewPosition);
      float station=-spot.z;
      float sideDistance=groom.y-abs(groom.x);
      float blade=1.-smoothstep(.0,.38,abs(groove));
      float rollMask=smoothstep(.65,1.83,sideDistance)*smoothstep(8.,24.,station)*(1.-smoothstep(3945.,3989.,station));
      float seam=abs(fract(groom.x*.239+.5)-.5);
      float laneMark=(1.-smoothstep(.002,.016,seam))*rollMask;
      float ridges=18.55*groom.x+.067*sin(station*1.24)+.06*sin(station*.45+groom.x*2.);
      float alias=1.-smoothstep(.25,.64,fwidth(ridges));
      float press=alias*rollMask*blade;
      float ribs=sin(ridges*6.283185);
      float cone=smoothstep(1615.,1630.,station)*(1.-smoothstep(1801.,1810.,station))*(1.-step(0.,spot.x));
      float paint=(1.-smoothstep(.016,.132,abs(sideDistance-1.42)))*.48*rollMask;
      float takeoff=1.-smoothstep(.06,.183,min(abs(station-216.),min(abs(station-548.),min(abs(station-1136.),min(abs(station-2300.),min(abs(station-2450.),min(abs(station-3012.),abs(station-3610.))))))));
      takeoff=max(takeoff,(1.-smoothstep(.05,.18,abs(station-1732.)))*step(0.,spot.x));
      paint=max(paint,takeoff*(1.-smoothstep(5.91,6.18,abs(groom.x)))*.89);
      float closeUp=1.-smoothstep(1.3,18.,metres);
      float pixel=length(fwidth(at));
      float trail=max(-groove,0.);
      float lip=max(0.,groove)*3.;
      float floe=snowNoise(at*vec2(.53,.187));
      vec2 comb=mat2(.83,-.56,.56,.83)*at;
      comb.x+=.26*floe+.053*sin(at.y*1.31);
      float wind=texture2D(powderMap,comb*vec2(.628,.133)).r;
      float grit=texture2D(powderMap,at*1.9+wind*.056).g;
      float chunk=snowNoise(at*vec2(96.,75.));
      float sand=texture2D(powderMap,vec2(at.y,at.x)*.482).r;
      float grit2=snowNoise(at*vec2(172.,193.));
      float frost=clamp(.68*chunk+.975*grit2-.79,-.48,.48);
      float drift=texture2D(powderMap,comb*vec2(.146,.038)+.03*floe).r;
      float dunes=pow(max(.0,1.-abs(2.*drift-1.21)),3.);
      float flank=at.x+12.+9.*cos(at.y*.046)+1.6*sin(at.y*.133)+2.6*(drift-.57);
      float trough=smoothstep(-.6,3.61,flank);
      float shelf=snowNoise(at*.033+vec2(0.,5.));
      float scour=snowNoise(comb*vec2(3.31,.93)+1.72*floe);
      float windCrest=smoothstep(.44,.59,scour)-.55*smoothstep(.577,.786,scour);
      float occlusion=clamp(.071+.929*trough-.39*smoothstep(.60,.79,shelf),.0,1.);
      float ridge=texture2D(powderMap,vec2(.108*at.x+.024*at.y,.081*at.y)).b;
      float ripple=snowNoise(comb*vec2(29.,1.18));
      float flake=(grit-.58)*.48+(wind-.58)*.76+.131*(ripple-.5)+.073*(chunk-.5);
      diffuseColor.rgb*=clamp(.82+.32*(floe-.45)+.81*(ridge-.58)+flake*(.94+.57*closeUp)+.52*(drift-.58)+.17*(dunes-.49)+.164*(windCrest-.38),.31,1.62);
      diffuseColor.rgb*=1.+(.31*frost+.46*(sand-.59))*closeUp;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.236,.395,.669)*(.87+.22*grit),clamp(trail,0.,1.));
      diffuseColor.rgb*=1.+max(0.,lip)*(.28+.7*chunk);
      diffuseColor.rgb*=1.-laneMark*.14+press*(.092*ribs-.046*cos(12.56637*ridges));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.031,.21,.521),paint*blade);
      diffuseColor.rgb*=mix(vec3(.934,1.018,1.072),vec3(1.),rollMask);
    
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      vec3 driftNormal=mat3(viewMatrix)*vec3((wind-.58)*.46,(ripple-.5)*.15,(ridge-.58)*.51);
      vec3 flakeNormal=mat3(viewMatrix)*vec3((grit-.58)*.37,(chunk-.5)*.146,flake*.64);
      float surfaceSlope=cos(6.283185*ridges)*.20*press;
      normal=normalize(normal+mat3(viewMatrix)*vec3(surfaceSlope,.0,.0)+driftNormal*(2.4-.98*rollMask)+flakeNormal*closeUp*(1.35+lip*1.2));
    `).replace("#include <opaque_fragment>",`
      vec3 viewDir=normalize(vViewPosition);
      vec3 lightVec=mat3(viewMatrix)*vec3(-.47,.105,-.877);
      vec3 H=normalize(viewDir+lightVec);
      float nv=saturate(dot(normal,viewDir)),nh=saturate(dot(normal,H)),nl=saturate(dot(normal,lightVec));
      float fres=.018+.982*pow(1.-saturate(dot(H,viewDir)),5.);
      float a2=.066+.12*grit;
      float D=a2/(PI*pow(1.-nh*nh*(1.-a2),2.));
      float refl=fres*D*nl*.25/max(.1,(.14+.86*nv)*(.14+.86*nl));
      float glint=0.;
      if(closeUp>.0&&sheen>.0) {
        vec3 worldH=inverseTransformDirection(H,viewMatrix);
        vec3 skylightH=normalize(inverseTransformDirection(viewDir,viewMatrix)+vec3(.26,.81,-.38));
        glint=sparkle(at*48.,worldH,pixel*48.)+sparkle(comb*117.,skylightH,pixel*117.);
        glint+=.123*pow(smoothstep(.775,.963,grit2),2.)*pow(chunk,4.);
      
      }
      float sunny=smoothstep(.166,.616,outgoingLight.r);
      vec3 blue=diffuseColor.rgb*vec3(.099,.156,.297)*(.90+.36*nl);
      vec3 amber=outgoingLight*vec3(1.06,.784,.612);
      outgoingLight=mix(blue,amber,occlusion)*(.89+.31*pow(nl,1.21));
      vec3 warm=vec3(1.,.582,.285);
      outgoingLight+=sheen*sunny*warm*occlusion*refl*2.1;
      outgoingLight+=sheen*mix(vec3(.315,.554,1.),vec3(1.,.80,.57),sunny*occlusion)*glint*(7.+4.*lip)*closeUp*(1.-.871*saturate(trail));
      outgoingLight+=vec3(.036,.052,.081)*pow(1.-nv,3.);
      outgoingLight+=warm*max(0.,windCrest-.72)*.27*closeUp*sunny*occlusion;
      outgoingLight*=1.-.19*max(0.,trail)*(.3+.7*chunk);
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.865,1.11),clamp(trail,0.,1.));
      vec3 worldN=inverseTransformDirection(normal,viewMatrix);
      if(cone>0.){
        // Under the ice there is no sun: two portals, three melt shafts.
        float inlet=exp(-max(0.,station-1624.)/10.),outlet=exp(-max(0.,1807.-station)/20.);
        vec3 within=vec3(.022,.066,.150)+inlet*vec3(.17,.24,.40)+outlet*vec3(.40,.31,.30);
        for(int i=0;i<3;i++){float d=length(at-wells[i].xy)/wells[i].z;within+=vec3(.34,.68,.92)*(exp(-d*d*.62)*1.05+exp(-d*.52)*.26);}
        float side=1.-smoothstep(7.4,9.6,abs(groom.x));
        within*=.72+.55*max(0.,dot(worldN,normalize(vec3(0.,.62,-.79))));
        outgoingLight=mix(outgoingLight,diffuseColor.rgb*within*(1.-.35*max(0.,trail))+glint*vec3(.3,.6,.9)*closeUp*.4,cone*side);
      }
      if(lampCount>0)outgoingLight+=diffuseColor.rgb*warmLight(spot,worldN)*.30;
      // Spindrift: thin braided sheets racing across the prepared surface.
      vec2 wd=vec2(dot(at,vec2(.93,-.37)),dot(at,vec2(.37,.93)));
      float sheetA=texture2D(powderMap,vec2(wd.x*.021-gust*.155,wd.y*.215+.045*sin(wd.x*.21+gust*.9))).r;
      float sheetB=texture2D(powderMap,vec2(wd.x*.0083-gust*.052,wd.y*.031+.21)).g;
      float blown=smoothstep(.585,.80,sheetA+.36*(sheetB-.52))*smoothstep(1.6,6.,metres)*(1.-smoothstep(46.,96.,metres))*(1.-cone);
      vec3 airborne=mix(vec3(.30,.39,.62),vec3(1.34,.82,.52),sunny*occlusion);
      outgoingLight=mix(outgoingLight,airborne,blown*.40);
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>
    `).replace("#include <fog_fragment>","")};const c=[],l=[],h=new zo,u=new je,d=new je;let f=1/0,m=!0,_=!1;function g(v,T){const w=new $v(a,T);s.add(w.mesh),w.begin(v),w.fill(p,!1,n),(T?c:l).push(w)}const p=new xc;function y(v,T,w,S,E,M,b,R,z){const C=n.prepare(v,R,z),N=Math.floor(v/Yt),k=S||m!==w||_!==E;if(_=E,f!==N||k){for(let O=-8;O<=19;O++){const H=N+O,G=!E&&O>=-3&&O<=1,Z=G?c:l,q=Z[(H%Z.length+Z.length)%Z.length];(q.start!==H*Yt||(S||m!==w)&&G)&&q.begin(H*Yt),q.ready||q.fill(T,w,n)}f=N,m=w}if(!E){const O=c[(N+2)%c.length];O.start!==(N+2)*Yt&&O.begin((N+2)*Yt),O.ready||O.fill(p,!1,n,16)}d.makeTranslation(s.position.x,s.position.y,s.position.z),u.multiplyMatrices(M.projectionMatrix,M.matrixWorldInverse).multiply(d),h.setFromProjectionMatrix(u);for(const O of c){const H=O.start/Yt-N;O.mesh.visible=!E&&O.ready&&H>=-3&&H<=1&&h.intersectsBox(O.bounds)}for(const O of l){const H=O.start/Yt-N,G=E?H>=-3&&H<=4:H>=-8&&H<-3||H>1&&H<=12;O.mesh.visible=G&&h.intersectsBox(O.bounds)}if(i(v,T,w&&!E&&b,k),w&&!E&&C)for(const O of c)O.start<=v+12.2&&O.start+Yt>=v-5&&O.carve(v,T,n)}function*x(){for(let v=0;v<28;v++)g((v>19?v-28:v)*Yt,!1),v%4===3&&(yield(v+1)/48);for(let v=0;v<6;v++)g((v>2?v-6:v)*Yt,!0),yield(31+3.4*v)/48}return{update:y,build:x,sheen:r,origin:o,grid:n}}function ex(){const s=Zt(64981),e=[],t=[],n=[],i=[],r=[];for(let a=0;a<17;a++){const c=.098+a*.054,l=Math.round(9-a*.235);for(let h=0;h<l;h++){const u=2*Math.PI*h/l+a*2.38+s()*.21,d=(.258*(1-a/18)**.72+.017)*(.78+s()*.39),f=c+(s()-.5)*.066,m=s()*.39,_=e.length/3;for(let g=0;g<4;g++)for(let p=0;p<=1;p++){const y=g/3,x=u+m*(y-.22)+p*.167,v=d*(y-.047),T=(p-.656)*d*.64+.039*y-.017*y*y;e.push(Math.cos(x)*v,f+T,Math.sin(x)*v),t.push(y,p);const w=new U(Math.cos(u)*(.35+y*.38),.73+p*.41,Math.sin(u)*(.35+y*.38)).normalize();n.push(...w.toArray());const S=.58+.21*p+.36*y+.097*s();i.push(S*.93,S*.968,S)}for(let g=0;g<3;g++){const p=_+g*2;r.push(p,p+1,p+3,p,p+3,p+2)}}}const o=new rt;return o.setAttribute("position",new Be(e,3)),o.setAttribute("uv",new Be(t,2)),o.setAttribute("normal",new Be(n,3)),o.setAttribute("color",new Be(i,3)),o.setIndex(r),o}function Zl(s,e,t){const n=new si({map:s,side:2,alphaTest:e?.38:.41,vertexColors:e});return n.shadowSide=2,n.onBeforeCompile=i=>{Object.assign(i.uniforms,t.aerial),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+hs),i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal*=faceDirection;
      vec3 localUp=mat3(viewMatrix)*vec3(0.,1.,0.);
      vec3 solar=mat3(viewMatrix)*vec3(-.47,.105,-.877);
      float cap=smoothstep(.087,.56,diffuseColor.g);
      normal=normalize(normal+localUp*(.54+cap*.32));
    `).replace("#include <opaque_fragment>",`
      float sideLight=pow(max(0.,dot(-normalize(vViewPosition),solar)),4.);
      float fringe=smoothstep(.34,.87,cap)*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
      outgoingLight+=cap*(.022+sideLight*.23)*vec3(1.,.62,.29);
      outgoingLight+=fringe*(.23+sideLight*.47)*vec3(.89,.492,.185);
      outgoingLight*=mix(vec3(.58,.72,.735),vec3(.98,1.,1.11),cap);
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>
    `).replace("#include <fog_fragment>","")},n}function tx(){const s=new Vo(1,3),e=s.attributes.position;for(let t=0;t<e.count;t++){const n=e.getX(t),i=e.getY(t),r=e.getZ(t),o=.081*Math.sin(7*n+r*3)*Math.sin(8*r-2.8*i)+.071*Math.sin(n*3+8*i);e.setXYZ(t,n*(1+o),.79*i+.23*n+.12*r+o,r*(1+o*.58))}for(let t=0;t<e.count;t++){const n=new U(e.getX(t),e.getY(t)*1.2-.21*e.getX(t),e.getZ(t)).normalize();s.attributes.normal.setXYZ(t,n.x,n.y,n.z)}return s}function nx(s,e){const t=new Pt({roughness:.87});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e.aerial),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
`+hs).replace("#include <opaque_fragment>",`outgoingLight=atmosphere(outgoingLight,vViewPosition);
#include <opaque_fragment>`).replace("#include <fog_fragment>",""),n.uniforms.basalt={value:s.granite},n.uniforms.powder={value:s.powder},n.vertexShader=`varying vec3 blockPos,blockN;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float pack=smoothstep(-.04,.62,normal.y+.14*position.x);
      transformed.y+=.118*pack;
      blockPos=position; blockN=normal;
    `),n.fragmentShader=`uniform sampler2D basalt,powder; varying vec3 blockPos,blockN;
`+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 w=pow(abs(normalize(blockN)),vec3(3.));
      w/=max(.001,w.x+w.y+w.z);
      vec3 stone=texture2D(basalt,blockPos.xy*.71).rgb*w.z+
        texture2D(basalt,blockPos.zy*.71).rgb*w.x+texture2D(basalt,blockPos.xz*.71).rgb*w.y;
      float cap=smoothstep(.08,.46,blockN.y+blockPos.y*.45+stone.r*.84+.14*blockPos.x);
      vec3 slush=texture2D(powder,blockPos.xz*.48).rgb;
      diffuseColor.rgb=mix(stone*.62,slush*vec3(1.32,1.43,1.55),cap);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3(stone.r-.1,slush.r-.6,stone.b-.1)*.71);
    `)},t}function ix(s,e,t){const n=ex(),i=new zt(.55,1,4,2);i.translate(0,.5,0);for(let y=0;y<i.attributes.position.count;y++){const x=i.attributes.position,v=x.getX(y);x.setZ(y,-.91*v*v),i.attributes.normal.setXYZ(y,v*2,1,.35)}const r=new Wt(.0017,.0107,.762,8).translate(0,.342,0);function o(y,x,v,T){const w=new Zn(y,x,v);return w.count=0,w.frustumCulled=!1,w.castShadow=T,w.receiveShadow=!0,w.instanceMatrix.setUsage(35048),s.add(w),w}const a=o(n,Zl(e["fir-bough"],!0,t),160,!0),c=o(r,new si({map:e.spruce,color:6706761}),160,!0),l=o(i,Zl(e.fir,!1,t),2050,!1),h=o(tx(),nx(e,t),136,!0),u=[a,c,l,h],d=[],f=new Mt;function*m(){for(let y=-240;y<4240;y+=80){let x=function(M,b,R,z){return{x:b,s:M,y:He(M,b)-_h(M),h:R,aspect:z,yaw:v()*6.28,lean:(v()-.5)*.099}};const v=Zt(72348+y*107),T=[],w=[],S=ph(y+40),E=39+Math.floor(157*S);for(let M=0;M<E;M++){const b=y+80*v(),R=v()<.49?-1:1,z=tt(b)+R*(kt(b)+1.13+v()**1.73*114),C=(1.72+v()**1.4*9.33)*(.71+S*.54),N=x(b,z,C,.69+v()*.46);b>3090&&b<3640&&Math.abs(z-tt(b))<kt(b)+43||b>=3640&&b<4012&&Math.abs(z-tt(b))<kt(b)+(b<3920?31:24)||b>628&&b<1496&&Math.abs(z-tt(b))<kt(b)+18||b>1599&&b<1824&&R<0&&Math.abs(z-tt(b))<kt(b)+11||b>4&&b<92&&z>13&&z<62||b>60&&b<350&&Math.abs(z-(33.5-.4466*(b-48)))<9||b>4e3&&Math.abs(z+.535*(b-4e3))<4+.15*(b-4e3)||T.push(N)}if(y===80)for(const[M,b,R]of[[121,22.1,10.5],[129,31,10],[101,-25.2,9.5],[108,-29,12.5],[93,-34,7.5]])T.push(x(M,b,R,1.123));if(y===0)for(const M of[-1,1])M<0?T.push(x(24,M*19.4,7,.86),x(33,M*23,9.6,.9)):T.push(x(8.6,13.2,5.2,.9));if(y===3920&&T.push(x(3981,-13.6,14.2,1.02),x(3947,-22,10,.9),x(3990,17.5,9.5,.92),x(3995,-20,11,.9)),y===4e3)for(const[M,b,R]of[[4015,16.1,11.7],[4026,22,14.6],[4014,-19,12.3],[4032,-34,12],[4040,9.2,9]])T.push(x(M,b,R,.94));for(let M=0;M<12;M++){const b=y+80*v(),R=v()<.5?-1:1,z=tt(b)+R*(kt(b)+1+v()**1.44*52);b>3640&&b<4010&&Math.abs(z-tt(b))<kt(b)+24||b>4&&b<92&&z>13&&z<54||w.push(x(b,z,.45+v()**2*2.77,1.04+v()*.58))}d.push({s:y+40,trees:T,rocks:w}),y%320===0&&(yield(y+240)/4480)}}function _(y){y.count<y.instanceMatrix.count&&y.setMatrixAt(y.count++,f.matrix)}let g=-1e3;function p(y,x){const v=y>3996.7||y<2.1||x,T=Math.floor(y/4)+(v?5e3:0)+(x?1e4:0);if(g===T)return;g=T;for(const S of u)S.count=0;const w=v?104:320;for(const S of d)if(!(Math.abs(S.s-y)>w+40)){for(const E of S.trees){const M=E.s-y,b=E.x-tt(y);if(x&&M<-8||Math.abs(M)>w||Math.abs(b)>w+15)continue;const R=!v&&E.s<3982&&E.s>33&&M*M+b*b<1681;f.position.set(E.x,E.y-E.h*.056,-E.s),f.rotation.set(0,R?E.yaw:(M>0?0:Math.PI)+Math.sin(E.yaw)*.33,E.lean),f.scale.set(E.h*E.aspect,E.h,E.h*E.aspect),f.updateMatrix(),R?(_(a),_(c)):_(l)}for(const E of S.rocks)x&&E.s<y-6||Math.abs(E.s-y)>(v?36:81)||(f.position.set(E.x,E.y-E.h*.247,-E.s),f.rotation.set(E.lean,E.yaw,E.lean*1.4),f.scale.set(E.h*E.aspect,E.h*.74,E.h*.86),f.updateMatrix(),_(h))}for(const S of u)S.visible=S.count>0,S.visible&&(S.instanceMatrix.clearUpdateRanges(),S.instanceMatrix.addUpdateRange(0,S.count*16),S.instanceMatrix.needsUpdate=!0);h.castShadow=!v}return{build:m,update:p}}function sx(){const t=document.createElement("canvas");t.width=256,t.height=2560;const n=t.getContext("2d"),i=Zt(4181),r=n.createLinearGradient(0,0,0,2560);for(const[c,l]of[[0,"#ff8a3a"],[.09,"#f4603a"],[.18,"#8d3763"],[.29,"#24376f"],[.46,"#0c2147"],[1,"#071326"]])r.addColorStop(c,l);n.fillStyle=r,n.fillRect(0,0,256,2560),n.fillStyle="#ffe0a2",n.beginPath(),n.arc(256*.6,2560*.115,30,0,7),n.fill();for(const[c,l,h,u]of[[.205,150,"#5b4274","#c9a7c4"],[.245,190,"#2c3a6b","#dfe6f5"],[.3,170,"#10244a","#f5f8ff"]]){let d=-30;for(;d<286;){const f=60+i()*64,m=2560*c-l*(.5+.5*i()),_=2560*c+150,g=d+f*.5;n.fillStyle=h,n.beginPath(),n.moveTo(d-34,_),n.lineTo(g,m),n.lineTo(d+f+34,_),n.fill(),n.fillStyle=u,n.beginPath(),n.moveTo(g,m);for(let p=1;p<=6;p++)n.lineTo(g+p*(7+i()*3),m+p*17);for(let p=6;p>=1;p--)n.lineTo(g+p*(i()*5-1),m+p*(15+i()*4));n.fill(),d+=f*.72}}const o=n.createLinearGradient(0,2560*.29,0,2560*.4);o.addColorStop(0,"#0c214700"),o.addColorStop(1,"#0c2147"),n.fillStyle=o,n.fillRect(0,2560*.29,256,2560*.11),n.fillStyle="#0c2147",n.fillRect(0,2560*.4,256,2560*.02);for(const[c,l,h,u,d]of[[34,.36,.93,7,"#ff6a2c"],[48,.41,.88,2.5,"#ffc37a"],[220,.39,.9,3,"#3fb7e6"]])n.fillStyle=d,n.fillRect(c,2560*l,u,2560*(h-l));n.textAlign="center",n.textBaseline="middle",n.fillStyle="#f6f8ff",n.font='900 118px "Songti SC","Noto Serif SC",serif',n.fillText("雪",256/2+4,2560*.455),n.fillText("境",256/2+4,2560*.507),n.font='700 34px "Avenir Next","Helvetica Neue",sans-serif',n.fillStyle="#ff9a5a",n.fillText("4000 M",256/2+4,2560*.549),n.save(),n.translate(256/2+4,2560*.66),n.rotate(-Math.PI/2),n.font='800 58px "Avenir Next","Helvetica Neue",sans-serif',n.fillStyle="#dfe8ff22",n.fillText("SNOWBOUND",0,0),n.restore();const a=new Uu(t);return a.colorSpace=Vt,a.anisotropy=8,a}function $l(s,e,t){const n=new Pt({color:16777215,metalness:.19,roughness:.39,side:2});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,e.aerial,ri,{kitSnow:{value:s.powder},kitRust:{value:s.iron},print:{value:t},anchor:e.anchor}),i.vertexShader=`attribute float part;varying float vPart;varying vec2 laminate;varying vec3 vAt,vFace;uniform vec3 anchor;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      laminate=uv;vPart=part;vAt=(modelMatrix*vec4(position,1.)).xyz+anchor;vFace=mat3(modelMatrix)*normal;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D kitSnow,kitRust${t?",print":""};varying float vPart;varying vec2 laminate;varying vec3 vAt,vFace;
      ${hs}${er}${Qs}
      float kitCrust,kitGloss;`),i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 p=laminate;
      float edge=min(p.x,1.-p.x);
      float ice=texture2D(kitSnow,p*vec2(.44,5.1)).r,grains=texture2D(kitSnow,p*vec2(1.72,21.)).b;
      float scratches=texture2D(kitRust,p*vec2(.83,3.77)).r;
      float hair=1.-smoothstep(.0,.10,abs(fract(p.x*7.+p.y*3.1+.4*sin(p.y*41.))-.5))*1.;
      vec3 paint;kitGloss=1.;
      ${t?`
      // 2/2 twill: each tow passes over two and under two, one step per row.
      vec2 tow=vec2(p.x*46.,p.y*600.);
      float over=step(2.,mod(floor(tow.x)+floor(tow.y),4.));
      vec2 cell=fract(tow)-.5;
      float round=over>.5?1.-3.2*cell.x*cell.x:1.-3.2*cell.y*cell.y;
      float seen=1.-smoothstep(.35,1.3,max(fwidth(tow.x),fwidth(tow.y)));
      vec3 carbon=mix(vec3(.021,.024,.030),mix(vec3(.010,.011,.014),vec3(.052,.058,.070),over)*(.45+.65*round),seen);
      vec3 art=texture2D(print,p).rgb;
      float bare=smoothstep(.070,.058,edge)+smoothstep(.355,.33,p.y);
      paint=mix(art,carbon*(1.+art*3.),clamp(bare,0.,1.));
      paint=mix(paint,vec3(.30,.32,.36),smoothstep(.030,.060,scratches)*.28);
      if(vPart>.5&&vPart<1.5){paint=vec3(.86,.20,.045)*(.8+.3*grains);kitGloss=.35;}
      if(vPart>1.5&&vPart<2.5){paint=vec3(.60,.63,.68)*(.72+scratches*5.);kitGloss=1.4;}
      if(vPart>2.5){paint=vec3(.018,.020,.026);kitGloss=.5;}
      // Powder rides on the shovel and packs in behind the bindings' wake.
      float shovel=smoothstep(.86,.99,p.y);
      kitCrust=smoothstep(.62,.80,ice*.78+grains*.30-.55*edge*(1.-shovel)+.10*shovel+.10*smoothstep(.12,.0,edge))*step(vPart,1.5);
      kitCrust*=.92;
      `:`
      paint=vec3(.030,.034,.042)*(.86+scratches*4.);
      paint=mix(paint,vec3(.82,.13,.03),smoothstep(.02,.0,abs(p.y-.62)-.05));
      paint=mix(paint,vec3(.80,.82,.86),smoothstep(.006,.0,abs(p.y-.55)-.004));
      kitCrust=smoothstep(.70,.80,ice)*smoothstep(.30,.12,p.y)*.8;`}
      diffuseColor.rgb=mix(paint,vec3(.80,.88,1.)*(.70+.5*grains),kitCrust);
    `).replace("#include <roughnessmap_fragment>",`
      #include <roughnessmap_fragment>
      roughnessFactor=mix(vPart>1.5&&vPart<2.5?.24:.30+scratches*1.6,.92,kitCrust);
    `).replace("#include <metalnessmap_fragment>",`
      #include <metalnessmap_fragment>
      metalnessFactor=(vPart>1.5&&vPart<2.5?.62:.04)*(1.-kitCrust);
    `).replace("#include <normal_fragment_maps>",`
      #include <normal_fragment_maps>
      normal=normalize(normal+vec3((grains-.5)*kitCrust*.8,(ice-.5)*kitCrust*.8,(scratches-.016)*.30));
    `).replace("#include <opaque_fragment>",`
      {
        // Clear lacquer over the print: a sharp mirror of the actual sunset.
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        vec3 n=normalize(vFace);if(dot(n,eye)<0.)n=-n;
        n=normalize(n+vec3(scratches-.016,0.,grains-.5)*.05);
        float fresnel=.045+.955*pow(1.-saturate(dot(n,eye)),5.);
        vec3 r=reflect(-eye,n);
        vec3 mirror=min(heaven(r,mountains),vec3(9.));
        float steel=vPart>1.5&&vPart<2.5?1.:0.;
        float spark=pow(saturate(dot(r,vec3(-.47,.105,-.877))),steel>.5?26.:180.);
        outgoingLight+=(1.-kitCrust)*kitGloss*(mirror*mix(fresnel,.42,steel)+vec3(5.2,2.5,.95)*spark*mix(.35,1.3,steel));
        outgoingLight+=diffuseColor.rgb*(warmLight(vAt,n)*.30+vec3(.10,.12,.17));
        outgoingLight+=kitCrust*vec3(.9,.42,.17)*pow(1.-saturate(dot(n,eye)),2.)*.35;
      }
      #include <opaque_fragment>
    `)},n.customProgramCacheKey=()=>t?"ski-deck":"ski-pole",n}function rx(s,e){return s.setAttribute("part",new at(new Float32Array(s.attributes.position.count).fill(e),1)),s}function Jl(s,e){const t=new Et,n=[[-.938,.072,.1],[-.931,.058,.63],[-.911,.039,.94],[-.888,.025,1.02],[-.74,.008,1.04],[-.35,.012,.9],[0,.014,.81],[.36,.01,.86],[.671,.007,.98],[.88,.008,1.08],[1.032,.013,1.16],[1.15,.032,1.21],[1.24,.074,1.235],[1.296,.113,1.22],[1.326,.138,1.17],[1.349,.156,1.08],[1.366,.168,.93],[1.381,.177,.69],[1.392,.184,.4],[1.397,.187,.06]],i=[];for(let p=0;p<n.length-1;p++){const y=n[p],x=n[p+1],v=Math.max(1,Math.round((x[0]-y[0])/.05));for(let T=0;T<v;T++){const w=T/v;i.push(y.map((S,E)=>S+(x[E]-S)*w))}}i.push(n[n.length-1]);const r=.092,o=[],a=[],c=[],l=[],h=(p,y,x)=>{const v=o.length/3;i.forEach(([T,w,S],E)=>{const M=.03*Math.min(1,Math.min((T+.94)/.1,(1.4-T)/.13)*.55+.45)*(1-.42*Math.min(1,Math.abs(T)/1.3));for(let b=0;b<=y;b++){const[R,z]=p(b/y,r*S,M);if(o.push(R,.02+w+z,-T),a.push(.5+R/(2*r*S+1e-5),(T+.938)/2.335),c.push(x),E&&b){const C=v+E*(y+1)+b;l.push(C-y-2,C-y-1,C-1,C-y-1,C,C-1)}}})};h((p,y,x)=>{const v=p*2-1,T=Math.max(0,Math.abs(v)-.9)/.1;return[v*y*.965,x+.0035*(1-v*v)-.0075*T*T]},16,0);for(const p of[-1,1])h((y,x,v)=>[p*x*(.965+.03*y),v-.0075-(v-.0125)*y],1,1),h((y,x)=>y<.5?[p*x*(.997+.02*y),.005-.004*y]:[p*x*(1.007-.18*(y-.5)),.003-.006*(y-.5)],2,2);h((p,y)=>[(1-2*p)*y*.93,0],2,3);const u=new rt;u.setAttribute("position",new Be(o,3)),u.setAttribute("uv",new Be(a,2)),u.setAttribute("part",new Be(c,1)),u.setIndex(l),u.computeVertexNormals();const d=new Xe(u,e);d.castShadow=!0,d.receiveShadow=!0,t.add(d);const f=new Pt({color:1779250,roughness:.52}),m=new Pt({color:14832671,roughness:.46}),_=new Pt({color:12174028,roughness:.3,metalness:.6}),g=(p,y,x,v,T,w,S=.012)=>{const E=new Xe(new kr(p,y,x,2,S),w);E.position.set(0,v,T),E.castShadow=!0,t.add(E)};return g(.128,.022,.56,.066,0,f,.008),g(.118,.06,.105,.104,-.205,m,.02),g(.092,.03,.06,.143,-.218,f,.012),g(.112,.078,.125,.112,.205,m,.024),g(.07,.05,.07,.166,.222,f,.016),g(.018,.02,.2,.09,0,_,.006),t.position.x=s*Us,t}function Ql(s,e){const t=new Et,n=new Xe(rx(new Wt(.0135,.0065,2.25,20),4),e);n.position.y=.49;const i=new Pt({color:2106669,roughness:.5}),r=new Pt({color:15134463,roughness:.95}),o=new Xe(new ii(.06,.0062,8,40),i);o.rotation.x=Math.PI/2,o.position.y=-.51;const a=new Xe(new Wt(.016,.022,.034,16),i);a.position.y=-.505;const c=new Xe(new on(.043,14,8),r);c.scale.y=.22,c.position.y=-.503;const l=new Xe(new us(.0065,.042,10),new Pt({color:13226716,metalness:.7,roughness:.25}));l.rotation.x=Math.PI,l.position.y=-.655,t.add(n,o,a,c,l);for(let h=0;h<6;h++){const u=new Xe(new jt(.05,.01,.01),i);u.rotation.y=h*Math.PI/3,u.position.set(Math.cos(h*Math.PI/3)*.037,-.51,-Math.sin(h*Math.PI/3)*.037),t.add(u)}return t.position.set(s*1.003,.532,-.855),t.rotation.set(.73,0,s*.15),t}function ox(s,e,t,n,i,r){const o=e.scene,a=new Qu(o),c=e.animations,l=a.clipAction(Xs.findByName(c,"idle")),h=a.clipAction(Xs.findByName(c,"wave"));h.play();const u={value:1},d=o.getObjectByName("RightArm"),f=o.getObjectByName("Spine"),m=d==null?void 0:d.quaternion.clone(),_=f==null?void 0:f.quaternion.clone();o.traverse(M=>{if(!(M instanceof Xe))return;M.castShadow=!1,M.layers.set(1);const b=M.material;b.roughness=.93,b.metalness=0,b.onBeforeCompile=R=>{Object.assign(R.uniforms,n,{uGuest:u}),R.vertexShader=ch+`
uniform vec3 uOrigin; varying vec3 vGI;
`+R.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vec3 point=(modelMatrix*vec4(transformed,1.)).xyz-uOrigin;
        vGI=irradiance(point,normalize(mat3(modelMatrix)*objectNormal));
      `),R.fragmentShader=`uniform float uGuest;varying vec3 vGI;
`+R.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 bounceLit=diffuseColor.rgb*vGI;
        float rim=pow(1.-saturate(dot(normal,normalize(vViewPosition))),3.);
        vec3 velvet=vec3(.127,.174,.246)*rim;
        vec3 snowFill=diffuseColor.rgb*vec3(.269,.273,.344);
        outgoingLight=mix(outgoingLight+snowFill,bounceLit*1.16,uGuest)+velvet;
        #include <opaque_fragment>
      `)}});const g=new Et,p=$l(i,r,sx()),y=$l(i,r,null),x=[Jl(-1,p),Jl(1,p)],v=[Ql(-1,y),Ql(1,y)],T=new Et,w=new Pt({color:1453127,roughness:.55});for(const M of[-1,1]){const b=new Xe(new jt(.252,.09,.275),w);b.position.set(M*.142,.096,0),b.castShadow=!0;const R=new Xe(new jt(.163,.045,.066),new Pt({color:14895393}));R.position.set(M*.112,.142,.101),T.add(b,R)}g.add(...x,...v,T),s.add(g),t.add(o);let S=!0;function E(M,b,R){const z=_t(M.speed/30),C=M.grinding?(Do(M.s+.3,Fs[M.rail])-Do(M.s-.3,Fs[M.rail]))/.6:0,N=Math.atan((mc(M.s,M.x,-Math.tan(M.yaw))+C)*Math.cos(M.yaw)),k=M.grounded?Math.atan(Fo(M.s,M.x))*Math.cos(M.yaw):0,O=Math.sin(Math.PI*M.trickPhase),H=M.trick==="spin"?Math.PI*2*M.trickPhase*(M.trickPhase*(3-2*M.trickPhase)):0,G=M.trick==="grab"?O:0,Z=!M.grounded,q=Z?_t(.11+.024*M.vertical,-.22,.28):N;g.position.set(M.x,M.y+.018,-M.s),g.rotation.set(q+.13*G,M.yaw+(b?H+1.07*G:Math.sin(H)*.4+.24*G),k-.084*M.bank+G*.51+Math.sin(H)*.18,"YXZ"),g.visible=M.s<3996.5;for(let de=0;de<2;de++){const he=de*2-1;if(x[de].rotation.set(Z?.048*he:0,-he*(Z?.102:.06)-M.bank*.055,-M.bank*.42),x[de].position.z=he*M.bank*.107-(he*M.bank>0?.075*Math.abs(M.bank):0),Z||M.grinding)x[de].position.y=.074*he*O;else{const L=M.x+he*Us*Math.cos(M.yaw),D=M.s+he*Us*Math.sin(M.yaw),F=He(D,L)-M.y-he*Us*Math.sin(k),V=He(D+1.07*Math.cos(M.yaw),L-1.07*Math.sin(M.yaw));x[de].position.y=F+.026*Math.abs(M.bank),x[de].rotation.x=Math.max(0,Math.atan((V-M.y-F)/1.07)-q-.009)}v[de].rotation.x=(b?-.44:.83)+.095*Math.sin(R*3.2+de*3.14)*z+M.bank*he*.11,v[de].scale.y=b?.59:1,v[de].rotation.z=he*(b?.15:-.27),v[de].position.x=he*(b?.43:1.565),v[de].position.y=b?.41:.574,v[de].position.z=b?.19:-.731}T.visible=b;const oe=!b;return S!==oe&&(S=oe,(S?t:g).add(o),S?(l.stop(),h.play()):(h.stop(),l.play())),S?(o.position.set(.044,.619,-2.829),o.rotation.set(0,.134,0),o.scale.setScalar(2.01)):(o.position.set(0,.13,0),o.rotation.set(-.16-G*.47+O*.54,Math.PI+.29*G,M.bank*.235+G*.31),o.scale.setScalar(1.43)),u.value=+S,d&&m&&d.quaternion.copy(m),f&&_&&f.quaternion.copy(_),a.setTime(R),!S&&M.trick&&(d&&(d.rotation.z-=O*1.17),f&&(f.rotation.x+=G*.39)),Z?_t(Math.atan2(M.vertical,Math.max(M.speed,1)),-.42,.28):N}return{update:E,actor:o,rig:g}}const Da=`
  const vec3 SUN=vec3(-.47,.105,-.877);
  // Powder is mostly air. Low sun behind it comes straight through the thin
  // parts, while the thick parts fall back to the blue of the sky.
  vec3 powder(float thick,float edge,vec3 ray,float sunny){
    float mu=max(0.,dot(ray,SUN));
    float phase=.34+.75*pow(mu,3.)+1.9*pow(mu,22.);
    vec3 through=vec3(3.5,1.56,.66)*phase*exp(-thick*1.9)*(.50+.9*edge);
    return through*sunny+vec3(.32,.42,.68)*(.60+.38*edge)*(1.-.25*sunny*mu);
  }`;function ax(s,e){let i=Zt(2844);const r=new Float32Array(2400*3),o=new Float32Array(2400*3),a=new Float32Array(2400),c=new Float32Array(2400),l=new Float32Array(2400),h=new rt;h.setAttribute("position",new at(r,3)),h.setAttribute("velocity",new at(o,3)),h.setAttribute("life",new at(a,1)),h.setAttribute("scale",new at(c,1)),h.setAttribute("spark",new at(l,1));const u={value:720},d={sunny:{value:1},billow:e.u.billow,clock:{value:0}},f={value:new U},m=new Si(h,new gt({uniforms:{height:u,pace:f,...d},transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 velocity;attribute float life,scale,spark;
      uniform float height;uniform vec3 pace;
      varying float a,hot,slim;varying vec2 dir;varying vec3 ray;
      void main(){
        vec4 world=modelMatrix*vec4(position,1.),p=viewMatrix*world;
        gl_Position=projectionMatrix*p;ray=normalize(world.xyz-cameraPosition);
        // Half a 1/60 s shutter of motion relative to the travelling lens.
        vec4 q=projectionMatrix*(p+viewMatrix*vec4((velocity-pace)*.0083,0.));
        vec2 move=(q.xy/max(.05,q.w)-gl_Position.xy/max(.05,gl_Position.w))*vec2(projectionMatrix[1][1]/projectionMatrix[0][0],1.)*height*.5;
        float size=clamp(height*scale/max(.12,-p.z),1.3,height*.012);
        float len=min(length(move),height*.055);
        dir=len>.5?normalize(move):vec2(1.,0.);
        gl_PointSize=size+len;slim=size/gl_PointSize;
        a=life*smoothstep(.25,.9,-p.z)*mix(1.,.42,smoothstep(0.,height*.03,len));hot=spark;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float sunny;varying float a,hot,slim;varying vec2 dir;varying vec3 ray;${Da}
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;d.y=-d.y;
        float along=dot(d,dir),off=dot(d,vec2(-dir.y,dir.x));
        along=max(0.,abs(along)-.5*(1.-slim));
        float r=length(vec2(along,off))/max(slim,.02);
        float m=1.-smoothstep(.12,.5,r);
        vec3 c=hot>.5?vec3(12.,3.4,.35):powder(.12,1.,ray,sunny)*1.35;
        gl_FragColor=vec4(c,a*m*(hot>.5?1.:.8));if(gl_FragColor.a<.01)discard;
      }`}));m.frustumCulled=!1,m.renderOrder=66,s.add(m);const _=190,g=new zt(1,1),p=new Ju;p.index=g.index,p.setAttribute("position",g.attributes.position);const y=new zs(new Float32Array(_*4),4),x=new zs(new Float32Array(_*4),4);y.setUsage(35048),x.setUsage(35048),p.setAttribute("where",y),p.setAttribute("look",x),p.instanceCount=_;const v=new Float32Array(_*3),T=new Float32Array(_),w=new Xe(p,new gt({uniforms:d,transparent:!0,depthWrite:!1,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec4 where,look;varying vec2 q,sunAt;varying vec4 v;varying vec3 ray;varying float near;
      void main(){
        vec4 view=modelViewMatrix*vec4(where.xyz,1.);float c=cos(look.z),s=sin(look.z);
        q=position.xy;view.xy+=mat2(c,s,-s,c)*position.xy*where.w;
        vec3 l=mat3(viewMatrix)*vec3(-.47,.105,-.877);sunAt=normalize(mat2(c,-s,s,c)*l.xy+1e-4);
        ray=normalize((modelMatrix*vec4(where.xyz,1.)).xyz-cameraPosition);
        v=look;near=smoothstep(.55,2.5,-view.z);if(look.x<=.001)view=vec4(0.,0.,9.,1.);
        gl_Position=projectionMatrix*view;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float sunny,clock;varying vec2 q,sunAt;varying vec4 v;varying vec3 ray;varying float near;${Da}
      float dense(vec2 p){
        vec3 k=vec3(p*.46+v.w,v.w*2.7+v.y*.35);
        float n=.62*texture(billow,k).r+.38*texture(billow,k*2.3).g;
        return smoothstep(.0,.62,(1.-length(p)*2.04)*1.05+(n-.62)*1.35);
      }
      void main(){
        #include <logdepthbuf_fragment>
        float d=dense(q);if(d<.01)discard;
        float edge=clamp(.5+1.6*(d-dense(q+sunAt*.13)),0.,1.);
        gl_FragColor=vec4(powder(d*1.1,edge,ray,sunny),d*v.x*near);
      }`}));w.frustumCulled=!1,w.renderOrder=65,s.add(w);const S=30,E=20,M=4,b=[],R=[],z=[];for(const D of[-1,1])for(let F=0;F<M;F++){const V=R.length/2;for(let le=0;le<=S;le++)for(let ve=0;ve<=E;ve++)if(b.push(le/S,ve/E,F),R.push(D,F/(M-1)),ve&&le){const ce=V+le*(E+1)+ve;z.push(ce-E-2,ce-E-1,ce-1,ce-E-1,ce,ce-1)}}const C=new rt;C.setAttribute("position",new Be(b,3)),C.setAttribute("kind",new Be(R,2)),C.setIndex(z);const N={force:{value:new _e},speed:{value:0},descent:{value:0},...d},k=new Xe(C,new gt({uniforms:N,side:2,transparent:!0,depthWrite:!1,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 kind;uniform vec2 force;uniform float speed,descent,clock;
      varying vec3 q,ray;varying float power,near;
      void main(){
        float a=position.x,u=position.y,l=kind.y,side=kind.x;
        power=side<0.?force.x:force.y;
        float t=u*(.26+.33*power)*(.84+.30*l);
        float swell=.82+.22*sin(a*9.+l*4.-clock*13.)+.13*sin(a*21.-clock*23.+l*7.);
        float out_=(1.0+3.1*power)*(.62+.55*l)*swell,up=(.9+3.9*power)*(1.12-.34*l)*swell;
        vec3 p;
        p.x=side*(.13+out_*t+.05*l);
        p.z=mix(-1.42,.62,a)+speed*(.085+.05*l)*t;
        p.y=.015+up*t-5.2*t*t-p.z*descent*0.;
        vec4 world=modelMatrix*vec4(p,1.),view=viewMatrix*world;
        ray=normalize(world.xyz-cameraPosition);near=smoothstep(.30,1.05,-view.z);
        q=vec3(a,u,l+side*.37);
        gl_Position=projectionMatrix*view;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float sunny,clock,speed;varying vec3 q,ray;varying float power,near;${Da}
      void main(){
        #include <logdepthbuf_fragment>
        float flow=clock*(1.1+.045*speed);
        vec3 k=vec3(q.x*1.55-q.y*.30,q.y*.95-flow,q.z*1.7);
        float lobe=texture(billow,k*.62).r,fine=texture(billow,k*vec3(1.9,1.15,1.)).g,dust=texture(billow,k*vec3(5.1,2.9,1.)).g;
        float n=.36*lobe+.36*fine+.28*dust;
        // Dense where it leaves the edge, torn into fingers at the lip.
        float d=smoothstep(.0,.34,n-.27-.42*pow(q.y,1.2)+.08*power);
        float ends=smoothstep(.02,.30,q.x+(n-.62)*.55-.10*q.y)*(1.-smoothstep(.62,1.,q.x))*smoothstep(0.,.05,q.y)*(1.-smoothstep(.80,1.,q.y));
        float alpha=d*ends*near*smoothstep(0.,.35,power+.04)*(.24+.40*power)*(1.-.35*q.y);
        if(alpha<.004)discard;
        float thick=d*(1.15-.85*q.y);
        vec3 c=powder(thick,smoothstep(.35,.75,fine),ray,sunny);
        c*=.72+.62*fine;c+=(.25+sunny)*vec3(4.2,2.6,1.5)*smoothstep(.70,.88,dust)*(1.-.6*thick)*.8;
        gl_FragColor=vec4(c,alpha);
      }`}));k.frustumCulled=!1,k.renderOrder=64,s.add(k);let O=0,H=0,G=0,Z=0;const q=[0,0];function oe(){i=Zt(2844),a.fill(0),x.array.fill(0),T.fill(0),O=H=G=Z=0,q[0]=q[1]=0,h.attributes.life.needsUpdate=x.needsUpdate=!0}function de(D,F,V,le,ve,ce,Me,Pe,we){const B=G++%_;y.setXYZW(B,D,F,V,Me),x.setXYZW(B,Pe,0,i()*6.28,i()*7),v.set([le,ve,ce],B*3),T[B]=we,he[B]=Pe}const he=new Float32Array(_);function L(D,F,V=!1){const le=_t(D.speed/27),ve=Math.exp(-2.5*F);for(let K=0;K<2400;K++)if(a[K]>0){a[K]=Math.max(0,a[K]-2.4*F);const ie=K*3;o[ie+1]-=F*9.8;for(let $=ie;$<ie+3;$++)r[$]+=F*o[$]}for(let K=0;K<_;K++)if(T[K]>0){const ie=x.getY(K)+F/T[K];if(ie>=1){T[K]=0,x.setX(K,0);continue}const $=K*3;for(let fe=0;fe<3;fe++)v[$+fe]*=ve;v[$+1]-=.55*F,y.setXYZW(K,y.getX(K)+v[$]*F,y.getY(K)+v[$+1]*F,y.getZ(K)+v[$+2]*F,y.getW(K)+F*(1.5-.8*ie)*(.5+he[K])),x.setY(K,ie),x.setX(K,he[K]*Math.min(1,ie*9)*(1-ie)**1.5),x.setZ(K,x.getZ(K)+F*.35*(K%2?1:-1))}const ce=D.s>4&&D.s<3996;m.visible=w.visible=ce;const Me=D.grounded&&!D.grinding&&D.speed>2&&ce,Pe=Math.abs(D.bank)**1.35,we=D.braking?1:0,B=[0,1].map(K=>Me?le*_t(.1+Math.max(0,(K?-1:1)*D.bank)**1.25*.98+we*.55+D.impact*.9,0,1):0);for(let K=0;K<2;K++)q[K]+=(B[K]-q[K])*(1-Math.exp(-F*(B[K]>q[K]?9:D.grounded?5:22)));N.force.value.set(q[0],q[1]),N.speed.value=D.speed,d.clock.value+=F,d.sunny.value=(1-D.echo)*(1-.55*Gr(D.s));const Ge=mc(D.s,D.x,-Math.tan(D.yaw));if(f.value.set(-Math.sin(D.yaw)*D.speed,D.grounded?Ge*D.speed:D.vertical,-Math.cos(D.yaw)*D.speed),k.visible=ce&&(q[0]>.012||q[1]>.012),k.position.set(D.x,D.y,-D.s),k.rotation.set(Math.atan(Ge),D.yaw,-.1*D.bank,"YXZ"),D.grounded&&D.speed>2&&ce){const K=Math.sin(D.yaw),ie=Math.cos(D.yaw);if(!D.grinding)for(Z+=F*le*(9+78*Pe+52*we)+(V?34:0);Z>=1;){Z--;const $=we&&i()>.5||i()>.5+.46*D.bank?1:-1,fe=V?(i()-.5)*1.8:-.5+1.3*i(),J=.5+.5*i();de(D.x+$*(.16+.3*i())-K*fe,D.y+.05+fe*Ge,-D.s-ie*fe,$*(.5+(V?4.4:3.6*Pe+1.4*we)*J)-K*D.speed*.7,Ge*D.speed*.75+.35+(1.9*Pe+(V?2.6:0))*J,-ie*D.speed*(.58+.26*i()),.16+.2*i(),(.2+.42*Pe+.2*we+(V?.34:0))*(.7+.5*i())*(.4+.6*le),.75+.75*i())}for(H+=D.grinding?F*735:F*le*(620+5200*Pe+(D.braking?2400:0))+(V?520:0);H>=1;){H--;const $=O++%2400,fe=$*3,J=i()>.5+.42*D.bank?1:-1;if(D.grinding){r[fe]=D.x+J*(.178+.094*i()),r[fe+1]=D.y+.084+Ge*.88,r[fe+2]=-D.s-.88,o[fe]=J*(.83+4.17*i()),o[fe+1]=Ge*D.speed*.65+1.26+3.38*i(),o[fe+2]=-D.speed*.83+i()*1.4,l[$]=1,c[$]=.006+i()*.009,a[$]=.73+.27*i();continue}l[$]=0;const I=1.35*i()-.2,A=i();r[fe]=D.x+J*(.15+.12*i())-K*I,r[fe+1]=D.y+.03+I*Ge,r[fe+2]=-D.s-ie*I,o[fe]=J*(.7+(1.6+4.9*Pe)*A)-K*D.speed*.9,o[fe+1]=D.speed*Ge*.985+(V?4.2:.7+3.9*Pe)*i()+le*.8*i(),o[fe+2]=-ie*D.speed*(.8+.17*i()),c[$]=.0022+i()**3*.0075,a[$]=.5+i()*.5}}for(const K of Object.values(h.attributes))K.needsUpdate=!0;y.needsUpdate=x.needsUpdate=!0}return{tick:L,reset:oe,height:u,sheet:k,smoke:w,crystals:m}}function eu(s,e,t){const n=s.sampleRate,i=s.createBuffer(2,Math.ceil(e*n),n);for(let r=0;r<2;r++){const o=i.getChannelData(r),a=Math.floor(t[1]*n/1e3);let c=0,l=0;for(let u=a;u<o.length;u++){const d=u/o.length,f=Math.random()*2-1;c+=(f-c)*(.35-.28*d);const m=Math.min(1,(u-a)/a)*Math.exp(-6.908*d);o[u]=(c+f*.17*(1-d))*m,l+=o[u]*o[u]}const h=.85/Math.sqrt(l);for(let u=a;u<o.length;u++)o[u]*=h;t.forEach((u,d)=>{const f=(d+r)%2,m=Math.round((u+f*.52)*n/1e3);o[m]+=(f?.29:.4)*Math.exp(-.28*d)})}return i}function tu(s,e){const t=s.context,n=t.createConvolver();n.normalize=!1,n.buffer=e;const i=t.createGain();return i.gain.value=0,n.connect(i).connect(s),{input:n,gain:i.gain}}function cx(s){const e=s.createBuffer(1,Math.round(s.sampleRate*4.73),s.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function nu(s,e,t,n){const i=e.createOscillator(),r=e.createGain();i.frequency.value=t,r.gain.value=n,i.connect(r).connect(s),i.start()}function Nn(s,e,t,n,i,r){const o=s.context,a=o.createBufferSource();a.buffer=e,a.loop=!0;const c=o.createBiquadFilter();c.type="bandpass",c.frequency.value=t,c.Q.value=n;const l=o.createGain();l.gain.value=i,nu(c.frequency,o,r,t*.12),nu(l.gain,o,r*1.69,i*.17),a.connect(c).connect(l).connect(s),a.start(0,Math.random()*e.duration)}function Ni(s,e,t,n,i){const r=s.context,o=r.createBiquadFilter();o.frequency.value=i;const a=r.createStereoPanner();a.pan.value=t;const c=r.createGain();c.gain.value=n,o.connect(a).connect(c).connect(s);const l=r.currentTime+.004;return(h,u,d,f,m,_)=>{const g=l+h,p=r.createGain();p.connect(o),p.gain.setValueAtTime(0,g),p.gain.linearRampToValueAtTime(f,g+(_?.003:.0015)),p.gain.exponentialRampToValueAtTime(f*.001,g+m);let y;if(_){const x=r.createBufferSource();x.buffer=e;const v=r.createBiquadFilter();v.type="bandpass",v.Q.value=_,x.connect(v).connect(p),x.start(g,Math.random()*(e.duration-m)),x.stop(g+m),y=v.frequency}else{const x=r.createOscillator();x.connect(p),x.start(g),x.stop(g+m),y=x.frequency}y.setValueAtTime(u,g),y.exponentialRampToValueAtTime(d,g+m*.48)}}const iu={rumble:12,slide:9,gondola:8,chimes:12,sheave:0,cheer:0},lx=["gondola","sheave"],su=["rumble","slide","chimes","cheer"],ru=s=>"audio/"+s+".mp3",vi={hub:[48,33.5,11],door:[3994,-3.4,3.4],crowd:[3956,.8,1]};function ux(s,e,t){const n=1-.8*t;return{roar:.92*e**1.25*n,hub:.46*(1-xe(120,330,s.s))*n,chimes:.62*xe(3700,3930,s.s)*(1-.72*t),crowd:.74*(1-.86*t),muffle:t>.02?420+5200*(1-t)**2:18e3}}class hx{constructor(e,t,n){re(this,"buffers",{});re(this,"roar");re(this,"hub");re(this,"bells");re(this,"people");re(this,"last",-1);re(this,"pylon",0);re(this,"beds");re(this,"cheers",0);re(this,"ready");this.ctx=e,this.roar=this.source(t,60),this.hub=this.source(t,26),this.bells=this.source(t,14),this.people=this.source(t,15);const i=e.createWaveShaper(),r=new Float32Array(1025);for(let o=0;o<r.length;o++){const a=o/512-1;r[o]=Math.tanh(2.6*a+.35*a*a)*.52}i.curve=r,i.connect(this.roar.tone),this.beds={rumble:[i,.95],slide:[this.roar.tone,.8],gondola:[this.hub.tone,1],chimes:[this.bells.tone,1]},this.ready=Promise.all(Object.entries(n).map(([o,a])=>this.add(o,a))).then(()=>{})}async add(e,t,n=0){try{this.buffers[e]=await this.ctx.decodeAudioData(t.slice(0));const i=this.beds[e];i&&this.loop(e,...i,n)}catch(i){console.warn("现场录音解码失败，其余声音照常。",i)}}source(e,t){const{ctx:n}=this,i=n.createGain(),r=n.createBiquadFilter(),o=n.createPanner();return i.gain.value=0,r.type="lowpass",r.Q.value=.3,o.panningModel="HRTF",o.distanceModel="inverse",o.refDistance=t,o.rolloffFactor=1,r.connect(i).connect(o).connect(e),{gain:i,tone:r,seat:o}}loop(e,t,n,i){const r=this.ctx.createBufferSource(),o=this.ctx.createGain();r.buffer=this.buffers[e],r.loop=!0,r.loopStart=.05,r.loopEnd=.05+iu[e],i?(o.gain.setValueAtTime(0,this.ctx.currentTime),o.gain.linearRampToValueAtTime(n,this.ctx.currentTime+i)):o.gain.value=n,r.connect(o).connect(t),r.start(0,.05+Math.random()*iu[e]*.9)}shot(e,t,n,i=1){if(!this.buffers[e])return;const r=this.ctx.createBufferSource(),o=this.ctx.createGain();r.buffer=this.buffers[e],r.playbackRate.value=i,o.gain.value=n,r.connect(o).connect(t),r.start(),r.onended=()=>{r.disconnect(),o.disconnect()}}seat(e,t,n,i,r,o){const a=n-t.s,c=i-t.x,l=Math.cos(t.yaw),h=Math.sin(t.yaw),u=c*l+a*h,d=-(a*l-c*h);e.positionX.setTargetAtTime(u,o,.04),e.positionY.setTargetAtTime(r-t.y-1.2,o,.04),e.positionZ.setTargetAtTime(d,o,.04)}update(e,t){const n=this.ctx.currentTime,i=ux(e,(t==null?void 0:t.near)??0,e.mix.indoor),r=(a,c,l)=>a.setTargetAtTime(c,n,l);if(r(this.roar.gain.gain,i.roar,.09),t!=null&&t.active){const a=e.x-e.offset+kt(t.front)+9;this.seat(this.roar.seat,e,t.front-10,a,It(t.front)+12,n),r(this.roar.tone.frequency,Math.min(i.muffle,260+6200*t.near**2.2),.09)}r(this.hub.gain.gain,i.hub,.12),r(this.hub.tone.frequency,i.muffle,.1),i.hub>0&&this.seat(this.hub.seat,e,vi.hub[0],vi.hub[1],It(48)+vi.hub[2],n),r(this.bells.gain.gain,i.chimes,.15),r(this.bells.tone.frequency,i.muffle,.1),r(this.people.gain.gain,i.crowd,.12),r(this.people.tone.frequency,i.muffle,.1),e.s>3600&&(this.seat(this.bells.seat,e,vi.door[0],vi.door[1],It(3994)+vi.door[2],n),this.seat(this.people.seat,e,vi.crowd[0],vi.crowd[1],It(3956)+vi.crowd[2],n));const o=a=>e.running&&this.last>=0&&this.last<a&&e.s>=a&&e.s-this.last<6;o(cs-24)&&(this.shot("cheer",this.people.tone,.95),this.cheers++),o(3962)&&(this.shot("cheer",this.people.tone,.62,1.09),this.cheers++),i.hub>.05&&n>this.pylon&&(this.pylon&&this.shot("sheave",this.hub.tone,.75*_t(i.hub*2.4),.94+.1*Math.random()),this.pylon=n+4.2+Math.random()*2.4),this.last=e.s}}class fx{constructor(e){this.ctx=e}}class Mh extends fx{constructor(t,n=new AudioContext){super(n);re(this,"capture");re(this,"master",this.ctx.createGain());re(this,"noise",cx(this.ctx));re(this,"wind",this.ctx.createGain());re(this,"blades",this.ctx.createGain());re(this,"edge",this.ctx.createStereoPanner());re(this,"hiss",this.ctx.createBiquadFilter());re(this,"cabin",this.ctx.createGain());re(this,"soup",this.ctx.createGain());re(this,"ice",this.ctx.createGain());re(this,"metal",this.ctx.createGain());re(this,"ring",this.ctx.createOscillator());re(this,"rider");re(this,"passes",0);re(this,"entries",0);re(this,"bumps",0);re(this,"nextIce",0);re(this,"flagSounds",0);re(this,"grindSounds",0);re(this,"echoSounds",0);re(this,"nextPop",0);re(this,"nextBoil",0);re(this,"touching",!1);re(this,"nextGrain",0);re(this,"field");"createMediaStreamDestination"in n&&(this.capture=n.createMediaStreamDestination());const{master:i,capture:r,wind:o,blades:a,edge:c,hiss:l,noise:h,cabin:u,soup:d}=this;i.gain.value=.85,i.connect(n.destination),r&&i.connect(r);for(const y of[o,a,u,d,this.ice,this.metal])y.gain.value=0;o.connect(i);for(const y of[-1,1]){const x=n.createStereoPanner();x.pan.value=y*.78,x.connect(o),Nn(x,h,245,1.05,1.22,.24+y*.071),Nn(x,h,685,2,.47,.15),Nn(x,h,1620,.72,.18,.43)}l.type="lowpass",l.frequency.value=3700,l.connect(c).connect(a).connect(i),Nn(l,h,440,1.17,.86,2.2),Nn(l,h,850,.77,.64,4.57),Nn(l,h,3600,1.2,.355,8.6),Nn(l,h,7250,.98,.21,11.2);const f=tu(this.ice,eu(n,2.35,[31,79,134,197,286,411]));f.gain.value=.94,c.connect(f.input);const m=n.createDelay(.6);m.delayTime.value=.153;const _=n.createGain();_.gain.value=.39,c.connect(m).connect(_).connect(m),_.connect(this.ice),this.ice.connect(i),Nn(this.metal,h,2150,3,.68,5.7),Nn(this.metal,h,6240,1.63,.51,13.59);const g=n.createGain();g.gain.value=.096,this.ring.type="triangle",this.ring.frequency.value=810,this.ring.connect(g).connect(this.metal),this.ring.start(),this.metal.connect(i);const p=tu(i,eu(n,.48,[5,12,21,30]));p.gain.value=.28,u.connect(i),u.connect(p.input),d.connect(u),Nn(u,h,160,.72,.48,.37),Nn(u,h,3150,.6,.042,4.26),Nn(d,h,548,1.46,.31,1.87),this.field=new hx(n,i,t)}get gain(){return this.blades.gain.value}get echoGain(){return this.ice.gain.value}get grindGain(){return this.metal.gain.value}surfaceBuses(t){const n=t.mix.frictionGain;this.blades.gain.value=n,this.ice.gain.value=t.grounded?t.echo*n*1.31:0,this.metal.gain.value=t.grounded&&t.grinding?.263+.12*_t(t.speed/31):0}events(t){if(this.rider!==t){this.rider=t,this.passes=t.passed,this.entries=t.railEntries,this.bumps=t.netHits,this.surfaceBuses(t);return}if(this.passes!==t.passed){this.passes=t.passed;const n=Ni(this.master,this.noise,t.bank*.44,.66,11e3);n(0,6950,790,.92,.113,.85),n(.016,349,106,.32,.072),n(.043,1090+52*Math.min(8,t.combo),1540+.3*t.speed,.114,.13),this.flagSounds++}if(this.entries!==t.railEntries){this.entries=t.railEntries;const n=Ni(this.metal,this.noise,0,.77,10400);n(0,1250,822,.44,.164),n(.009,4630,1310,.72,.114,2.1),this.grindSounds++}this.bumps!==t.netHits&&(this.bumps=t.netHits,Ni(this.blades,this.noise,t.bank*.5,1.1,1760)(0,382,76,.95,.32,.87)),this.surfaceBuses(t)}contact(t,n=!1){if(this.surfaceBuses(t),this.touching=t.grounded,n){const i=Ni(this.master,this.noise,t.bank*.3,t.impact,4600);i(0,128,43,.54,.39),i(0,450,84,.86,.22,.6),i(.014,3250,530,.49,.17,1),i(.049,129,47,.27,.205)}}update(t,n){const{ctx:i,edge:r,hiss:o,wind:a,cabin:c,soup:l,noise:h}=this,u=i.currentTime,{frictionGain:d,windGain:f,indoor:m}=t.mix;if(t.grounded!==this.touching&&this.contact(t),this.field.update(t,n),this.events(t),t.grinding&&this.ring.frequency.setTargetAtTime(473+11.2*t.speed+37*Math.sin(41*u),u,.021),t.echo>.13&&t.grounded&&u>this.nextIce){this.nextIce=u+.64+Math.random()*.83;const _=Ni(this.ice,this.noise,Math.sin(u*1.34)*.56,.27,4800);_(0,1490,1780,.19,.33),_(.161,1204,1211,.088,.48),_(.312,1706,1730,.056,.45),this.echoSounds++}if(t.grounded&&(r.pan.setTargetAtTime(t.bank*.55,u,.055),o.frequency.setTargetAtTime(1900+_t(t.speed/32)*5450+Math.abs(t.bank)*1580,u,.03),d>.01&&u>this.nextGrain&&(this.nextGrain=u+.012+.046*Math.random(),Ni(r,h,Math.random()-.5,.67,8200)(0,2200+Math.random()*4300,780,.66,.025+Math.random()*.032,.9))),a.gain.setTargetAtTime(f*(1-.47*t.echo),u,.037),c.gain.setTargetAtTime(m,u,.045),l.gain.setTargetAtTime(t.s>3900?1:0,u,.035),m>.03&&u>this.nextPop){this.nextPop=u+.09+Math.random()*.41;const _=Ni(c,h,-.68,.125,5600);_(0,2e3+2600*Math.random(),470,.95,.048,1.3),_(.022,550,132,.42,.092,.91)}if(t.s>3900&&m>.05&&u>this.nextBoil){this.nextBoil=u+.035+Math.random()*.21;const _=220+Math.random()*320;Ni(l,h,.48,.043,1950)(0,_,_*1.75,.7,.084)}}}const dx=s=>new Promise(e=>{const t=()=>{clearTimeout(n),removeEventListener("online",t),e()},n=setTimeout(t,s);addEventListener("online",t)});async function px(s,e,t){const n=new AbortController;let i;const r=()=>{clearTimeout(i),i=setTimeout(()=>n.abort(),25e3),t()};r();try{const o=await fetch(s,{signal:n.signal,priority:"low",cache:e?"reload":"default"});if(!o.ok||!o.body)throw Error("HTTP "+o.status);const a=o.body.getReader(),c=[];for(;;){const{done:l,value:h}=await a.read();if(l)return await new Blob(c).arrayBuffer();c.push(h),r()}}finally{clearTimeout(i)}}async function ou(s,e,t=()=>{}){for(let n=2e3,i=!1;;n=Math.min(3e4,n*2),i=!0)try{return await e(await px(s,i,t))}catch{await dx(n)}}const au=()=>new Promise(s=>{document.hidden?setTimeout(s,16):requestAnimationFrame(()=>setTimeout(s,0))}),mx=`varying vec2 v;
uniform sampler2D graded;
uniform vec2 texel;
uniform float aa,grain,time,rush;

// RGB and luma here are display-referred, after exposure and highlight rolloff.
float luma(vec2 p){return dot(texture2D(graded,p).rgb,vec3(.299,.587,.114));}
vec3 fxaa(vec3 rgb) {
  vec2 dx=vec2(texel.x,0.),dy=vec2(0.,texel.y);
  float m=dot(rgb,vec3(.299,.587,.114));
  vec3 north=texture2D(graded,v+dy).rgb,south=texture2D(graded,v-dy).rgb;
  vec3 east=texture2D(graded,v+dx).rgb,west=texture2D(graded,v-dx).rgb;
  const vec3 weights=vec3(.299,.587,.114);
  float n=dot(north,weights),s=dot(south,weights),e=dot(east,weights),w=dot(west,weights);
  float ne=luma(v+dx+dy),nw=luma(v-dx+dy),se=luma(v+dx-dy),sw=luma(v-dx-dy);
  float hi=max(m,max(max(max(n,s),max(w,e)),max(max(ne,nw),max(se,sw))));
  float lo=min(m,min(min(min(n,s),min(w,e)),min(min(ne,nw),min(se,sw))));
  float contrast=hi-lo;
  if(contrast<max(.034,.102*hi))return rgb;

  // Estimate direction from second differences in all three rows/columns.
  float h=abs(nw+sw-2.*w)+2.*abs(n+s-2.*m)+abs(ne+se-2.*e);
  float k=abs(nw+ne-2.*n)+2.*abs(e+w-2.*m)+abs(sw+se-2.*s);
  bool horizontal=h>=k;
  vec2 tangent=horizontal?dx:dy;
  vec2 normalStep=horizontal?dy:dx;
  float plus=horizontal?n:e,minus=horizontal?s:w;
  bool negative=abs(minus-m)>abs(plus-m);
  if(negative)normalStep=-normalStep;
  float opposite=negative?minus:plus;
  float edgeLuma=.5*(opposite+m),stopAt=max(.008,.25*abs(opposite-m));
  vec2 start=v+normalStep*.5;
  float a=0.,b=0.,left=0.,right=0.;
  bool stopA=false,stopB=false;
  for(int i=0;i<8;i++){
    float stride=i<3?1.:(i<6?2.:4.);
    if(!stopA){left+=stride;a=luma(start-tangent*left)-edgeLuma;stopA=abs(a)>=stopAt;}
    if(!stopB){right+=stride;b=luma(start+tangent*right)-edgeLuma;stopB=abs(b)>=stopAt;}
    if(stopA&&stopB)break;
  }
  float polarity=(left<right?a:b)*(edgeLuma-m);
  float confidence=smoothstep(.0,.28,abs(h-k)/max(.001,h+k));
  float edge=smoothstep(.0,.037*contrast*contrast,polarity)*(.5-min(left,right)/(left+right))*confidence;
  float avg=(2.*(n+s+e+w)+ne+nw+se+sw)/12.;
  float thin=smoothstep(.0,1.,abs(m-avg)/contrast);
  float sided=smoothstep(.0,.25,abs(abs(plus-m)-abs(minus-m))/contrast);
  vec3 along=texture2D(graded,v+normalStep*max(edge,thin*thin*.55)*sided).rgb;
  // Preserve narrow rails, but suppress isolated one-pixel highlights.
  vec3 crossMean=.25*(north+south+east+west);
  vec3 filtered=mix(along,crossMean,.58*thin*thin);
  return mix(rgb,filtered,smoothstep(.102,.22,contrast/max(hi,.33)));
}
void main(){
  vec3 c=texture2D(graded,v).rgb;
  if(aa>.5)c=fxaa(c);
  if(rush>.001){
    vec2 q=v-vec2(.5,.53);
    float fall=smoothstep(.33,.68,length(q));
    float angle=atan(q.y,q.x);
    float stream=fract(sin(floor(angle*215.)*19.239)*7253.74);
    float streak=pow(smoothstep(.961,1.,stream),2.)*pow(.5+.5*sin(length(q)*31.-time*25.+stream*40.),4.);
    vec3 blur=(texture2D(graded,v-q*.012*rush).rgb+texture2D(graded,v-q*.025*rush).rgb)*.5;
    c=mix(c,blur,.34*fall*rush)+vec3(.26,.249,.214)*fall*rush*streak;
  }
  float f=fract(52.982*fract(dot(gl_FragCoord.xy+fract(time)*91.,vec2(.06711,.00583))));
  gl_FragColor=vec4(c+grain*(f-.5)*.021,1.);
}
`,gx=`varying vec2 v;
uniform sampler2D source;
uniform float threshold;
vec3 readTap(vec2 uv){
  vec3 c=texture2D(source,uv).rgb;
  if(threshold==0.)return c;
  float y=dot(c,vec3(.24,.68,.08));
  return c*(max(0.,min(y,10.)-threshold)/max(.0001,y));
}
void main(){
  vec2 d=.83/vec2(textureSize(source,0));
  vec3 c=4.*readTap(v)+readTap(v+d)+readTap(v-d)+readTap(v+vec2(d.x,-d.y))+readTap(v+vec2(-d.x,d.y));
  gl_FragColor=vec4(c*.125,1.);
}
`,vx=`varying vec2 v;
uniform sampler2D source,localGlow;
void main(){
  vec2 d=.8/vec2(textureSize(source,0));
  vec2 x=vec2(d.x,0.),y=vec2(0.,d.y);
  vec3 c=texture2D(source,v+2.*x).rgb+texture2D(source,v-2.*x).rgb+
         texture2D(source,v+2.*y).rgb+texture2D(source,v-2.*y).rgb;
  c+=2.*(texture2D(source,v+x+y).rgb+texture2D(source,v-x+y).rgb+
         texture2D(source,v+x-y).rgb+texture2D(source,v-x-y).rgb);
  gl_FragColor=vec4(mix(texture2D(localGlow,v).rgb,c/12.,.77),1.);
}
`,wh=`// Ordinary depth keeps early-Z and hidden-surface removal alive on tile GPUs; a
// logarithmic buffer writes depth in every fragment and shades all overdraw.
// Post passes still think in log distance, so thresholds are distance ratios.
float reach(sampler2D m,vec2 at){
  float w=544./(3400.-texture2D(m,at).x*3399.84);
  return log2(1.+w)*.0852313;
}
`,cu="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0,1);}",xx=`
  varying vec2 v;
  uniform sampler2D hdr,glow,depth,mist,rays;
  uniform float ev,weight,farLog,rayPower,airOn;
  uniform vec2 texel;
  ${wh}
  vec3 aces(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
  }
  float contact(float z) {
    float occ=0.;
    for(int i=0;i<4;i++) {
      vec2 r=vec2(cos(float(i)*2.4),sin(float(i)*2.4))*texel*(2.+float(i)*2.8);
      float a=reach(depth,v+r),b=reach(depth,v-r);
      float gap=(2.*z-a-b)*8.;
      occ+=smoothstep(.003,.051,gap)*(1.-smoothstep(.09,.31,gap));
    }
    return 1.-.116*occ;
  }
  // Joint bilateral upsample. Log depth makes the threshold a distance ratio.
  vec4 veil(float z){
    vec2 r=vec2(textureSize(mist,0)),p=v*r-.5,f=fract(p),b=(floor(p)+.5)/r,px=1./r;
    vec4 sum=vec4(0.);float total=0.;
    for(int i=0;i<4;i++){
      vec2 o=vec2(float(i%2),float(i/2)),q=b+o*px;
      vec2 w2=mix(1.-f,f,o);
      float w=(w2.x*w2.y+.004)/(.0025+abs(reach(depth,q)-z));
      sum+=texture2D(mist,q)*w;total+=w;
    }
    return sum/total;
  }
  void main(){
    float z=reach(depth,v);
    vec3 c=texture2D(hdr,v).rgb;
    if(z<.39)c*=contact(z);
    if(airOn>.5){
      vec4 a=veil(z);
      c=c*(1.-a.a)+a.rgb;
      float metres=exp2(z*farLog)-1.;
      vec3 beam=texture2D(rays,v).rgb;
      c+=rayPower*beam*vec3(.165,.090,.038)*(1.-exp(-metres*.022));
    }
    c+=texture2D(glow,v).rgb*vec3(.113,.087,.061);
    c*=exp2(ev)*.89*(1.-.58*dot(v-.5,v-.5));
    c=aces(c);
    c=mix(vec3(dot(c,vec3(.299,.587,.114))),c,.912);
    c+=vec3(.001,.002,.004)*exp(-c*15.);
    gl_FragColor=vec4(weight*pow(max(c,vec3(0.)),vec3(1./2.2)),1.);
  }
`;function _x(s){const e=s.extensions.has("EXT_color_buffer_float")?1016:1009,t=new zn(1,1,{type:e,depthTexture:new Lo(1,1,1014)}),n=()=>new zn(1,1,{type:e,depthBuffer:!1}),i=n(),r=new zn(1,1,{type:e,depthTexture:new Lo(1,1,1014)}),o=new gt({vertexShader:cu,uniforms:{radiance:{value:r.texture},surfaceDepth:{value:r.depthTexture}},depthWrite:!0,depthTest:!0,depthFunc:1,fragmentShader:`
    varying vec2 v; uniform sampler2D radiance,surfaceDepth;
    void main(){
      gl_FragColor=texture2D(radiance,v);
      gl_FragDepth=texture2D(surfaceDepth,v).x;
    }
  `});let a="";const c={reused:!1,staticCalls:0,staticTris:0},l=Array.from({length:5},()=>({down:n(),up:n()})),h={hdr:{value:t.texture},depth:{value:t.depthTexture},graded:{value:i.texture},ev:{value:0},rush:{value:0},weight:{value:1},aa:{value:1},time:{value:0},grain:{value:0},texel:{value:new _e},mist:{value:null},rays:{value:null},rayPower:{value:0},airOn:{value:0},farLog:{value:1},source:{value:t.texture},threshold:{value:0},localGlow:{value:t.texture},glow:{value:t.texture}},u=M=>new gt({uniforms:h,vertexShader:cu,fragmentShader:M,depthWrite:!1,depthTest:!1}),d=u(xx),f=u(mx),m=u(gx),_=u(vx),g=new Xe(new zt(2,2),d);g.frustumCulled=!1;const p=new Br;s.info.autoReset=!1;function y(M,b){t.setSize(M,b),i.setSize(M,b),a="",h.texel.value.set(1/M,1/b),l.forEach(({down:R,up:z},C)=>{const N=4<<C;R.setSize(Math.ceil(M/N),Math.ceil(b/N)),C<l.length-1&&z.setSize(Math.ceil(M/N),Math.ceil(b/N))})}function x(M,b){s.setRenderTarget(b),g.material=M,s.render(g,p)}function v(){h.source.value=t.texture;for(let M=0;M<l.length;M++)h.threshold.value=M===0?1.39:0,x(m,l[M].down),h.source.value=l[M].down.texture;for(let M=l.length-2;M>=0;M--)h.localGlow.value=l[M].down.texture,x(_,l[M].up),h.source.value=l[M].up.texture;h.glow.value=h.source.value}const T=[[1,-3],[-1,3],[5,1],[-3,-5],[-5,5],[-7,-1],[3,7],[7,-7]],w=[[0,0]];d.transparent=!0;const S=s.getContext();function E(M,b,R,z,C,N){const k=b.layers.mask;c.reused=!!C&&a===C,C&&!c.reused&&(r.setSize(t.width,t.height),s.shadowMap.autoUpdate=z,s.setRenderTarget(r),b.layers.set(0),s.render(M,b),b.layers.mask=k,c.staticCalls=s.info.render.calls,c.staticTris=s.info.render.triangles),a=C;const O=R&&h.aa.value?T:w,H=b.projectionMatrix.elements,G=H[8],Z=H[9];h.weight.value=1/O.length,d.blending=O.length>1?2:0;try{for(const[q,[oe,de]]of O.entries())H[8]=G+oe/(8*t.width),H[9]=Z+de/(8*t.height),s.shadowMap.autoUpdate=q===0&&z,s.autoClear=!0,C?(x(o,t),s.shadowMap.autoUpdate=!1,s.autoClear=!1,b.layers.set(1)):s.setRenderTarget(t),bi(S,"scene"),s.render(M,b),s.autoClear=!0,b.layers.mask=k,h.airOn.value=+!!N,N&&q===0&&N(t),bi(S,"glare"),q===0&&v(),bi(S,"grade"),s.autoClear=q===0,x(d,i)}finally{b.layers.mask=k,s.autoClear=!0,s.shadowMap.autoUpdate=!0,H[8]=G,H[9]=Z}bi(S,"finish"),x(f,null),bi(S,"")}return{uniforms:h,size:y,render:E,cache:c,canReuse:M=>!!M&&a===M}}const pe=(s,e,t)=>new U(s,e,t),_c=pe(0,1,0),Jn=new Mt;class yx{constructor(e,t,n=!0,i=218){re(this,"parts",[]);re(this,"mesh");this.geo=e,this.mat=t,this.cast=n,this.range=i}add(e,t){this.parts.push({s:-e.elements[14],m:e.clone(),color:new We(t)})}solid(e,t,n,i,r,o=0,a=0,c=0){Jn.position.copy(e),Jn.scale.set(t,n,i),Jn.rotation.set(a,c,o,"YXZ"),Jn.updateMatrix(),this.add(Jn.matrix,r)}rod(e,t,n,i){Jn.position.lerpVectors(e,t,.5);const r=t.clone().sub(e);Jn.scale.set(n,r.length(),n),Jn.quaternion.setFromUnitVectors(_c,r.normalize()),Jn.updateMatrix(),this.add(Jn.matrix,i)}panel(e,t,n,i){const r=t.clone().sub(e),o=pe(0,n,0),a=r.clone().cross(o).normalize();this.add(new je().makeBasis(r,o,a).setPosition(e.clone().lerp(t,.5).addScaledVector(o,.5)),i)}seal(e){this.parts.sort((t,n)=>t.s-n.s),this.mesh=new Zn(this.geo,this.mat,this.parts.length),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=this.cast,this.mesh.receiveShadow=!0,this.mesh.instanceMatrix.setUsage(35048),e.add(this.mesh)}index(e){let t=0,n=this.parts.length;for(;t<n;){const i=t+n>>>1;this.parts[i].s<e?t=i+1:n=i}return t}update(e,t,n){const i=this.mesh,r=this.index(e-(t?this.range:n?10:67)),o=this.index(e+(n?72:this.range));if(i.count=o-r,i.visible=i.count>0,!!i.visible){for(let a=r;a<o;a++)i.setMatrixAt(a-r,this.parts[a].m),i.setColorAt(a-r,this.parts[a].color);i.instanceMatrix.clearUpdateRanges(),i.instanceMatrix.addUpdateRange(0,i.count*16),i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.clearUpdateRanges(),i.instanceColor.addUpdateRange(0,i.count*3),i.instanceColor.needsUpdate=!0)}}}class bx{constructor(e,t){re(this,"groups",[]);re(this,"previous",-999);re(this,"wood");re(this,"planks");re(this,"lights");re(this,"rods");re(this,"bars");re(this,"bolts");re(this,"wire");this.parent=e,this.maps=t;const n=new si({map:t.floor}),i=new Pt({roughness:.61,metalness:.21});this.wood=this.batch(new jt,n),this.planks=this.batch(new jt,new si({map:t.spruce})),this.lights=this.batch(new jt,new Rn({color:new We(4.8,2.41,1.01)}),!1),this.rods=this.batch(new Wt(1,1,1,10),i),this.bars=this.batch(new jt,i),this.bolts=this.batch(new Wt(1,1,1,16),i,!1,150),this.wire=this.batch(new Wt(1,1,1,6,1,!0),new si,!1)}batch(e,t,n=!0,i=218){const r=new yx(e,t,n,i);return this.groups.push(r),r}seal(){for(const e of this.groups)e.seal(this.parent)}show(e,t,n){const i=Math.floor(e/8)+(t?1e3:0)+(n?2e3:0);if(i!==this.previous){this.previous=i;for(const r of this.groups)r.update(e,t,n)}}}function Vr(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e,t(n.getContext("2d"));const i=new Uu(n);return i.colorSpace=Vt,i.anisotropy=4,i}function Mx(s){return rh(s.map(e=>e.index?e.toNonIndexed():e))}function lu(s,e){const t=new We(e),n=new Float32Array(s.attributes.position.count*3);for(let i=0;i<n.length;i+=3)t.toArray(n,i);return s.setAttribute("color",new at(n,3)),s}const wo=15671579,uu=22254,hu=1387324,fu=16773848,wx=14473936,Sx=(s,e,t,n)=>{s.save(),s.translate(e,t),s.scale(n,n),s.fillStyle="#fff9e9",s.beginPath();for(const[i,r]of[[-1,.47],[-.26,-.7],[.081,-.19],[.36,-.46],[1,.47],[.48,.47],[.31,.12],[.06,.41],[-.26,-.11],[-.523,.47]])s.lineTo(i,r);s.closePath(),s.fill(),s.restore()};function Tx(){const s=Vr(512,256,t=>{t.fillStyle="#faf8ee",t.fillRect(0,0,512,256),t.fillStyle="#c3d3ed",t.fillRect(7,0,8,256),t.fillRect(500,0,7,256),t.fillStyle="#bdc9df",t.fillRect(0,223,512,7)});return new Rn({map:s,side:2})}function Ax(s,e){return Vr(1024,256,t=>{t.fillStyle=e?"#102d45":"#553326",t.fillRect(0,0,1024,256);for(let i=0;i<64;i++)t.fillStyle=i%3===0?"#fff1d70a":"#070f190a",t.fillRect(0,4*i,1024,1+i%3);if(t.fillStyle="#f09043",t.fillRect(0,235,1024,21),e){for(let i=0;i<4;i++)for(let r=0;r<6;r++)(i+r)%2!==1&&(t.fillStyle=s==="终点"?"#f1ede0":"#ff6531",t.fillRect(i*40,r*40,40,40),t.fillRect(1024-i*40-40,r*40,40,40));Sx(t,292,120,69)}else t.lineWidth=5,t.strokeStyle="#f5d7a677",t.strokeRect(15,14,994,207);t.textAlign="center",t.textBaseline="middle",t.fillStyle="#fff6e7";const n=s==="终点"?"终 点":s==="雪境"?"雪 境":s;t.font="800 "+(e?143:s.length>=7?104:133)+'px system-ui,"PingFang SC"',t.fillText(n,e?577:512,119,e?506:900)})}function Ex(s,e,t){const n=Tx();return n.onBeforeCompile=i=>{Object.assign(i.uniforms,{raceTime:s,lastPass:e,snap:t}),i.vertexShader=`uniform float raceTime,lastPass,snap;
`+i.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float station=-instanceMatrix[3].z;
      float free=sin(3.14159*uv.x);
      float flick=snap*(1.-smoothstep(1.,3.,abs(station-lastPass)));
      transformed.z+=free*(.095*sin(5.*uv.x+raceTime*4.7+station)+flick*.55);
      transformed.y+=free*.039*sin(6.5*uv.x+raceTime*3.5+station);
    `),i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 pos=vec2(vMapUv.x-.5,(vMapUv.y-.5)*.716);
      float a=abs(pos.x+.05)*1.39-.172+pos.y;
      float b=abs(pos.x-.096)*1.31-.10+pos.y;
      float white=(1.-smoothstep(-.012,.001,min(a,b)))*smoothstep(-.143,-.139,pos.y);
      white*=smoothstep(-.177,-.166,min(a,b));
      white=max(white,1.-smoothstep(.013,.017,abs(vMapUv.y-.111)));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.83,1.74,1.58),white);
      diffuseColor.rgb*=.92+.08*sin(31.3*vMapUv.x+vMapUv.y*2.2);
    `)},n}function Rx(s){const e=new Rn({transparent:!0,opacity:.91,side:2,depthWrite:!1});return e.onBeforeCompile=t=>{t.uniforms.clock=s,t.vertexShader=`uniform float clock; varying vec2 screenUV;
`+t.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      screenUV=uv;
      float pinned=sin(3.14159*uv.x)*(.14+.86*uv.y);
      transformed.z+=pinned*(.12*sin(instanceMatrix[3].z*.45+uv.x*6.+clock*2.04)+.115);
      transformed.y-=.115*pinned;
    `),t.fragmentShader=`varying vec2 screenUV;
`+t.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 grid=screenUV*vec2(34.,11.);
      vec2 d=abs(fract(grid-.5)-.5);
      vec2 aa=max(vec2(.012),.59*fwidth(grid));
      vec2 strands=1.-smoothstep(vec2(.065)-aa,vec2(.065)+aa,d);
      float edge=min(screenUV.y,1.-screenUV.y);
      float web=mix(max(strands.x,strands.y),.39,smoothstep(.21,.85,max(aa.x,aa.y)));
      float band=1.-smoothstep(.035,.049,edge);
      diffuseColor.a*=mix(.11+.78*web,1.,band);
      diffuseColor.rgb=vec3(1.82,.108,.008)*(1.+band*.23);
    `)},e}function Cx(s,e){const t={value:-100},n={value:0},i=s.batch(new zt(1,1,8,2),Ex(e,t,n)),r=s.batch(new zt(1,1,6,2),Rx(e),!1,159),o=new Map;function a(f,m,_,g,p,y,x=!1){let v=o.get(f);v||(v=s.batch(new zt,new Rn({map:Ax(f,x)}),!1,167),o.set(f,v));const T=pe(_,y,-m);if(s.wood.solid(T,g+.16,p+.17,.233,10979174),s.bars.solid(pe(_,y+p*.5+.128,-m),g+.3,.124,.341,15791615),v.solid(pe(_,y,-m+.121),g,p,1,16777215),!x)for(const w of[-1,1]){const S=_+w*g*.351,E=He(m,S)-.36;s.wood.solid(pe(S,(y+E)/2,-m-.122),.166,Math.max(.22,y-E),.16,14724982)}}function c(f,m){const _=tt(f),g=He(f,_),p=f===cs?7.7:6.36;a(m,f,_,p*2+.33,1.62,g+5.89,!0);for(const y of[-1,1]){const x=_+y*p;s.rods.rod(pe(x,g-.61,-f),pe(x,g+6.6,-f),.21,4149346),s.bars.solid(pe(x,g+1.617,-f),.89,3.84,.814,y<0?wo:uu);for(let v=0;v<3;v++)s.bars.solid(pe(x,g+3.078+v*.147,-f),.892,.058,.817,fu);s.rods.rod(pe(x,g+3.48,-f),pe(x-y*1.45,g+5.32,-f),.108,hu),s.bolts.rod(pe(x,g+6.63,-f),pe(x,g+7.13,-f),.124,wx),s.lights.solid(pe(x,g+6.89,-f+.08),.22,.27,.263,16732164)}}function l(f){for(const m of[-1,1]){const _=tt(f.s)+f.x+m*f.half,g=f.red?wo:uu,p=_+m*1.393,y=Math.max(He(f.s,_),He(f.s,p));for(const x of[_,p])s.rods.rod(pe(x,He(f.s,x)-.127,-f.s),pe(x,y+2.269,-f.s),.034,g),s.bolts.rod(pe(x,y+2.087,-f.s),pe(x,y+2.254,-f.s),.038,fu);i.solid(pe((_+p)/2,y+1.354,-f.s),1.391,.946,1,g)}}function h(f,m,_,g,p=!0){const y=Math.ceil((m-f)/(p?4.25:7));let x;for(let v=0;v<=y;v++){const T=f+(m-f)*v/y,w=g(T),S=pe(w,He(T,w),-T),E=p?1.32:1.01;if(s.wood.solid(pe(w,S.y+.612,-T),.101,E+.52,.113,13413525,_*.051),s.bars.solid(pe(w-_*.042,S.y+E+.148,-T),.13,.211,.129,p?16536606:wo),s.bars.solid(pe(w-_*.049,S.y+E+.28,-T),.141,.054,.142,16710399),x){const M=pe(0,.12,0);if(p)r.panel(x.clone().add(M),S.clone().add(M),1.21,16777215);else for(const b of[.52,1.02])s.wire.rod(x.clone().add(pe(0,b,0)),S.clone().add(pe(0,b,0)),.029,15758388)}x=S}}function*u(){c(17,"雪境"),c(cs,"终点");for(const f of Fr)l(f);yield .08;for(let f=21;f<3920;f+=81){for(const m of[-1,1]){const _=Math.min(3926,f+81),p=f<305||f>=1450&&f<1964||f>3100||f>2100&&f<2750||Math.sin(f*.012)*m>0;m<0&&f<Mn+2&&_>rn-2?(f<rn-2&&h(f,rn-2,m,y=>tt(y)+m*(kt(y)-.327),p),_>Mn+2&&h(Mn+2,_,m,y=>tt(y)+m*(kt(y)-.327),p)):h(f,_,m,y=>tt(y)+m*(kt(y)-.327),p)}(f-21)%405===0&&(yield .13+.57*f/3926)}for(const f of[-1,1])f===1&&h(1602,1854,f,m=>tt(m)+f*(Oi(m)-5.59),!1);for(const[f,m]of[[1e3,"3.0 km"],[2e3,"2.0 km"],[3e3,"1.0 km"],[3827,"大肥鱼热汤屋 →"]]){const _=tt(f)+kt(f)-.25;a(m,f,_,4.71,1.22,He(f,_)+2.92)}for(const f of[-1,1]){const m=tt(1517)+f*5.61;a(f<0?"← 冰川近道":"雪桥飞跃 →",1517,m,5.71,1.45,He(1517,m)+3.89)}yield .77;for(const f of[...Rr,{s:At,run:25}]){const m=f.s===At?"bridge":"open";for(const _ of[-1,1])for(let g=0;g<=5;g++){const p=f.s-g*f.run/5,y=Bn(p,m)+_*(f.s===At?4.69:6.03),x=He(p,y);s.rods.rod(pe(y,x-.18,-p),pe(y,x+1.166,-p),.049,1200026),s.bars.solid(pe(y,x+1.041,-p),.132,.312,.114,16739097),g===0&&i.solid(pe(y+_*.78,x+.884,-p),1.43,.52,1,16732179)}}for(const f of Fs){const m=p=>{const y=tt(p)+f.offset;return pe(y,He(p,y)+Do(p,f),-p)},_=Math.ceil((f.end-f.start)/1.55);for(let p=0;p<_;p++){const y=f.start+(f.end-f.start)*p/_,x=f.start+(f.end-f.start)*(p+1)/_,v=m(y),T=m(x),w=T.clone().sub(v),S=v.clone().lerp(T,.5),E=-Math.atan2(w.x,-w.z),M=Math.atan2(w.y,Math.hypot(w.x,w.z));s.planks.solid(S.clone().add(pe(0,-.27,0)),1.344,.366,w.length()+.066,16768689,0,M,E),s.bars.solid(S.clone().add(pe(0,-.058,0)),1.489,.109,w.length()+.048,8557990,0,M,E);for(const b of[-1,1]){const R=[13773368,16018457,16758828,2525576,1665721,6047131][Math.min(5,Math.floor(p/_*6))];s.bars.solid(S.clone().add(pe(b*.555,.009,0)),.176,.025,w.length()+.025,R,0,M,E),s.bars.solid(S.clone().add(pe(b*.424,.009,0)),.035,.027,w.length()+.021,16314338,0,M,E)}for(const b of[-1,1]){const R=pe(b*.71,-.146,0);s.rods.rod(v.clone().add(R),T.clone().add(R),.091,p%5===0?16763702:14171156)}p%3===0&&s.bars.solid(v.clone().add(pe(0,-.68,0)),1.02,1.25,.238,hu)}const g=tt(f.start)+f.offset+4.04;a("磨杆",f.start-4,g,2.42,.72,He(f.start-4,g)+1.54)}yield .89;for(const[f,m]of[[At-22,At],[At+44,At+98]]){const _=Math.ceil((m-f)/.63),g=p=>{const y=Bn(p,"bridge");return pe(y,He(p,y),-p)};for(let p=0;p<_;p++){const y=f+(m-f)*p/_,x=f+(m-f)*(p+1)/_,v=g(y),T=g(x).sub(v),w=Math.atan2(T.y,-T.z);if(s.wood.solid(v.clone().addScaledVector(T,.5).add(pe(0,-.093,0)),10.11,.224,T.length()-.011,15059111,0,w),p%7===0)for(const S of[-1,1]){const E=v.x+S*4.971;s.wood.solid(pe(E,v.y-.67,-y),.25,4.84,.267,16573889),s.bars.solid(pe(E,v.y+1.47,-y),.266,.411,.272,wo)}}}yield 1}function d(f){var m;t.value=((m=Fr[f.lastGate])==null?void 0:m.s)??-100,n.value=Math.max(0,1-(f.elapsed-f.lastPassAt)*3)}return{build:u,update:d}}const Na=6322056,Is=1845816,Ro=12767189,Cs=2.07,du=[-2.36,-1,1,2.36];function Px(){const s=[];function e(n,i,r=.034){const o=n.clone().lerp(i,.5),a=i.clone().sub(n),c=new Wt(r,r,a.length(),7);c.applyQuaternion(new _n().setFromUnitVectors(_c,a.normalize())),s.push(lu(c.translate(...o.toArray()),Ro))}const t=(n,i,r,o,a,c,l)=>s.push(lu(new kr(n,i,r,1,.036).translate(o,a,c),l));t(.45,.15,.21,0,0,0,Is),e(pe(0,0,0),pe(0,-.73,.1),.068),e(pe(0,-.73,.1),pe(0,-1.14,.34),.062),e(pe(-1.13,-1.14,.34),pe(1.13,-1.14,.34),.055);for(const n of[-1,1])e(pe(n*1.11,-1.14,.34),pe(n*1.11,-2.6,.33)),e(pe(n*1.11,-2.6,.33),pe(n*1.11,-2.69,-.37)),e(pe(n*1.11,-1.65,.33),pe(n*1.11,-2.1,-.54)),e(pe(n*.75,-2.1,-.54),pe(n*.75,-3.06,-.59)),t(.54,.073,.23,n*.75,-3.06,-.59,Is),t(1.05,.169,.749,n*.544,-2.59,-.01,1714492),t(1.043,.746,.135,n*.544,-2.137,.349,13907745),t(.998,.074,.136,n*.544,-1.95,.365,15920607);return e(pe(-1.137,-2.1,-.54),pe(1.137,-2.1,-.54),.048),Mx(s)}function Fa(s,e,t){const n=e<s.stations[1].t?0:e<s.stations[2].t?1:2,i=s.stations[n],r=s.stations[n+1],o=(e-i.t)/(r.t-i.t),a=4*o*(1-o)*(n===1?1.18:1.82),c=i.p.clone().lerp(r.p,o).addScaledVector(s.normal,t*Cs);return c.y-=a,c}function Ix(s){const e=[],t=new Zn(Px(),new Pt({vertexColors:!0,metalness:.34,roughness:.42,side:2}),72);t.castShadow=!0,t.receiveShadow=!0,t.frustumCulled=!1,t.count=0,t.layers.set(1),s.parent.add(t);const n=new Mt;function i(o,a){const c=a%2===0?1:-1,l=pe(1,0,-c*.51).normalize(),h=pe(-l.z,0,l.x),u=Math.atan2(-h.z,h.x),d=pe(tt(o),0,-o),f=kt(o)+10.85,m=du.map(g=>{const p=d.clone().addScaledVector(l,f*g),y=He(-p.z,p.x),x=He(-p.z,tt(-p.z))+14.7;return p.y=Math.max(y+10.2,x)+(a===2||a===3?10.3:0),{p,t:f*(g-du[0])}}),_={s:o,stations:m,normal:h,dir:l,yaw:u,run:m[3].t};e.push(_);for(const{p:g}of m){const p=He(-g.z,g.x)-.47,y=g.y-p,x=(v,T,w)=>g.clone().addScaledVector(h,v).addScaledVector(l,w).addScaledVector(_c,T);s.bars.solid(x(0,-y+.51,0),1.33,1.2,1.42,8689570,0,0,u),s.rods.rod(x(0,-y,0),x(0,-.42,0),.302,Na),s.bolts.rod(x(0,-y+.45,0),x(0,-y+2.45,0),.507,15616290);for(const v of[.73,2.08])s.bolts.rod(x(0,-y+v,0),x(0,-y+v+.108,0),.522,16502878);s.bars.solid(x(0,-.73,0),5.78,.297,.49,Ro,0,0,u),s.bars.solid(x(0,-.398,0),5.84,.132,.59,Na,0,0,u);for(const v of[-1,1]){s.rods.rod(x(0,-2.91,0),x(1.95*v,-.654,0),.094,Ro),s.rods.rod(x(v*.195,-y+.5,.39),x(v*.195,-.65,.39),.035,Is),s.bars.solid(x(v*Cs,-.421,0),.231,.188,2.33,Is,0,0,u);for(let T=-2;T<=2;T++)s.bolts.rod(x(v*Cs-.106,-.196,T*.435),x(v*Cs+.106,-.196,T*.435),.204,Is),s.bolts.rod(x(v*Cs-.124,-.196,T*.435),x(v*Cs+.124,-.196,T*.435),.088,Ro)}for(let v=-y+2.6;v<-.72;v+=.482)s.wire.rod(x(-.21,v,.39),x(.21,v,.39),.027,Na)}for(const g of[-1,1])for(let p=0;p<3;p++){const y=m[p].t,x=m[p+1].t;for(let v=0;v<16;v++){const T=Fa(_,y+(x-y)*v/16,g),w=Fa(_,y+(x-y)*(v+1)/16,g);s.wire.rod(T,w,.043,Is)}}}function r(o,a){t.count=0;let c=1/0,l=0;for(const h of e){if(Math.abs(o-h.s)>209)continue;const u=Math.max(6,Math.round(h.run/15.3));for(const d of[-1,1])for(let f=0;f<u;f++){const m=(f/u+a*4.12*d/h.run+1e3+.011*d)%1,_=Fa(h,h.run*m,d);n.position.copy(_),n.rotation.set(.027*Math.sin(a*.83+f),h.yaw+(d===1?0:Math.PI),.023*Math.sin(a*.56+f),"YXZ"),n.updateMatrix(),t.setMatrixAt(t.count++,n.matrix),Math.abs(o-h.s)<c&&(c=Math.abs(o-h.s),l=_.x)}}return t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0),l}return{build:i,update:r,stations:uh}}const Qi=3813683,So=3294299,Es=16185855;function*Lx(s){const e=Zt(837424),t=s.batch(new Wt(.038,1,1,8),new Pt({color:4478312,metalness:.51,roughness:.61})),n=s.batch(new us(1,1,4),new si({side:2}),!1,179),i=new rt;i.setAttribute("position",new Be([-.5,0,.5,.5,0,.5,0,1,.5,.5,0,-.5,-.5,0,-.5,0,1,-.5],3)),i.setAttribute("uv",new Be([0,0,1,0,.5,1,0,0,1,0,.5,1],2)),i.computeVertexNormals();const r=s.batch(i,new si({map:s.maps.spruce,side:2}));function o(a,c,l,h,u,d=!1){const f=He(a,c),m=e()<.5?11692354:15254169,_=e()<.49?8661801:1724768;s.wood.solid(pe(c,f+u*.5-1.1,-a),l,u+2.2,h,m),s.bars.solid(pe(c,f-.43,-a),l+.21,1.31,h+.21,6973558);for(const y of[-1,1]){const x=c+y*(l*.25+.138);s.bars.solid(pe(x,f+u+l*.121,-a),l*.56+.79,.266,h+1.26,_,-y*.477),s.bars.solid(pe(x,f+u+l*.121+.222,-a),l*.56+.823,.318,h+1.385,Es,-y*.477),s.planks.solid(pe(c+y*(l*.5-.096),f+u*.5,-a),.217,u+.37,h+.078,7226160)}if(r.solid(pe(c,f+u-.19,-a),l,l*.284,h+.01,14393451),s.planks.solid(pe(c,f+u-.079,-a),l+.282,.204,h+.21,16767667),u>4.8){s.wood.solid(pe(c,f+u*.51,-a+h*.5+.287),l+.244,.213,1.02,14263916),s.bars.solid(pe(c,f+u*.51+.689,-a+h*.5+.736),l+.244,.098,.127,_),s.bars.solid(pe(c,f+u*.51+.768,-a+h*.5+.736),l+.26,.068,.153,Es);for(let y=-4;y<=4;y++)s.wood.solid(pe(c+l*y/8,f+u*.51+.38,-a+h*.5+.746),.093,.741,.097,14922109)}const g=c+l*.26;s.bars.solid(pe(g,f+u+1.12,-a-1),.66,2.55,.62,8537913),s.bars.solid(pe(g,f+u+2.46,-a-1),.91,.194,.94,Es);const p=u>5.4?2:1;for(let y=0;y<p;y++)for(const x of[-1,1]){const v=f+u*(y+.52)/p,T=c+x*l*.272,w=-a+h*.5+.04;s.bars.solid(pe(T,v,w),1.52,1.58,.119,_),s.lights.solid(pe(T,v,w+.072),1.12,1.25,.036,16759642),s.bars.solid(pe(T,v,w+.111),.069,1.22,.071,Qi),s.bars.solid(pe(T,v+.092,w+.127),1.15,.08,.063,Qi),s.bars.solid(pe(T,v-.735,w+.107),1.61,.146,.298,Es);for(const S of[-1,1]){const E=c+x*(l*.5+.054),M=-a+h*.244*S;s.bars.solid(pe(E,v,M),.116,1.48,1.4,_),s.lights.solid(pe(E+x*.067,v,M),.04,1.143,1.104,16759114),s.bars.solid(pe(E+x*.112,v,M),.06,1.21,.08,Qi),s.bars.solid(pe(E+x*.115,v,M),.066,.066,1.14,Qi)}}if(s.planks.solid(pe(c,f+1.24,-a+h*.5+.027),1.53,2.51,.128,6705218),d){s.wood.solid(pe(c,f+u+3.86,-a),3.15,7.8,3.15,15720892);for(const y of[-1,1])s.lights.solid(pe(c+y*1.587,f+u+6.11,-a),.14,1.76,1.31,16767090),s.lights.solid(pe(c,f+u+6.11,-a+y*1.587),1.31,1.76,.14,16767090);t.solid(pe(c,f+u+10.5,-a),2.91,6.43,2.91,So),s.rods.rod(pe(c,f+u+13.31,-a),pe(c,f+u+14.9,-a),.053,Qi),s.lights.solid(pe(c,f+u+14.78,-a),.27,.271,.27,16768646)}}for(const[a,c]of yv.entries()){const l=a%2===0?1:-1,h=tt(c)+l*(kt(c)+3.8),u=He(c,h)+1.43;s.wood.solid(pe(h,u,-c),6.26,.44,10.66,12161125),s.bars.solid(pe(h,u+.29,-c),6.47,.164,10.72,Es);for(const d of[-1,1]){const f=h+d*2.88;for(const m of[-4.86,0,4.86])s.wood.solid(pe(f,u-2.37,-c+m),.229,7.64,.228,11569513);s.wood.solid(pe(f,u+1.46,-c),.191,.143,10.54,9726282),s.wood.solid(pe(h,u+1.46,-c+d*4.86),6.13,.137,.177,13015145)}s.bars.solid(pe(h,u+1.26,-c),2.83,.262,.77,11158562);for(const d of[-1,1])s.wood.solid(pe(h+d,u+.849,-c),.133,.93,.49,9664607)}yield .21,o(kn+25,tt(kn+25),7.1,6.385,3.01);for(let a=0;a<9;a++){const c=2404+a*76;o(c,tt(c)+(a%2===0?1:-1)*(kt(c)+19+e()*22),7.6,5.71,4.16)}for(let a=0;a<3;a++){for(let c=0;c<23;c++){const l=3121+c*34.45+e()*4.11+6*a;for(const h of[1,-1]){const u=tt(l)+h*(kt(l)+8.01+13.08*a+e()*4.95),d=a===0&&c%7===3&&h===-1,[f,m,_]=[6.62+e()*4.1,6.471+e()*4.68,3.39+e()*3.14];l>3636&&a<2||l>3636&&l>3930||o(l,u+(l>3636?h*9:0),f,m,_,d)}}yield .37+a*.21}for(let a=3124;a<3910;a+=34)for(const c of[-1,1]){const l=tt(a)+c*(kt(a)+.97),h=He(a,l),u=l-c*1.36;s.rods.rod(pe(l,h-.32,-a),pe(l,h+4.27,-a),.075,So),s.rods.rod(pe(l,h+4.067,-a),pe(u,h+4.517,-a),.06,So),s.bars.solid(pe(u,h+4.455,-a),.597,.12,.58,Qi),s.lights.solid(pe(u,h+4.08,-a),.303,.625,.309,16759900),wn(a,u,h+4.05,1.25,1),s.bars.solid(pe(u,h+3.755,-a),.436,.089,.419,Qi),s.bars.solid(pe(u,h+4.556,-a),.584,.103,.57,Es);for(const d of[-1,1])s.bars.solid(pe(u+.146*d,h+4.09,-a+.157),.036,.62,.038,So)}for(const a of[3163,3314,3446,3576,3718,3852,3912,3951]){const c=tt(a),l=kt(a)+.96;let h;for(let u=0;u<=24;u++){const d=u/12-1,f=c+l*d,m=He(a,c)+6.13+1.94*d*d,_=pe(f,m,-a);(u===0||u===24)&&s.wood.solid(pe(f,m-4.5,-a),.146,9.46,.144,12027487),h&&s.wire.rod(h,_,.025,2434099),h=_,s.lights.solid(pe(f,m-.092,-a),.102,.153,.102,16761447),n.solid(pe(f,m-.485,-a),.34,.839,.047,[14495526,1403574,16760616,16447212][u%4],Math.PI)}}yield 1}const Ue=0,Ce=1,Jt=2,Xn=3,Ht=4,yr=5,Ys=6,pu=new Cn,Rs=new _n,Ua=new U(1,1,1),mu=new U(0,1,0);function Sh(s,e){const t=new Pt({vertexColors:!0,roughness:.7,metalness:0});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,e.aerial,ri,{uTimber:{value:s.spruce},uStoneMap:{value:s.hearth},uSnowMap:{value:s.powder},uIronMap:{value:s.iron},anchor:e.anchor}),n.vertexShader=`attribute vec2 craft;uniform vec3 anchor;varying vec2 vCraft;varying vec3 vAt,vFace;varying vec2 vMetre;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
        vCraft=craft;vMetre=uv;
        #ifdef USE_INSTANCING
          vAt=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz+anchor;
          vFace=mat3(modelMatrix)*mat3(instanceMatrix)*normal;
        #else
          vAt=(modelMatrix*vec4(position,1.)).xyz+anchor;vFace=mat3(modelMatrix)*normal;
        #endif
      `),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vCraft,vMetre;varying vec3 vAt,vFace;
      uniform sampler2D uTimber,uStoneMap,uSnowMap,uIronMap;
      ${hs}${er}${Qs}
      float craftRelief,craftSnow;`).replace("#include <color_fragment>",`#include <color_fragment>
      float kind=floor(vCraft.x+.5);
      craftRelief=.5;craftSnow=0.;
      vec3 facing=normalize(vFace);
      if(kind==1.){
        vec3 grain=texture2D(uTimber,vMetre*vec2(.41,.83)+vAt.zx*.013).rgb*vec3(1.19,1.99,5.4);
        float board=fract(vMetre.y*3.4+.03);
        float gap=1.-smoothstep(.0,.055,min(board,1.-board));
        craftRelief=dot(grain,vec3(.3,.6,.1));
        diffuseColor.rgb*=grain*(1.02-.56*gap)*(.88+.24*fract(sin(floor(vMetre.y*3.4)*91.7)*47.3));
      }else if(kind==2.){
        vec3 block=texture2D(uStoneMap,vMetre*.52).rgb;
        craftRelief=dot(block,vec3(1.4));
        diffuseColor.rgb*=block*3.1;
      }else if(kind==3.){
        float p=texture2D(uSnowMap,vAt.xz*.31+vAt.y*.17).r;
        craftRelief=p;
        diffuseColor.rgb*=.80+.42*(p-.5);
      }else if(kind==0.){
        float wear=texture2D(uIronMap,vMetre*.7).r;
        craftRelief=wear*3.;
        diffuseColor.rgb*=.86+wear*2.1;
      }
      // Weather settles on every ledge, whatever it is made of.
      if(kind!=4.&&kind!=3.&&kind!=6.){
        float settle=texture2D(uSnowMap,vAt.xz*.77).g;
        craftSnow=smoothstep(.62,.93,facing.y+.42*(settle-.5))*vCraft.y;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.86,.94)*(.7+.5*settle),craftSnow);
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=kind==0.?mix(.42,.95,craftSnow):kind==3.?.95:kind==6.?.12:.84;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
      metalnessFactor=kind==0.?.28*(1.-craftSnow):0.;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);
        float strength=(kind==2.?.022:kind==3.?.05:.010)*(1.-smoothstep(9.,60.,length(vViewPosition)));
        vec3 a=cross(dy,normal),b=cross(normal,dx);float det=dot(dx,a);
        normal=normalize(abs(det)*normal-sign(det)*strength*(dFdx(craftRelief)*a+dFdy(craftRelief)*b));
      }`).replace("#include <opaque_fragment>",`
      if(kind==4.){outgoingLight=diffuseColor.rgb*(3.6+vCraft.y);}
      else{
        vec3 worldN=normalize(facing);
        outgoingLight+=diffuseColor.rgb*warmLight(vAt,worldN)*.32;
        // Indirect light from the lit interior, authored per part.
        if(kind!=3.&&vCraft.y>1.)outgoingLight+=diffuseColor.rgb*vec3(1.9,.92,.34)*(vCraft.y-1.);
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        float rim=pow(1.-saturate(dot(worldN,eye)),4.);
        if(kind==0.)outgoingLight+=heaven(reflect(-eye,worldN),mountains)*(.045+.42*rim)*(1.-craftSnow);
        if(kind==6.){
          vec3 mirror=heaven(reflect(-eye,worldN),mountains);
          outgoingLight=diffuseColor.rgb*vec3(1.25,.72,.36)*(vCraft.y)+min(mirror,vec3(5.))*(.10+.9*rim);
        }
        if(kind==3.||craftSnow>.2)outgoingLight+=rim*vec3(.20,.17,.19)*max(craftSnow,step(2.5,kind));
      }
      outgoingLight=atmosphere(outgoingLight,vViewPosition);
      #include <opaque_fragment>`).replace("#include <fog_fragment>","")},t}class Gi{constructor(e){re(this,"pos",[]);re(this,"nor",[]);re(this,"uv",[]);re(this,"col",[]);re(this,"meta",[]);re(this,"index",[]);re(this,"frame",new je);this.material=e}get triangles(){return this.index.length/3}at(e,t,n,i=0){return this.frame.makeRotationY(i).setPosition(e,t,n),this}world(e,t,n){return new U(e,t,n).applyMatrix4(this.frame)}add(e,t,n,i,r=1,o){const a=new je().multiplyMatrices(this.frame,i),c=new it().getNormalMatrix(a),l=e.attributes.position,h=e.attributes.normal,u=e.attributes.uv,d=this.pos.length/3,f=new We(n),m=new U,_=new U,g=o?o[0]>=o[1]&&o[0]>=o[2]?0:o[1]>=o[2]?1:2:0;for(let p=0;p<l.count;p++){if(m.fromBufferAttribute(l,p),_.fromBufferAttribute(h,p),o){const y=Math.abs(_.x)>.6?0:Math.abs(_.y)>.6?1:2,x=[m.x,m.y,m.z],v=y===g?(y+1)%3:g,T=3-y-v;this.uv.push(x[v],x[T])}else this.uv.push(u?u.getX(p):0,u?u.getY(p):0);m.applyMatrix4(a),_.applyMatrix3(c).normalize(),this.pos.push(m.x,m.y,m.z),this.nor.push(_.x,_.y,_.z),this.col.push(f.r,f.g,f.b),this.meta.push(t,r)}if(e.index)for(let p=0;p<e.index.count;p++)this.index.push(d+e.index.getX(p));else for(let p=0;p<l.count;p++)this.index.push(d+p);return this}box(e,t,n,i,r={}){const o=r.r?new kr(...t,r.seg??1,Math.min(r.r,...t.map(a=>a*.49))):new jt(...t);return Rs.setFromEuler(pu.set(...r.rot??[0,0,0],"YXZ")),this.add(o,n,i,new je().compose(new U(...e),Rs,Ua),r.glow??1,t)}rod(e,t,n,i,r,o={}){const a=new U(...e),c=new U(...t).sub(a),l=c.length(),h=new Wt(n,n,l,o.seg??8,1);return Rs.setFromUnitVectors(mu,c.normalize()),this.add(h,i,r,new je().compose(a.addScaledVector(c,l/2),Rs,Ua),o.glow??1)}beam(e,t,n,i,r,o,a={}){const c=new U(...e),l=new U(...t),h=c.distanceTo(l),u=new je().lookAt(l,c,mu);return u.setPosition(c.add(l).multiplyScalar(.5)),this.add(new jt(n,i,h),r,o,u,a.glow??1,[n,i,h])}shape(e,t,n,i,r={}){return Rs.setFromEuler(pu.set(...r.rot??[0,0,0],"YXZ")),this.add(e,n,i,new je().compose(new U(...t),Rs,Ua),r.glow??1)}geometry(){const e=new rt;return e.setAttribute("position",new Be(this.pos,3)),e.setAttribute("normal",new Be(this.nor,3)),e.setAttribute("uv",new Be(this.uv,2)),e.setAttribute("color",new Be(this.col,3)),e.setAttribute("craft",new Be(this.meta,2)),e.setIndex(this.index),e}seal(e,t=!0){const n=new Xe(this.geometry(),this.material);return n.geometry.computeBoundingSphere(),n.castShadow=t,n.receiveShadow=!0,e.add(n),n}}const Th=(s,e,t,n,i,r,o=1)=>{for(let c=0;c<3;c++){const l=c*Math.PI/3;s.box(e,r==="z"?[t*2,.052,.045]:[.045,.052,t*2],n,i,{rot:r==="z"?[0,0,l]:[l,0,0],glow:o});for(const h of[-1,1])for(const u of[-1,1]){const d=h*t*.62,f=u*t*.17,m=Math.cos(l),_=Math.sin(l),g=d*m-f*_,p=d*_+f*m,y=l+u*h*.86;s.box(r==="z"?[e[0]+g,e[1]+p,e[2]]:[e[0],e[1]+p,e[2]-g],r==="z"?[t*.5,.042,.045]:[.045,.042,t*.5],n,i,{rot:r==="z"?[0,0,y]:[y,0,0],glow:o})}}};function Dx(s){return new gt({transparent:!0,depthWrite:!1,side:2,uniforms:{...s.aerial,uClock:s.u.clock},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vN,vEye;varying vec2 st;
      void main(){st=uv;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vEye=cameraPosition-w.xyz;
        gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform samplerCube mountains;varying vec3 vN,vEye;varying vec2 st;
      ${er}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 n=normalize(vN),e=normalize(vEye);if(dot(n,e)<0.)n=-n;
        float f=.055+.945*pow(1.-max(0.,dot(n,e)),4.);
        n=normalize(n+.012*vec3(sin(st.y*7.+st.x*2.),sin(st.x*9.),cos(st.x*5.+st.y*3.)));
        vec3 c=min(heaven(reflect(-e,n),mountains),vec3(6.));
        float frost=smoothstep(.55,1.,st.y)*.10+smoothstep(.82,1.,1.-st.y)*.22;
        c=c*f+vec3(.30,.19,.10)*.35+vec3(.5,.58,.72)*frost;
        gl_FragColor=vec4(c/(f+.16+frost),clamp(f+.16+frost,0.,1.));
      }`})}function Nx(s,e,t){const n=new si({map:s,side:2});return n.onBeforeCompile=i=>{Object.assign(i.uniforms,e.aerial,{gust:e.u.clock}),i.vertexShader=`uniform float gust;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      float phase=float(gl_InstanceID)*1.7;
      #ifdef USE_INSTANCING
        phase=instanceMatrix[3].x*.31+instanceMatrix[3].z*.17;
      #endif
      float slack=uv.x;
      float run=uv.x*7.4+uv.y*1.7;
      float wave=sin(run-gust*9.3+phase)*.62+sin(run*1.9-gust*13.1+phase*2.)*.27+sin(run*.6-gust*4.1)*.4;
      transformed.z+=slack*wave*.27;
      transformed.y+=slack*slack*(.05*sin(gust*5.+phase)-.10);
      transformed.x-=slack*slack*.07*abs(wave);
      objectNormal=normalize(objectNormal+vec3(-slack*cos(run-gust*9.3+phase)*.9,0.,0.));
      #ifdef USE_INSTANCING
        vNormal=normalize(normalMatrix*mat3(instanceMatrix)*objectNormal);
      #else
        vNormal=normalize(normalMatrix*objectNormal);
      #endif
    `),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+hs).replace("#include <opaque_fragment>",`
        // Dyed nylon passes a good part of the low sun.
        outgoingLight+=diffuseColor.rgb*vec3(1.15,.62,.32)*max(0.,dot(-normal,(viewMatrix*vec4(-.47,.105,-.877,0.)).xyz))*.55;
        outgoingLight=atmosphere(outgoingLight,vViewPosition);
        #include <opaque_fragment>`).replace("#include <fog_fragment>","")},n}const ki=.42,yc=48,Ah=33.5,bc=It(yc)+dh+5.4,gu=Math.sin(ki),vu=Math.cos(ki),Fx=16769725,Ft=2765888,Cr=13183516,$t=15922424,es=5595759,Ui=16777215,Wn=(s,e,t)=>new U(Ah+s*vu+t*gu,bc+e,-yc-s*gu+t*vu),gn=[0,7.15,-6],Ct=3.7,rs=[0,13,42,132,300,512,770,980].map((e,t)=>{const n=Wn(0,0,gn[2]-e),i=He(-n.z,n.x),r=[0,0,20.5,29,29,31,34,40][t];return{a:e,x:n.x,z:n.z,ground:i,y:t<2?bc+gn[1]:i+r}}),xi=rs.at(-1).a;function xu(s){let e=1;for(;e<rs.length-1&&s>rs[e].a;)e++;const t=rs[e-1],n=rs[e],i=(s-t.a)/(n.a-t.a);return t.y+(n.y-t.y)*i-4*i*(1-i)*(e===1?0:(n.a-t.a)*.021)}const Nt=s=>17.6-8.3*Math.pow(Math.min(1.2,Math.abs(s)/14.4),1.75);function ka(s,e,t="#fff8ea"){return Vr(256,768,n=>{const i=n.createLinearGradient(0,0,0,768);i.addColorStop(0,s),i.addColorStop(1,e),n.fillStyle=i,n.fillRect(0,0,256,768),n.fillStyle="#ffffff12";for(let r=0;r<150;r++)n.fillRect(0,r*5.2,256,1.4);n.fillStyle=t,n.save(),n.translate(128,190),n.scale(82,82),n.beginPath();for(const[r,o]of[[-1,.47],[-.26,-.7],[.081,-.19],[.36,-.46],[1,.47],[.48,.47],[.31,.12],[.06,.41],[-.26,-.11],[-.523,.47]])n.lineTo(r,o);n.closePath(),n.fill(),n.restore(),n.font='800 104px "Songti SC",serif',n.textAlign="center",n.fillText("雪",128,420),n.fillText("境",128,545),n.fillRect(32,640,192,7),n.fillRect(32,658,192,3)})}function Ux(s,e){return Vr(1024,220,t=>{t.fillStyle="#1b2c3b",t.fillRect(0,0,1024,220),t.strokeStyle="#e7c793",t.lineWidth=5,t.strokeRect(13,13,998,194),t.fillStyle="#ffeccb",t.textAlign="center",t.textBaseline="middle",t.font='800 118px "Songti SC",serif',t.fillText(s,512,94),t.font='600 32px system-ui,"PingFang SC"',t.fillStyle="#d9b981",t.fillText(e,512,177)})}function kx(s){const e=new Gi(s);e.box([0,.02,0],[.22,.26,.62],Ue,Ft),e.rod([0,-.05,0],[.34,-.42,0],.058,Ue,$t),e.rod([.34,-.42,0],[.34,-1.2,0],.058,Ue,$t),e.rod([.34,-1.2,0],[0,-1.5,0],.058,Ue,$t),e.box([0,-1.56,0],[1.3,.1,1.5],Ue,Ft,{r:.04}),e.box([0,-1.7,0],[1.72,.2,2],Ue,$t,{r:.1,seg:2}),e.box([0,-2.3,0],[1.86,1.16,2.14],Ys,9071180,{r:.26,seg:3,glow:.62}),e.box([0,-3.12,0],[1.92,.8,2.2],Ue,Cr,{r:.25,seg:3}),e.box([0,-2.79,0],[1.95,.075,2.23],Ue,$t,{r:.03}),e.box([0,-3.52,0],[1.3,.1,1.6],Ue,Ft,{r:.03});for(const t of[-.93,.93])for(const n of[-.34,.34])e.box([t,-2.32,n],[.035,1.1,.05],Ue,Ft);for(const t of[-1.075,1.075])for(const n of[-.62,.62])e.box([n,-2.32,t],[.05,1.1,.035],Ue,Ft);for(const t of[-1.03,1.03])for(const n of[-.62,-.42,.42,.62])e.box([t,-2.95,n],[.12,.62,.05],Ue,$t);return e.box([0,-1.575,0],[1.25,.1,1.4],Xn,Ui,{r:.05}),e.geometry()}function Bx(s){const e=new Gi(s);return e.box([.12,-.75,0],[.12,1.55,.12],Ue,$t),e.box([0,-1.66,0],[1.74,.28,2.02],Ue,$t),e.box([0,-2.3,0],[1.86,1.1,2.14],Ys,9071180,{glow:.62}),e.box([0,-3.14,0],[1.9,.78,2.18],Ue,Cr),e.box([0,-2.79,0],[1.95,.075,2.23],Ue,$t),e.box([0,-2.32,0],[1.88,1.1,.07],Ue,Ft),e.box([0,.02,0],[.22,.26,.62],Ue,Ft),e.geometry()}function _u(s,e,t,n){const i=new Gi(s);i.shape(new ii(e,.17,8,64),[0,0,0],Ue,n),i.shape(new ii(e*.93,.1,6,64),[0,0,.13],Ue,$t),i.shape(new ii(e*.93,.1,6,64),[0,0,-.13],Ue,$t),i.shape(new ii(e*.46,.09,6,44),[0,0,0],Ue,n),i.rod([0,0,-.42],[0,0,.42],.52,Ue,Ft,{seg:28}),i.rod([0,0,-.5],[0,0,.5],.24,Ue,14262854,{seg:20});for(let r=0;r<t;r++){const o=r*2*Math.PI/t,a=Math.cos(o),c=Math.sin(o);i.beam([a*.45,c*.45,0],[a*e*.95,c*e*.95,0],.15,.34,Ue,r%t===0?16761404:n);for(const l of[-1,1]){const h=o+l*Math.PI/t;i.rod([a*e*.46,c*e*.46,0],[Math.cos(h)*e*.93,Math.sin(h)*e*.93,0],.045,Ue,$t,{seg:6})}i.shape(new Wt(.06,.06,.36,8),[a*.38,c*.38,0],Ue,14262854,{rot:[Math.PI/2,0,0]})}return new Xe(i.geometry(),s)}function Ox(s,e,t){const n=Sh(e,t),i=Dx(t),r=Zt(90417),o=new Et;s.add(o);const a=new Gi(n);a.frame.makeRotationY(ki).setPosition(Ah,bc,-yc);const c=[],l=(L,D,F,V)=>{const le=new rt,ve=[L,D,F,L,F,V].map(ce=>new U(...ce).applyMatrix4(a.frame));le.setAttribute("position",new Be(ve.flatMap(ce=>ce.toArray()),3)),le.setAttribute("uv",new Be([0,0,1,0,1,1,0,0,1,1,0,1],2)),le.computeVertexNormals(),c.push(le)};a.box([0,-14,0],[25.6,28,38],Jt,10196366,{glow:.6});for(const L of[-3.4,-8.2,-13])a.box([0,L,0],[26.1,.42,38.5],Jt,14736080,{glow:1}),a.box([0,L+.25,0],[26,.12,38.4],Xn,Ui,{r:.05});for(let L=0;L<7;L++)a.box([-13.3,-14,-17.4+L*5.8],[1.3,28,1.6],Jt,13814980,{rot:[0,0,-.055]});a.box([-1.6,.02,0],[29.4,.34,39.4],Ce,Fx,{glow:.35}),a.box([-14.6,-.6,0],[2.9,.5,39.2],Ce,12093791);for(let L=0;L<9;L++){const D=-18.4+L*4.6;a.beam([-13.2,-4.4,D],[-15.7,-.5,D],.34,.42,Ce,14264440)}for(let L=0;L<7;L++){const D=-20+L*6.6;for(const F of[-1,1]){let V=[0,Nt(0)-.42,D];for(let le=1;le<=9;le++){const ve=F*le*1.86,ce=[ve,Nt(ve)-.42,D];a.beam(V,ce,.42,.86,Ce,16768174,{glow:1.16-.014*le*le*.4}),V=ce}L>0&&L<6&&(a.beam([F*11.8,.1,D],[F*13.2,Nt(13.2)-.8,D],.4,.4,Ue,es),a.beam([F*12,1.6,D],[F*7.6,Nt(7.6)-.8,D],.26,.34,Ce,16764824,{glow:1.14}))}a.beam([-8.4,Nt(8.4)-.9,D],[8.4,Nt(8.4)-.9,D],.24,.38,Ce,16764824,{glow:1.2}),a.rod([0,Nt(0)-.8,D],[0,Nt(8.4)-.9,D],.07,Ue,Ft)}const h=17.2,u=26,d=-24.2,f=22.4,m=(L,D,F,V,le,ve,ce)=>{const Me=new zt(1,1,u*2,28),Pe=Me.attributes.position;for(let B=0;B<Pe.count;B++){const Ge=Pe.getX(B)*2,K=Pe.getY(B),ie=Ge*(h+F),$=d-F+(K+.5)*(f-d+2*F),fe=ce*(.16*Math.sin(ie*.9+$*.31)+.13*Math.sin($*.74-ie*.4)+.09*Math.sin($*1.9+ie*1.4)),J=Math.min(1,(1-Math.abs(Ge))*9,(.5-Math.abs(K))*22);Pe.setXYZ(B,ie,Nt(ie)+L+D*Math.sqrt(Math.max(0,J))+fe*J,$)}Me.computeVertexNormals();const we=Me.attributes.normal;if(we.getY(Math.floor(Pe.count/2))<0){for(let Ge=0;Ge<we.count;Ge++)we.setXYZ(Ge,-we.getX(Ge),-we.getY(Ge),-we.getZ(Ge));const B=Me.index;for(let Ge=0;Ge<B.count;Ge+=3){const K=B.getX(Ge);B.setX(Ge,B.getX(Ge+2)),B.setX(Ge+2,K)}}a.shape(Me,[0,0,0],V,le,{glow:ve})};m(.04,0,0,Ce,16767403,1.22,0),m(.3,0,.05,Ue,Ft,0,0),m(.3,.92,.34,Xn,Ui,1,1);for(const L of[-1,1]){const D=L*(h+.05);a.box([D,Nt(D)+.16,(d+f)/2],[.3,.52,f-d+.2],Ce,12552794,{glow:1.05});for(let F=0;F<62;F++){const V=d+(F+r())*(f-d)/62,le=.28+r()**2*1.5;a.shape(new us(.045+.035*r(),le,6),[D+L*.05,Nt(D)-.06-le/2,V],Ys,10474734,{rot:[Math.PI,0,0],glow:.35})}}for(const L of[d,f])for(const D of[-1,1]){let F=[0,Nt(0)+.05,L];for(let V=1;V<=10;V++){const le=D*V*1.72,ve=[le,Nt(le)+.05,L];a.beam(F,ve,.2,.74,Ce,V%2?11959629:13011800,{glow:1.04}),F=ve}}const _=.95,g=Nt(12.2)-.95;for(let L=0;L<9;L++){const D=-19.2+L*2.9,F=D+2.9;if(F>7.2)break;a.box([-12.2,(_+g)/2,D],[.17,g-_,.17],Ue,Ft);for(const V of[_,_+(g-_)*.36,_+(g-_)*.7,g])a.box([-12.2,V,(D+F)/2],[.14,.12,2.9],Ue,Ft);l([-12.2,_,D],[-12.2,_,F],[-12.2,g,F],[-12.2,g,D]),a.box([-12.2,_/2+.1,(D+F)/2],[.36,_,2.9],Ce,13210210)}for(const L of[-1,1]){a.box([L*8.1,2.35,17.6],[7.6,4.5,.9],Jt,13222842,{glow:.8}),a.box([L*8.1,4.72,17.6],[8,.34,1.3],Ce,12947294);for(let D=0;D<3;D++){const F=L*(5.7+D*2.35);a.box([F,2.45,18.08],[1.5,1.75,.14],Ce,7161902),a.box([F,2.45,18.14],[1.22,1.46,.1],Ht,16751932,{glow:.7}),a.box([F,2.45,18.22],[.07,1.46,.08],Ce,4927778),a.box([F,2.62,18.22],[1.22,.07,.08],Ce,4927778),a.box([F,1.52,18.26],[1.66,.13,.34],Xn,Ui,{r:.05})}}a.box([0,2,17.5],[6.6,3.7,.3],Ht,11819293,{glow:-2.5});for(const L of[-3.5,-1.18,1.18,3.5])a.box([L,2.25,17.9],[.3,4.3,.36],Ce,11894092,{glow:1.1});a.box([0,4.35,17.9],[7.8,.42,.5],Ce,12947294,{glow:1.1});for(let L=-6;L<6;L++){const D=L*1.92,F=D+1.92,V=Nt(D)-1,le=Nt(F)-1;l([D,4.9,17.6],[F,4.9,17.6],[F,le,17.6],[D,V,17.6]),a.box([D,(4.9+V)/2,17.6],[.13,V-4.9,.15],Ue,Ft)}for(const L of[7.6,10.4,13.2])a.box([0,L,17.6],[2*14.4*Math.pow((17.6-1-L)/8.3,1/1.75),.11,.15],Ue,Ft);a.box([11.9,4.4,-1],[.5,8.6,36],Ce,16765600,{glow:1.2});for(let L=0;L<7;L++){const D=-17+L*5.4;a.box([-6.5,Nt(6.5)-1.75,D],[4.4,.1,.34],Ht,16757594,{glow:1.4}),a.box([6.5,Nt(6.5)-1.75,D],[4.4,.1,.34],Ht,16757594,{glow:1.4})}for(let L=0;L<4;L++)a.box([-9.9,.62,-15+L*5.2],[.6,.12,2.8],Ce,16762765,{glow:1.25}),a.box([-9.9,.35,-15+L*5.2],[.42,.5,.16],Ue,Ft);for(const L of[-5.4,5.4])a.beam([L,0,-12.5],[L*.55,gn[1]+1.5,-7],.5,.62,Ue,Cr),a.beam([L,0,.8],[L*.55,gn[1]+1.5,-5],.5,.62,Ue,Cr);a.box([0,gn[1]+1.62,-6],[7.2,.6,2.9],Ue,Cr,{r:.12}),a.box([0,gn[1]+2.45,-6],[2.5,1.2,2.2],Ue,es,{r:.16}),a.rod([0,gn[1]+1.5,-6],[0,gn[1]-.3,-6],.4,Ue,Ft,{seg:20});for(const L of[-Ct,Ct]){a.box([L,gn[1]+.34,-16.2],[.38,.34,13.6],Ue,$t);for(let D=0;D<9;D++)a.shape(new Wt(.34,.34,.16,18),[L,gn[1]+.02,-10.6-D*1.36],Ue,D%3?Ft:15313210,{rot:[0,0,Math.PI/2]});a.beam([L,0,-20.4],[L,gn[1]+.3,-20.4],.34,.34,Ue,es)}a.box([-9.6,5.6,12.2],[.3,10.6,9.8],Ce,14723185,{glow:1.16}),a.box([-10.7,1.1,8.7],[1.9,1.9,1.7],Ue,3108751,{r:.12}),a.box([-10.7,1.5,15.9],[1.6,2.6,1.5],Ue,es,{r:.12}),a.rod([-9.7,4.75,12.2],[-12.4,4.75,12.2],.34,Ue,Ft,{seg:18});for(const L of[7.7,16.7])a.box([-12.2,5,L],[.55,9.6,.55],Ce,16765600,{glow:1.05});a.box([-12.2,9.35,12.2],[.62,.62,9.4],Ce,16765600,{glow:1.08}),a.box([-12.25,8.72,12.2],[.1,.1,7.4],Ht,16758629,{glow:1.2});const p=(L,D,F)=>{const V=Math.hypot(D[0]-L[0],D[2]-L[2]),le=Math.round(V/2.1);for(let ve=0;ve<=le;ve++){const ce=ve/le,Me=L[0]+(D[0]-L[0])*ce,Pe=L[2]+(D[2]-L[2])*ce;if(a.box([Me,.86,Pe],[.2,1.42,.2],Ce,10447681),a.box([Me,1.62,Pe],[.3,.18,.3],Xn,Ui,{r:.08,seg:2}),ve<le){const we=Me+(D[0]-L[0])/le/2,B=Pe+(D[2]-L[2])/le/2,Ge=V/le,K=(ie,$)=>F==="z"?[$,ie,Ge]:[Ge,ie,$];a.box([we,1.31,B],K(.11,.17),Ce,12946520),a.box([we,.36,B],K(.1,.13),Ce,12946520),a.box([we,1.43,B],K(.15+.06*r(),.27),Xn,Ui,{r:.07,seg:2}),Th(a,[we,.83,B],.37,Ce,15979428,F==="z"?"x":"z",.2)}}};p([-15.9,0,-19.3],[-15.9,0,19.3],"z"),p([-15.9,0,19.3],[-4.4,0,19.3],"x"),p([4.4,0,19.3],[12.6,0,19.3],"x"),p([-15.9,0,-19.3],[-6.2,0,-19.3],"x");for(const L of[-13.5,-8,-2.5,3]){a.box([-14.1,.95,L],[.1,.09,2.5],Ce,11040074);for(const D of[-1.2,1.2])a.box([-14.1,.55,L+D],[.12,.8,.1],Ce,11040074);for(let D=0;D<6;D++){const F=[14170143,1926324,15773740,1871750,15921902,8077230][Math.floor(r()*6)];a.box([-14+.04*r(),1.08,L-1+D*.4],[.045,1.72+.2*r(),.1],Ue,F,{rot:[.02,0,.1+.05*r()],glow:.2})}}for(const L of[-18.2,-6.2,5.9,18.2])y(-15.1,L);function y(L,D){a.rod([L,.2,D],[L,3,D],.055,Ue,Ft),a.box([L,3.18,D],[.24,.36,.24],Ht,16755018,{glow:3}),a.box([L,3.42,D],[.4,.1,.4],Ue,Ft),a.box([L,3.53,D],[.38,.13,.38],Xn,Ui,{r:.06});const F=Wn(L,3.18,D);wn(-F.z,F.x,F.y,1,1.1)}for(const[L,D,F,V]of[[-7,6.5,-12,2.4],[-7,6.5,2,2.4],[0,3.4,19.6,2.1],[-10.9,7,12.2,1.5]]){const le=Wn(L,D,F);wn(-le.z,le.x,le.y,V,.75)}a.rod([6,Nt(6),8],[6,Nt(6)+7.6,8],.075,Ue,$t),a.rod([5.1,Nt(6)+5.6,8],[6.9,Nt(6)+5.6,8],.04,Ue,$t),a.box([6,Nt(6)+7.7,8],[.26,.26,.26],Ht,16726556,{glow:4});const x=a.seal(o),v=new rt;{const L=[],D=[],F=[];for(const V of c)L.push(...V.attributes.position.array),D.push(...V.attributes.normal.array),F.push(...V.attributes.uv.array);v.setAttribute("position",new Be(L,3)),v.setAttribute("normal",new Be(D,3)),v.setAttribute("uv",new Be(F,2))}const T=new Xe(v,i);T.renderOrder=60,o.add(T);const w=new Rn({map:Ux("雪境 · 山顶站","云 海 在 脚 下")});w.color.setScalar(1.5);for(const[L,D,F,V]of[[Wn(0,5.35,18.35),7.4,1.6,ki],[Wn(-12.66,10.35,12.2),8.6,1.86,ki-Math.PI/2]]){const le=new Xe(new zt(D,F),w);le.position.copy(L),le.rotation.y=V,o.add(le)}const S=_u(n,Ct,8,12070943),E=_u(n,3.3,10,12857887),M=new Et;M.position.copy(Wn(...gn)),M.rotation.set(Math.PI/2,0,0),M.add(S),o.add(M);const b=new Et;b.position.copy(Wn(-12,4.75,12.2)),b.rotation.y=ki+Math.PI/2,b.add(E),o.add(b);for(const L of[S,E])L.castShadow=!0,L.receiveShadow=!0;const R=new Gi(n);for(let L=2;L<rs.length;L++){const D=rs[L],F=D.y-D.ground;R.at(D.x,D.y,D.z,ki),R.box([0,-F+.2,0],[2.6,2.4,2.6],Jt,12762550);for(let V=0;V<4;V++){const le=-F+1+V*(F-1.3)/4,ve=le+(F-1.3)/4,ce=.62-.075*V;R.rod([0,le,0],[0,ve,0],ce,Ue,V===0?12070943:es,{seg:14}),R.shape(new Wt(ce+.12,ce+.12,.14,14),[0,ve,0],Ue,Ft)}R.box([0,.42,0],[Ct*2+1.6,.42,.62],Ue,$t,{r:.08}),R.box([0,.72,0],[Ct*2+1.5,.15,.6],Xn,Ui,{r:.06});for(const V of[-1,1]){R.beam([V*.5,-2.6,0],[V*Ct*.86,.22,0],.2,.26,Ue,es),R.box([V*Ct,.1,0],[.22,.24,4.3],Ue,Ft);for(let le=-3;le<=3;le++)R.shape(new Wt(.27,.27,.14,14),[V*Ct,-.02,le*.6],Ue,le%2?Ft:14262854,{rot:[0,0,Math.PI/2]});R.box([V*(Ct+.62),.62,0],[.5,.06,4.6],Ue,es),R.box([V*(Ct+.86),1.06,0],[.03,.05,4.6],Ue,$t)}}R.frame.identity();for(const L of[-1,1]){let D;for(let F=0;F<=xi;F+=F<150?4:11){const V=Wn(L*Ct,0,gn[2]-F),le=[V.x,xu(F),V.z];D&&R.rod(D,le,.034+F*21e-5,Ue,1844011,{seg:5}),D=le}}const z=R.seal(o),C=new Zn(kx(n),n,58);C.frustumCulled=!1,C.castShadow=!0,C.receiveShadow=!0,C.instanceMatrix.setUsage(35048),C.layers.set(1),o.add(C);const N=new Zn(Bx(n),n,58);N.frustumCulled=!1,N.instanceMatrix.setUsage(35048),N.layers.set(1),o.add(N);const k=2*xi+2*Math.PI*Ct,O=new Mt,H=[ka("#c92a1c","#8f1712"),ka("#1d5fae","#123d78"),ka("#f0f1f4","#c5ccd8","#16324c")],G=new Gi(n),Z=[];for(let L=0;L<5;L++){const D=Wn(-16.8,-2.2,-16+L*8.2);Z.push([D.x,D.y,D.z,11.2])}for(const L of[11.5,21,31])for(const D of[-1,1]){const F=D*(L<20?10.9:16.2);Z.push([F,He(L,F)-.3,-L,L<20?8.6:9.6])}const q=H.map(L=>{const D=new Zn(new zt(1.28,4.1,10,14).translate(.66,-2.05,0),Nx(L,t),6);return D.count=0,D.castShadow=!0,D.frustumCulled=!1,o.add(D),D});Z.forEach(([L,D,F,V],le)=>{G.rod([L,D,F],[L,D+V,F],.062,Ue,$t,{seg:10}),G.shape(new on(.13,10,8),[L,D+V+.08,F],Ue,14724431),G.box([L+.6,D+V-.2,F],[1.35,.05,.05],Ue,$t);const ve=q[le%3];O.position.set(L+.05,D+V-.24,F),O.rotation.set(0,.12,0),O.scale.setScalar(1),O.updateMatrix(),ve.setMatrixAt(ve.count++,O.matrix)});const oe=G.seal(o);function de(L,D,F){const V=L<600;if(o.visible=V,!V)return 1/0;x.visible=T.visible=S.visible=E.visible=oe.visible=L<190;for(const ce of q)ce.visible=L<190;x.castShadow=L<96,z.castShadow=L<330,S.rotation.z=-D*5.2/Ct,E.rotation.z=D*1.45,C.count=N.count=0;let le=0;const ve=52;for(let ce=0;ce<ve;ce++){let Me=(ce/ve*k+D*5.2)%k,Pe=0,we=0,B=ki;if(Me<xi)Pe=Ct,we=Me;else if(Me<xi+Math.PI*Ct){const fe=(Me-xi)/Ct;Pe=Ct*Math.cos(fe),we=xi+Ct*Math.sin(fe),B+=fe}else if(Me<2*xi+Math.PI*Ct)Pe=-Ct,we=2*xi+Math.PI*Ct-Me,B+=Math.PI;else{const fe=(Me-2*xi-Math.PI*Ct)/Ct;Pe=-Ct*Math.cos(fe),we=-Ct*Math.sin(fe),B+=Math.PI+fe}const Ge=Wn(Pe,0,gn[2]-we),K=-Ge.z-L;if(K<-70||K>560)continue;O.position.set(Ge.x,xu(Math.max(0,we)),Ge.z);const ie=he(we);O.rotation.set(.024*Math.sin(D*.9+ce*1.7)*ie,B,.03*Math.sin(D*.63+ce*2.3)*ie,"YXZ"),O.scale.setScalar(1),O.updateMatrix();const $=K>80?N:C;$.setMatrixAt($.count++,O.matrix),ce===4&&(le=Ge.x)}return C.instanceMatrix.needsUpdate=N.instanceMatrix.needsUpdate=!0,C.visible=C.count>0,le}const he=L=>Math.min(1,Math.max(0,L/30));return{update:de,hub:Wn(...gn)}}const Un=2827040,Mc=16777215,js=16752451,jn={x:-6.6,s:3961},zx=3772,Gx=[{s:3668,side:-1,out:9.5,w:8.6,d:9.4,floors:3,turn:.62,tone:13208152,trim:9120546},{s:3684,side:1,out:16.5,w:9.2,d:8.8,floors:3,turn:.58,tone:15189914,trim:2054744},{s:3706,side:-1,out:8.6,w:7.4,d:8,floors:2,turn:.66,tone:15850935,trim:2906748},{s:3712,side:1,out:18.5,w:8,d:9,floors:2,turn:.5,tone:12088906,trim:8137252},{s:3731,side:-1,out:9.8,w:9.4,d:9.6,floors:3,turn:.6,tone:14130018,trim:2579530},{s:3741,side:1,out:16.8,w:7.6,d:8.4,floors:3,turn:.6,tone:15652523,trim:10105635},{s:3757,side:-1,out:14.5,w:7.8,d:8.2,floors:2,turn:.55,tone:12549968,trim:3297390},{s:3799,side:-1,out:8.8,w:9,d:9.4,floors:3,turn:.64,tone:15320981,trim:9120546},{s:3806,side:1,out:16.4,w:8.8,d:9,floors:2,turn:.58,tone:13603421,trim:2319196},{s:3825,side:-1,out:9.6,w:7.6,d:8.4,floors:2,turn:.6,tone:12088906,trim:2906748},{s:3834,side:1,out:17.2,w:9.4,d:9.6,floors:3,turn:.6,tone:15850935,trim:9120546},{s:3851,side:-1,out:9,w:9.6,d:9.2,floors:3,turn:.62,tone:14525803,trim:8137252},{s:3863,side:1,out:16.2,w:7.8,d:8.2,floors:2,turn:.56,tone:13208152,trim:2579530},{s:3879,side:-1,out:9.4,w:8.2,d:8.8,floors:2,turn:.6,tone:15850935,trim:2319196},{s:3891,side:1,out:16.6,w:9,d:9.2,floors:3,turn:.6,tone:14790004,trim:2906748},{s:3909,side:-1,out:8.2,w:9.2,d:9.6,floors:3,turn:.6,tone:13603421,trim:9120546},{s:3929,side:1,out:9,w:9.4,d:9.8,floors:3,turn:.62,tone:15652523,trim:8137252},{s:3942,side:-1,out:9.2,w:8.6,d:9,floors:3,turn:.6,tone:15189914,trim:2579530},{s:3959,side:1,out:8.4,w:8.8,d:9.2,floors:2,turn:.66,tone:13208152,trim:2906748}];function Uo(s,e,t,n=.062,i=.6){s.shape(new on(n,7,5),e,Ht,t,{glow:i})}function un(s,e,t,n,i){const r=new zt(1,1,10,12),o=r.attributes.position,a=i()*9;for(let c=0;c<o.count;c++){const l=o.getX(c),h=o.getY(c),u=Math.min(1,(.5-Math.abs(l))*7,(.5-Math.abs(h))*9),d=t[1]*(Math.sqrt(Math.max(0,u))*(.86+.1*Math.sin(l*9+a)+.1*Math.sin(h*13+a*2))-.06);o.setXYZ(c,l*t[0]*(1+.02*Math.sin(h*21+a)),d,-h*t[2]*(1+.015*Math.sin(l*17+a)))}r.computeVertexNormals(),s.shape(r,e,Xn,Mc,{rot:n})}function Vx(s,e,t,n){const i=tt(e.s)+e.side*(kt(e.s)+e.out),r=Math.min(He(e.s,i),He(e.s-4,i),He(e.s+4,i))+.25,o=-e.side*e.turn;s.at(i,r,-e.s,o);const{w:a,d:c,floors:l,tone:h,trim:u}=e,d=2.72,f=.95+l*d,m=.72,_=a/2*m;s.box([0,-1.2,0],[a+.5,4.3,c+.5],Jt,12893878,{glow:.8});for(let k=0;k<l;k++){const O=.14*k,H=.95+k*d;s.box([0,H+d/2,0],[a+O*2,d,c+O*2],k===0&&l>2?yr:Ce,k===0&&l>2?15983558:h),s.box([0,H+.04,0],[a+O*2+.34,.22,c+O*2+.34],Ce,9067064);for(const G of[-1,1])for(const Z of[-1,1])s.box([G*(a/2+O),H+d/2,Z*(c/2+O)],[.3,d,.3],Ce,8014894)}const g=.14*(l-1),p=a/2+g,y=c/2+g;for(let k=0;k<9;k++){const O=f+(k+.5)*_/9,H=2*p*(1-(k+.5)/9);for(const G of[-1,1])s.box([0,O,G*(y-.1)],[H,_/9+.01,.2],Ce,k%2?h:12093788)}const x=1.15,v=Math.atan(m),T=(p+x)/Math.cos(v);for(const k of[-1,1]){const O=k*(p+x)/2,H=f+_-(p+x)/2*m;s.box([O,H+.1,0],[T,.22,2*y+2*x],Ce,8014894,{rot:[0,0,-k*v],glow:.4}),un(s,[O+k*.03,H+.2,0],[T+.36,.74+.24*t(),2*y+2*x+.42],[0,0,-k*v],t);for(const G of[-1,1])s.beam([0,f+_+.05,G*(y+x)],[k*(p+x),f-x*m+.05,G*(y+x)],.12,.44,Ce,u);for(let G=0;G<11;G++){const Z=(G/10-.5)*2*(y+x),q=.25+t()**2*1.25,oe=k*(p+x+.05);s.shape(new us(.035+.03*t(),q,5),[oe,f-x*m-.06-q/2,Z],Ys,11066612,{rot:[Math.PI,0,0],glow:.35})}}const w=(k,O,H,G,Z,q,oe,de=t())=>{const he=(D,F,V)=>q==="z"?[D,F,V]:[V,F,D],L=(D,F,V)=>q==="z"?[k+D,O+F,H+V*oe]:[k+V*oe,O+F,H+D];s.box(L(0,0,.02),he(G+.26,Z+.26,.14),Ce,5913126),de>.12?s.box(L(0,0,.07),he(G,Z,.1),Ht,[16751162,16757852,16747052,16762487][Math.floor(t()*4)],{glow:-1.5+de*2.5}):s.box(L(0,0,.07),he(G,Z,.1),Ys,2373708,{glow:.3}),s.box(L(0,0,.14),he(.06,Z,.05),Ce,Un),s.box(L(0,Z*.12,.14),he(G,.055,.05),Ce,Un);for(const D of[-1,1])s.box(L(D*(G/2+.36),0,.09),he(.46,Z+.16,.07),Ce,u),s.box(L(D*(G/2+.36),0,.13),he(.3,.06,.03),Ce,15983300);s.box(L(0,-Z/2-.18,.24),he(G+.5,.17,.36),Ce,9067064),s.box(L(0,-Z/2-.03,.26),he(G+.46,.15,.34),Xn,Mc,{r:.06})};for(let k=0;k<l;k++){const O=.95+k*d+1.42,H=y-.14*(l-1-k),G=a>8.4?3:2;for(let Z=0;Z<G;Z++){const q=(Z-(G-1)/2)*a/G;k===0&&Z===(G>2?1:0)||w(q,O,H,1.05,1.36,"z",1)}for(const Z of[-1,1])for(const q of[-1,1])w(Z*(p-.14*(l-1-k)),O,q*c*.23,1,1.28,"x",Z)}w(0,f+_*.36,y,.95,1.05,"z",1,.9);const S=a>8.4?0:-a/4,E=y-.14*(l-1);if(s.box([S,1.95,E+.05],[1.5,2.5,.18],Ce,u),s.box([S,2.25,E+.13],[.8,.9,.1],Ht,js,{glow:.6}),s.box([S,.72,E+.6],[2.1,.34,1.3],Jt,13288635,{glow:1}),s.box([S,3.42,E+.62],[2.3,.14,1.4],Ce,8014894),un(s,[S,3.47,E+.64],[2.5,.36,1.6],[0,0,0],t),s.rod([S+1,3.34,E+1.1],[S+1,3.02,E+1.1],.02,Ue,Un),s.box([S+1,2.84,E+1.1],[.24,.34,.24],Ht,js,{glow:3}),l>2||a>8.8){const k=.95+(l-1)*d-.02;s.box([0,k,y+.62],[a*.94,.16,1.35],Ce,10119746,{glow:.4}),s.box([0,k+1.02,y+1.22],[a*.94,.1,.13],Ce,12158550),un(s,[0,k+1.05,y+1.22],[a*.95,.17,.28],[0,0,0],t);const O=Math.round(a*2.2);for(let H=0;H<=O;H++)s.box([(H/O-.5)*a*.93,k+.52,y+1.22],[.12,.92,.05],Ce,H%2?13210975:u);for(const H of[-1,0,1])s.beam([H*a*.4,k-.85,y],[H*a*.4,k-.08,y+1.15],.14,.16,Ce,8014894)}const M=p*.45,b=-y*.35,R=f+_-M*m;s.box([M,R+.7,b],[.92,2.6,.92],Jt,12037796,{glow:1}),s.box([M,R+2.06,b],[1.16,.18,1.16],Jt,10064010),un(s,[M,R+2.12,b],[1.2,.26,1.2],[0,0,0],t);const z=s.world(M,R+2.4,b);n.push(z);const C=s.world(S+1,2.84,E+1.1);wn(-C.z,C.x,C.y,.75,.55);const N=s.world(0,.95+d*1.5,y+2.2);wn(-N.z,N.x,N.y,1.05,.16)}function Hx(s,e){const t=zx,n=tt(t),i=It(t),r=4.6;s.at(n,i,-t,0);const o=[{x:0,r:14.6,h:8.3},{x:kt(t)+pc+.6,r:4.6,h:4.4}],a=h=>6.9+3.5*Math.cos(Math.min(1,Math.abs(h)/29)*Math.PI*.5);for(const h of o){const u=h.r>9?30:14,d=.95;for(let f=0;f<u;f++){const m=(f+.5)/u*Math.PI,_=h.x-Math.cos(m)*(h.r+d/2),g=Math.sin(m)*(h.h+d/2),p=Math.sin(m)*(h.r+d/2),y=Math.cos(m)*(h.h+d/2),x=Math.PI/u*Math.hypot(p,y);s.box([_,g-.35,0],[x*.985,d*(1+.1*(f%2)),r+.24+.1*(f%2)],Jt,f%2?14998478:13616567,{rot:[0,0,Math.atan2(y,p)],glow:1})}}const c=h=>{let u=-3;for(const d of o){const f=(h-d.x)/(d.r+.9);Math.abs(f)<1&&(u=Math.max(u,Math.sqrt(1-f*f)*(d.h+.9)-.35))}return u};for(let h=-30;h<30;h+=.75){const u=c(h+.375),d=a(h+.375)-.25;if(!(d-u<=.1)){s.box([h+.375,(u+d)/2,0],[.76,d-u,r-.16],Jt,8221803,{glow:1});for(let f=Math.floor(u/.56)*.56;f<d;f+=.56){const m=Math.max(u,f+.02),_=Math.min(d,f+.54);if(_-m<.09)continue;const g=.74+.42*e(),p=Math.round(f/.56)%2*.37,y=r+.05*e();s.box([h+p+.375,(m+_)/2,0],[.71,_-m,y],Jt,new We(.8*g,.755*g,.7*g).getHex(),{glow:1})}}}for(let h=0;h<40;h++){const u=-29.25+h*1.5,d=u+1.5,f=a(u),m=a(d);s.beam([u,f-.12,0],[d,m-.12,0],r+.5,.28,Jt,14537928);for(const _ of[-1,1])s.beam([u,f+.42,_*(r/2-.02)],[d,m+.42,_*(r/2-.02)],.34,.92,Jt,h%2?14077119:13024431),un(s,[u+.75,(f+m)/2+.86,_*(r/2)],[1.62,.34+.1*e(),.72],[0,0,Math.atan2(m-f,1.5)],e);un(s,[u+.75,(f+m)/2,0],[1.7,.22,r-.4],[0,0,Math.atan2(m-f,1.5)],e)}s.box([0,8.75,r/2+.2],[1.5,1.7,.3],Jt,15787994),Th(s,[0,8.75,r/2+.42],.58,Ht,16767392,"z",-1);for(const h of[-24,-14.6,-5.2,5.2,14.6,24]){for(const u of[-1,1]){const d=a(h);s.rod([h,d+.8,u*(r/2)],[h,d+2.5,u*(r/2)],.055,Ue,Un),s.box([h,d+2.72,u*(r/2)],[.34,.48,.34],Ht,js,{glow:3}),s.box([h,d+3.02,u*(r/2)],[.5,.12,.5],Ue,Un),un(s,[h,d+3.06,u*(r/2)],[.54,.2,.54],[0,0,0],e)}wn(t-r/2,n+h,i+a(h)+2.7,1.15,1)}const l=[16751674,16727840,16761432,3117055,16751674,4638824];for(let h=0;h<=88;h++){const u=-22+h*.5,d=(u+22)%5.5/5.5,f=a(u)+.05-1.05*4*d*(1-d)*.55;Uo(s,[u,f,r/2+.34],l[h%6],.075,1.1)}wn(t-r/2-1,n,i+6.8,1.5,.35,16756832)}function Wx(s,e,t){const n=It(4e3);s.at(0,n,-4e3,0);for(const r of[-1,1]){const o=r*9.1;s.box([o,-1,-.6],[7.8,3.9,9.2],Jt,12893878,{glow:.8}),s.box([o,2.55,-.6],[7.4,3.2,8.8],Ce,14130018);for(const a of[-1,1])s.box([o+a*3.65,2.55,3.85],[.32,3.4,.32],Ce,8014894);s.box([o,4.2,-.6],[7.9,.28,9.4],Ce,9067064),s.box([o+r*.3,4.75,-.6],[9.4,.24,11],Ce,8014894,{rot:[0,0,-r*.2]}),un(s,[o+r*.3,4.86,-.6],[9.8,.92,11.4],[0,0,-r*.2],e);for(const a of[-1.8,1.8]){s.box([o+a,2.6,3.86],[1.75,1.75,.16],Ce,5913126),s.box([o+a,2.6,3.93],[1.5,1.5,.1],Ht,16754504,{glow:.9}),s.box([o+a,2.6,4],[.07,1.5,.05],Ce,Un),s.box([o+a,2.75,4],[1.5,.07,.05],Ce,Un),s.box([o+a,1.68,4.06],[1.95,.18,.36],Ce,9067064),un(s,[o+a,1.75,4.08],[2,.2,.42],[0,0,0],e);for(const c of[-1,1])s.box([o+a+c*1.12,2.6,3.93],[.42,1.75,.08],Ce,2054778)}for(let a=0;a<13;a++){const c=.3+e()**2*1.3;s.shape(new us(.04+.03*e(),c,5),[r*(4.9+a*.68),4.62-.05*a-c/2,5],Ys,11066612,{rot:[Math.PI,0,0],glow:.35})}}s.box([0,7,-1.2],[9.4,4,7.6],Ce,14723438),s.box([0,5.15,-1.2],[10,.34,8.4],Ce,9067064);for(const r of[-4.7,-1.6,1.6,4.7])s.box([r,7,2.62],[.3,4,.26],Ce,8014894);for(const r of[-3.15,0,3.15]){s.box([r,7,2.66],[1.75,2,.16],Ce,5913126),s.box([r,7,2.73],[1.5,1.75,.1],Ht,16756823,{glow:.8}),s.box([r,7,2.8],[.07,1.75,.05],Ce,Un),s.box([r,7.2,2.8],[1.5,.07,.05],Ce,Un);for(const o of[-1,1])s.box([r+o*1.05,7,2.73],[.36,2,.08],Ce,2054778);un(s,[r,6.05,2.9],[1.9,.22,.44],[0,0,0],e)}for(const r of[-1,1])s.box([r*3.1,10.35,-1.2],[7.4,.26,10.4],Ce,8014894,{rot:[0,0,-r*.6]}),un(s,[r*3.12,10.5,-1.2],[7.8,1.05,10.9],[0,0,-r*.6],e),s.beam([0,12.5,4.05],[r*6.1,8.3,4.05],.16,.52,Ce,2054778);for(let r=0;r<9;r++)s.box([0,9+r*.35,2.5],[9*(1-(r+.3)/9.4),.36,.24],Ce,r%2?14723438:13209432);s.box([0,10.1,2.72],[1.2,1.2,.14],Ce,5913126),s.box([0,10.1,2.79],[.95,.95,.1],Ht,16760938,{glow:1}),s.box([-3.4,12.3,-2.6],[1.3,4.2,1.3],Jt,12037796,{glow:1}),s.box([-3.4,14.45,-2.6],[1.6,.24,1.6],Jt,10064010),un(s,[-3.4,14.55,-2.6],[1.6,.3,1.6],[0,0,0],e),t.push(s.world(-3.4,14.9,-2.6),s.world(-3.4,15.3,-2.6));for(const r of[-1,1]){s.rod([r*3.35,-.2,5.6],[r*3.35,3,5.6],.06,Ue,Un),s.box([r*3.35,3.22,5.6],[.36,.52,.36],Ht,js,{glow:3.4}),s.box([r*3.35,3.55,5.6],[.54,.12,.54],Ue,Un),un(s,[r*3.35,3.6,5.6],[.6,.22,.6],[0,0,0],e),wn(3994.4,r*3.35,n+3.2,1.35,1.05);for(let o=0;o<13;o++)s.shape(new Wt(.13,.13,1.1,9),[r*(5.6+.29*(o%5)),.16+Math.floor(o/5)*.25,4.5],Ce,12618330,{rot:[Math.PI/2,0,0]});s.shape(new Wt(.42,.36,1,14),[r*4.7,.5,4.9],Ce,9067064),un(s,[r*4.7,1,4.9],[.8,.2,.8],[0,0,0],e)}const i=30;for(let r=0;r<=i;r++){const o=(r/i-.5)*11.6,a=r%10/10;Uo(s,[o,5.05-.34*4*a*(1-a),4.15],[16751162,16732710,16760928][r%3],.062,.6)}wn(3994.6,0,n+5.6,1.35,.3)}function Xx(s,e){const t=He(jn.s,jn.x);s.at(jn.x,t,-3961);for(let a=0;a<13;a++){const c=a/13*Math.PI*2;s.shape(new oc(.24+.05*e(),1),[Math.cos(c)*1.12,.1,Math.sin(c)*1.12],Jt,12037796,{rot:[e()*3,e()*3,0]})}for(let a=0;a<8;a++){const c=a/8*Math.PI*2+.2,l=Math.cos(c),h=Math.sin(c);s.rod([l*.86,.06,h*.86],[l*.05,1.36,h*.05],.082,Ce,5911584,{seg:9,glow:1.5})}for(let a=0;a<22;a++)s.box([(e()-.5)*1.1,.1+.09*e(),(e()-.5)*1.1],[.16,.11,.16],Ht,16730640,{rot:[e(),e()*3,e()],glow:e()*3-1.5});for(const a of[2.35,3.35,4.4]){const c=Math.cos(a)*2.75,l=Math.sin(a)*2.75;s.shape(new Wt(.25,.25,1.9,12),[c,.44,l],Ce,11565644,{rot:[Math.PI/2,-a,0]});for(const h of[-.6,.6])s.box([c-Math.sin(a)*h,.14,l+Math.cos(a)*h],[.42,.3,.3],Ce,8014894,{rot:[0,-a,0]});un(s,[c,.64,l],[.42,.13,1.8],[0,-a,0],e)}wn(jn.s,jn.x,t+1.15,3.3,1.7,16742946,1);for(const[a,c]of[[4.3,3965.4],[-2.75,3955.2],[4.9,3954.6]]){const l=He(c,a);s.at(a,l,-c);for(let h=0;h<4;h++)for(let u=0;u<8-h*2;u++){const d=(u+.5*h)/(8-h*2)*Math.PI*2,f=.33-.085*h;s.shape(new on(.125,9,7),[Math.cos(d)*f,.1+h*.185,Math.sin(d)*f],Xn,Mc)}s.box([0,.24,0],[.13,.3,.13],Ht,js,{glow:3}),wn(c,a-Math.sign(a)*.25,l+.62,1.15,.55,16749108,.6)}for(const[a,c,l,h,u]of[[8.2,3948.5,-.72,13119519,16183266],[-8.9,3948,.7,1925010,16183266]]){const d=He(c,a);s.at(a,d,-c,l),s.box([0,.52,0],[3.5,1.04,1.1],Ce,11565644,{glow:1.08}),s.box([0,1.09,.05],[3.8,.12,1.4],Ce,14723438,{glow:1.2});for(const m of[-1.75,1.75])for(const _ of[-.75,.65])s.box([m,1.4,_],[.13,2.9,.13],Ce,8014894);for(let m=0;m<10;m++)s.box([-1.9+m*.422,2.8,.05],[.422,.07,2.3],yr,m%2?h:u,{rot:[.3,0,0],glow:1.12});for(let m=0;m<10;m++)s.box([-1.9+m*.422,2.33,1.14],[.4,.36,.05],yr,m%2?h:u,{glow:1.12});un(s,[0,2.88,-.1],[4.3,.42,2.2],[.3,0,0],e),s.box([0,2.26,.3],[.26,.34,.26],Ht,js,{glow:3.2});const f=s.world(0,2.2,.6);wn(-f.z,f.x,f.y,1.15,.85);for(let m=0;m<9;m++)s.shape(new Wt(.1,.085,.17,10),[-1.5+m*.37,1.24,.34+.1*(m%2)],yr,[16050907,13647914,3108767,15249994][m%4],{glow:1.2});for(let m=0;m<5;m++)s.shape(new on(.15,10,8),[-1.3+m*.62,1.3,-.1],yr,[14256700,13131820,15119454][m%3],{glow:1.2})}const n=-13.6,i=3981,r=He(i,n),o=14.2;s.at(n,r,-i);for(let a=0;a<260;a++){const c=(a+.5)/260,l=c*Math.PI*2*10.5,h=.258*o*1.02*Math.pow(1-c*.94,.8)*.97+.06;Uo(s,[Math.cos(l)*h,.13*o+c*.82*o,Math.sin(l)*h],a%5===2?16726556:a%7===3?3117055:16751674,.06,.4)}for(let a=0;a<5;a++){const c=a/5*Math.PI*2+Math.PI/2;s.box([Math.cos(c)*.42,o*.985+Math.sin(c)*.42,0],[.95,.24,.14],Ht,16767108,{rot:[0,0,c],glow:3})}wn(i,n+2.2,r+3.4,1.7,.85,16752704),wn(i,n+1.4,r+o,1,1.3,16760928),s.frame.identity();for(const a of[-1,1]){let c;for(let l=0;l<=64;l++){const h=l/64,u=3938+h*56,d=a*(7.3-2.7*h),f=h*4%1,m=[d,It(u)+5.9-.4*h-.85*4*f*(1-f),-u];c&&s.rod(c,m,.018,Ue,Un,{seg:4}),Uo(s,[m[0],m[1]-.1,m[2]],[16751162,16757322,16731170,16762984,3841279][l%5],.06,.3),c=m}for(const l of[.25,.5,.75]){const h=3938+l*56,u=a*(7.3-2.7*l);s.rod([u,It(h)-.3,-h],[u,It(h)+5.7-.4*l,-h],.055,Ce,8014894)}}}function qx(s){const e=[],t=[],n=[];for(let a=0;a<=122;a++){const c=3664+a*2,l=tt(c)+qs(c)+pc,h=He(c,l)+Math.min(1.25,fh(c)*.62);for(const u of[-1,1])e.push(l+u*3.4,h,-c),t.push(u,c);if(a<122){const u=a*2;n.push(u,u+1,u+2,u+1,u+3,u+2)}}const o=new rt;return o.setAttribute("position",new Be(e,3)),o.setAttribute("uv",new Be(t,2)),o.setIndex(n),new Xe(o,new gt({side:2,uniforms:{...s.aerial,...ri,skyNoise:s.u.skyNoise,clock:s.u.clock,anchor:s.anchor},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 at,eye;void main(){at=position;vec4 w=modelMatrix*vec4(position,1.);eye=cameraPosition-w.xyz;gl_Position=projectionMatrix*viewMatrix*w;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D skyNoise;uniform samplerCube mountains;uniform float clock;varying vec3 at,eye;
      ${er}${Qs}
      void main(){
        #include <logdepthbuf_fragment>
        vec3 e=normalize(eye);
        vec3 q=vec3(at.x*.09,clock*.06,at.z*.045+clock*.11);
        vec3 w=texture(skyNoise,q).rgb-.5,w2=texture(skyNoise,q*3.7).rgb-.5;
        vec3 n=normalize(vec3(w.x*.42+w2.x*.35,1.,w.y*.42+w2.y*.35));
        float f=.03+.97*pow(1.-max(0.,dot(n,e)),5.);
        vec3 r=reflect(-e,n);r.y=abs(r.y);
        vec3 c=vec3(.012,.035,.055)+heaven(r,mountains)*f;
        for(int i=0;i<lampCount;i++){vec3 d=normalize(lampAt[i].xyz-at);float s=max(0.,dot(normalize(vec3(r.x,r.y*.45,r.z)),normalize(vec3(d.x,d.y*.45,d.z))));c+=lampTint[i]*(pow(s,90.)*.5+pow(s,14.)*.022)*(f+.08);}
        gl_FragColor=vec4(c,1.);
      }`}))}function Yx(s){const t=Zt(3391),n=new rt,i=new Float32Array(2600*3),r=new Float32Array(2600);for(let c=0;c<2600;c++)i.set([t(),t(),t()],c*3),r[c]=t();n.setAttribute("position",new at(i,3)),n.setAttribute("seed",new at(r,1));const o={clock:s.u.clock,anchor:s.anchor,rate:{value:0},height:{value:1080},...ri},a=new Si(n,new gt({transparent:!0,depthWrite:!1,uniforms:o,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float seed;uniform float clock,rate,height;uniform vec3 anchor;varying vec3 tone;varying float a;
      ${Qs}
      void main(){
        vec3 box=vec3(38.,17.,46.),eye=cameraPosition+anchor;
        vec3 q=position*box+vec3(clock*(1.1+seed),-clock*(1.5+1.3*seed),clock*.5);
        q.xz+=.35*vec2(sin(clock*1.7+seed*40.),cos(clock*1.3+seed*31.));
        q=mod(q-eye+box*vec3(.5,.42,.72),box)-box*vec3(.5,.42,.72)+eye;
        vec4 view=viewMatrix*vec4(q-anchor,1.);
        gl_Position=projectionMatrix*view;
        float far=-view.z;
        gl_PointSize=clamp(height*(.007+.013*seed*seed)/max(.3,far),1.2,height*.016);
        tone=vec3(.30,.36,.52)+warmLight(q,vec3(0.,0.,0.))*.9;
        a=step(seed,rate)*smoothstep(.5,2.2,far)*(1.-smoothstep(22.,33.,far));
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      varying vec3 tone;varying float a;void main(){
        #include <logdepthbuf_fragment>
        float r=length(gl_PointCoord-.5);gl_FragColor=vec4(tone,a*(1.-smoothstep(.16,.5,r))*.82);if(gl_FragColor.a<.01)discard;}`}));return a.frustumCulled=!1,a.renderOrder=70,{pts:a,u:o}}function jx(s,e){const n=new rt,i=[],r=[],o=Zt(77);for(const l of e)for(let h=0;h<16;h++)i.push(l.x,l.y,l.z),r.push(h/16,o());n.setAttribute("position",new Be(i,3)),n.setAttribute("seed",new Be(r,2));const a={clock:s.u.clock,height:{value:1080},billow:s.u.billow},c=new Si(n,new gt({transparent:!0,depthWrite:!1,uniforms:a,vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec2 seed;uniform float clock,height;varying float a,r;varying vec2 q;
      void main(){float t=fract(seed.x+clock*.075);vec3 p=position+vec3(t*t*5.2+.5*sin(t*7.+seed.y*9.)*t,t*6.4,-t*1.6);
        vec4 v=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;gl_PointSize=min(height*(.45+2.3*t)/max(.5,-v.z),height*.34);
        a=smoothstep(0.,.12,t)*pow(1.-t,1.5);r=seed.y*6.3+t*1.4;q=seed;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <common>
      #include <logdepthbuf_pars_fragment>
      uniform highp sampler3D billow;uniform float clock;varying float a,r;varying vec2 q;
      void main(){
        #include <logdepthbuf_fragment>
        vec2 d=gl_PointCoord-.5;float c=cos(r),s=sin(r);vec2 e=mat2(c,s,-s,c)*d;
        float n=texture(billow,vec3(e*.62+q,clock*.03+q.y)).r;
        float m=smoothstep(.5,.08,length(d)+.34*(.55-n));
        vec3 tint=mix(vec3(.23,.25,.36),vec3(1.15,.62,.36),clamp(.45-d.x*1.1-d.y*.5+.8*(n-.5),0.,1.));
        gl_FragColor=vec4(tint,m*a*.42);if(gl_FragColor.a<.004)discard;}`}));return c.frustumCulled=!1,c.renderOrder=61,{pts:c,u:a}}function Kx(s,e){const t=He(jn.s,jn.x),n=new Et,i=s.u.clock,r=new Xe(new jt,new gt({uniforms:{volume:{value:e},steam:{value:0},time:i},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 rayOrigin,hitPoint;void main(){hitPoint=position;rayOrigin=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:vh,transparent:!0,depthWrite:!1}));r.scale.set(1.75,2.75,1.75),r.position.set(jn.x,t+1.36,-3961),n.add(r);const o=150,a=[],c=Zt(515);for(let d=0;d<o;d++)a.push(c(),c(),c());const l=new rt;l.setAttribute("position",new Be(a,3));const h={value:1080},u=new Si(l,new gt({transparent:!0,depthWrite:!1,blending:2,uniforms:{time:i,height:h},vertexShader:`#include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float time,height;varying float v;void main(){float t=fract(position.y+time*(.17+.27*position.z));
        vec3 q=vec3((position.x-.5)*.8+t*(.9*sin(time*.9+position.x*31.)+.8*t),.7+t*5.4,(position.z-.5)*.8+t*.7*cos(time*.7+position.y*23.));
        v=(1.-t)*(.55+.45*sin(time*17.+position.x*90.));vec4 w=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*w;gl_PointSize=clamp(height*.022/max(.4,-w.z),1.4,7.);
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`#include <logdepthbuf_pars_fragment>
      varying float v;void main(){
        #include <logdepthbuf_fragment>
        gl_FragColor=vec4(7.,1.9,.32,v*(1.-smoothstep(.12,.5,length(gl_PointCoord-.5))));}`}));return u.position.set(jn.x,t,-3961),u.frustumCulled=!1,n.add(u),{group:n,height:h}}const Zx=()=>Vr(1536,300,s=>{const e=s.createLinearGradient(0,0,0,300);e.addColorStop(0,"#6b3f22"),e.addColorStop(1,"#4c2b17"),s.fillStyle=e,s.fillRect(0,0,1536,300),s.strokeStyle="#2c190d55";for(let t=0;t<34;t++)s.lineWidth=1+t%3,s.beginPath(),s.moveTo(0,t*9),s.bezierCurveTo(500,t*9+9*Math.sin(t),1e3,t*9-8*Math.cos(t),1536,t*9+4),s.stroke();s.strokeStyle="#ffd598",s.lineWidth=9,s.strokeRect(20,20,1496,260),s.shadowColor="#ffb45a",s.shadowBlur=26,s.fillStyle="#fff0d0",s.textAlign="center",s.textBaseline="middle",s.font='900 176px "Songti SC",serif',s.fillText("大肥鱼热汤屋",768,158)});function $x(s,e,t,n){const i=Sh(e,t),r=Zt(12029),o=[],a=[],c=new Et;s.add(c);const l=(p,y,x)=>a.push({from:y,to:x,mesh:p.seal(c)});function*h(){for(const[x,v]of[[3640,3720],[3720,3790],[3790,3860],[3860,3935],[3935,3975]]){const T=new Gi(i);for(const w of Gx)w.s>=x&&w.s<v&&Vx(T,w,r,o);x===3720&&Hx(T,r),x===3935&&Xx(T,r),l(T,x,v),yield(v-3640)/360}const p=new Gi(i);Wx(p,r,o),l(p,3975,4e3);const y=new Xe(new zt(6.6,1.29),new Rn({map:Zx()}));y.material.color.setScalar(1.2),y.position.set(0,It(4e3)+4.35,-3995.55),c.add(y),yield 1}const u=qx(t),d=Yx(t),f={current:void 0},m=Kx(t,n);s.add(u,d.pts,m.group),m.group.traverse(p=>p.layers.set(1));function _(){const p=jx(t,o);f.current=p,s.add(p.pts)}function g(p,y,x){c.visible=p>3400;for(const v of a)v.mesh.visible=v.to>p-46&&v.from<p+265&&!(y&&(v.from<3975&&p<3999||v.from>=3975&&p>3900)),v.mesh.castShadow=v.to>p-30&&v.from<p+72;u.visible=p>3500&&p<3925&&!y,d.pts.visible=!y&&p>6,d.u.rate.value=.16+.84*xe(3380,3640,p),d.u.height.value=x,f.current&&(f.current.pts.visible=p>3480&&!y,f.current.u.height.value=x),m.group.visible=p>3760&&!y,m.height.value=x}return{build:h,finish:_,update:g}}function Jx(s,e){const t=new zt(1,1,14,2),n=new gt({transparent:!0,depthWrite:!1,side:2,uniforms:{clock:e,map:{value:s.maps.powder}},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      uniform float clock;
      varying vec2 drift;varying float phase,fade;
      void main(){
        drift=uv;phase=instanceMatrix[3].z;
        vec3 p=position;
        p.y+=.091*uv.y*sin(13.*uv.x+phase-clock*1.76);
        vec4 view=modelViewMatrix*instanceMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*view;
        fade=smoothstep(2.,7.,-view.z)*(1.-smoothstep(49.,104.,-view.z));
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D map;uniform float clock;
      varying vec2 drift;varying float phase,fade;
      void main(){
        #include <logdepthbuf_fragment>
        float u=drift.x-clock*.23+.738*phase;
        float r=texture2D(map,vec2(u*.7,drift.y*.26+phase*.219)).r;
        float w=texture2D(map,vec2(u*.307,drift.y*.111-.021*clock+phase*.155)).g;
        float wave=.27+.135*sin(u*8.+phase)+.07*sin(u*3.-clock);
        float h=drift.y-(w-.55)*.38;
        float plume=exp(-abs(h-wave)*7.)*(.44+2.88*max(0.,r+w-1.07));
        float a=fade*pow(max(0.,sin(drift.x*3.14159)),.68)*smoothstep(0.,.12,drift.y);
        gl_FragColor=vec4(1.82,1.075,.521,.223*plume*a);
      }`}),i=s.batch(t,n,!1,114),r=Zt(388);for(let o=25;o<3940;o+=13+r()*14){if(o>1510&&o<1956)continue;const a=(r()-.5)*qs(o)*1.7,c=5.1+r()*7.8,l=tt(o)+a-c*.5,h=l+c;i.panel(pe(l,He(o,l)+.054,-o),pe(h,He(o,h)+.054,-o),.8+r()*1.03,16777215)}}function Qx(s,e){const t=[];for(const n of[-1,1]){const i=new Et,r=new Pt({map:e.walnut,roughness:.83}),o=new Xe(new jt(2.02,2.712,.104),r);o.position.set(-n*1.01,1.357,0),i.add(o);for(let c=0;c<2;c++){const l=new Xe(new jt(1.93,.151,.052),new Pt({metalness:.73,roughness:.41,color:4207658}));l.position.set(-n,.44+1.813*c,.074),i.add(l)}const a=new Xe(new ii(.117,.021,8,22),new Pt({metalness:.51,roughness:.38,color:14196552}));a.position.set(-n*1.793,1.27,.112),i.add(a),i.position.set(n*2.031,He(3996,0),-3996+.113),s.add(i),t.push(i)}return n=>{const i=xe(3974,3993,n);for(let r=0;r<2;r++)t[r].visible=n>3856&&i<1,t[r].rotation.y=(r===0?-1:1)*i*1.813}}function e_(s,e,t,n){let i;const r={value:0},o=new bx(s,e),a=Cx(o,r),c=Ix(o),l=Xv(o,r,t),h=Qx(s,e),u=$x(s,e,t,n);function*d(){for(const m of a.build())yield .3*m;for(const[m,_]of c.stations.entries())c.build(_,m),yield .3+.18*(m+1)/c.stations.length;for(const m of l.build())yield .48+.18*m;for(const m of Lx(o))yield .66+.14*m;for(const m of u.build())yield .8+.12*m;u.finish(),Jx(o,r),yield .93,i=Ox(s,e,t),o.seal(),yield 1}function f(m,_,g,p,y){u.update(m.s,p,y),r.value=_,o.show(m.s,g,p),a.update(m),l.update(m.s),h(m.s);const x=i.update(m.s,_,p),v=c.update(m.s,_);return m.s<250?x:v}return{build:d,update:f}}function t_(){const s=u=>document.getElementById(u),e=s("player"),t=s("intro"),n=s("ride"),i=s("results"),r=s("notice"),o=s("touch"),a=s("activate"),c=matchMedia("(pointer:coarse),(max-width:680px)");function l(u,d){const f=s(u);f.textContent!==d&&(f.textContent=d)}function h(u,d,f){if(e.hidden=d,d)return;const m=u.finished;if(t.hidden=u.running||!m&&u.s>0,i.hidden=!m,s("hint").hidden=m,s("mobile").hidden=m,n.hidden=o.hidden=!u.running,a.hidden=f||u.s===0,t.hidden||(l("stage",m?"大肥鱼热汤屋":"落日雪道　4 公里"),l("goLabel",m?"再滑一次":"出发")),m&&(l("total",u.score.toLocaleString("zh-CN")),l("peak",Math.round(u.peak)+" km/h"),l("bestAir",(u.bestAir/1e3).toFixed(2)+" 秒"),l("streak","× "+u.bestCombo),l("style",u.trickScore.toLocaleString("zh-CN")),l("finishRoute",u.line==="bridge"?"雪桥飞跃":u.line==="ice"?"冰川近道":"大肥鱼热汤屋")),!u.running)return;l("vel",String(Math.round(u.speed*3.6))),l("top",String(Math.round(u.peak))),l("remain",qa(u.s,u.line)+" · "+Math.ceil(wi-u.s)+" m"),l("airTime",(u.airborneMs/1e3).toFixed(2)),l("combo","×"+u.combo),l("score",u.score.toLocaleString("zh-CN")),s("progress").style.transform="scaleX("+u.s/wi+")";const _=u.elapsed-u.noticeAt;let g=_<1.13?u.message:"";u.s>Ns-156&&u.s<Ns&&(g="←  冰川近道　　 雪桥飞跃  →"),u.grinding&&(g="磨杆　"+Math.floor(u.grindM)+" m"),!u.grounded&&u.airborneMs>120&&!u.trick&&!(u.message.includes(" +")&&_<.48)&&(g=c.matches?"再点跳跃可抓板":"E 转体　·　空格抓板"),u.trick&&(g=u.trick==="spin"?"转体 360°":"抓板"),u.s>=cs&&(g="冲线　"+u.score.toLocaleString("zh-CN")+" 分"),r.hidden=!g,l("notice",g),n.classList.toggle("flying",!u.grounded),n.classList.toggle("boosted",u.elapsed-u.lastPassAt<.72),l("jumpTouch",u.grounded?"跳跃":"抓板"),s("spinTouch").hidden=u.grounded}return{draw:h}}const n_=`// One reduced-resolution march through everything that hangs in the air: the
// avalanche, lamp and fire halos, shadow-mapped sun shafts and cave wells.
#include <packing>
varying vec2 v;
uniform sampler2D depth,corridor;
uniform highp sampler3D billow,skyNoise;
uniform highp sampler2D shadowMap;
uniform mat4 uLens,uPose,shadowMatrix;
uniform vec3 eye,origin,sun;
uniform vec4 slide;            // head chainage, intensity, fall, length
uniform vec2 line;
uniform float farLog,clock,shafts,cave,dusk;
uniform vec4 lamps[LAMPS];     // absolute position, softening radius
uniform vec3 glow[LAMPS];
uniform int lampCount;
uniform vec4 wells[3];         // x, z, radius, floor height
#include <reach>
const vec3 WARM=vec3(1.,.47,.17);
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec4 strip(float s){return texture2D(corridor,vec2((s-600.)/1000.,.5));}

float pinch(float a,float b,float k){float h=max(0.,k-abs(a-b))/k;return min(a,b)-h*h*k*.25;}
// Signed metres inside the envelope of the powder cloud, before turbulence.
float envelope(vec3 p,out float high,out float back){
  float s=-p.z;
  vec4 c=strip(s);
  float d=p.x-c.x;
  high=p.y-(line.x+line.y*(s-600.)+c.y);
  back=slide.x-s;
  float over=d-c.z;
  float bank=.7*max(0.,min(d,c.z+5.)-2.6)+.7*max(0.,min(-d,c.z+5.)-2.6);
  float ground=mix(bank,c.w+2.,smoothstep(3.4,8.6,over));
  // Every term below is a distance in metres, so turbulence can displace the
  // nose, the crown and the inner flank by the same amount.
  float inner=mix(9.,-46.,smoothstep(48.,128.,back));
  float tall=mix(15.,c.w+9.,smoothstep(-9.,6.,over))*(1.-.35*smoothstep(12.,48.,over));
  tall*=(.80+.17*sin(s*.061+1.3)+.10*sin(s*.143+clock*.7))*(1.-.42*smoothstep(slide.w*.35,slide.w,back));
  float top=(tall-(high-ground))*.80;
  float nose=(back+4.)*.92-.0052*pow(high-ground-9.,2.);
  float flank=(d-inner)*.86;
  float rear=(slide.w-back)*.5;
  float e=pinch(pinch(top,nose,15.),flank,13.);
  e=min(e,rear);
  float sheet=mix(c.w+5.,-9.,slide.z*slide.z*(3.-2.*slide.z));
  return min(e,(high-sheet)*.9);
}
vec4 march(vec3 at,vec3 ray,float limit,float dither){
  // Clip to the slab of chainage the cloud can occupy.
  float a=(-(slide.x+16.)-at.z)/ray.z,b=(-(slide.x-slide.w-10.)-at.z)/ray.z;
  float t=max(.6,min(a,b)),end=min(limit,max(a,b));
  if(end<=t)return vec4(0.);
  end=min(end,t+330.);
  vec3 sum=vec3(0.);float through=1.;
  float mu=dot(ray,sun);
  float forward=.70+.95*pow(max(mu,0.),5.);
  t+=dither*max(.7,.05*t);
  for(int i=0;i<72;i++){
    if(t>end||through<.02)break;
    vec3 p=at+ray*t;
    float high,back;
    float e=envelope(p,high,back);
    float dt=max(.8,.052*t);
    const float amp=24.;
    if(e<-amp*.62){t+=max(dt,-(e+amp*.55)*.7);continue;}
    // Material climbs the face of the head and rolls back over its crown.
    vec3 q=vec3(p.x,high-clock*3.1,back-clock*8.5);
    vec3 w1=texture(skyNoise,q/171.).rgb-.5;
    vec3 k=q/62.+w1*.34;
    // Boils inside boils: thirty, fifteen and five metres across.
    float lobe=.52*texture(billow,k*.47+.31).r+.48*texture(billow,k).r;
    float fine=texture(billow,k*2.6+vec3(0.,clock*.05,0.)).g;
    float d=e+(lobe-.50)*46.+(fine-.44)*17.;
    if(d>0.){
      float rho=smoothstep(0.,1.5,d)*slide.y;
      float h2,b2,h3,b3;
      vec3 k2=k+sun*.10;
      float s1=envelope(p+sun*6.2,h2,b2)+(.52*texture(billow,k2*.47+.31).r+.48*texture(billow,k2).r-.50)*46.;
      float s2=envelope(p+sun*21.+vec3(0.,3.,0.),h3,b3);
      float tau=.21*max(0.,s1)+.05*max(0.,s2);
      // A point far inside the smooth envelope is the bottom of a fold.
      float fold=smoothstep(13.,-7.,e);
      float beam=(.74*exp(-tau)+.26*exp(-.22*tau))*mix(.20,1.,fold);
      // The far wall of the canyon keeps the low sun off the bottom.
      beam*=mix(.10,1.,smoothstep(6.,27.,high));
      float pocket=mix(.34,1.08,fold)*mix(.46,1.,smoothstep(-2.,26.,high))*(.52+1.05*fine);
      beam*=.55+.95*fine;
      vec3 light=vec3(1.95,.98,.47)*beam*forward+vec3(.185,.275,.53)*pocket*(.62+.76*lobe);
      float alpha=1.-exp(-.34*rho*dt);
      sum+=through*alpha*light;
      through*=1.-alpha;
    }
    t+=dt;
  }
  return vec4(sum,1.-through);
}
void main(){
  float z=reach(depth,v);
  vec4 lens=uLens*vec4(v*2.-1.,1.,1.);
  vec3 look=lens.xyz/lens.w;
  float stretch=length(look)/-look.z;
  float limit=z>.9999?3200.:(exp2(z*farLog)-1.)*stretch;
  vec3 ray=normalize(mat3(uPose)*look);
  vec3 at=eye+origin;
  float n=ign(gl_FragCoord.xy);
  vec4 cloud=slide.y>.002?march(at,ray,limit,n):vec4(0.);
  vec3 add=vec3(0.);
  // Closed-form single scattering around each lamp: no steps, no noise.
  for(int i=0;i<LAMPS;i++){
    if(i>=lampCount)break;
    vec3 to=lamps[i].xyz-at;
    float b=dot(to,ray),r2=dot(to,to)+lamps[i].w*lamps[i].w,h=sqrt(max(1e-4,r2-b*b));
    // Both arctangents folded into the angle the segment subtends at the lamp.
    add+=glow[i]*atan(limit*h,r2-limit*b)/h;
  }
  if(shafts>.01){
    float span=min(limit,86.),lit=0.;
    float mu=max(0.,dot(ray,sun));
    float dust=1.;
    for(int i=0;i<7;i++){
      float t=span*(float(i)+n)/7.;
      vec3 p=eye+ray*t;
      vec4 q=shadowMatrix*vec4(p,1.);
      vec3 f=abs(q.xyz-.5);
      float inside=1.-smoothstep(.40,.49,max(f.x,max(f.y,f.z)));
      float open=step(q.z-.0012,unpackRGBAToDepth(texture2D(shadowMap,q.xy)));
      if(i%3==0)dust=.55+.9*texture(skyNoise,(p+origin)/vec3(47.,21.,47.)+vec3(clock*.021,0.,clock*.008)).r;
      lit+=mix(.42,open,inside)*dust*smoothstep(0.,9.,t);
    }
    add+=shafts*WARM*lit/7.*span*(.00030+.0034*pow(mu,9.)+.0010*pow(mu,3.));
  }
  if(cave>.001){
    for(int i=0;i<3;i++){
      vec2 o=at.xz-wells[i].xy,dir=ray.xz;
      float a=dot(dir,dir),b=dot(o,dir),r=wells[i].z,c=dot(o,o)-r*r,disc=b*b-a*c;
      if(disc<=0.)continue;
      float q=sqrt(disc),t0=max(0.,(-b-q)/a),t1=min(limit,(-b+q)/a);
      if(t1<=t0)continue;
      float mid=.5*(t0+t1);
      vec3 p=at+ray*mid;
      float h=p.y-wells[i].w;
      float swirl=texture(skyNoise,vec3(p.x*.21,p.y*.07-clock*.05,p.z*.21)).r;
      float edge=disc/(a*r*r);
      add+=cave*vec3(.22,.53,.86)*(t1-t0)*edge*(.25+1.2*swirl)*smoothstep(-.5,7.,h)*.23;
    }
  }
  gl_FragColor=vec4(cloud.rgb+add*(1.-cloud.a),cloud.a);
}
`,i_=`// Interleaved gradient noise integrates cleanly over a 3x3 neighbourhood.
varying vec2 v;
uniform sampler2D source,depth;
#include <reach>
void main(){
  vec2 px=1./vec2(textureSize(source,0));
  float z=reach(depth,v);
  vec4 sum=vec4(0.);float weight=0.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    vec2 q=v+vec2(x,y)*px;
    float w=1./(.0035+abs(reach(depth,q)-z));
    sum+=texture2D(source,q)*w;weight+=w;
  }
  gl_FragColor=sum/weight;
}
`,s_=`// Radial light shafts. The first pass masks sky that is brighter than any lit
// rock, the next two walk toward the sun with shrinking strides.
varying vec2 v;
uniform sampler2D source,depth;
uniform vec2 sunAt;
uniform float stage;
#include <reach>
void main(){
  if(stage<.5){
    vec3 c=vec3(0.);
    vec2 px=.5/vec2(textureSize(source,0))*4.;
    for(int i=0;i<4;i++){
      vec2 q=v+px*vec2(i<2?-.5:.5,i==0||i==2?-.5:.5);
      float open=step(.9999,reach(depth,q));
      vec3 s=min(texture2D(source,q).rgb,vec3(9.));
      float y=dot(s,vec3(.3,.6,.1));
      c+=open*s*smoothstep(.62,2.1,y);
    }
    gl_FragColor=vec4(c*.25,1.);
    return;
  }
  vec2 to=sunAt-v;
  vec2 step_=to*(stage<1.5?.11:1.)*.78/12.;
  vec3 sum=vec3(0.);float total=0.,w=1.;
  vec2 q=v;
  for(int i=0;i<12;i++){
    vec2 edge=smoothstep(vec2(-.02),vec2(.03),q)*smoothstep(vec2(-.02),vec2(.03),1.-q);
    sum+=texture2D(source,q).rgb*w*edge.x*edge.y;
    total+=w;w*=stage<1.5?.985:.93;q+=step_;
  }
  gl_FragColor=vec4(sum/total,1.);
}
`,r_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function o_(s,e,t){const n=s.extensions.has("EXT_color_buffer_float")?1016:1009,i=()=>new zn(1,1,{type:n,depthBuffer:!1}),r=i(),o=i(),a=i(),c=i(),l=i(),h=Bv(),u={depth:{value:null},source:{value:null},corridor:{value:h},billow:t.u.billow,skyNoise:t.u.skyNoise,shadowMap:{value:null},shadowMatrix:{value:new je},uLens:t.u.uLens,uPose:t.u.uPose,sun:{value:Er},eye:{value:new U},origin:{value:new U},slide:{value:new ct},line:{value:new _e(os(Ut.from),(os(Ut.to)-os(Ut.from))/(Ut.to-Ut.from))},farLog:{value:Math.log2(e.far+1)},clock:{value:0},shafts:{value:1},cave:{value:0},dusk:{value:0},lamps:ri.lampAt,glow:ri.lampGlow,lampCount:ri.lampCount,wells:{value:[new ct,new ct,new ct]},sunAt:{value:new _e},stage:{value:0}},d=M=>new gt({uniforms:u,vertexShader:r_,fragmentShader:M.replace("#include <reach>",wh),depthTest:!1,depthWrite:!1,defines:{LAMPS:zi}}),f=d(n_),m=d(i_),_=d(s_),g=new Xe(new zt(2,2),f),p=new Br;g.frustumCulled=!1;const y={rays:0,on:!0,skip:!1};function x(M,b){g.material=M,s.setRenderTarget(b),s.render(g,p)}function v(M,b){const R=M>2600?.5:.35;for(const z of[r,o])z.setSize(Math.ceil(M*R),Math.ceil(b*R));for(const z of[a,c,l])z.setSize(Math.ceil(M*.25),Math.ceil(b*.25))}const T=s.getContext(),w=new U,S=new U;function E(M,b,R,z){var N;u.depth.value=M.depthTexture,u.eye.value.copy(e.position),u.origin.value.copy(z.origin),u.clock.value=z.clock,u.slide.value.set(R.front,z.indoor||!R.active?0:R.intensity,R.fall,R.length),u.shadowMap.value=((N=b.shadow.map)==null?void 0:N.texture)??null,u.shadowMatrix.value.copy(b.shadow.matrix),u.shafts.value=z.indoor||!b.shadow.map?0:1,bi(T,"air"),x(f,r),bi(T,"soften"),u.source.value=r.texture,x(m,o),bi(T,"rays"),e.getWorldDirection(S);const C=S.dot(Er);if(y.rays=0,C>.12&&!z.indoor&&!y.skip){w.copy(e.position).addScaledVector(Er,900).project(e),u.sunAt.value.set(w.x*.5+.5,w.y*.5+.5);const k=Math.max(0,Math.abs(w.x)-1,Math.abs(w.y)-1);y.rays=Math.max(0,1-k*1.6)*Math.min(1,(C-.12)*4),y.rays>.01&&(u.source.value=M.texture,u.stage.value=0,x(_,a),u.source.value=a.texture,u.stage.value=2,x(_,c),u.source.value=c.texture,u.stage.value=1,x(_,l))}s.setRenderTarget(null)}return{uniforms:u,corridor:h,render:E,size:v,state:y,mist:o,rays:l}}const a_=(s,e,t=1/60)=>{const n={...Ya};for(const[i,r,o]of s.moves??[])e>=i-1e-6&&e<r-1e-6&&(Object.assign(n,o),o.jump&&(n.jump=e-i<t-1e-6),o.spin&&(n.spin=e-i<t-1e-6));return n};async function c_(s,e,t,n=48e3){const r=s.map(S=>Math.round(S.seconds*60)),o=r.reduce((S,E)=>S+E,0),a=new OfflineAudioContext(2,Math.round(o/60*n),n),c=new Mh(e,a);await c.field.ready;const l=[],h=[];let u=0,d=-1,f=0,m;const _=()=>{(d<0||f>=r[d])&&(d++,f=0,h.push(u),m=t(s[d].view),c.contact(m.p));const{p:S,slide:E}=m,M=a_(s[d],f/60);for(let b=0;b<2;b++){const R=S.grounded,z=S.rail;S.step(M),M.jump=M.spin=!1,z!==S.rail&&c.events(S),R!==S.grounded&&c.contact(S,S.grounded),E.step(S,Qn)}c.update(S,E),l.push({ms:u/60*1e3,cut:d,s:S.s,grounded:S.grounded,speed:S.speed,target:S.mix.frictionGain,actual:c.gain,ice:c.echoGain,rail:c.grindGain,wind:S.mix.windGain,gate:c.flagSounds,echo:c.echoSounds,grind:c.grindSounds,flight:S.flight,near:E.near,cheers:c.field.cheers}),u++,f++};_();for(let S=1;S<o;S++)a.suspend(S/60).then(()=>(_(),a.resume()));const g=await a.startRendering(),p=g.getChannelData(0),y=g.getChannelData(1),x=new Int16Array(p.length*2);let v=0;for(let S=0;S<p.length;S++)v=Math.max(v,Math.abs(p[S]),Math.abs(y[S])),x[S*2]=Math.round(Math.max(-1,Math.min(1,p[S]))*32767),x[S*2+1]=Math.round(Math.max(-1,Math.min(1,y[S]))*32767);const T=new Uint8Array(x.buffer);let w="";for(let S=0;S<T.length;S+=32768)w+=String.fromCharCode(...T.subarray(S,S+32768));return{rate:n,peak:v,starts:h,log:l,pcm:btoa(w)}}const Ka=[{id:"hakimi",name:"哈基米",x:-3.5,s:3951,scale:1.56,clip:"panic",rate:.55,turn:1},{id:"xiaoke",name:"小克",x:3.35,s:3957,scale:1.6,clip:"idle",rate:1,turn:.9},{id:"bailong",name:"白龙",x:2.9,s:3963.4,scale:1.6,clip:"talk",rate:.8,turn:1},{id:"grok",name:"Grok 娘",x:-4.75,s:3963.4,scale:1.58,clip:"idle",rate:1.1,turn:.35}],l_=s=>"assets/"+s+"_chibi_rigged.glb",Ba=3742,u_=s=>s-Math.PI*2*Math.round(s/(Math.PI*2)),h_=new U(0,1,0);function Eh(s,e){s.traverse(t=>{if(!(t instanceof Xe))return;t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1;const n=t.material;n.roughness=.93,n.metalness=0,n.onBeforeCompile=i=>{Object.assign(i.uniforms,ri,{anchor:e.anchor}),i.vertexShader=`uniform vec3 anchor;varying vec3 vAt,vFace;
`+i.vertexShader.replace("#include <project_vertex>",`
        #include <project_vertex>
        vAt=(modelMatrix*vec4(transformed,1.)).xyz+anchor;vFace=mat3(modelMatrix)*objectNormal;`),i.fragmentShader=`varying vec3 vAt,vFace;
`+Qs+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 facing=normalize(vFace),eye=normalize(vViewPosition);
        float rim=pow(1.-saturate(dot(normal,eye)),3.);
        // Snow returns the sky from below, wool scatters the low sun forward.
        vec3 bounce=mix(vec3(.31,.33,.45),vec3(.52,.47,.52),smoothstep(.3,-.8,facing.y));
        vec3 glow=warmLight(vAt,facing);
        outgoingLight+=diffuseColor.rgb*(bounce+glow*.40);
        vec3 back=normalize((viewMatrix*vec4(-.47,.105,-.877,0.)).xyz);
        float through=pow(saturate(dot(-eye,back)),2.);
        outgoingLight+=rim*(vec3(.11,.13,.19)+vec3(1.05,.46,.17)*through+glow*.05)*(.35+.65*diffuseColor.rgb);
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"companion"})}class yu{constructor(e,t){re(this,"rest");re(this,"along",new U);re(this,"q",new _n);re(this,"v",new U);this.bone=e,this.rest=e.quaternion.clone();const n=t.skeleton.bones.indexOf(e),i=t.skeleton.boneInverses[n],{position:r,skinIndex:o,skinWeight:a}=t.geometry.attributes;let c=0;for(let l=0;l<r.count;l++)for(let h=0;h<4;h++)o.getComponent(l,h)===n&&a.getComponent(l,h)>.8&&(this.along.add(this.v.fromBufferAttribute(r,l).applyMatrix4(t.bindMatrix).applyMatrix4(i)),c++);if(!c)throw Error("小伙伴的手臂没有绑定。");this.along.divideScalar(c).normalize().applyQuaternion(this.rest)}aim(e,t,n,i=1,r=1){this.bone.scale.setScalar(1+(r-1)*i),this.q.setFromUnitVectors(this.along,this.v.set(e,t,n).normalize()).multiply(this.rest),this.bone.quaternion.slerp(this.q,i)}}function f_(){const s=new Et,e=[[.001,0],[.045,0],[.05,.01],[.078,.04],[.092,.08],[.096,.088],[.088,.088],[.083,.076],[.001,.072]],t=new Xe(new Or(e.map(([r,o])=>new _e(r,o)),30),new Pt({color:15326665,roughness:.86,emissive:4858896,emissiveIntensity:.35})),n=new Xe(new ii(.0875,.0042,6,34),new Pt({color:2977174,roughness:.8}));n.rotation.x=Math.PI/2,n.position.y=.066;const i=new Xe(new rc(.084,26),new Pt({color:15241786,roughness:.55,emissive:11553296,emissiveIntensity:.55}));i.rotation.x=-Math.PI/2,i.position.y=.077,s.add(t,n,i);for(const[r,o,a,c]of[[.03,.02,15986660,.017],[-.034,.012,14178858,.013],[.004,-.036,7051848,.011],[-.01,.045,15986660,.014]]){const l=new Xe(new on(c,10,7),new Pt({color:a,roughness:.9}));l.scale.y=.55,l.position.set(r,.079,o),s.add(l)}return s}function bu(){const s=new Xe(new zt(1,1),new gt({transparent:!0,depthWrite:!1,vertexShader:`
    #include <common>
    #include <logdepthbuf_pars_vertex>
    varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`
    #include <common>
    #include <logdepthbuf_pars_fragment>
    uniform float lift;varying vec2 p;void main(){
      #include <logdepthbuf_fragment>
      float d=length(p*vec2(1.,1.25));
      gl_FragColor=vec4(.055,.075,.15,.62*pow(max(0.,1.-d),1.5)*(1.-.62*lift));}`,uniforms:{lift:{value:0}}}));return s.rotation.x=-Math.PI/2,s.renderOrder=3,s}function d_(s){const t=new Float32Array(156),n=new Float32Array(156),i=new rt;i.setAttribute("position",new at(t,3)),i.setAttribute("look",new at(n,3));const r={value:1080},o=new Si(i,new gt({transparent:!0,depthWrite:!1,uniforms:{height:r,billow:s.u.billow,clock:s.u.clock},vertexShader:`#include <common>
    #include <logdepthbuf_pars_vertex>
    attribute vec3 look;uniform float height;varying vec3 v;void main(){v=look;vec4 w=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*w;
      gl_PointSize=clamp(height*look.x/max(.2,-w.z),0.,height*.3);
      #include <logdepthbuf_vertex>
    }`,fragmentShader:`#include <common>
    #include <logdepthbuf_pars_fragment>
    uniform highp sampler3D billow;uniform float clock;varying vec3 v;void main(){
      #include <logdepthbuf_fragment>
      vec2 d=gl_PointCoord-.5;float n=texture(billow,vec3(d*.55+v.z,clock*.05+v.z*3.)).r;
      float a=v.y*smoothstep(.5,.06,length(d)+.42*(.52-n));
      gl_FragColor=vec4(mix(vec3(.62,.62,.78),vec3(1.5,1.02,.68),n),a);if(a<.004)discard;}`}));return o.frustumCulled=!1,o.renderOrder=62,{pts:o,p:t,k:n,g:i,height:r,n:52}}function p_(s){const e=new rt,t=()=>{const o=new Bo(new Uint8Array([128,128,255,255]),1,1);return o.needsUpdate=!0,o};for(const[o,a]of[["position",3],["normal",3],["uv",2],["skinWeight",4]])e.setAttribute(o,new at(new Float32Array(a*3),a));e.setAttribute("skinIndex",new at(new Uint8Array(12),4));const n=t();n.colorSpace=Vt;const i=new ec(e,new Pt({map:n,normalMap:t()})),r=new tc;return i.add(r),i.bind(new Oo([r])),Eh(i,s),i}function m_(s,e){const t=new Et;s.add(t);const n=d_(e),i=f_(),r=new Et;i.traverse(_=>{_ instanceof Xe&&(_.castShadow=!0)}),r.add(p_(e),bu(),i),r.traverse(_=>{_.frustumCulled=!1}),t.add(r,n.pts);let o=!1,a=0,c=0;const l=(_,g)=>{const p=Ka.findIndex(N=>N.id===_),y=Ka[p],x=g.scene,v=N=>x.getObjectByName(N);Eh(x,e);const T=new Qu(x);T.clipAction(Xs.findByName(g.animations,y.clip)).play();let w;x.traverse(N=>{N instanceof ec&&(w=N)});const S=new yu(v("LeftArm"),w),E=new yu(v("RightArm"),w),M=new Et,b=bu();M.add(x);const R=He(y.s,y.x)-.022;M.position.set(y.x,R,-y.s);const z=Math.atan((He(y.s+.4,y.x)-He(y.s-.4,y.x))/.8),C=Math.atan((He(y.s,y.x+.4)-He(y.s,y.x-.4))/.8);return b.position.set(y.x,R+.045,-y.s),b.rotation.set(-Math.PI/2+z,C,0,"YXZ"),b.scale.set(1.25,1.25,1),{c:y,i:p,root:x,mixer:T,left:S,right:E,holder:M,mark:b,base:R,head:v("Head"),chest:v("Chest"),spine:v("Spine"),born:c>Ba?a:-1,posed:["Head","Chest","Spine"].map(N=>{const k=v(N);return{bone:k,clip:k.quaternion.clone()}})}},h=[];function u(_,g){const p=l(_,g);_==="xiaoke"&&p.chest.add(i),t.add(p.holder,p.mark),h.push(p),h.sort((y,x)=>y.i-x.i)}const d=new U,f=new _n;function m(_,g,p,y){if(a=g,c=_.s,!o){o=!0,t.visible=!0;return}if(r.removeFromParent(),t.visible=_.s>Ba&&_.s<3999.2&&!(p&&_.s>3997.4),!t.visible)return;n.height.value=y;let x=0;const v=(w,S,E,M,b,R)=>{n.p.set([w,S,E],x*3),n.k.set([M,b,R],x*3),x++};for(const w of h){const{c:S,root:E,holder:M,left:b,right:R}=w,z=g*S.rate+w.i*.83;M.visible=w.mark.visible=_.s>Ba+12*w.i,(g<w.born||g>w.born+.7)&&(w.born=-1);const C=w.born<0?1:Math.max(.001,xe(0,.7,g-w.born));M.scale.setScalar(C);for(const ve of w.posed)ve.bone.quaternion.copy(ve.clip);w.mixer.setTime(z);for(const ve of w.posed)ve.clip.copy(ve.bone.quaternion);const N=_.x-S.x,k=S.s-_.s,O=Math.hypot(N,k),H=Math.atan2(N,k),G=S.id==="grok"?Math.atan2(jn.x-S.x,S.s-jn.s):0,Z=xe(70,24,O),q=u_(H-G),oe=_t(q*S.turn,-1.25,1.25)*Z;M.rotation.y=G+oe;const de=_t(q-oe,-.72,.72)*Z;w.head.quaternion.multiply(f.setFromAxisAngle(h_,de)),E.position.set(0,0,0),E.scale.setScalar(S.scale),E.rotation.set(0,0,0);let he=0;if(S.id==="hakimi"){const ve=(g*1.08+.2)%1,ce=_t((ve-.26)/.5),Me=ve>.26&&ve<.76;he=Me?4*ce*(1-ce):0;const Pe=ve<.26?Math.sin(ve/.26*Math.PI):ve>.76?Math.sin((ve-.76)/.24*Math.PI)*.8:0,we=Me?.075*(1-2*Math.abs(ce-.35)):0;E.position.y=.3*he,E.scale.set(S.scale*(1+.075*Pe-.5*we),S.scale*(1-.105*Pe+we),S.scale*(1+.075*Pe-.5*we));const B=Math.sin(g*17)*.2;b.aim(1,.18+.42*he+B,.72,.82,1.3),R.aim(-1,.18+.42*he-B,.72,.82,1.3),E.rotation.z=.055*Math.sin(g*Math.PI*1.08)}else if(S.id==="xiaoke"){const ve=(g*.16+.35)%1,ce=xe(.5,.6,ve)*(1-xe(.76,.86,ve)),Me=Math.sin(g*2.1);E.rotation.z=.028*Me*(1-ce),E.position.y=.006*Math.abs(Me),b.aim(.03,-.16+.5*ce,1),R.aim(-.03,-.16+.5*ce,1),i.position.set(0,-.075+.066*ce,.232-.012*ce),i.rotation.set(-.42*ce,0,-.03*Me*(1-ce)),w.head.rotateX(.05-.1*ce),w.spine.rotateX(-.04*ce)}else if(S.id==="bailong"){const ve=Math.sin(g*7.4),ce=Math.sin(g*3.7);R.aim(-.98+.2*ve,.55+.46*ve,.62,1,1.45),b.aim(.75,-.3+.16*ce,.6,1,1.2),E.rotation.z=.05*ce,w.chest.rotateY(-.1*ve),E.position.y=.022*Math.abs(ce),w.head.rotateZ(.06*ce)}else{const ve=xe(34,17,O)*xe(-9,-1,k),ce=Math.sin(g*5.1)*.06*(1-ve);b.aim(.16+.1*ce,.16+ce,1),R.aim(-.16,.16-ce,1),b.aim(1,.62+.45*Math.sin(g*7.9),.55,ve,1.35),w.spine.rotateX(.075*(1-ve)),E.rotation.z=.022*Math.sin(g*1.9),E.position.y=.01*Math.abs(Math.sin(g*2.55))}const L=w.mark.material.uniforms;L.lift.value=he,w.mark.scale.setScalar((1.25+.16*he)*C),M.updateMatrixWorld(!0),w.head.getWorldPosition(d),t.worldToLocal(d);const D=M.rotation.y+de,F=Math.sin(D),V=Math.cos(D),le=.37*S.scale;for(let ve=0;ve<8;ve++){const ce=((g+w.i*.77)/2.9+ve*.021)%1,Me=ce/.42;if(Me>=1){v(0,-99,0,0,0,0);continue}const Pe=le+.42*Math.sqrt(Me)+ve*.012;v(d.x+F*Pe+.16*Me*Me,d.y-.012*S.scale+.17*Me*Me,d.z+V*Pe,.05+.24*Me,.15*Math.sin(Math.min(1,Me*7)*Math.PI*.5)*(1-Me)**1.6,w.i*.31+ve*.13)}}const T=h.some(w=>w.c.id==="xiaoke");i.getWorldPosition(d),t.worldToLocal(d);for(let w=0;T&&w<20;w++){const S=(g*.42+w*.05)%1;v(d.x+.05*Math.sin(w*2.4+g)*S+.12*S*S,d.y+.14+.52*S,d.z+.05*Math.cos(w*1.7+g*.8)*S,.07+.22*S,.17*Math.sin(Math.PI*Math.min(1,S*4)*.5)*(1-S)**1.4,w*.173)}for(;x<n.n;)v(0,-99,0,0,0,0);n.g.attributes.position.needsUpdate=n.g.attributes.look.needsUpdate=!0}return{update:m,add:u,group:t,people:h}}const To=[["summit",0],["summit_drop",69],["slalom",32],["underfoot",530],["forest",1444],["canyon",870],["fork",1450],["ice_arch",1587],["ice_exit",1788],["bridge",1685],["bridge_air",At+29],["snowpark",2128],["rail",2643],["park_air",2324],["village",3320],["finish",3887],["jump",kn-15],["airborne",kn+16],["approach",3966],["soup_cabin",wi],["station",14],["avalanche",935],["ice_cave",1694],["alpine_village",3716],["plaza",3943]].map(([s,e])=>{const t=Number(e),n=tt(t),i=String(s);return{name:i,room:i,pose:{x:n,y:He(t,n)+1.22,z:-t,yaw:0,pitch:-.2},compareBounce:i==="soup_cabin"||i==="summit",compareToggles:i==="underfoot"?["sdfGrooves"]:i==="summit_drop"?["sdfCliffs"]:[]}}),g_=[Ur,No].map((s,e)=>({name:e?"soup_door":"summit_door",pos:[0,It(s)+1.25,-s],normal:[0,0,-1],pitch:-.1,maxDiffExclusive:46}));async function x_(s){const e=ne=>document.getElementById(ne),t=e("snow"),n=t_(),i=e("go"),r=e("touch");async function o(ne,Se){s.signal.throwIfAborted(),s.step(ne,Se),await s.paint()}await o(9,"正在铺开山谷…");const a=new T1({canvas:t,powerPreference:"high-performance",antialias:!1});a.shadowMap.enabled=!0,a.shadowMap.type=2,a.debug.onShaderError=(ne,Se,ke,ut)=>{throw console.error(ne.getProgramInfoLog(Se),ne.getShaderInfoLog(ke),ne.getShaderInfoLog(ut)),new Error("雪景绘制失败，请更新浏览器或开启硬件加速。")};const c=new Du,l=new Et,h=new xn(70,1,.16,3400);h.rotation.order="YXZ",h.layers.enable(1);const u=_x(a),d=mv(h),f=o_(a,h,d),m=new jl,_=new Ja(10007776,.00521),g=new $u(16761996,6.62);g.castShadow=!0,g.shadow.mapSize.set(1536,1536),Object.assign(g.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:3,far:270}),g.shadow.camera.updateProjectionMatrix(),g.shadow.bias=-16e-5,g.shadow.normalBias=.035;const p=new Sd(9879039,7956869,1.17),y=new Zu(16774362,0,52,.56,.74,1.4);c.add(d.sky,l,p,g,g.target,y,y.target);for(const ne of[g,p,y])ne.layers.enable(1);s.signal.addEventListener("abort",()=>{x||a.dispose()},{once:!0});let x=!1;await o(14,"正在迎接大肥鱼…");let v=0;const w=await s.bytes("./"+"assets/dafeiyu_chibi_rigged.glb",ne=>{v+=ne,s.step(14+Math.min(13,13*v/3463756),"正在迎接大肥鱼…",(v/1048576).toFixed(2)+" MB")});await o(27.5,"正在整理雪具…");async function S(ne){const Se=await new A1().parseAsync(ne,""),ke=[];Se.scene.traverse(ut=>{if(ut instanceof Xe){const vt=ut.material;ke.push(...[vt.map,vt.normalMap].filter(an=>!!an))}});for(const ut of ke)await au(),a.initTexture(ut);return await au(),Se}const E=await S(w),[{summit:M,soup:b,maps:R},z]=await Promise.all([xv(s),Promise.all(lx.map(async ne=>[ne,await s.bytes("./"+ru(ne),()=>s.touch())])).then(ne=>Object.fromEntries(ne))]);await o(50,"正在勾画山脊…"),await d.bake(a,R);const C=Qv(l,R.powder,d),N=ix(l,R,d);await o(51,"正在铺雪…");for(const ne of C.build())await o(51+12*ne,"正在铺雪…");for(const ne of N.build())await o(63+15*ne,"冷杉正在披上积雪…");const k=Cv(),O=e_(l,R,d,k);for(const ne of O.build())await o(78+ne*8,"正在架设缆车和旗门…");Uv();const H=Ov(l,R,f.corridor);let G=0;await o(87,"正在点燃山顶的炉火…");const Z=Xl(!1,M,R,k);await o(89,"正在煮一锅热汤…");const q=Xl(!0,b,R,k);l.add(Z.room,q.room);const oe=[ql(Z.room,!1,d),ql(q.room,!0,d)],de=ox(l,E,q.room,q.uniforms,R,d),he=m_(l,d);f.uniforms.wells.value.forEach((ne,Se)=>ne.set(ss[Se].x,-ss[Se].s,ss[Se].r,He(ss[Se].s,ss[Se].x)));const L=ax(l,d),D=new xc;let F=new Mo,V,le=null,ve=0,ce=!1,Me=!1,Pe=!1,we=0,B=0,Ge=!1,K=0,ie=0,$=0,fe=0,J=0,I=0,A=0,W=Wl(0),ee,ue="",ae=!1,Oe=!1,be=NaN,Le=!0;const Je=new Set,me={bouncedLight:!0,flashlight:!1,sdfGrooves:!0,sdfCliffs:!0,grain:!0,haze:!0,reflections:!0,cameraMotion:!0,aa:!0,nativeResolution:!1};function De(){const ne=me.nativeResolution?devicePixelRatio:Math.min(devicePixelRatio,1.5,Math.sqrt(2073600/(innerWidth*innerHeight))),Se=Me?3840:Math.max(1,Math.round(innerWidth*ne)),ke=Me?2160:Math.max(1,Math.round(innerHeight*ne));a.setSize(Se,ke,!1),h.aspect=Se/ke,h.updateProjectionMatrix(),L.height.value=ke,u.size(Se,ke),d.resize(Se,ke),f.size(Se,ke)}De();function Ke(){n.draw(F,ce||Me||!!ee,(V==null?void 0:V.ctx.state)==="running")}const Ye=new U,Fe=Er.clone().multiplyScalar(138),nt=new U,Qe=Fe.clone().normalize(),wt=new U().crossVectors(new U(0,1,0),Qe).normalize(),Y=new U().crossVectors(Qe,wt),Re=(g.shadow.camera.right-g.shadow.camera.left)/g.shadow.mapSize.x;function se(){const ne=performance.now(),Se=F,ke=Se.s,ut=_t(Se.speed/30),vt=Pe&&ke<3979,an=xe(25,39,Se.speed),P=Se.mix.indoor;W=Wl(ke),l.position.set(-W.x,-W.y,-W.z),C.origin.value.set(W.x,W.y,W.z),d.anchor.value.set(W.x,W.y,W.z);const X=ke>3996.7||ke<2.1;Z.room.visible=ke<180,q.room.visible=ke>3814,(ke>2e3?q:Z).update(J,me.bouncedLight,l.position,me.reflections,me.flashlight,Math.min(ke,wi-ke));for(const[ft,sn]of oe.entries())sn.update(J,Math.abs(ke-(ft?4e3:0)),t.height);const Q=de.update(Se,vt,J),j=me.cameraMotion?1:0,ye=j*(.008*Math.sin(J*11)*ut-.126*Se.impact),Te=Je.has("KeyC")||ue==="underfoot",Ne=vt?Math.sin(Se.trickPhase*Math.PI)**2:0,ze=vt?2.34-1.16*Ne:1.17-ut*.119+.42*xe(3993,4e3,ke)-j*Math.abs($)*.132,$e=vt?3.77-1.38*Ne:.195+.85*xe(3993,4e3,ke),Ze=Av(ke,Se.x,Se.y,W),qe=-Math.sin(Se.yaw),ht=-Math.cos(Se.yaw),xt=Se.yaw+(Te?Math.PI:0)+we,Ot=-.189+Q*.32+fe*(-.085-Q*.32)+.032*an,Rt=Te?-.54:vt?-.207+.38*Q+.036*Ne:Ot*(1-P)-.108*P+.046*xe(3994,4e3,ke),dt=j*(-$*(vt?.193:.333)+.052*Math.sin(J*4.2)*fe+_t(Math.atan(Fo(ke,Se.x)),-.61,.61)*.17*(1-fe));h.position.set(Ze.x-qe*$e+$*.103*j,Ze.y+ze+ye-(vt?Math.sin(Q)*$e:0),Ze.z-ht*$e);const Ve=xe(3996.8,4e3,ke);if(h.position.x+=.768*Ve,h.position.y+=.074*Ve,h.position.z+=.175*Ve,h.rotation.set(_t(Rt+B+.015*Ve,-1.48,1.39),xt+.248*Ve,dt,"YXZ"),h.fov=(vt?65-8*Ne:69)+ut*11+fe*1.9-P*2-5*Ve+an*6.6*j,ee&&(h.position.set(ee.x-W.x,ee.y-W.y,ee.z-W.z),h.rotation.set(ee.pitch,ee.yaw,ee.roll??0,"YXZ"),h.fov=ee.fov??69),m.near>.01&&!ee&&j){const ft=m.near*m.near;h.position.y+=ft*(.0115*Math.sin(J*23.7)+.0085*Math.sin(J*37.1+1.2)),h.position.x+=ft*.0075*Math.sin(J*29.3+.4),h.rotation.z+=ft*(.0021*Math.sin(J*17.9)+.0011*Math.sin(J*41.3))}h.updateProjectionMatrix(),d.u.showRange.value=+me.sdfCliffs,d.u.haze.value=+me.haze,d.u.clock.value=J,d.u.drift.value.set(ke*13e-6-Se.x*347e-6,.012*Math.sin(ke*.0013),.0011*Math.sin(ke*.017)),c.fog=me.haze?_:null,p.intensity=me.bouncedLight||X?1.18:.42,C.sheen.value=+me.reflections,h.getWorldDirection(Ye);const Gt=vt||Te||Ye.z>-.62,pt=ke>3984&&!Gt;C.update(ke,D,me.sdfGrooves,ae,X||pt,h,Gt,Se.x,Se.line),ae=!1,N.update(ke,pt),G=O.update(Se,J,Gt,X||pt,t.height),he.update(Se,J,X,t.height),f.uniforms.cave.value=Se.echo,d.u.ceiling.value=ke>3910?-.392:-.735,nt.copy(h.position).addScaledVector(Ye,18*(1-P)),nt.sub(l.position);for(const ft of[wt,Y,Qe]){const sn=nt.dot(ft);nt.addScaledVector(ft,Math.round(sn/Re)*Re-sn)}nt.add(l.position),g.target.position.copy(nt),g.position.copy(nt).add(Fe),y.position.copy(h.position),y.target.position.copy(h.position).add(Ye),y.intensity=me.flashlight?47:0,u.uniforms.ev.value=(le??0)+ve,u.uniforms.aa.value=+me.aa,u.uniforms.time.value=J,u.uniforms.rush.value=j*an*(Me?0:1),u.uniforms.grain.value=+(me.grain&&!ce&&!Me),a.info.reset();const hn=X&&!Se.running&&!Ge&&!ce&&!Me&&!ee?[ke,we,B,xt,Rt,Pe,me.sdfCliffs,me.bouncedLight,me.haze,me.reflections,me.flashlight].join("|"):"";kv(ke,J,X),H.mesh.visible=m.active&&!X,H.uniforms.clock.value=J,H.uniforms.keep.value=Math.max(9.5,Se.offset+6.5),H.uniforms.slide.value.set(m.front,m.intensity,m.fall,m.length),u.canReuse(hn)||d.render(a);const Ti=me.haze&&!X&&!hn&&f.state.on;u.uniforms.mist.value=f.mist.texture,u.uniforms.rays.value=f.rays.texture,u.uniforms.farLog.value=f.uniforms.farLog.value;const fn=be!==W.z,Ai=!g.shadow.map||!X&&(ce||Me||fn||Le||(Oe=!Oe));Ai&&(be=W.z,Le=!1),u.render(c,h,ce||Me,Ai,hn,Ti?ft=>{f.render(ft,g,m,{origin:d.anchor.value,clock:J,indoor:X}),u.uniforms.rayPower.value=f.state.rays}:void 0),A=performance.now()-ne,Ke()}function ge(){const ne=F;C.grid.sample(ne.s,ne.x),D.stamp(ne.s,ne.x,ne.bank,.59+.31*_t(ne.speed/22)+.1*Math.abs(ne.bank)+ne.impact*.38,ne.grounded&&!ne.grinding)}function Ie(ne,Se,ke){const ut=ne.startsWith("bridge")?"bridge":ne.startsWith("ice")?"ice":"open",vt=new Mo(Math.max(0,Se-57),20,ut);for(;vt.s<Se;){const an=Se-vt.s,P=ne==="underfoot"?.92*Math.sin(an*.37+.86):ne==="forest"?.29:ne==="canyon"&&an<25?.98:0,X=["airborne","jump","summit_drop","canyon","park_air"].includes(ne);vt.step({...Ya,steer:P,tuck:X}),ke(vt)}return vt}function Ae(ne,Se){Je.clear(),ui=Tn=!1,D.clear(),C.grid.clear(),L.reset(),$=we=B=fe=J=I=0,Pe=Ge=!1,ue=Se??"",ee=Se?void 0:ne;const ke=_t(-ne.z,0,wi);if(Se&&ke>10&&ke<wi){const ut=Ie(Se,ke,vt=>{F=vt,m.step(vt,Qn),ge(),L.tick(vt,Qn)});F=ut,$=ut.bank,fe=+!ut.grounded,J=ut.elapsed}else F=new Mo(ke),Se||(F.x=ne.x,F.offset=ne.x-tt(ke),F.y=He(ke,ne.x));m.seed(F),ae=Le=!0,V==null||V.contact(F),V==null||V.update(F,m)}function et(){return{x:h.position.x+W.x,y:h.position.y+W.y,z:h.position.z+W.z,yaw:h.rotation.y,pitch:h.rotation.x,roll:h.rotation.z,fov:h.fov}}function Lt(){const ne=F.s;return ne<Ur?"山顶木屋":ne>=No?"热汤屋":F.grinding?"磨杆":F.grounded?qa(ne,F.line):"腾空"}function Dt(){return V||(V=new Mh(z),V.contact(F),V.update(F,m)),V.ctx.state==="suspended"&&V.ctx.resume(),V}let yt,Sn;const Pn=new Promise(ne=>{yt=ne}),tr=ne=>Sn??(Sn=(async()=>{const ke=async ut=>{z[ut]=await ou("./"+ru(ut),vt=>vt,ne),V==null||V.field.add(ut,z[ut],1.2)};await Promise.all(su.slice(0,2).map(ke)),await Promise.all(su.slice(2).map(ke));for(const{id:ut}of Ka)he.add(ut,await ou("./"+l_(ut),S,ne));yt()})());await o(92,"正在准备光影…"),await a.compileAsync(c,h),await o(95,"正在展开第一眼雪景…");let ui=!1,Tn=!1;const nr=uv({views:To,thresholds:g_,hooks:{applyPose:(ne,Se,ke)=>Ae(ne,ke),readPose:()=>({room:Lt(),pose:et()}),readCamera:et,renderNow:se,onToggle(ne,Se){me[ne]=Se,ne==="nativeResolution"&&De()},onFixedExposure:ne=>{le=ne},onExposureBias:ne=>{ve=ne},onDeterministic:ne=>{ce=ne,Je.clear(),I=0},readRendererStats(){const{render:ne,memory:Se}=a.info;return{line:F.line,stage:qa(F.s,F.line),gateCount:F.passed,combo:F.combo,bestCombo:F.bestCombo,gateScore:F.gateScore,score:F.score,trickScore:F.trickScore,tricks:F.tricks,trick:F.trick,trickPhase:F.trickPhase,rail:F.rail,grindM:F.grindM,railEntries:F.railEntries,ice:F.echo,audioIceGain:(V==null?void 0:V.echoGain)??null,audioGrindGain:(V==null?void 0:V.grindGain)??null,flagSounds:(V==null?void 0:V.flagSounds)??0,grindSounds:(V==null?void 0:V.grindSounds)??0,echoSounds:(V==null?void 0:V.echoSounds)??0,cheers:(V==null?void 0:V.field.cheers)??0,avalanche:m.near,avalancheFront:m.front,netHits:F.netHits,topSpeed:F.peak,longestAirMs:F.bestAir,flight:F.flight,offset:F.offset,companions:he.people.length,recordings:Object.keys(z).length,chairX:G,wallAngle:Math.atan(Fo(F.s,F.x))*180/Math.PI,heightAboveSnow:F.y-He(F.s,F.x),elapsed:F.elapsed,renderWidth:t.width,renderHeight:t.height,dpr:t.width/innerWidth,drawCalls:ne.calls,triangles:ne.triangles,geometries:Se.geometries,textures:Se.textures,staticReused:u.cache.reused,staticTriangles:u.cache.reused?u.cache.staticTris:0,workerQueue:0,workerDiscards:0,footstepCount:0,grounded:F.grounded,speedKmh:F.speed*3.6,airborneMs:F.airborneMs,...F.mix,audioFrictionGain:(V==null?void 0:V.gain)??null,landings:F.landings,audioTime:(V==null?void 0:V.ctx.currentTime)??0,thirdPerson:Pe&&F.s<3979,distanceM:F.s,bank:F.bank,trackSegments:D.count,trackBreaks:D.breaks,originM:-W.z,renderCpuMs:A}},getCanvas:()=>t,getAudioStream:()=>Dt().capture.stream,photoSize:ne=>{Me=ne,De()},isReady:()=>x}});function ir(){ce||(Dt(),F.finished&&Ae(To[0].pose,"summit"),F.start(),ee=void 0,ue="",Ke())}const sr=["KeyW","KeyS","KeyA","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"];function Hi(ne){if(!ce){if(ne==="KeyR"){Ae(To[0].pose,"summit"),ui=!1,se();return}if(ne==="KeyV"){Dt(),Pe=!Pe;return}if(ne==="KeyE"){Dt(),Tn=!0;return}if(sr.includes(ne)){if(F.finished)return;ir(),ne==="Space"&&(ui=!0)}Je.add(ne)}}window.addEventListener("keydown",ne=>{ne.ctrlKey||ne.metaKey||ne.altKey||ne.repeat||ne.target instanceof HTMLElement&&ne.target.closest("input,select,textarea,[contenteditable]")||(sr.includes(ne.code)&&ne.preventDefault(),Hi(ne.code))}),window.addEventListener("keyup",ne=>Je.delete(ne.code)),window.addEventListener("blur",()=>{Je.clear(),ui=Tn=Ge=!1}),window.addEventListener("resize",()=>{De(),se()}),document.addEventListener("visibilitychange",()=>{Je.clear(),V&&(document.hidden?V.ctx.suspend():V.ctx.resume())}),e("activate").addEventListener("click",()=>{e("activate").blur(),Dt()}),i.addEventListener("click",()=>{i.blur(),ir()}),r.querySelectorAll("button").forEach(ne=>{const Se=ne.dataset.key;ne.addEventListener("pointerdown",ke=>{ke.preventDefault(),ne.setPointerCapture(ke.pointerId),Hi(Se)}),ne.addEventListener("lostpointercapture",()=>Je.delete(Se))}),t.addEventListener("pointerdown",ne=>{ce||(Dt(),Ge=!0,K=ne.clientX,ie=ne.clientY,t.setPointerCapture(ne.pointerId))}),t.addEventListener("pointermove",ne=>{Ge&&(we-=(ne.clientX-K)*.0052,B=_t(B-(ne.clientY-ie)*.004,-1.2,1.22),K=ne.clientX,ie=ne.clientY)}),t.addEventListener("lostpointercapture",()=>{Ge=!1});function Hr(){const ne=(Se,ke)=>Je.has(Se)||Je.has(ke);return{steer:+ne("KeyD","ArrowRight")-+ne("KeyA","ArrowLeft"),tuck:ne("KeyW","ArrowUp"),brake:ne("KeyS","ArrowDown"),jump:ui,spin:Tn}}function Wi(ne,Se){for(I+=ne;I>=Qn;){const ke=F.grounded,ut=F.rail;F.step(Se),ui=Se.jump=Tn=Se.spin=!1,ut!==F.rail&&(V==null||V.events(F)),ke!==F.grounded&&(V==null||V.contact(F,F.grounded)),F.running&&ge(),m.step(F,Qn),L.tick(F,Qn,!ke&&F.grounded),I-=Qn}V==null||V.update(F,m),$=ni($,F.bank,6.4,ne),fe=ni(fe,+!F.grounded,8.3,ne),!Ge&&F.running&&(we=ni(we,0,5.6,ne),B=ni(B,0,5.6,ne)),J+=ne}let rr=performance.now();function or(ne){const Se=_t((ne-rr)/1e3,0,6*Qn);rr=ne,!ce&&!document.hidden&&(Wi(Se,Hr()),se()),requestAnimationFrame(or)}return Object.assign(nr,{course:({s:ne,dx:Se,up:ke,yaw:ut,pitch:vt,fov:an})=>({x:tt(ne)+Se,y:It(ne)+ke,z:-ne,yaw:ut,pitch:vt,fov:an}),advance:(ne,Se={})=>(ee=void 0,ue="",Pe=Se.chase??Pe,!F.running&&!F.finished&&F.start(),Wi(ne,{...Ya,...Se}),se(),{s:F.s,x:F.offset,speed:F.speed,grounded:F.grounded,elapsed:F.elapsed}),wait:ne=>{J+=ne,se()},settled:()=>Pn,bounce:ne=>Pn.then(()=>c_(ne,z,Se=>{const ke=-To.find(an=>an.name===Se).pose.z,ut=new jl,vt=ke>10?Ie(Se,ke,an=>ut.step(an,Qn)):new Mo(ke);return vt.running||vt.start(),ut.seed(vt),{p:vt,slide:ut}})),lab:{world:l,veil3d:f,post:u,sun:g,renderer:a,env:d,camera:h}}),se(),F.s>3400&&(await o(97,"小伙伴正在赶来雪村…"),await tr(()=>s.touch())),await o(99,"雪道已铺好…"),x=!0,requestAnimationFrame(or),()=>{tr()}}export{x_ as start};
